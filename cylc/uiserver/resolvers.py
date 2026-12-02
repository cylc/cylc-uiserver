# Copyright (C) Earth Sciences New Zealand & British Crown (Met Office)
# & Contributors.
#
# This program is free software: you can redistribute it and/or modify
# it under the terms of the GNU General Public License as published by
# the Free Software Foundation, either version 3 of the License, or
# (at your option) any later version.
#
# This program is distributed in the hope that it will be useful,
# but WITHOUT ANY WARRANTY; without even the implied warranty of
# MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
# GNU General Public License for more details.
#
# You should have received a copy of the GNU General Public License
# along with this program.  If not, see <http://www.gnu.org/licenses/>.

"""GraphQL resolvers for use in data accessing and mutation of workflows."""

import asyncio
from enum import Enum
from contextlib import suppress
from copy import deepcopy
import errno
from getpass import getuser
import os
import re
import signal
from subprocess import (
    DEVNULL,
    PIPE,
    Popen,
    TimeoutExpired,
)
from textwrap import indent
from time import time
from typing import (
    TYPE_CHECKING,
    Any,
    AsyncGenerator,
    Callable,
    Dict,
    Iterable,
    List,
    Tuple,
    Union,
)

from graphql.language import print_ast
import psutil

from cylc.flow.data_store_mgr import WORKFLOW
from cylc.flow.exceptions import CylcError
from cylc.flow.id import Tokens
from cylc.flow.network.resolvers import BaseResolvers, workflow_filter
from cylc.flow.scripts.cat_log import (
    TAIL,
    TAIL_END,
)
from cylc.flow.scripts.clean import CleanOptions, run
from cylc.flow.util import natural_sort_key

from cylc.uiserver.utils import cast_non_null


if TYPE_CHECKING:
    from concurrent.futures import Executor
    from logging import Logger
    from optparse import Values

    from cylc.flow.data_store_mgr import DataStoreMgr
    from cylc.flow.option_parsers import Options
    from graphql import GraphQLResolveInfo

    from cylc.uiserver.app import CylcUIServer
    from cylc.uiserver.workflows_mgr import WorkflowsManager


# show traceback from cylc commands
DEBUG = True
OPT_CONVERTERS: Dict['Options', Dict[
    str, Callable[[object], Tuple[str, object]]
]] = {
    CleanOptions: {
        'rm': lambda value: ('rm_dirs', [value] if value else None),
    }
}

# the maximum number of log lines to yield before truncating the file
MAX_LINES = 5000

ENOENT_MSG = os.strerror(errno.ENOENT)


def snake_to_kebab(snake):
    """Convert snake_case text to --kebab-case text.

    Examples:
        >>> snake_to_kebab('foo_bar_baz')
        '--foo-bar-baz'
        >>> snake_to_kebab('')
        ''
        >>> snake_to_kebab(None)
        Traceback (most recent call last):
        TypeError: <class 'NoneType'>

    """
    if isinstance(snake, str):
        if not snake:
            return ''
        return f'--{snake.replace("_", "-")}'
    raise TypeError(type(snake))


def _build_cmd(cmd: List, args: Dict) -> List:
    """Add args to command.

    Args:
        cmd: A base command.
        args: Args to append to base command.

    Returns: An elaborated command.

    Examples:
        It adds one arg to a command:
            >>> _build_cmd(['foo', 'bar'], {'set_baz': 'qux'})
            ['foo', 'bar', '--set-baz', 'qux']

        It adds one integer arg to a command:
            >>> _build_cmd(['foo', 'bar'], {'set_baz': 42})
            ['foo', 'bar', '--set-baz', '42']

        It adds a list of the same arg to a command:
            >>> _build_cmd(['foo', 'bar'], {'set_baz': ['qux', 'quiz']})
            ['foo', 'bar', '--set-baz', 'qux', '--set-baz', 'quiz']

        It doesn't append args == False:
            >>> _build_cmd(['foo', 'bar'], {'set_baz': False})
            ['foo', 'bar']

        It doesn't add boolean values, just the switch
            >>> _build_cmd(['foo', 'bar'], {'set_baz': True})
            ['foo', 'bar', '--set-baz']
    """
    for key, value in args.items():
        if value is False:
            # don't add binary flags
            continue
        key = snake_to_kebab(key)
        if not isinstance(value, list):
            if isinstance(value, int) and not isinstance(value, bool):
                # Any integer items need converting to strings:
                value = str(value)
            elif isinstance(value, Enum):
                value = value.value
            value = [value]
        for item in value:
            cmd.append(key)
            if item is not True:
                # don't provide values for binary flags
                cmd.append(item)
    return cmd


