import{i as e,r as t}from"./vuex.esm-bundler-B3DewZ_w.js";import{C as n,G as r,T as i,j as a,mt as o,w as s,z as c}from"./index-HFJWHD86.js";import{n as l,r as u,t as d}from"./initialOptions-B5zKvQoV.js";import{i as f,n as p,o as m,t as h}from"./filter-C9adgvvp.js";import{t as g}from"./ViewToolbar-BbqVyTS2.js";import{Bt as _,D as ee,G as v,H as y,Lt as b,O as x,Rt as S,S as C,W as w,Z as T,_ as E,d as D,f as O,g as k,h as A,i as j,it as M,l as N,p as P,pt as te,rt as F,u as I,xt as L,z as R,zt as z}from"./runtime-core.esm-bundler-BjIasaRZ.js";import{t as B}from"./Job-Dx1ltM6o.js";import{g as V}from"./mdi-DCsggE_y.js";import{t as H}from"./sort-DkmK2N_w.js";import{i as U,r as W,t as G}from"./tasks-DlvbDXeX.js";import{t as K}from"./EstimatedTime-DbPRv5dl.js";import{r as q,t as J}from"./VDataTable-b5n1oE3D.js";import{_ as Y}from"./router-LC55f4Ma.js";import{n as X}from"./lib-DvTmAsCV.js";import{t as Z}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{t as ne}from"./VContainer-CaTeswae.js";function Q(e,t){return new Date(e)-new Date(t)}function re(e,t){return e-t}var ie=[`data-cy-task-name`],ae={colspan:3},oe={class:`d-flex align-content-center flex-nowrap`},$={__name:`Table`,props:ee({tasks:{type:Array,required:!0},filterState:{type:[Object,null],default:null}},{sortBy:{},sortByModifiers:{},page:{},pageModifiers:{},itemsPerPage:{},itemsPerPageModifiers:{}}),emits:[`update:sortBy`,`update:page`,`update:itemsPerPage`],setup(e){let t=e,n=T(e,`sortBy`),i=T(e,`page`),a=T(e,`itemsPerPage`),s=te([{title:`Task`,key:`task.name`,sortFunc:H},{title:`Jobs`,key:`data-table-expand`},{title:`Cycle Point`,key:`task.tokens.cycle`,sortFunc:H},{title:`Platform`,key:`latestJob.node.platform`,sortFunc:H},{title:`Job Runner`,key:`latestJob.node.jobRunnerName`,sortFunc:H},{title:`Job ID`,key:`latestJob.node.jobId`,sortFunc:H},{title:`Submit`,key:`latestJob.node.submittedTime`,sortFunc:Q},{title:`Start`,key:`latestJob.node.startedTime`,sortFunc:Q},{title:`Finish`,key:`latestJob.node.finishedTime`,sortRaw(e,t){let n=e.latestJob?.node,r=t.latestJob?.node;return l(`latestJob.node.finishedTime`,Q,n?.finishedTime||n?.estimatedFinishTime,r?.finishedTime||r?.estimatedFinishTime)}},{title:`Run Time`,key:`task.node.task.meanElapsedTime`,sortRaw(e,t){let n=u.value.get(e.task.id),r=u.value.get(t.task.id);return l(`task.node.task.meanElapsedTime`,re,n?.actual||n?.estimate,r?.actual||r?.estimate)}}]);function l(e,t,r,i){let a=U(r),o=U(i);if(a&&o)return t(r,i);if(!a&&!o)return 0;let{order:s}=n.value.find(t=>t.key===e);if(!a)return s===`asc`?1:-1;if(!o)return s===`asc`?-1:1}for(let e of s.value)e.sortFunc&&(e.sort=(t,n)=>l(e.key,e.sortFunc,t,n));let u=N(()=>new Map(t.tasks.map(({task:e,latestJob:t})=>[e.id,{actual:W(t?.node),estimate:e.node?.task?.meanElapsedTime}]))),d={class:[`d-flex`,`align-center`],style:{width:`2em`}},f=[{value:10,title:`10`},{value:20,title:`20`},{value:50,title:`50`},{value:100,title:`100`},{value:200,title:`200`},{value:-1,title:`All`}];return(t,l)=>{let p=w(`v-filter-empty-state`),m=v(`command-menu`);return R(),D(J,{headers:s.value,items:e.tasks,"item-value":`task.id`,"multi-sort":``,"sort-by":n.value,"onUpdate:sortBy":l[0]||=e=>n.value=e,"show-expand":``,density:`compact`,page:i.value,"onUpdate:page":l[1]||=e=>i.value=e,"items-per-page":a.value,"onUpdate:itemsPerPage":l[2]||=e=>a.value=e,"fixed-header":``},A({"item.task.name":F(({item:e})=>[I(`div`,{class:b([`d-flex align-center flex-nowrap`,{dimmed:e.task.node.graphDepth}]),"data-cy-task-name":e.task.name},[I(`div`,S(C(d)),[M(E(r,{task:e.task.node,startTime:e.latestJob?.node?.startedTime},null,8,[`task`,`startTime`]),[[m,e.task]])],16),I(`div`,S(C(d)),[e.latestJob?M((R(),D(B,{key:0,status:e.latestJob.node.state,"previous-state":e.previousJob?.node?.state},null,8,[`status`,`previous-state`])),[[m,e.latestJob]]):O(``,!0)],16),k(` `+_(e.task.name)+` `,1),E(c,{flowNums:e.task.node.flowNums,class:`ml-2`},null,8,[`flowNums`])],10,ie)]),"item.latestJob.node.finishedTime":F(({item:e,value:t})=>[E(K,{actual:t,estimate:e.latestJob?.node.estimatedFinishTime},null,8,[`actual`,`estimate`])]),"item.task.node.task.meanElapsedTime":F(({item:e})=>[E(K,x(u.value.get(e.task.id),{formatter:e=>L(G)(e,{allowZeros:!0}),tooltip:`Mean for this task`}),null,16,[`formatter`])]),"item.data-table-expand":F(({item:e,internalItem:t,toggleExpand:n,isExpanded:r})=>[E(o,{onClick:e=>n(t),icon:``,variant:`text`,size:`small`,style:z({visibility:(e.task.children||[]).length?null:`hidden`,transform:r(t)?`rotate(180deg)`:null})},{default:F(()=>[E(Y,{icon:L(V),size:`large`},null,8,[`icon`])]),_:1},8,[`onClick`,`style`])]),"expanded-row":F(({item:e})=>[(R(!0),P(j,null,y(e.task.children,(t,n)=>(R(),P(`tr`,{key:t.id,class:`expanded-row bg-grey-lighten-5`},[I(`td`,ae,[I(`div`,oe,[I(`div`,x({ref_for:!0},d,{style:{marginLeft:d.style.width}}),[M((R(),D(B,{key:`${t.id}-summary-${n}`,status:t.node.state},null,8,[`status`])),[[m,t]])],16),I(`span`,null,`#`+_(t.node.submitNum),1)])]),I(`td`,null,_(t.node.platform),1),I(`td`,null,_(t.node.jobRunnerName),1),I(`td`,null,_(t.node.jobId),1),I(`td`,null,_(t.node.submittedTime),1),I(`td`,null,_(t.node.startedTime),1),I(`td`,null,[E(K,{actual:t.node.finishedTime,estimate:t.node.estimatedFinishTime},null,8,[`actual`,`estimate`])]),I(`td`,null,[E(K,{actual:L(W)(t.node),estimate:e.task.node?.task.meanElapsedTime,formatter:e=>L(G)(e,{allowZeros:!0}),tooltip:`Mean`},null,8,[`actual`,`estimate`,`formatter`])])]))),128))]),bottom:F(()=>[E(q,{itemsPerPageOptions:f})]),_:2},[e.filterState?{name:`no-data`,fn:F(()=>[E(p,{"data-cy":`filter-no-results`})]),key:`0`}:void 0]),1032,[`headers`,`items`,`sort-by`,`page`,`items-per-page`])}}},se=X`
subscription Workflow ($workflowID: ID) {
  deltas (workflows: [$workflowID]) {
    id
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

fragment PrunedDelta on Pruned {
  workflow
  taskProxies
  jobs
}

fragment WorkflowData on Workflow {
  id
  reloaded
}

fragment TaskProxyData on TaskProxy {
  id
  state
  isHeld
  isQueued
  isRunahead
  isRetry
  isWallclock
  isXtriggered
  task {
    meanElapsedTime
  }
  firstParent {
    id
  }
  runtime {
    runMode
  }
  flowNums
  graphDepth
}

fragment JobData on Job {
  id
  jobRunnerName
  jobId
  platform
  startedTime
  submittedTime
  finishedTime
  estimatedFinishTime
  state
  submitNum
}
`,ce={name:`Table`,mixins:[i],components:{TableComponent:$,ViewToolbar:g},emits:[l],props:{initialOptions:d},setup(e,{emit:t}){let{workflowIDs:r,variables:i}=n(),o=u(`tasksFilter`,{props:e,emit:t},{}),s=m(o),c=a();return{sortBy:u(`sortBy`,{props:e,emit:t},[{key:`task.tokens.cycle`,order:c.value?`desc`:`asc`}]),page:u(`page`,{props:e,emit:t},1),itemsPerPage:u(`itemsPerPage`,{props:e,emit:t},50),tasksFilter:o,filterState:s,workflowIDs:r,variables:i}},computed:{...e(`workflows`,[`cylcTree`]),...t(`workflows`,[`getNodes`]),workflows(){return this.getNodes(`workflow`,this.workflowIDs)},tasks(){let e=[];for(let t of this.workflows)for(let n of t.children)for(let t of n.children)e.push({task:t,latestJob:t.children[0],previousJob:t.children[1]});return e},query(){return new s(se,this.variables,`workflow`,[],!0,!0)},filteredTasks(){let[e,t,n]=p(this.tasksFilter.states?.length?this.tasksFilter.states:[]);return this.tasks.filter(({task:r})=>f(r,h(this.tasksFilter.id),e,t,n))},controlGroups(){return[{title:`Filter`,controls:[{title:`Filter By ID`,action:`taskIDFilter`,key:`taskIDFilter`,value:this.tasksFilter.id},{title:`Filter By State`,action:`taskStateFilter`,key:`taskStateFilter`,value:this.tasksFilter.states}]}]}},methods:{setOption(e,t){e===`taskStateFilter`?this.tasksFilter.states=t:e===`taskIDFilter`?this.tasksFilter.id=t:this[e]=t}}},le={class:`overflow-hidden`};function ue(e,t,n,r,i,a){let o=w(`ViewToolbar`),s=w(`TableComponent`);return R(),D(ne,{fluid:``,class:`c-table pa-2 pb-0 h-100 flex-column d-flex`},{default:F(()=>[E(o,{groups:a.controlGroups,onSetOption:a.setOption},null,8,[`groups`,`onSetOption`]),I(`div`,le,[E(s,x({tasks:a.filteredTasks,"sort-by":r.sortBy,"onUpdate:sortBy":t[0]||=e=>r.sortBy=e,page:r.page,"onUpdate:page":t[1]||=e=>r.page=e,"items-per-page":r.itemsPerPage,"onUpdate:itemsPerPage":t[2]||=e=>r.itemsPerPage=e},{filterState:r.filterState},{class:`mh-100`}),null,16,[`tasks`,`sort-by`,`page`,`items-per-page`])])]),_:1})}var de=Z(ce,[[`render`,ue]]);export{de as default};