import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./react-CmFeEs_D.js";import{t as i}from"./jsx-runtime-CGQs7z0l.js";import{r as a,t as o}from"./runtime-ChYC8qiC.js";import{n as s,t as c}from"./VisualEditorLayout-jRPXO4uK.js";import{S as l}from"./fixtures-DA2Te_Ah.js";import{a as u,d,f,g as p,h as m,l as h,m as g,r as _,u as v}from"./fixtures-D4_juJ5V.js";import{n as y,r as b,t as x}from"./decorators-BwHJpvlZ.js";function S(e){let t=e.blocks??d,[n,r]=(0,w.useState)(e.selectedIndex??0),[i,a]=(0,w.useState)(null),o=(0,w.useCallback)(e=>{r(e),a(null)},[]),s=(0,w.useCallback)(()=>{a(n)},[n]),l=(0,w.useCallback)(()=>{a(null),r(e=>Math.min(e+1,t.length-1))},[t.length]),u=(0,w.useCallback)(()=>{a(null)},[]);return(0,T.jsx)(c,{project:e.project??p,fileName:e.fileName??`messages.json`,blocks:t,selectedIndex:n,editingIndex:i,targetLocale:e.targetLocale??`fr-FR`,onNavigate:o,onStartEditing:s,onSave:l,onCancelEditing:u,onApprove:()=>r(e=>Math.min(e+1,t.length-1)),onReject:()=>{},memoryMatches:e.memoryMatches??[],termMatches:e.termMatches??[],onApplyMemory:e.onApplyMemory??(()=>{}),onInsertTerm:e.onInsertTerm??(()=>{}),presenceSlot:e.presenceSlot,checkIssues:e.checkIssues,fileCheckResults:e.fileCheckResults,checksLoading:e.checksLoading,onRunFileCheck:e.onRunFileCheck,history:e.history,onRevertHistory:e.onRevertHistory,notes:e.notes,onAddNote:e.onAddNote,onDeleteNote:e.onDeleteNote,onTermCreate:e.onTermCreate})}function C(){let e=u,[t,n]=(0,w.useState)(0),[r,i]=(0,w.useState)(null),a=(0,w.useCallback)(e=>{n(e),i(null)},[]),o=(0,w.useCallback)(()=>{i(t)},[t]),s=(0,w.useCallback)(()=>{i(null),n(t=>Math.min(t+1,e.length-1))},[e.length]),l=(0,w.useCallback)(()=>{i(null)},[]);return(0,T.jsx)(c,{project:p,fileName:`getting-started.md`,blocks:e,selectedIndex:t,editingIndex:r,targetLocale:`fr-FR`,onNavigate:a,onStartEditing:o,onSave:s,onCancelEditing:l,onApprove:()=>n(t=>Math.min(t+1,e.length-1)),onReject:()=>{},memoryMatches:[],termMatches:[],onApplyMemory:()=>{},onInsertTerm:()=>{}})}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{n(),a(),w=r(),s(),_(),y(),T=i(),t(),{fn:E}=__STORYBOOK_MODULE_TEST__,D={title:`Editor/Visual/VisualEditorLayout`,component:c,tags:[`autodocs`],decorators:[b,e=>(0,T.jsx)(`div`,{style:{width:`100vw`,height:`100vh`,overflow:`auto`},children:(0,T.jsx)(e,{})})],parameters:{layout:`fullscreen`},args:{project:p,fileName:`messages.json`,blocks:d,selectedIndex:0,editingIndex:null,targetLocale:`fr-FR`,onNavigate:E(),onStartEditing:E(),onSave:E(),onCancelEditing:E(),onApprove:E(),onReject:E(),memoryMatches:[],termMatches:[],onApplyMemory:E(),onInsertTerm:E()}},O={render:()=>(0,T.jsx)(S,{})},k={render:()=>(0,T.jsx)(S,{memoryMatches:m})},A={render:()=>(0,T.jsx)(S,{})},j={render:()=>(0,T.jsx)(S,{notes:v,onAddNote:E(),onDeleteNote:E(),onTermCreate:E()})},M={render:()=>(0,T.jsx)(S,{selectedIndex:1,memoryMatches:m,termMatches:l,checkIssues:f,fileCheckResults:g,onRunFileCheck:E(),history:h,onRevertHistory:E(),notes:v,onAddNote:E(),onDeleteNote:E(),onTermCreate:E(),presenceSlot:(0,T.jsxs)(`div`,{style:{display:`flex`,gap:4},children:[(0,T.jsx)(`div`,{style:{width:24,height:24,borderRadius:`50%`,background:`#6366f1`,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`#fff`,fontSize:11,fontWeight:600},children:o(`cwL7aEPy5bG`,`JD`)}),(0,T.jsx)(`div`,{style:{width:24,height:24,borderRadius:`50%`,background:`#f59e0b`,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`#fff`,fontSize:11,fontWeight:600},children:o(`7GVIjkhNc9s`,`MK`)})]})})},N={args:{selectedIndex:1}},P={args:{termMatches:l}},F={args:{checkIssues:f,fileCheckResults:g,onRunFileCheck:E()}},I={args:{history:h,onRevertHistory:E()}},L={render:()=>(0,T.jsx)(S,{})},R={decorators:[x(u),e=>(0,T.jsx)(`div`,{style:{width:`100vw`,height:`100vh`,overflow:`auto`},children:(0,T.jsx)(e,{})})],render:()=>(0,T.jsx)(C,{})},z=[`Default`,`WithMemoryMatches`,`ReviewMode`,`EnrichMode`,`FullFeatured`,`SecondBlockSelected`,`WithTermSidebar`,`WithCheckIssues`,`WithHistory`,`PreviewModes`,`Navigation`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveLayout />,
}`,...O.parameters?.docs?.source},description:{story:`Interactive layout — click blocks in the card list or preview to navigate,
Enter to start editing, Escape to cancel, switch modes via the toolbar.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveLayout memoryMatches={sampleMemoryMatches} />,
}`,...k.parameters?.docs?.source},description:{story:`Interactive layout with content-memory matches`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveLayout />,
}`,...A.parameters?.docs?.source},description:{story:`Interactive layout — reach review mode from the toolbar`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <InteractiveLayout
      notes={sampleBlockNotes}
      onAddNote={fn()}
      onDeleteNote={fn()}
      onTermCreate={fn()}
    />
  ),
}`,...j.parameters?.docs?.source},description:{story:`Enrich-mode inputs — notes and term creation; reach the mode from the toolbar`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => (
    <InteractiveLayout
      selectedIndex={1}
      memoryMatches={sampleMemoryMatches}
      termMatches={sampleTermMatches}
      checkIssues={sampleCheckIssues}
      fileCheckResults={sampleFileCheckResults}
      onRunFileCheck={fn()}
      history={sampleBlockHistory}
      onRevertHistory={fn()}
      notes={sampleBlockNotes}
      onAddNote={fn()}
      onDeleteNote={fn()}
      onTermCreate={fn()}
      presenceSlot={
        <div style={{ display: "flex", gap: 4 }}>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              background: "#6366f1",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            JD
          </div>
          <div
            style={{
              width: 24,
              height: 24,
              borderRadius: "50%",
              background: "#f59e0b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            MK
          </div>
        </div>
      }
    />
  ),
}`,...M.parameters?.docs?.source},description:{story:`Interactive layout with all panels: content memory, terms, findings, history, notes,
presence slot. Full editing flow is functional.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    selectedIndex: 1,
  },
}`,...N.parameters?.docs?.source},description:{story:`Static snapshot: second block selected`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    termMatches: sampleTermMatches,
  },
}`,...P.parameters?.docs?.source},description:{story:`Static snapshot: term sidebar visible`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    checkIssues: sampleCheckIssues,
    fileCheckResults: sampleFileCheckResults,
    onRunFileCheck: fn(),
  },
}`,...F.parameters?.docs?.source},description:{story:`Static snapshot: block findings and file findings`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    history: sampleBlockHistory,
    onRevertHistory: fn(),
  },
}`,...I.parameters?.docs?.source},description:{story:`Static snapshot: block history`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveLayout />,
}`,...L.parameters?.docs?.source},description:{story:`Interactive preview modes — target and pseudo are toolbar choices`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(navigationBlocks),
    (Story) => (
      <div style={{ width: "100vw", height: "100vh", overflow: "auto" }}>
        <Story />
      </div>
    ),
  ],
  render: () => <NavigationDemo />,
}`,...R.parameters?.docs?.source},description:{story:`Interactive navigation story — use keyboard shortcuts to move between blocks:
- **j / ArrowDown** — next block
- **k / ArrowUp** — previous block
- **Enter** — start editing
- **Escape** — cancel editing
- **n / N** — next / previous untranslated block

Click blocks in the preview to jump directly.`,...R.parameters?.docs?.description}}}})))()}B();export{O as Default,j as EnrichMode,M as FullFeatured,R as Navigation,L as PreviewModes,A as ReviewMode,N as SecondBlockSelected,F as WithCheckIssues,I as WithHistory,k as WithMemoryMatches,P as WithTermSidebar,z as __namedExportsOrder,D as default};