def _rename_keys(
    dictionary: dict[str, Any], substitutions: Iterable[tuple[str, str]]
) -> dict[str, Any]:
    """Rename dictionary keys.

    Args:
        dictionary: The dictionary to modify.
        substitutions: `[(before, after)]` pairs of keys to rename.

    Returns:
        The provided dictionary post-modification.

    Examples:
        >>> _rename_keys({'a': 1, 'b': 2}, [('b', 'c')])
        {'a': 1, 'c': 2}

        >>> _rename_keys({'a': 1, 'b': 2}, [('b', 'c'), ('c', 'd')])
        {'a': 1, 'd': 2}

        >>> _rename_keys({'a': 1, 'b': 2}, [('x', 'y')])
        {'a': 1, 'b': 2}

    """
    for before, after in substitutions:
        if before in dictionary:
            dictionary[after] = dictionary.pop(before)
    return dictionary


def process_cat_log_stderr(text: bytes) -> str:
    """Tidy up cylc cat-log stderr.

    If ENOENT message is present in stderr, just return that, because
    stderr may be full of other crud.
    """
    msg = text.decode()
    return (
        ENOENT_MSG if ENOENT_MSG in msg
        else msg.strip()
    )


def _schema_opts_to_api_opts(
    schema_opts: Dict, schema: 'Options'
) -> 'Values':
    """Convert Schema opts to api Opts

    Contains data SCHEMA_TO_API:
        A mapping of schema options to functions in the form:
        def func(schema_key, schema_value):
            return (option_key, option _value)

    Args:
        schema_opts: Opts as described by the schema.
        schema: Schema for conversion - used to select
            converter functions from SCHEMA_TO_API.

    Returns:
        Namespace for use as options.
    """
    converters = OPT_CONVERTERS[schema]
    api_opts = {}
    for opt, value in schema_opts.items():
        # If option has a converter, call it with the value,
        # else just copy verbatim to api_opts
        converter = converters.get(opt)
        if converter is not None:
            api_opt_name, api_opt_value = converter(value)
            api_opts[api_opt_name] = api_opt_value
        else:
            api_opts[opt] = value
    return schema(**api_opts)


def _clean(workflow_ids, opts):
    """Helper function to call `cylc clean`.

    Execute this function inside of an "executor" (note this is why we have
    to set up asyncio here).
    """
    loop = asyncio.new_event_loop()
    asyncio.set_event_loop(loop)
    return loop.run_until_complete(
        run(*workflow_ids, opts=opts)
    )


