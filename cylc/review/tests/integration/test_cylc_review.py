# THIS FILE IS PART OF THE CYLC WORKFLOW ENGINE.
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

from contextlib import suppress
import json
from multiprocessing import Process
import socket
from time import sleep

import pytest
import requests

from cylc.flow import __version__ as CYLC_VERSION
from cylc.review.review import CylcReviewService
from cylc.review.ws import _ws_init


@pytest.fixture(scope='module')
def run_cylc_review(request):
    """Start a Cylc Review server.

    (Clean it up after too)

    Yields:
        Server process, request to home page as json
    """
    port, timeout, service_root = request.param
    proc = Process(
        target=_ws_init,
        kwargs={
            'service_cls': CylcReviewService,
            'port': port,
            'service_root': service_root,
        },
    )
    proc.start()

    # Ensure that home-page is accessible:
    timeout_counter = 0
    req = None
    sleep(1)
    while getattr(req, 'status_code', 1) != 200 and timeout_counter < timeout:
        sleep(1)
        with suppress(Exception):
            req = requests.get(
                f'http://localhost:{port}/{service_root}-review?form=json'
            )
        timeout_counter += 1

    yield proc, req
    proc.terminate()


@pytest.mark.parametrize(
    'run_cylc_review', [["8666", 10, 'foo/cylc']], indirect=['run_cylc_review']
)
def test_basic_path(run_cylc_review):
    """The CLI --service-root option changes the path to Cylc Review."""
    assert json.loads(run_cylc_review[1].text) == {
        'logo': 'cylc-logo.png',
        'title': 'Cylc Review',
        'host': socket.gethostname(),
        'cylc_version': CYLC_VERSION,
        'script': '/foo/cylc-review',
        'jupythub_base': None,
    }
