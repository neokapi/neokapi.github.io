import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./react-CmFeEs_D.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{n as a,t as o}from"./VisualEditorCard-Bo9NB1Wj.js";import{S as s}from"./fixtures-D3H89cpR.js";import{d as c,f as l,g as u,h as d,l as f,r as p,u as m}from"./fixtures-D-RHRfdb.js";function h(e){let[t,n]=(0,g.useState)(!1),[r,i]=(0,g.useState)(e.editorMode??`translate`),a=e.block??y;return(0,_.jsx)(o,{block:a,blockIndex:e.blockIndex??1,totalBlocks:e.totalBlocks??c.length,targetLocale:e.targetLocale??`fr-FR`,editorMode:r,onEditorModeChange:i,isEditing:t,onStartEditing:()=>n(!0),onSave:()=>n(!1),onCancel:()=>n(!1),onApprove:()=>n(!1),onReject:()=>{},memoryMatches:e.memoryMatches??[],termMatches:e.termMatches??[],onApplyMemory:e.onApplyMemory??(()=>{}),onInsertTerm:e.onInsertTerm??(()=>{}),project:e.project??u,referenceLocales:e.referenceLocales,checkIssues:e.checkIssues,history:e.history,onRevertHistory:e.onRevertHistory,notes:e.notes,onAddNote:e.onAddNote,onDeleteNote:e.onDeleteNote,onTermCreate:e.onTermCreate})}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),g=r(),a(),p(),_=i(),t(),{fn:v}=__STORYBOOK_MODULE_TEST__,y=c[1],b={title:`Editor/Visual/VisualEditorCard`,component:o,tags:[`autodocs`],decorators:[e=>(0,_.jsx)(`div`,{style:{maxWidth:700,padding:24},children:(0,_.jsx)(e,{})})],args:{block:y,blockIndex:1,totalBlocks:c.length,targetLocale:`fr-FR`,editorMode:`translate`,onEditorModeChange:v(),isEditing:!1,onStartEditing:v(),onSave:v(),onCancel:v(),onApprove:v(),onReject:v(),memoryMatches:[],termMatches:[],onApplyMemory:v(),onInsertTerm:v(),project:u}},x={render:()=>(0,_.jsx)(h,{})},S={render:()=>(0,_.jsx)(h,{memoryMatches:d})},C={render:()=>(0,_.jsx)(h,{editorMode:`enrich`,notes:m,onAddNote:v(),onDeleteNote:v(),onTermCreate:v()})},w={render:()=>(0,_.jsx)(h,{editorMode:`review`,block:c[0],blockIndex:0})},T={render:()=>(0,_.jsx)(h,{block:c[0],blockIndex:0,memoryMatches:d,termMatches:s,checkIssues:l,history:f,onRevertHistory:v(),referenceLocales:[`de-DE`],notes:m,onAddNote:v(),onDeleteNote:v(),onTermCreate:v()})},E={args:{isEditing:!0}},D={args:{checkIssues:l}},O={args:{history:f,onRevertHistory:v()}},k={args:{referenceLocales:[`de-DE`],block:c[0],blockIndex:0}},A={args:{block:c[2],blockIndex:2}},j={args:{block:{...c[0],properties:{"translation-status":`reviewed`}},blockIndex:0}},M={render:()=>(0,_.jsx)(`div`,{className:`space-y-4`,children:[`not-started`,`draft`,`translated`,`established`].map((e,t)=>(0,_.jsx)(o,{block:{...c[0],id:`blk-${e}`,properties:{},targets:e===`not-started`?{"fr-FR":{text:``,status:``}}:{"fr-FR":{text:`Bienvenue sur Neokapi`,status:e}}},blockIndex:t,totalBlocks:5,targetLocale:`fr-FR`,editorMode:`translate`,onEditorModeChange:v(),isEditing:!1,onStartEditing:v(),onSave:v(),onCancel:v(),onApprove:v(),onReject:v(),memoryMatches:[],termMatches:[],onApplyMemory:v(),onInsertTerm:v(),project:u},e))})},N=[`Interactive`,`WithMemoryMatches`,`EnrichMode`,`ReviewMode`,`FullFeatured`,`TranslateModeEditing`,`WithCheckIssues`,`WithHistory`,`WithReferenceLocales`,`NotStartedBlock`,`ReviewedBlock`,`StatusLadder`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveCard />,
}`,...x.parameters?.docs?.source},description:{story:`Interactive card — click the target area to start editing, type text,
press Enter or click Save to confirm, Escape to cancel.
Use the mode switcher to toggle between translate / review / enrich.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveCard memoryMatches={sampleMemoryMatches} />,
}`,...S.parameters?.docs?.source},description:{story:`Interactive card with content-memory matches panel visible`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <InteractiveCard
      editorMode="enrich"
      notes={sampleBlockNotes}
      onAddNote={fn()}
      onDeleteNote={fn()}
      onTermCreate={fn()}
    />
  ),
}`,...C.parameters?.docs?.source},description:{story:`Interactive card in enrich mode with notes`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveCard editorMode="review" block={sampleBlocks[0]} blockIndex={0} />,
}`,...w.parameters?.docs?.source},description:{story:`Interactive card in review mode — approve/reject are functional`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => (
    <InteractiveCard
      block={sampleBlocks[0]}
      blockIndex={0}
      memoryMatches={sampleMemoryMatches}
      termMatches={sampleTermMatches}
      checkIssues={sampleCheckIssues}
      history={sampleBlockHistory}
      onRevertHistory={fn()}
      referenceLocales={["de-DE"]}
      notes={sampleBlockNotes}
      onAddNote={fn()}
      onDeleteNote={fn()}
      onTermCreate={fn()}
    />
  ),
}`,...T.parameters?.docs?.source},description:{story:`Interactive card with all panels: content memory, findings, history, terms, ref locales.
Full editing flow is functional.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    isEditing: true,
  },
}`,...E.parameters?.docs?.source},description:{story:`Static snapshot: translate mode with editing active`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    checkIssues: sampleCheckIssues,
  },
}`,...D.parameters?.docs?.source},description:{story:`Static snapshot: finding badge display`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    history: sampleBlockHistory,
    onRevertHistory: fn(),
  },
}`,...O.parameters?.docs?.source},description:{story:`Static snapshot: block history entries`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    referenceLocales: ["de-DE"],
    block: sampleBlocks[0], // has de-DE target
    blockIndex: 0,
  },
}`,...k.parameters?.docs?.source},description:{story:`Static snapshot: reference locales display`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    block: sampleBlocks[2], // empty targets
    blockIndex: 2,
  },
}`,...A.parameters?.docs?.source},description:{story:`Static snapshot: not-started block (no target text)`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    block: {
      ...sampleBlocks[0],
      properties: { "translation-status": "reviewed" },
    },
    blockIndex: 0,
  },
}`,...j.parameters?.docs?.source},description:{story:`Static snapshot: reviewed block status`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="space-y-4">
      {(["not-started", "draft", "translated", "established"] as const).map((status, i) => (
        <VisualEditorCard
          key={status}
          block={{
            ...sampleBlocks[0],
            id: \`blk-\${status}\`,
            properties: {},
            targets:
              status === "not-started"
                ? { "fr-FR": { text: "", status: "" } }
                : { "fr-FR": { text: "Bienvenue sur Neokapi", status } },
          }}
          blockIndex={i}
          totalBlocks={5}
          targetLocale="fr-FR"
          editorMode="translate"
          onEditorModeChange={fn()}
          isEditing={false}
          onStartEditing={fn()}
          onSave={fn()}
          onCancel={fn()}
          onApprove={fn()}
          onReject={fn()}
          memoryMatches={[]}
          termMatches={[]}
          onApplyMemory={fn()}
          onInsertTerm={fn()}
          project={sampleProject}
        />
      ))}
    </div>
  ),
}`,...M.parameters?.docs?.source},description:{story:"One card per rung of the shared content ladder, badged by `StatusBadge`\nrather than by a colour map of the platform's own, plus the `not-started`\nbucket a locale with no target text falls in.",...M.parameters?.docs?.description}}}})))()}P();export{C as EnrichMode,T as FullFeatured,x as Interactive,A as NotStartedBlock,w as ReviewMode,j as ReviewedBlock,M as StatusLadder,E as TranslateModeEditing,D as WithCheckIssues,O as WithHistory,S as WithMemoryMatches,k as WithReferenceLocales,N as __namedExportsOrder,b as default};