import{n as e}from"./lib-DvTmAsCV.js";import{i as t,r as n}from"./vuex.esm-bundler-B3DewZ_w.js";import{C as r,T as i,w as a}from"./index-HFJWHD86.js";import{Bt as o,H as s,i as c,p as l,u,z as d}from"./runtime-core.esm-bundler-BjIasaRZ.js";import{t as f}from"./_plugin-vue_export-helper-BDNMzG2s.js";var p=e`
subscription SimpleTreeSubscription ($workflowID: ID) {
  deltas(workflows: [$workflowID]) {
    added {
      ...AddedDelta
    }
    updated (stripNull: true) {
      ...UpdatedDelta
    }
    pruned {
      ...PrunedDelta
    }
  }
}

fragment AddedDelta on Added {
  workflow {
    ...WorkflowData
  }
  taskProxies {
    ...TaskProxyData
  }
  jobs {
    ...JobData
  }
}

fragment UpdatedDelta on Updated {
  workflow {
    ...WorkflowData
  }
  taskProxies {
    ...TaskProxyData
  }
  jobs {
    ...JobData
  }
}

# We must list all of the types we request data for here to enable automatic
# housekeeping.
fragment PrunedDelta on Pruned {
  workflow
  taskProxies
  jobs
}

# We must always request the reloaded field whenever we are requesting things
# within the workflow like tasks, cycles, etc as this is used to rebuild the
# store when a workflow is reloaded or restarted.
fragment WorkflowData on Workflow {
  id
  reloaded
}

# We must always request the "id" for ALL types.
# The only field this view requires beyond that is the status.
fragment TaskProxyData on TaskProxy {
  id
  state
}

# Same for jobs.
fragment JobData on Job {
  id
  state
}
`,m={name:`SimpleTree`,mixins:[i],setup(e){let{workflowIDs:t,variables:n}=r();return{workflowIDs:t,variables:n}},computed:{...t(`workflows`,[`cylcTree`]),...n(`workflows`,[`getNodes`]),workflows(){return this.getNodes(`workflow`,this.workflowIDs)},query(){return new a(p,this.variables,`workflow`,[])}}},h={class:`c-simple-tree`},g={class:`name`},_={class:`state`},v={class:`name`},y={class:`state`},b={class:`name`},x={class:`state`},S={class:`name`},C={class:`state`};function w(e,t,n,r,i,a){return d(),l(`div`,h,[(d(!0),l(c,null,s(a.workflows,e=>(d(),l(`ul`,{key:e.id},[u(`li`,null,[u(`b`,null,o(e.id),1),(d(!0),l(c,null,s(e.children,e=>(d(),l(`ul`,{key:e.id},[u(`li`,null,[u(`span`,g,o(e.name),1),u(`span`,_,o(e.node.state),1),(d(!0),l(c,null,s(e.children,e=>(d(),l(`ul`,{key:e.id},[u(`li`,null,[u(`span`,v,o(e.name),1),u(`span`,y,o(e.node.state),1),(d(!0),l(c,null,s(e.children,e=>(d(),l(`ul`,{key:e.id},[u(`li`,null,[u(`span`,b,o(e.name),1),u(`span`,x,o(e.node.state),1),(d(!0),l(c,null,s(e.children,e=>(d(),l(`ul`,{key:e.id},[u(`li`,null,[u(`span`,S,o(e.name),1),u(`span`,C,o(e.node.state),1)])]))),128))])]))),128))])]))),128))])]))),128))])]))),128))])}var T=f(m,[[`render`,w]]);export{T as default};