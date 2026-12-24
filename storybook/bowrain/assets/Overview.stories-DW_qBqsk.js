import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{t as i}from"./src-D6qZI0sr.js";import{r as a,t as o}from"./runtime-DV-aikmF.js";import{t as s}from"./button-DbB3gZmL.js";import{a as c,g as l,h as u,n as d}from"./screens-MU2eIdF0.js";import{A as f,D as p,E as m,M as h,O as g,S as _,c as v,j as y,k as b,t as x}from"./fixtures-DkTCh9W3.js";var S,C,w,T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{n(),a(),i(),l(),c(),x(),S=r(),t(),{fn:C}=__STORYBOOK_MODULE_TEST__,w={title:`Project screens/Overview`,component:u,tags:[`autodocs`],args:{projectName:`Fernwell`,summary:f,onRun:C(),navigate:C(),onPreviewFile:C(),addFiles:S.jsx(s,{size:`sm`,variant:`outline`,children:o(`4d38P50g48h`,`Add files`)})},parameters:{docs:{description:{component:`The Overview, the page a project opens on: the files, what applies to them, and
four counts. A suggestion's Decide opens Decide on that row; a file's Open
opens the file in the Reader.`}},layout:`fullscreen`}},T={},E={args:{summary:h}},D={args:{summary:b}},O={args:{projectName:`Untitled`,summary:g}},k={args:{summary:p}},A={args:{summary:y}},j={args:{running:!0}},M={args:{summary:{...f,steps:[{id:`decide`,done:!1,count:f.awaiting},{id:`check`,done:!0},{id:`fix`,done:!1,count:2},{id:`connect`,done:!0},{id:`share`,done:!1}]},onStepsGuide:C(),onDismissSteps:C()}},N={overviewSummary:async()=>f,readerFile:async()=>_,decideView:async()=>v,passage:m},P={render:()=>S.jsx(d,{port:N,projectName:`Fernwell`,navigate:C(),canNavigate:e=>e.kind===`reader`})},F=[`SuggestionsPending`,`SuggestionsOnly`,`PartlyRead`,`Empty`,`AllKept`,`NotCheckedYet`,`Checking`,`FirstSteps`,`ReadOnly`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_SUGGESTED_ONLY } }`,...E.parameters?.docs?.source},description:{story:`Suggestions and no disagreement: the Decide button carries the count alone.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_PARTLY_READ } }`,...D.parameters?.docs?.source},description:{story:`kapi read fewer files than the project has, so the line under the title names how many.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ args: { projectName: "Untitled", summary: MAP_EMPTY } }`,...O.parameters?.docs?.source},description:{story:`A new project whose collections match no file yet.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_ALL_KEPT } }`,...k.parameters?.docs?.source},description:{story:`Every suggestion kept: the rules hold and no file has a finding.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { summary: MAP_SOURCE_ONLY_UNCHECKED } }`,...A.parameters?.docs?.source},description:{story:`A source-only project not checked yet.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { running: true } }`,...j.parameters?.docs?.source},description:{story:`A checks run over the whole project in progress.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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