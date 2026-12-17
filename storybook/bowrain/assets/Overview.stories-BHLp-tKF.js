import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{t as i}from"./src-DXO4Ab7-.js";import{r as a,t as o}from"./runtime-ChYC8qiC.js";import{a as s,f as c,p as l,r as u}from"./screens-Bf27Dc_O.js";import{t as d}from"./button-rKcaXZHJ.js";import{C as f,S as p,_ as m,b as h,c as g,t as _,w as v,x as y,y as b}from"./fixtures-BbnvNEC7.js";var x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),a(),i(),l(),s(),_(),x=r(),t(),{fn:S}=__STORYBOOK_MODULE_TEST__,C={title:`Project screens/Overview`,component:c,tags:[`autodocs`],args:{projectName:`Fernwell`,summary:p,onRun:S(),navigate:S(),onPreviewFile:S(),addFiles:(0,x.jsx)(d,{size:`sm`,variant:`outline`,children:o(`4d38P50g48h`,`Add files`)})},parameters:{docs:{description:{component:`The Overview, the page a project opens on: the files, what applies to them, and
four counts. A suggestion's Decide opens Decide on that row; a file's Open
opens the file in the Reader.`}},layout:`fullscreen`}},w={},T={args:{summary:v}},E={args:{summary:y}},D={args:{projectName:`Untitled`,summary:h}},O={args:{summary:b}},k={args:{summary:f}},A={args:{running:!0}},j={args:{summary:{...p,steps:[{id:`decide`,done:!1,count:p.awaiting},{id:`check`,done:!0},{id:`fix`,done:!1,count:2},{id:`connect`,done:!0},{id:`share`,done:!1}]},onStepsGuide:S(),onDismissSteps:S()}},M={overviewSummary:async()=>p,readerFile:async()=>m,decideView:async()=>g},N={render:()=>(0,x.jsx)(u,{port:M,projectName:`Fernwell`,navigate:S(),canNavigate:e=>e.kind===`reader`})},P=[`SuggestionsPending`,`SuggestionsOnly`,`PartlyRead`,`Empty`,`AllKept`,`NotCheckedYet`,`Checking`,`FirstSteps`,`ReadOnly`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_SUGGESTED_ONLY } }`,...T.parameters?.docs?.source},description:{story:`Suggestions and no disagreement: the Decide button carries the count alone.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_PARTLY_READ } }`,...E.parameters?.docs?.source},description:{story:`kapi read fewer files than the project has, so the line under the title names how many.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ args: { projectName: "Untitled", summary: MAP_EMPTY } }`,...D.parameters?.docs?.source},description:{story:`A new project whose collections match no file yet.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_ALL_KEPT } }`,...O.parameters?.docs?.source},description:{story:`Every suggestion kept: the rules hold and no file has a finding.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_SOURCE_ONLY_UNCHECKED } }`,...k.parameters?.docs?.source},description:{story:`A source-only project not checked yet.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { running: true } }`,...A.parameters?.docs?.source},description:{story:`A checks run over the whole project in progress.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
    onStepsGuide: fn(),
    onDismissSteps: fn(),
  },
}`,...j.parameters?.docs?.source},description:{story:`A first project: its steps, with what each has left, above the suggestions.`,...j.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => (
    <OverviewScreen
      port={READ_ONLY}
      projectName="Fernwell"
      navigate={fn()}
      canNavigate={(target) => target.kind === "reader"}
    />
  ),
}`,...N.parameters?.docs?.source},description:{story:`A read-only preview: drawn through a port with no actions, opening only the Reader.`,...N.parameters?.docs?.description}}}})))()}F();export{O as AllKept,A as Checking,D as Empty,j as FirstSteps,k as NotCheckedYet,E as PartlyRead,N as ReadOnly,T as SuggestionsOnly,w as SuggestionsPending,P as __namedExportsOrder,C as default};