import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{a as i,h as a,m as o,n as s}from"./screens-BfAPEokI.js";import{D as c,F as l,I as u,L as d,N as f,P as p,R as m,j as h,p as g,t as _}from"./fixtures-9AqCJFnJ.js";var v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),a(),i(),_(),v=r(),t(),{fn:y}=__STORYBOOK_MODULE_TEST__,b={title:`Project screens/Overview`,component:o,tags:[`autodocs`],args:{projectName:`Fernwell`,summary:u,navigate:y()},parameters:{docs:{description:{component:`The Overview of a project as a preview shows it: four counts, the suggestions
and the files. A suggestion opens its question; a file opens as a document.`}},layout:`fullscreen`}},x={},S={args:{summary:m}},C={args:{summary:l}},w={args:{projectName:`Untitled`,summary:p}},T={args:{summary:f}},E={args:{summary:d}},D={args:{summary:{...u,steps:[{id:`decide`,done:!1,count:u.awaiting},{id:`check`,done:!0},{id:`fix`,done:!1,count:2},{id:`connect`,done:!0},{id:`share`,done:!1}]}}},O={overviewSummary:async()=>u,readerFile:async()=>c,decideView:async()=>g,passage:h},k={render:()=>v.jsx(s,{port:O,projectName:`Fernwell`,navigate:y(),canNavigate:e=>e.kind===`reader`})},A=[`SuggestionsPending`,`SuggestionsOnly`,`PartlyRead`,`Empty`,`AllKept`,`NotCheckedYet`,`FirstSteps`,`ReadOnly`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_SUGGESTED_ONLY } }`,...S.parameters?.docs?.source},description:{story:`Suggestions and no disagreement: the Decide button carries the count alone.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_PARTLY_READ } }`,...C.parameters?.docs?.source},description:{story:`kapi read fewer files than the project has, so the line under the title names how many.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { projectName: "Untitled", summary: MAP_EMPTY } }`,...w.parameters?.docs?.source},description:{story:`A new project whose collections match no file yet.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_ALL_KEPT } }`,...T.parameters?.docs?.source},description:{story:`Every suggestion kept: the rules hold and no file has a finding.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_SOURCE_ONLY_UNCHECKED } }`,...E.parameters?.docs?.source},description:{story:`A source-only project not checked yet.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    summary: {
      ...MAP_PENDING,
      steps: [
        { id: "decide", done: false, count: MAP_PENDING.awaiting },
        { id: "check", done: true },
        { id: "fix", done: false, count: 2 },
        { id: "connect", done: true },
        { id: "share", done: false },
      ],
    },
  },
}`,...D.parameters?.docs?.source},description:{story:`A first project: its steps, with what each has left, above the suggestions.`,...D.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <OverviewScreen
      port={READ_ONLY}
      projectName="Fernwell"
      navigate={fn()}
      canNavigate={(target) => target.kind === "reader"}
    />
  ),
}`,...k.parameters?.docs?.source},description:{story:`A read-only preview: drawn through a port with no actions, opening only a document.`,...k.parameters?.docs?.description}}}})))()}j();export{T as AllKept,w as Empty,D as FirstSteps,E as NotCheckedYet,C as PartlyRead,k as ReadOnly,S as SuggestionsOnly,x as SuggestionsPending,A as __namedExportsOrder,b as default};