class Services:
    """Cylc services provided by the UI Server."""

    # log file stream lag
    CAT_LOG_SLEEP = 1

    #  command timeout for commands which start schedulers
    START_TIMEOUT = 120

    @staticmethod
    def _error(message: Union[Exception, str]):
        """Format error case response."""
        return (
            False,
            str(message)
        )

    @staticmethod
    def _return(message: str):
        """Format success case response."""
        return (
            True,
            message
        )

    @classmethod
    async def clean(
        cls,
        workflows_mgr: 'WorkflowsManager',
        workflows: Iterable['Tokens'],
        args: dict,
        executor: 'Executor',
        log: 'Logger'
    ) -> tuple[bool, str]:
        """Calls `cylc clean`"""
        # Convert Schema options → cylc.flow.workflow_files.init_clean opts:
        opts = _schema_opts_to_api_opts(args, schema=CleanOptions)
        opts.remote_timeout = "600"  # Hard set remote timeout.
        opts.skip_interactive = True  # disable interactive prompts

        # Convert tokens into string IDs
        workflow_ids = [tokens.workflow_id for tokens in workflows]

        # run cylc clean
        log.info(f'Cleaning {" ".join(workflow_ids)}')
        try:
            await asyncio.get_event_loop().run_in_executor(
                executor, _clean, workflow_ids, opts
            )
        except Exception as exc:
            msg = f"{type(exc).__name__}: {exc}"
            if isinstance(exc, CylcError):  # Expected error
                log.error(msg)
            else:  # Unexpected error
                log.exception(exc)
            return cls._error(msg)

        # trigger a re-scan
        await workflows_mgr.scan()
        return cls._return("Workflow(s) cleaned")

    @classmethod
    async def scan(
        cls,
        args: dict,
        workflows_mgr: 'WorkflowsManager',
    ) -> tuple[bool, str]:
        await workflows_mgr.scan()
        return cls._return("Scan requested")

    @classmethod
    async def run_command(
        cls,
        command: Iterable[str],
        workflows: Iterable[Tokens],
        args: Dict[str, Any],
        log: 'Logger',
        timeout: int,
        success_msg: str = 'Command succeeded',
        fail_msg: str = 'Command failed',
    ) -> tuple[bool, str]:
        """Calls the specified Cylc command.

        Args:
            command:
                The Cylc subcommand to run.
                e.g ["play"] or ["cat-log", "-m", "p"].
            workflows:
                The workflows to run this command against.
            args:
                CLI arguments to be provided to this command.
                e.g {'color': 'never'} would result in "--color=never".
            log:
                The application log, used to record this command invocation.
            timeout:
                Length of time to wait for the command to complete.
                The command will be killed if the timeout elapses.
            success_msg:
                Message to be used in the response if the command succeeds.
            fail_msg:
                Message to be used in the response if the command fails.

        Returns:

        """
        cylc_version = args.pop('cylc_version', None)
        results: Dict[str, str] = {}
        failed = False
        for tokens in workflows:
            try:
                cmd = _build_cmd(['cylc', *command, '--color=never'], args)

                if tokens['user'] and tokens['user'] != getuser():
                    return cls._error(
                        'Cannot start workflows for other users.'
                    )
                # Note: authorisation has already taken place.
                # add the workflow to the command
                wflow: str = tokens['workflow']
                cmd = [*cmd, wflow]

                # get a representation of the command being run
                cmd_repr = ' '.join(cmd)
                if cylc_version:
                    cmd_repr = f'CYLC_VERSION={cylc_version} {cmd_repr}'
                log.info(f'$ {cmd_repr}')

                env = os.environ.copy()
                if cylc_version:
                    env.pop('CYLC_ENV_NAME', None)
                    env['CYLC_VERSION'] = cylc_version

                # run command
                proc = Popen(
                    cmd,
                    env=env,
                    stdin=DEVNULL,
                    stdout=PIPE,
                    stderr=PIPE,
                    text=True
                )

                try:
                    ret_code = proc.wait(timeout=timeout)
                except TimeoutExpired as exc:
                    proc.kill()
                    ret_code = 124  # mimic `timeout` command error code
                    # NOTE: preserve any stderr that the command produced this
                    # far as this may help with debugging
                    out, err = proc.communicate()
                    err = str(exc) + (('\n' + err) if err else '')
                else:
                    out, err = proc.communicate()

                if ret_code:
                    msg = f"{fail_msg} ({ret_code}): {cmd_repr}"
                    results[wflow] = err.strip() or out.strip() or msg
                    log.error(
                        f"{msg}\n"
                        f"    stdout:\n{indent(out, 8 * ' ')}\n"
                        f"    stderr:\n{indent(err, 8 * ' ')}"
                    )
                    failed = True
                else:
                    results[wflow] = success_msg

            except Exception as exc:  # unexpected error
                log.exception(exc)
                return cls._error(exc)

        if failed:
            if len(results) == 1:
                # all commands failed
                return cls._error(results.popitem()[1])

            # some commands failed
            return cls._error(
                # log each workflow result on separate lines
                "\n\n" + "\n\n".join(
                    f"{wflow}: {msg}" for wflow, msg in results.items()
                )
            )

        # all commands succeeded
        return cls._return(f'Workflow(s) {success_msg}')

    @classmethod
    async def play(
        cls,
        workflows_mgr: 'WorkflowsManager',
        workflows: Iterable[Tokens],
        args: dict,
        log,
        **kwargs,
    ) -> tuple[bool, str]:
        """Calls `cylc play`."""
        ret = await cls.run_command(
            ('play',),
            workflows,
            args,
            log,
            cls.START_TIMEOUT,
            **kwargs,
            success_msg='started',
        )

        # trigger a re-scan
        await workflows_mgr.scan()

        # return results
        return ret

    @classmethod
    async def validate_reinstall(
        cls,
        workflows_mgr: 'WorkflowsManager',
        workflows: Iterable[Tokens],
        args: dict,
        log,
        **kwargs,
    ) -> tuple[bool, str]:
        """Calls `cylc validate-reinstall`."""
        ret = await cls.run_command(
            ('validate-reinstall', '--yes'),
            workflows,
            # map GraphQL fields to CLI args where they differ
            _rename_keys(args, [
                # from "cylc reload":
                ('reload_global', 'global'),
                # from "cylc reinstall"
                ('rose_opt_conf_keys', 'opt_conf_key'),
                ('rose_suite_defines', 'define'),
                ('rose_template_variables', 'rose_template_variable'),
            ]),
            log,
            cls.START_TIMEOUT,
            **kwargs,
            success_msg='reinstalled',
        )

        # trigger a re-scan
        await workflows_mgr.scan()

        # return results
        return ret

    @staticmethod
    async def enqueue(
        stream: asyncio.StreamReader, queue: asyncio.Queue[str | Exception]
    ):
        try:
            async for line in stream:
                await queue.put(line.decode())
        except Exception as exc:
            if re.match(r'Separator .+ chunk .+ limit', str(exc)):
                await queue.put(ValueError('line too long'))
            else:
                await queue.put(exc)

    @classmethod
    async def cat_log(
        cls, id_: Tokens, app: 'CylcUIServer', info, file=None, mode=TAIL,
        max_lines: int | None = None,
    ):
        """Calls `cat log`.

        Used for log subscriptions.
        """
        # the maximum number of log lines to display before truncating
        max_lines = max_lines or MAX_LINES
        cmd: List[str] = [
            'cylc',
            'cat-log',
            f'--mode={mode}',
            '--prepend-path',
            id_.id,
        ]
        if mode == TAIL_END:
            # this mode reads a fixed number of lines from the file
            cmd.append(f'--tail-lines={max_lines}')
        if file:
            cmd += ['-f', file]
        app.log.info(f'$ {" ".join(cmd)}')

        # For info, below subprocess is safe (uses shell=false by default)
        proc = await asyncio.subprocess.create_subprocess_exec(
            *cmd,
            limit=200 * 1024,  # increase line limit to 200 kiB
            stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.PIPE,
        )
        buffer: List[str] = []
        queue: asyncio.Queue[str | Exception] = asyncio.Queue()
        # Farm out reading from stdout stream to a background task
        # This is to get around problem where stream is not EOF until
        # subprocess ends
        enqueue_task = asyncio.create_task(
            cls.enqueue(cast_non_null(proc.stdout), queue)
        )

        # GraphQL operation ID
        op_id = info.root_value

        # track the number of lines received so far
        line_count = 0

        # the time we started the cylc cat-log process
        start_time = time()

        # configured cat-log process timeout
        timeout = float(app.log_timeout)

        try:
            while info.context['sub_statuses'].get(op_id) != 'stop':
                if time() - start_time > timeout:
                    # timeout exceeded -> kill the cat-log process
                    break

                if queue.empty():
                    # there are *no* lines to read from the cat-log process
                    if buffer:
                        # yield everything in the buffer
                        yield {'lines': list(buffer)}
                        buffer.clear()

                    if proc.returncode is not None:
                        (_, stderr) = await proc.communicate()
                        msg = process_cat_log_stderr(stderr)
                        if proc.returncode != 0 or msg or line_count == 0:
                            # a live-job tailer exiting 0 once the job has
                            # finished is normal; only surface bad exits,
                            # stderr, or a clean exit that produced
                            # no output at all
                            yield {
                                'error': msg or (
                                    f"cylc cat-log exited unexpectedly "
                                    f"({proc.returncode})"
                                )
                            }
                        break

                    # sleep set at 1, which matches the `tail` default interval
                    await asyncio.sleep(cls.CAT_LOG_SLEEP)

                else:
                    # there *are* lines to read from the cat-log process
                    if mode == TAIL and line_count > max_lines:
                        # we have read beyond the line count -> the *end* of
                        # the file is truncated in tail (from-start) mode
                        yield {'lines': buffer, 'truncated': 'end'}
                        break

                    line = await queue.get()

                    if isinstance(line, Exception):
                        yield {
                            'lines': buffer,
                            'error': f"Error reading file: {line}",
                        }
                        app.log.warning(line)
                        break

                    if line_count == 0:
                        # this is the first line
                        # (this is a special line contains the file path)
                        line_count += 1
                        yield {
                            'connected': True,
                            'path': line[2:].strip(),
                        }
                        continue

                    # read in the log lines and add them to the buffer
                    line_count += 1
                    buffer.append(line)

                    if mode == TAIL_END and line_count == max_lines + 1:
                        # we received exactly MAX_LINES lines -> the *start* of
                        # the file is (probably) truncated in tail-end mode
                        yield {'lines': list(buffer), 'truncated': 'start'}
                        buffer.clear()

                    if len(buffer) >= 75:
                        yield {'lines': list(buffer)}
                        buffer.clear()
                        # there is more text to read so don't sleep (but
                        # still "sleep(0)" to yield control to other
                        # coroutines)
                        await asyncio.sleep(0)

        finally:
            # kill the cat-log process
            kill_process_tree(proc.pid)

            # terminate the queue
            enqueue_task.cancel()
            with suppress(asyncio.CancelledError):
                await enqueue_task

            # tell the client we have disconnected
            yield {'connected': False}

    @classmethod
    async def cat_log_files(cls, id_: Tokens, log: 'Logger') -> List[str]:
        """Calls cat log to get list of available log files.

        Note kept separate from the cat_log method above as this is a one off
        query rather than a process held open for subscription.
        This uses the Cylc cat-log interface, list dir mode, forcing remote
        file checking.
        """
        cmd: List[str] = ['cylc', 'cat-log', '-m', 'l', id_.id]
        log.debug(f"$ {' '.join(cmd)}")
        proc_job = await asyncio.subprocess.create_subprocess_exec(
            *cmd,
            stdout=asyncio.subprocess.PIPE,
            stderr=asyncio.subprocess.PIPE,
        )
        ret_code = await proc_job.wait()
        out, err = await proc_job.communicate()
        if ret_code:
            log.error(
                f"Command failed ({ret_code}): {' '.join(cmd)}\n{err.decode()}"
            )
        if out:
            return sorted(
                # return the log files in reverse sort order
                # this means that the most recent log file rotations
                # will be at the top of the list
                out.decode().splitlines(),
                key=natural_sort_key,
                reverse=True,
            )
        return []


