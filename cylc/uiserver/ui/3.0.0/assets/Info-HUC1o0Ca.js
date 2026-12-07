import{n as e}from"./lib-DvTmAsCV.js";import{C as t,M as n,T as r,U as i,Y as a,c as o,l as s,o as c,s as l,w as u}from"./index-HFJWHD86.js";import{r as d,t as f}from"./initialOptions-B5zKvQoV.js";import{t as p}from"./uid-B9ZHvQie.js";import{Bt as m,H as h,Lt as g,O as _,W as v,_ as y,d as b,f as x,g as S,i as C,it as w,l as T,p as E,rt as D,u as O,vt as k,z as A,zt as j}from"./runtime-core.esm-bundler-BjIasaRZ.js";import{t as M}from"./GraphNode-DZiPh_AZ.js";import{B as N,Ct as P,D as ee,G as te,dt as ne,h as re,m as ie,p as ae}from"./mdi-DCsggE_y.js";import{t as oe}from"./cloneDeep-BmW0sM2O.js";import{t as se}from"./datetime-B1UdshvC.js";import{t as F}from"./_plugin-vue_export-helper-BDNMzG2s.js";import{C as I,J as L,V as R,W as z,Yt as B,_ as V,c as H,et as U,g as W,gn as G,h as K,it as q,l as ce,m as le,p as ue,r as de,rt as J,t as fe,u as Y,v as X,x as pe}from"./router-LC55f4Ma.js";import{t as Z}from"./VDivider-Clh_d1U9.js";import{t as me}from"./tooltip-DMpvnEny.js";function he(e,t){let n=[],r=0,i=``;for(let a of e.split(/(and|or|\(|\))/))if(a=a.trim().replace(`_`,`-`),a){if(a===`(`)n.push([null,r,`${i}(`]),i=``,r+=1;else if(a===`)`)--r,n.push([null,r,`${i})`]),i=``;else if(a===`and`||a===`or`)i=`${a} `;else{for(let e of t)if(e.label===a){n.push([e.satisfied,r,`${i}${a}`]);break}i=``}}return n}var ge=q({divider:[Number,String],...J()},`VBreadcrumbsDivider`),_e=L()({name:`VBreadcrumbsDivider`,props:ge(),setup(e,{slots:t}){return z(()=>O(`li`,{"aria-hidden":`true`,class:g([`v-breadcrumbs-divider`,e.class]),style:j(e.style)},[t?.default?.()??e.divider])),{}}}),ve=q({active:Boolean,activeClass:String,activeColor:String,color:String,disabled:Boolean,title:String,...J(),...B(K(),[`width`,`maxWidth`]),...fe(),...X({tag:`li`})},`VBreadcrumbsItem`),ye=L()({name:`VBreadcrumbsItem`,props:ve(),setup(e,{slots:t,attrs:n}){let r=de(e,n),i=T(()=>e.active||r.isActive?.value),{dimensionStyles:a}=W(e),{textColorClasses:o,textColorStyles:s}=I(()=>i.value?e.activeColor:e.color);return z(()=>y(e.tag,{class:g([`v-breadcrumbs-item`,{"v-breadcrumbs-item--active":i.value,"v-breadcrumbs-item--disabled":e.disabled,[`${e.activeClass}`]:i.value&&e.activeClass},o.value,e.class]),style:j([s.value,a.value,e.style]),"aria-current":i.value?`page`:void 0},{default:()=>[r.isLink.value?O(`a`,_({class:`v-breadcrumbs-item--link`,onClick:r.navigate.value},r.linkProps),[t.default?.()??e.title]):t.default?.()??e.title]})),{}}}),be=q({activeClass:String,activeColor:String,bgColor:String,color:String,disabled:Boolean,divider:{type:String,default:`/`},icon:R,items:{type:Array,default:()=>[]},...J(),...H(),...ue(),...X({tag:`ul`})},`VBreadcrumbs`),xe=L()({name:`VBreadcrumbs`,props:be(),setup(e,{slots:t}){let{backgroundColorClasses:n,backgroundColorStyles:r}=pe(()=>e.bgColor),{densityClasses:i}=ce(e),{roundedClasses:a,roundedStyles:o}=le(e);U({VBreadcrumbsDivider:{divider:k(()=>e.divider)},VBreadcrumbsItem:{activeClass:k(()=>e.activeClass),activeColor:k(()=>e.activeColor),color:k(()=>e.color),disabled:k(()=>e.disabled)}});let s=T(()=>e.items.map(e=>G(e)?{item:{title:e},raw:e}:{item:e,raw:e}));return z(()=>{let c=!!(t.prepend||e.icon);return y(e.tag,{class:g([`v-breadcrumbs`,n.value,i.value,a.value,e.class]),style:j([r.value,o.value,e.style])},{default:()=>[c&&O(`li`,{key:`prepend`,class:`v-breadcrumbs__prepend`},[t.prepend?y(Y,{key:`prepend-defaults`,disabled:!e.icon,defaults:{VIcon:{icon:e.icon,start:!0}}},t.prepend):y(V,{key:`prepend-icon`,start:!0,icon:e.icon},null)]),s.value.map(({item:e,raw:n},r,i)=>O(C,null,[t.item?.({item:e,index:r})??y(ye,_({key:r,disabled:r>=i.length-1},G(e)?{title:e}:e),{default:t.title?()=>t.title?.({item:e,index:r}):void 0}),r<i.length-1&&y(_e,null,{default:t.divider?()=>t.divider?.({item:n,index:r}):void 0})])),t.default?.()]})}),{}}}),Se={name:`InfoComponent`,components:{GraphNode:M},props:{task:{required:!0},panelExpansion:{required:!1,default:[`metadata`]}},setup(e,{emit:t}){return{inheritance:T(()=>e.task?.node?.namespace?.slice(1)??[]),jobTheme:n(),icons:{mdiHelpCircleOutline:te}}},computed:{panelExpansionModel:{get(){return this.panelExpansion},set(e){this.$emit(`update:panelExpansion`,e)}},taskMetadata(){return this.task?.node?.task?.meta||{}},customMetadata(){return this.task?.node?.task?.meta.userDefined||{}},prerequisites(){return this.task?.node?.prerequisites||{}},outputs(){return this.task?.node?.outputs||{}},completion(){return this.task?.node?.runtime.completion},runModeIcon(){return this.task?.node?.runtime.runMode===`Skip`?P:this.task?.node?.runtime.runMode===`Live`?ne:this.task?.node?.runtime.runMode===`Simulation`?N:this.task?.node?.runtime.runMode===`Dummy`?ee:ae},runMode(){return this.task?.node?.runtime.runMode},xtriggers(){let e=this.task?.node?.xtriggers?.map(e=>{let t=oe(e);return t.satisfactionIcon=t.satisfied?re:ie,t.id=t.id.replace(/trigger_time=(?<unixTime>[0-9.]+)/,(e,t)=>`trigger_time=${se(new Date(t*1e3))}`),t});return e.sort(function(e,t){return e.label===t.label?e.id>t.id?1:-1:e.label>t.label?1:-1}),e}},methods:{formatCompletion:he}},Ce={class:`c-info`},we={style:{"overflow-x":`hidden`}},Te={preserveAspectRatio:`xMinYMin`,viewBox:`-40 -40 99999 200`,height:`6em`},Ee={class:`markup`},De=[`href`],Oe={class:`markup`},Q={class:`d-flex align-center gap-2`},ke={class:`text-mono`},Ae={style:{"margin-left":`0.5em`,color:`rgb(0,0,0)`}};function je(e,t,n,r,a,u){let d=v(`GraphNode`);return A(),E(`div`,Ce,[O(`div`,we,[(A(),E(`svg`,Te,[y(d,{task:n.task,jobs:n.task.children,jobTheme:r.jobTheme},null,8,[`task`,`jobs`,`jobTheme`])]))]),y(c,{multiple:``,modelValue:u.panelExpansionModel,"onUpdate:modelValue":t[0]||=e=>u.panelExpansionModel=e,flat:``,static:``,color:`blue-grey-lighten-3`,"bg-color":`grey-lighten-4`,rounded:`lg`},{default:D(()=>[y(Y,{defaults:{VExpansionPanelTitle:{class:`text-title-small py-2`},VExpansionPanelText:{class:`mt-2`},VTable:{density:`compact`,class:`bg-transparent`}}},{default:D(()=>[y(l,{value:`metadata`,class:`metadata-panel`},{default:D(()=>[y(o,null,{default:D(()=>[...t[1]||=[S(` Metadata `,-1)]]),_:1}),y(s,null,{default:D(()=>[O(`dl`,null,[t[3]||=O(`dt`,null,`Title`,-1),O(`dd`,null,m(u.taskMetadata.title),1),y(Z),t[4]||=O(`dt`,null,`Description`,-1),O(`dd`,null,[O(`span`,Ee,m(u.taskMetadata.description),1)]),u.taskMetadata.URL?(A(),E(C,{key:0},[y(Z),t[2]||=O(`dt`,null,`URL`,-1),O(`dd`,null,[O(`a`,{href:u.taskMetadata.URL,target:`_blank`},m(u.taskMetadata.URL),9,De)])],64)):x(``,!0),(A(!0),E(C,null,h(u.customMetadata,(e,t)=>(A(),E(C,{key:t},[y(Z),O(`dt`,null,m(t),1),O(`dd`,null,[O(`span`,Oe,m(e),1)])],64))),128))])]),_:1})]),_:1}),y(l,{value:`runMode`,class:`run-mode-panel`},{default:D(()=>[y(o,null,{default:D(()=>[...t[5]||=[S(` Run Mode `,-1)]]),_:1}),y(s,null,{default:D(()=>[O(`div`,Q,[y(V,{icon:u.runModeIcon},null,8,[`icon`]),S(m(u.runMode),1)])]),_:1})]),_:1}),r.inheritance?.length>1?(A(),b(l,{key:0,value:`inheritance`,"data-cy":`inheritance-panel`},{default:D(()=>[y(o,null,{default:D(({expanded:e})=>[t[6]||=S(` Inheritance `,-1),e?w((A(),b(V,{key:0,icon:r.icons.mdiHelpCircleOutline,class:`ml-2`},null,8,[`icon`])),[[me,{text:`Shows the linearised family inheritance hierarchy for this task. The order of precedence is determined by the C3 algorithm used in Python.`,location:`top`}]]):x(``,!0)]),_:1}),y(s,null,{default:D(()=>[y(xe,{items:r.inheritance},{divider:D(()=>[...t[7]||=[O(`span`,null,`::`,-1)]]),_:1},8,[`items`])]),_:1})]),_:1})):x(``,!0),u.xtriggers.length?(A(),b(l,{key:1,value:`xtriggers`,class:`xtriggers-panel`},{default:D(()=>[y(o,null,{default:D(()=>[...t[8]||=[S(` Xtriggers `,-1)]]),_:1}),y(s,null,{default:D(()=>[y(i,null,{default:D(()=>[t[9]||=O(`thead`,null,[O(`tr`,null,[O(`th`,null,`Label`),O(`th`,null,`ID`),O(`th`,null,`Is satisfied`)])],-1),O(`tbody`,null,[(A(!0),E(C,null,h(u.xtriggers,e=>(A(),E(`tr`,{key:e.id},[O(`td`,null,m(e.label),1),O(`td`,ke,m(e.id),1),O(`td`,null,[y(V,null,{default:D(()=>[S(m(e.satisfactionIcon),1)]),_:2},1024)])]))),128))])]),_:1})]),_:1})]),_:1})):x(``,!0),y(l,{value:`prereqs`,class:`prerequisites-panel`},{default:D(()=>[y(o,null,{default:D(()=>[...t[10]||=[S(` Prerequisites `,-1)]]),_:1}),y(s,null,{default:D(()=>[O(`ul`,null,[(A(!0),E(C,null,h(u.prerequisites,e=>(A(),E(`li`,{key:e.expression},[O(`span`,{class:g([`prerequisite-alias condition`,{satisfied:e.satisfied}])},m(e.expression.replace(/c/g,``)),3),O(`ul`,null,[(A(!0),E(C,null,h(e.conditions,e=>(A(),E(`li`,{key:e.taskAlias},[O(`span`,{class:g([`prerequisite-alias condition`,{satisfied:e.satisfied}])},[S(m(e.exprAlias.replace(/c/,``))+` `,1),O(`span`,Ae,m(e.taskId)+`:`+m(e.reqState),1)],2)]))),128))])]))),128))])]),_:1})]),_:1}),y(l,{value:`outputs`,class:`outputs-panel`},{default:D(()=>[y(o,null,{default:D(()=>[...t[11]||=[S(` Outputs `,-1)]]),_:1}),y(s,null,{default:D(()=>[O(`ul`,null,[(A(!0),E(C,null,h(u.outputs,e=>(A(),E(`li`,{key:e.label},[O(`span`,{class:g([`condition`,{satisfied:e.satisfied}])},m(e.label),3)]))),128))])]),_:1})]),_:1}),y(l,{value:`completion`,class:`completion-panel`},{default:D(()=>[y(o,null,{default:D(()=>[...t[12]||=[S(` Completion `,-1)]]),_:1}),y(s,null,{default:D(()=>[O(`ul`,null,[(A(!0),E(C,null,h(u.formatCompletion(u.completion,u.outputs),([e,t,n],r)=>(A(),E(`li`,{key:r},[O(`span`,{class:g([`condition`,{satisfied:e,blank:e===null}])},[O(`span`,{style:j(`margin-left: ${1*t}em;`)},null,4),S(` `+m(n),1)],2)]))),128))])]),_:1})]),_:1})]),_:1})]),_:1},8,[`modelValue`])])}var Me=F(Se,[[`render`,je],[`__scopeId`,`data-v-25d5a24e`]]),Ne=e`
subscription InfoViewSubscription ($workflowID: ID, $taskID: ID) {
  deltas(workflows: [$workflowID]) {
    added {
      ...AddedDelta
    }
    updated (stripNull: true) {
      ...UpdatedDelta
    }
  }
}

fragment AddedDelta on Added {
  taskProxies(ids: [$taskID]) {
    ...TaskProxyData
  }
}

fragment UpdatedDelta on Updated {
  taskProxies(ids: [$taskID]) {
    ...TaskProxyData
  }
}

fragment TaskProxyData on TaskProxy {
  id
  namespace
  state
  isHeld
  isQueued
  isRunahead
  isRetry
  isWallclock
  isXtriggered

  task {
    ...TaskDefinitionData
  }

  jobs {
    ...JobData
  }

  prerequisites {
    satisfied
    expression
    conditions {
      taskId
      reqState
      exprAlias
      satisfied
    }
  }

  outputs {
    label
    satisfied
  }

  runtime {
    completion
    runMode
  }

  xtriggers {
    label
    id
    satisfied
  }
}

fragment TaskDefinitionData on Task {
  meanElapsedTime

  meta {
    title
    description
    URL
    userDefined
  }
}

fragment JobData on Job {
  id
  jobId
  startedTime
  state
}
`;function Pe(e){let t=new p(e.id);return{id:e.id,tokens:t,name:t.task,node:e,type:`task`,children:[]}}function Fe(e){let t=new p(e.id);return{id:e.id,name:t.job,tokens:t,node:e,type:`job`}}function $(e,t){e.children=[];for(let n of t.jobs)e.children.push(Fe(n))}var Ie=class extends a{constructor(e,t){super(),this.task=e,this.taskNode=t}onAdded(e,t,n){Object.assign(this.task,e.taskProxies[0]),Object.assign(this.taskNode,Pe(this.task)),$(this.taskNode,this.task)}onUpdated(e,t,n){e?.taskProxies&&Object.assign(this.task,e.taskProxies[0]),$(this.taskNode,this.task)}onPruned(e){}},Le={name:`InfoView`,mixins:[r],components:{InfoComponent:Me},props:{initialOptions:f},setup(e,{emit:n}){let{variables:r}=t();return{requestedTokens:d(`requestedTokens`,{props:e,emit:n}),panelExpansion:d(`panelExpansion`,{props:e,emit:n},[`metadata`]),variables:r}},data(){return{requestedCycle:void 0,requestedTask:void 0,task:{},taskNode:{}}},computed:{query(){return new u(Ne,{...this.variables,taskID:this.requestedTokens?.relativeID},`info-query-${this._uid}`,[new Ie(this.task,this.taskNode)],!0,!1)}},methods:{updatePanelExpansion(e){this.panelExpansion=e}}};function Re(e,t,n,r,i,a){let o=v(`InfoComponent`);return i.taskNode.id?(A(),b(o,{key:0,task:i.taskNode,panelExpansion:r.panelExpansion,"onUpdate:panelExpansion":a.updatePanelExpansion},null,8,[`task`,`panelExpansion`,`onUpdate:panelExpansion`])):x(``,!0)}var ze=F(Le,[[`render`,Re]]);export{ze as default};