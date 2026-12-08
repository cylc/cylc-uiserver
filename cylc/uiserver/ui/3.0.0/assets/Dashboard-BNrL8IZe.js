import{r as e}from"./vuex.esm-bundler-B3DewZ_w.js";import{H as t,S as n,a as r,kt as i,o as a,q as o,s}from"./mdi-DCsggE_y.js";import{L as c,T as l,q as u,v as d,w as f,y as p}from"./index-HFJWHD86.js";import{r as m,t as h}from"./WorkflowState.model-ThqSSWRC.js";import{n as g}from"./lib-DvTmAsCV.js";import{t as _}from"./EventChip-BQnMHb6Y.js";import{Bt as v,W as y,_ as b,d as x,f as S,g as C,h as w,rt as T,u as E,z as D}from"./runtime-core.esm-bundler-BjIasaRZ.js";import{t as O}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as k}from"./VDataTable-b5n1oE3D.js";import{t as A}from"./VDivider-Clh_d1U9.js";import{t as j}from"./VContainer-CaTeswae.js";import{_ as M}from"./router-LC55f4Ma.js";import{c as N,d as P,t as F,u as I}from"./VList-BT33JuzB.js";import{t as L}from"./VTooltip-CKQyH625.js";var R=g`
subscription App {
  deltas {
    id
    added {
      ...AddedDelta
    }
    updated (stripNull: true) {
      ...UpdatedDelta
    }
    pruned {
      workflow
    }
  }
}

fragment AddedDelta on Added {
  workflow {
    ...WorkflowData
  }
}

fragment UpdatedDelta on Updated {
  workflow {
    ...WorkflowData
  }
}

fragment WorkflowData on Workflow {
  # NOTE: do not request the "reloaded" event here
  # (it would cause a race condition with the workflow subscription)
  id
  status
}
`,z={name:`Dashboard`,mixins:[l],components:{EventChip:_},setup(){let{user:e,hubURL:t}=u();return{user:e,hubURL:t}},data(){return{query:new f(R,{},`root`,[],!0,!0)}},computed:{...e(`workflows`,[`getNodes`]),workflows(){return this.getNodes(`workflow`)},workflowsTable(){let e=Object.values(this.workflows).map(e=>e.node.status).reduce((e,t)=>(e[t]=(e[t]||0)+1,e),{});return h.enumValues.sort((e,t)=>m.get(e)-m.get(t)).map(t=>({text:t.name.charAt(0).toUpperCase()+t.name.slice(1),count:e[t.name]||0}))},events(){let e=[];for(let t of this.workflows){let n=t.node?.logRecords||[];for(let r of n)e.push({workflow:t.tokens.workflow,...r})}return e.reverse()}},workflowsHeader:[{value:`count`},{value:`text`}],eventsHeader:[{value:`level`},{value:`workflow`},{value:`message`}],icons:{table:i,settings:n,hub:o,quickstart:r,workflow:s,documentation:a,jupyterLogo:c,mdiGraphql:t}};function B(e,t,n,r,i,a){let o=y(`EventChip`);return D(),x(j,{fluid:``,"grid-list":``,class:`c-dashboard mt-4 py-0 px-6`},{default:T(()=>[b(d,{wrap:``},{default:T(()=>[b(p,{md:`4`,lg:`3`},{default:T(()=>[t[2]||=E(`p`,{class:`text-headline-large my-2`},`Workflows`,-1),b(k,{headers:e.$options.workflowsHeader,items:a.workflowsTable,loading:e.isLoading,id:`dashboard-workflows`,"items-per-page":`-1`,style:{"font-size":`1rem`},density:`compact`},{headers:T(()=>[...t[0]||=[]]),bottom:T(()=>[...t[1]||=[]]),_:1},8,[`headers`,`items`,`loading`])]),_:1}),b(p,{md:`8`,lg:`9`},{default:T(()=>[t[4]||=E(`p`,{class:`text-headline-large my-2`},`Events`,-1),b(k,{headers:e.$options.eventsHeader,items:a.events,"items-per-page":8,density:`compact`,"data-cy":`events-table`},w({headers:T(()=>[]),"no-data":T(()=>[t[3]||=E(`td`,{class:`text-title-large text-disabled`},`No events`,-1)]),"item.level":T(({item:e})=>[b(o,{level:e.level},null,8,[`level`])]),_:2},[a.events.length?void 0:{name:`bottom`,fn:T(()=>[]),key:`0`}]),1032,[`headers`,`items`])]),_:1})]),_:1}),b(A),b(d,{wrap:``},{default:T(()=>[b(p,{md:`6`,lg:`6`},{default:T(()=>[b(F,{lines:`three`,class:`pa-0`},{default:T(()=>[b(N,{to:`/workflow-table`,"data-cy":`workflow-table-link`},{prepend:T(()=>[b(M,{size:`1.6em`},{default:T(()=>[C(v(e.$options.icons.table),1)]),_:1})]),default:T(()=>[b(I,null,{default:T(()=>[...t[5]||=[C(` Workflows Table `,-1)]]),_:1}),b(P,null,{default:T(()=>[...t[6]||=[C(` View name, host, version, etc. of your workflows `,-1)]]),_:1})]),_:1}),b(N,{to:`/user-profile`,"data-cy":`user-settings-link`},{prepend:T(()=>[b(M,{size:`1.6em`},{default:T(()=>[C(v(e.$options.icons.settings),1)]),_:1})]),default:T(()=>[b(I,null,{default:T(()=>[...t[7]||=[C(` Settings `,-1)]]),_:1}),b(P,null,{default:T(()=>[...t[8]||=[C(` View your Hub permissions, and alter user preferences `,-1)]]),_:1})]),_:1}),E(`div`,null,[b(N,{id:`cylc-hub-button`,disabled:!r.hubURL,href:r.hubURL},{prepend:T(()=>[b(M,{size:`1.6em`},{default:T(()=>[C(v(e.$options.icons.hub),1)]),_:1})]),default:T(()=>[b(I,null,{default:T(()=>[...t[9]||=[C(` Cylc Hub `,-1)]]),_:1}),b(P,null,{default:T(()=>[...t[10]||=[C(` Visit the Hub to manage your running UI Servers `,-1)]]),_:1})]),_:1},8,[`disabled`,`href`]),r.hubURL?S(``,!0):(D(),x(L,{key:0},{default:T(()=>[...t[11]||=[C(` You are not running Cylc UI via Cylc Hub. `,-1)]]),_:1}))]),E(`div`,null,[b(N,{id:`jupyter-lab-button`,disabled:!r.user.extensions?.lab,href:r.user.extensions?.lab,target:`_blank`},{prepend:T(()=>[b(M,{size:`1.6em`},{default:T(()=>[C(v(e.$options.icons.jupyterLogo),1)]),_:1})]),default:T(()=>[b(I,null,{default:T(()=>[...t[12]||=[C(` Jupyter Lab `,-1)]]),_:1}),b(P,null,{default:T(()=>[...t[13]||=[C(` Open Jupyter Lab in a new browser tab. `,-1)]]),_:1})]),_:1},8,[`disabled`,`href`]),b(L,{disabled:r.user.extensions?.lab},{default:T(()=>[...t[14]||=[C(` Jupyter Lab is not installed. `,-1)]]),_:1},8,[`disabled`])])]),_:1})]),_:1}),b(p,{md:`6`,lg:`6`},{default:T(()=>[b(F,{lines:`three`,class:`pa-0`},{default:T(()=>[b(N,{to:`/guide`,"data-cy":`quickstart-link`},{prepend:T(()=>[b(M,{size:`1.6em`},{default:T(()=>[C(v(e.$options.icons.quickstart),1)]),_:1})]),default:T(()=>[b(I,null,{default:T(()=>[...t[15]||=[C(` Cylc UI Quickstart `,-1)]]),_:1}),b(P,null,{default:T(()=>[...t[16]||=[C(` Learn how to use the Cylc UI `,-1)]]),_:1})]),_:1}),b(N,{href:`https://cylc.github.io/cylc-doc/stable/html/workflow-design-guide/index.html`,target:`_blank`},{prepend:T(()=>[b(M,{size:`1.6em`},{default:T(()=>[C(v(e.$options.icons.workflow),1)]),_:1})]),default:T(()=>[b(I,null,{default:T(()=>[...t[17]||=[C(` Workflow Design Guide `,-1)]]),_:1}),b(P,null,{default:T(()=>[...t[18]||=[C(` How to make complex Cylc workflows and Rose suites simpler and easier to maintain `,-1)]]),_:1})]),_:1}),b(N,{href:`https://cylc.github.io/cylc-doc/stable/html/index.html`,target:`_blank`},{prepend:T(()=>[b(M,{size:`1.6em`},{default:T(()=>[C(v(e.$options.icons.documentation),1)]),_:1})]),default:T(()=>[b(I,null,{default:T(()=>[...t[19]||=[C(` Documentation `,-1)]]),_:1}),b(P,null,{default:T(()=>[...t[20]||=[C(` The complete Cylc documentation `,-1)]]),_:1})]),_:1}),b(N,{to:`/graphiql`},{prepend:T(()=>[b(M,{size:`1.6em`},{default:T(()=>[C(v(e.$options.icons.mdiGraphql),1)]),_:1})]),default:T(()=>[b(I,null,{default:T(()=>[...t[21]||=[C(` GraphiQL `,-1)]]),_:1}),b(P,null,{default:T(()=>[...t[22]||=[C(` Explore the Cylc GraphQL API `,-1)]]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})]),_:1})}var V=O(z,[[`render`,B]]);export{V as default};