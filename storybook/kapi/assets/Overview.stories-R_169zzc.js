import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bd as t,Bo as n,Yl as r,Zl as i,od as a,s as o,zd as s}from"./iframe-C8KGkT49.js";import{r as c,s as l,v as u,y as d}from"./screens-Ok80v3oy.js";import{B as f,F as p,I as m,L as h,N as g,R as _,k as v,p as y,t as b,z as x}from"./fixtures-DRk44lB-.js";var S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{s(),i(),o(),d(),l(),b(),S=a(),t(),{fn:C}=__STORYBOOK_MODULE_TEST__,w={title:`Project screens/Overview`,component:u,tags:[`autodocs`],args:{projectName:`Fernwell`,summary:_,onRun:C(),navigate:C(),onPreviewFile:C(),addFiles:S.jsx(n,{size:`sm`,variant:`outline`,children:r(`4d38P50g48h`,`Add files`)})},parameters:{docs:{description:{component:`The Overview, the page a project opens on: the files, what applies to them, and
four counts. A suggestion's Decide opens Decide on that row; a file's Open
opens the file in the Reader.`}},layout:`fullscreen`}},T={},E={args:{summary:f}},D={args:{summary:h}},O={args:{projectName:`Untitled`,summary:m}},k={args:{summary:p}},A={args:{summary:x}},j={args:{running:!0}},M={args:{summary:{..._,steps:[{id:`decide`,done:!1,count:_.awaiting},{id:`check`,done:!0},{id:`fix`,done:!1,count:2},{id:`connect`,done:!0},{id:`share`,done:!1}]},onStepsGuide:C(),onDismissSteps:C()}},N={overviewSummary:async()=>_,readerFile:async()=>v,decideView:async()=>y,passage:g},P={render:()=>S.jsx(c,{port:N,projectName:`Fernwell`,navigate:C(),canNavigate:e=>e.kind===`reader`})},F=[`SuggestionsPending`,`SuggestionsOnly`,`PartlyRead`,`Empty`,`AllKept`,`NotCheckedYet`,`Checking`,`FirstSteps`,`ReadOnly`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_SUGGESTED_ONLY } }`,...E.parameters?.docs?.source},description:{story:`Suggestions and no disagreement: the Decide button carries the count alone.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_PARTLY_READ } }`,...D.parameters?.docs?.source},description:{story:`kapi read fewer files than the project has, so the line under the title names how many.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ args: { projectName: "Untitled", summary: MAP_EMPTY } }`,...O.parameters?.docs?.source},description:{story:`A new project whose collections match no file yet.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_ALL_KEPT } }`,...k.parameters?.docs?.source},description:{story:`Every suggestion kept: the rules hold and no file has a finding.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_SOURCE_ONLY_UNCHECKED } }`,...A.parameters?.docs?.source},description:{story:`A source-only project not checked yet.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { running: true } }`,...j.parameters?.docs?.source},description:{story:`A checks run over the whole project in progress.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source},description:{story:`A first project: its steps, with what each has left, above the suggestions.`,...M.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => (
    <OverviewScreen
      port={READ_ONLY}
      projectName="Fernwell"
      navigate={fn()}
      canNavigate={(target) => target.kind === "reader"}
    />
  ),
}`,...P.parameters?.docs?.source},description:{story:`A read-only preview: drawn through a port with no actions, opening only the Reader.`,...P.parameters?.docs?.description}}}})))()}I();export{k as AllKept,j as Checking,O as Empty,M as FirstSteps,A as NotCheckedYet,D as PartlyRead,P as ReadOnly,E as SuggestionsOnly,T as SuggestionsPending,F as __namedExportsOrder,w as default};