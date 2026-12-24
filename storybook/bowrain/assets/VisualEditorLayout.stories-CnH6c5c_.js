import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./react-D_lY8FQD.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{r as a,t as o}from"./runtime-DV-aikmF.js";import{n as s,t as c}from"./VisualEditorLayout-wax-DGHG.js";import{n as l,r as u,t as d}from"./decorators-3amaKuzJ.js";import{S as f}from"./fixtures-EJXTXzcz.js";import{c as p,d as m,f as h,i as g,l as _,m as v,p as y,r as b,u as x}from"./fixtures-B2_P7K4i.js";function S(e){let t=e.blocks??x,[n,r]=w.useState(e.selectedIndex??0),[i,a]=w.useState(null),o=w.useCallback(e=>{r(e),a(null)},[]),s=w.useCallback(()=>{a(n)},[n]),l=w.useCallback(()=>{a(null),r(e=>Math.min(e+1,t.length-1))},[t.length]),u=w.useCallback(()=>{a(null)},[]);return T.jsx(c,{project:e.project??v,fileName:e.fileName??`messages.json`,blocks:t,selectedIndex:n,editingIndex:i,targetLocale:e.targetLocale??`fr-FR`,onNavigate:o,onStartEditing:s,onSave:l,onCancelEditing:u,onApprove:()=>r(e=>Math.min(e+1,t.length-1)),onReject:()=>{},memoryMatches:e.memoryMatches??[],termMatches:e.termMatches??[],onApplyMemory:e.onApplyMemory??(()=>{}),onInsertTerm:e.onInsertTerm??(()=>{}),presenceSlot:e.presenceSlot,checkIssues:e.checkIssues,fileCheckResults:e.fileCheckResults,checksLoading:e.checksLoading,onRunFileCheck:e.onRunFileCheck,history:e.history,onRevertHistory:e.onRevertHistory,notes:e.notes,onAddNote:e.onAddNote,onDeleteNote:e.onDeleteNote,onTermCreate:e.onTermCreate})}function C(){let e=g,[t,n]=w.useState(0),[r,i]=w.useState(null),a=w.useCallback(e=>{n(e),i(null)},[]),o=w.useCallback(()=>{i(t)},[t]),s=w.useCallback(()=>{i(null),n(t=>Math.min(t+1,e.length-1))},[e.length]),l=w.useCallback(()=>{i(null)},[]);return T.jsx(c,{project:v,fileName:`getting-started.md`,blocks:e,selectedIndex:t,editingIndex:r,targetLocale:`fr-FR`,onNavigate:a,onStartEditing:o,onSave:s,onCancelEditing:l,onApprove:()=>n(t=>Math.min(t+1,e.length-1)),onReject:()=>{},memoryMatches:[],termMatches:[],onApplyMemory:()=>{},onInsertTerm:()=>{}})}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{n(),a(),w=r(),s(),b(),l(),T=i(),t(),{fn:E}=__STORYBOOK_MODULE_TEST__,D={title:`Editor/Visual/VisualEditorLayout`,component:c,tags:[`autodocs`],decorators:[u,e=>T.jsx(`div`,{style:{width:`100vw`,height:`100vh`,overflow:`auto`},children:T.jsx(e,{})})],parameters:{layout:`fullscreen`},args:{project:v,fileName:`messages.json`,blocks:x,selectedIndex:0,editingIndex:null,targetLocale:`fr-FR`,onNavigate:E(),onStartEditing:E(),onSave:E(),onCancelEditing:E(),onApprove:E(),onReject:E(),memoryMatches:[],termMatches:[],onApplyMemory:E(),onInsertTerm:E()}},O={render:()=>T.jsx(S,{})},k={render:()=>T.jsx(S,{memoryMatches:y})},A={render:()=>T.jsx(S,{})},j={render:()=>T.jsx(S,{notes:_,onAddNote:E(),onDeleteNote:E(),onTermCreate:E()})},M={render:()=>T.jsx(S,{selectedIndex:1,memoryMatches:y,termMatches:f,checkIssues:m,fileCheckResults:h,onRunFileCheck:E(),history:p,onRevertHistory:E(),notes:_,onAddNote:E(),onDeleteNote:E(),onTermCreate:E(),presenceSlot:T.jsxs(`div`,{style:{display:`flex`,gap:4},children:[T.jsx(`div`,{style:{width:24,height:24,borderRadius:`50%`,background:`#6366f1`,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`#fff`,fontSize:11,fontWeight:600},children:o(`cwL7aEPy5bG`,`JD`)}),T.jsx(`div`,{style:{width:24,height:24,borderRadius:`50%`,background:`#f59e0b`,display:`flex`,alignItems:`center`,justifyContent:`center`,color:`#fff`,fontSize:11,fontWeight:600},children:o(`7GVIjkhNc9s`,`MK`)})]})})},N={args:{selectedIndex:1}},P={args:{termMatches:f}},F={args:{checkIssues:m,fileCheckResults:h,onRunFileCheck:E()}},I={args:{history:p,onRevertHistory:E()}},L={render:()=>T.jsx(S,{})},R={decorators:[d(g),e=>T.jsx(`div`,{style:{width:`100vw`,height:`100vh`,overflow:`auto`},children:T.jsx(e,{})})],render:()=>T.jsx(C,{})},z=[`Default`,`WithMemoryMatches`,`ReviewMode`,`EnrichMode`,`FullFeatured`,`SecondBlockSelected`,`WithTermSidebar`,`WithCheckIssues`,`WithHistory`,`PreviewModes`,`Navigation`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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