class Resolvers(BaseResolvers):
    """UI Server context GraphQL query and mutation resolvers."""

    def __init__(
        self,
        app: 'CylcUIServer',
        data: 'DataStoreMgr',
        log: 'Logger',
        workflows_mgr: 'WorkflowsManager',
        executor,
        **kwargs
    ):
        super().__init__(data)
        self.app = app
        self.log = log
        self.workflows_mgr = workflows_mgr
        self.executor = executor

        # Set extra attributes
        for key, value in kwargs.items():
            if hasattr(self, key):
                setattr(self, key, value)

    # Mutations
    async def mutator(
        self,
        info: 'GraphQLResolveInfo',
        command: str,
        w_args: Dict[str, Any],
        _kwargs: Dict[str, Any],
        _meta: Dict[str, Any]
    ) -> List[Dict[str, Any]]:
        """Mutate workflow."""
        req_meta = {
            'auth_user': info.context.get(  # type: ignore[union-attr]
                'current_user', 'unknown user'
            )
        }
        w_ids = [
            workflow[WORKFLOW].id
            for workflow in self.data_store_mgr.data.values()
            if workflow_filter(workflow, w_args)
        ]
        if not w_ids:
            return [{'response': (False, 'No matching workflows')}]
        # Pass the request to the workflow GraphQL endpoints
        _, variables, _, _ = info.context.get(  # type: ignore[union-attr]
            'graphql_params'
        )
        # Create a modified request string,
        # containing only the current mutation/field.
        operation_ast = deepcopy(info.operation)
        operation_ast.selection_set.selections = tuple(
            n for n in info.field_nodes)

        graphql_args = {
            'request_string': print_ast(operation_ast),
            'variables': variables,
        }
        return await self.workflows_mgr.multi_request(  # type: ignore # TODO
            'graphql', w_ids, graphql_args, req_meta=req_meta
        )

    async def service(
        self,
        info: 'GraphQLResolveInfo',
        command: str,
        workflows: Iterable['Tokens'],
        kwargs: Dict[str, Any],
    ) -> tuple[bool, str]:
        # GraphQL v3 includes all variables that are set, even if set to null.
        kwargs = {
            k: v
            for k, v in kwargs.items()
            if v is not None
        }

        if command == 'clean':  # noqa: SIM116
            return await Services.clean(
                self.workflows_mgr,
                workflows,
                kwargs,
                log=self.log,
                executor=self.executor
            )
        elif command == 'play':  # noqa: SIM116
            return await Services.play(
                self.workflows_mgr,
                workflows,
                kwargs,
                log=self.log
            )
        elif command == 'validate_reinstall':
            return await Services.validate_reinstall(
                self.workflows_mgr,
                workflows,
                kwargs,
                log=self.log,
            )
        elif command == 'scan':
            return await Services.scan(
                kwargs,
                self.workflows_mgr
            )

        raise NotImplementedError()

    async def subscription_service(
        self,
        info: 'GraphQLResolveInfo',
        _command: str,
        ids: List[Tokens],
        file=None,
        mode=TAIL,
        max_lines: int | None = None,
    ):
        async for ret in Services.cat_log(
            ids[0],
            self.app,
            info,
            file,
            mode,
            max_lines,
        ):
            yield ret

    async def query_service(
        self,
        id_: Tokens,
    ):
        return await Services.cat_log_files(id_, self.log)


def kill_process_tree(
    pid,
    sig=signal.SIGTERM,
    include_parent=True,
):
    """Kill an entire process tree.

    Args:
        pid: The parent process ID to kill.
        sig: The signal to send to the processes in this tree.
        include_parent: Also kill the parent process (pid).

    """
    try:
        parent = psutil.Process(pid)
    except psutil.NoSuchProcess:
        return
    children = parent.children(recursive=True)
    if include_parent:
        children.append(parent)
    for p in children:
        with suppress(psutil.NoSuchProcess):
            p.send_signal(sig)


async def list_log_files(
    root: Any,
    info: 'GraphQLResolveInfo',
    id: str,  # noqa: required to match schema arg name
):
    tokens = Tokens(id)
    resolvers: 'Resolvers' = (
        info.context.get('resolvers')  # type: ignore[union-attr]
    )
    files = await resolvers.query_service(tokens)
    return {'files': files}


async def stream_log(
    root: Any,
    info: 'GraphQLResolveInfo',
    *,
    command='cat_log',
    id: str,  # noqa: required to match schema arg name
    file=None,
    mode=TAIL,
    max_lines=None,
    **kwargs: Any,
) -> AsyncGenerator[Any, None]:
    """Cat Log Resolver
    Expands workflow provided subscription query.
    """
    tokens = Tokens(id)
    if kwargs.get('args', False):
        kwargs.update(kwargs.get('args', {}))
        kwargs.pop('args')
    resolvers: 'Resolvers' = (
        info.context.get('resolvers')  # type: ignore[union-attr]
    )
    async for item in resolvers.subscription_service(
        info,
        command,
        [tokens],
        file,
        mode,
        max_lines,
    ):
        yield item
