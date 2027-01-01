import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BJFAgf8r.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{t as i}from"./ApiContext-LHvtbNsw.js";import{t as a}from"./src-BAXxQYgu.js";import{n as o}from"./errors-DnQwCzXz.js";import{c as s,i as c,n as l,o as u,r as d,s as f,t as p}from"./ProjectFlowsEditor-CEOGG7Gv.js";function m(e={}){let t=(e.flows??x).map(e=>structuredClone(e)),n=e.tools??h,r=e.schemas??g,i=e.providers??_,a=0,s=0,c=()=>e.delay?new Promise(t=>setTimeout(t,e.delay)):Promise.resolve(),l=()=>{if(e.writeError)throw e.writeError},u=e=>{let n=t.find(t=>t.id===e);if(!n)throw Error(`flow ${e} not found`);return structuredClone(n)};return{api:{listTools:async()=>(await c(),n),getToolSchema:async e=>(await c(),structuredClone(r[e]??null)),listProviderConfigs:async()=>(await c(),i.map(e=>({...e}))),listFlowDefinitions:async()=>(await c(),t.map(e=>structuredClone(e))),getFlowDefinition:async(e,t,n)=>(await c(),u(n)),createFlowDefinition:async(e,n,r)=>{await c(),l();let i={...structuredClone(r),id:r.id||`flow-${++a}`,source:`project`,created_at:`2026-09-03T10:00:00Z`,modified_at:`2026-09-03T10:00:00Z`,revision:`r${++s}`};return t.push(i),structuredClone(i)},updateFlowDefinition:async(e,n,r,i)=>{await c(),l();let a=t.findIndex(e=>e.id===r);if(a<0)throw Error(`flow ${r} not found`);if(!i.revision)throw Error(`a save needs the revision it was based on`);if(i.revision!==t[a].revision)throw new o(structuredClone(t[a]));return t[a]={...structuredClone(i),id:r,source:`project`,created_at:t[a].created_at,modified_at:`2026-09-03T10:05:00Z`,revision:`r${++s}`},structuredClone(t[a])},deleteFlowDefinition:async(e,n,r)=>{await c(),l();let i=t.findIndex(e=>e.id===r);if(i<0)throw Error(`flow ${r} not found`);t.splice(i,1)}},flows:t}}var h,g,_,v,y,b,x;function S(){return(S=e((()=>{a(),h=[{name:`recycle`,display_name:`Recycle`,description:`Reuse approved wording from the content memory.`,category:`leverage`},{name:`translate`,display_name:`Translate`,description:`Translate with an AI provider.`,category:`translate`},{name:`qa`,display_name:`Quality Check`,description:`Check the result against the rules.`,category:`validate`},{name:`term-check`,display_name:`Term check`,description:`Check the wording against the terms store.`,category:`validate`},{name:`pseudo-translate`,display_name:`Pseudo Translate`,description:`Generate pseudo-translations for testing.`,category:`translate`}],g={translate:{title:`Translate`,type:`object`,properties:{credential:{type:`string`,title:`Credential`,description:`The provider configuration to translate with`,"ui:widget":`credential-picker`},skip_matched:{type:`boolean`,title:`Skip matched`,description:`Leave the blocks the content memory already filled`,default:!1}}},"term-check":{title:`Terminology Check`,type:`object`,properties:{caseSensitive:{type:`boolean`,title:`Case Sensitive`,description:`Whether term matching is case-sensitive`,default:!1}}},"pseudo-translate":{title:`Pseudo Translate`,type:`object`,properties:{expansion_percent:{type:`integer`,title:`Expansion Percent`,description:`Extra padding percentage added to simulate translation expansion`,default:0,minimum:0},prefix:{type:`string`,title:`Prefix`,description:`Characters prepended before each translated block`,default:`▒ `},suffix:{type:`string`,title:`Suffix`,description:`Characters appended after each translated block`,default:` ▒`}}}},_=[{id:`prov-1`,name:`claude`,provider_type:`anthropic`,model:`claude-sonnet-4-6`,base_url:``},{id:`prov-2`,name:`local-llama`,provider_type:`ollama`,model:`llama3.1`,base_url:`http://localhost:11434`}],v={id:`translate`,name:`Translate`,description:`Translate with guardrails: content memory reuse, then AI translate, then checks`,source:`built-in`,nodes:[{id:`recycle`,type:`tool`,name:`recycle`,label:`Memory Reuse`,position:{x:0,y:100}},{id:`translate`,type:`tool`,name:`translate`,label:`Translate`,config:{skip_matched:!0},position:{x:250,y:100}},{id:`qa`,type:`tool`,name:`qa`,label:`Quality Check`,position:{x:500,y:100}}],edges:[{id:`e-recycle-translate`,source:`recycle`,target:`translate`},{id:`e-translate-qa`,source:`translate`,target:`qa`}]},y={id:`pseudo-translate`,name:`Pseudo Translate`,description:`Generate pseudo-translations for testing`,source:`built-in`,nodes:[{id:`pseudo-translate`,type:`tool`,name:`pseudo-translate`,label:`Pseudo Translate`,position:{x:0,y:100}}],edges:[]},b={id:`flow-review`,name:`Translate and review`,description:`Translate, then run both checks at once`,source:`project`,nodes:[{id:`tool-0`,type:`tool`,name:`translate`,position:{x:200,y:0}},{id:`tool-1`,type:`tool`,name:`qa`,position:{x:60,y:260}},{id:`tool-2`,type:`tool`,name:`term-check`,position:{x:340,y:260}}],edges:[{id:`e-tool-0-tool-1`,source:`tool-0`,target:`tool-1`},{id:`e-tool-0-tool-2`,source:`tool-0`,target:`tool-2`}],created_at:`2026-09-01T09:00:00Z`,modified_at:`2026-09-02T14:30:00Z`,revision:`r-review`},x=[v,y,b]})))()}function C(e){let{api:t}=m(e);return T.jsx(i,{adapter:t,children:T.jsx(`div`,{className:`mx-auto w-full max-w-7xl p-6`,children:T.jsx(p,{workspaceSlug:`acme`,projectId:`p-1`})})})}function w(e){return T.jsx(`div`,{className:`mx-auto w-full max-w-7xl p-6`,children:T.jsx(d,{...e})})}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{n(),a(),l(),c(),f(),S(),T=r(),t(),{fn:E}=__STORYBOOK_MODULE_TEST__,D={title:`Pages/ProjectFlows`,component:C,tags:[`autodocs`],parameters:{layout:`fullscreen`,docs:{description:{component:`A project's flows: built-in flows merged with the project's own, each an outcome-first card, and one flow open in the shared linear step editor. Edits save on their own after a short pause.`}}}},O={args:{}},k={args:{},globals:{theme:`dark`}},A={args:{flows:[]}},j={args:{delay:36e5}},M={tools:s(h),onBack:E(),onChange:E(),onRename:E(),onCopy:E(),onDelete:E()},N={render:e=>T.jsx(w,{...e}),args:{...M,flow:b,spec:u(b),readOnly:!1,saveState:`saved`}},P={...N,globals:{theme:`dark`}},F={...N,args:{...N.args,defaultView:`diagram`}},I={...F,globals:{theme:`dark`}},L={...N,args:{...N.args,saveState:`unsaved`}},R={...N,args:{...N.args,saveState:`error`,saveError:Error(`403 Forbidden: manage_automation is required to edit flows`)}},z={credentials:()=>_.map(e=>({value:e.name,label:`${e.name} (${e.model})`}))},B={...N,args:{...N.args,onGetSchema:e=>g[e]??null,host:z},play:async({canvas:e,userEvent:t})=>{let[n]=await e.findAllByLabelText(`Options`);await t.click(n)}},V={...B,globals:{theme:`dark`}},H={...N,args:{...M,flow:v,spec:u(v),readOnly:!0,saveState:`saved`}},U={...N,args:{...M,flow:{id:`flow-new`,name:`Publish check`,description:``,source:`project`,nodes:[],edges:[]},spec:{steps:[]},readOnly:!1,saveState:`saved`}},W=[`List`,`ListDark`,`Empty`,`Loading`,`Editor`,`EditorDark`,`EditorDiagram`,`EditorDiagramDark`,`EditorUnsaved`,`EditorSaveFailed`,`EditorOptions`,`EditorOptionsDark`,`EditorReadOnly`,`EditorEmpty`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ args: {} }`,...O.parameters?.docs?.source},description:{story:`The list: two built-in flows and a project flow whose saved graph holds a parallel group.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ args: {}, globals: { theme: "dark" } }`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { flows: [] } }`,...A.parameters?.docs?.source},description:{story:`A project with no flows at all.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { delay: 60 * 60 * 1000 } }`,...j.parameters?.docs?.source},description:{story:`The list while the definitions load.`,...j.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: (args) => <Pane {...args} />,
  args: {
    ...paneArgs,
    flow: projectReview,
    spec: definitionToSpec(projectReview),
    readOnly: false,
    saveState: "saved",
  },
}`,...N.parameters?.docs?.source},description:{story:`A project flow open for editing. Its saved graph holds a parallel group,
which the runtime refuses (steps run in order), so the group shows that
refusal and "List as ordered steps".`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...Editor,
  globals: { theme: "dark" },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...Editor,
  args: { ...Editor.args, defaultView: "diagram" },
}`,...F.parameters?.docs?.source},description:{story:`The same flow as its read-only diagram, the parallel group drawn invalid.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...EditorDiagram,
  globals: { theme: "dark" },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...Editor,
  args: { ...Editor.args, saveState: "unsaved" },
}`,...L.parameters?.docs?.source},description:{story:`The same flow with an edit resting before its save.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...Editor,
  args: {
    ...Editor.args,
    saveState: "error",
    saveError: new Error("403 Forbidden: manage_automation is required to edit flows"),
  },
}`,...R.parameters?.docs?.source},description:{story:`A save the server refused.`,...R.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  ...Editor,
  args: {
    ...Editor.args,
    onGetSchema: (name) => sampleSchemas[name] ?? null,
    host: sampleHost,
  },
  play: async ({ canvas, userEvent }) => {
    const [translate] = await canvas.findAllByLabelText("Options");
    await userEvent.click(translate);
  },
}`,...B.parameters?.docs?.source},description:{story:`Steps with options: the translate step's are open, its credential picker
offering the workspace's provider configurations. The checks in the
parallel group offer theirs behind the Options control.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...EditorOptions,
  globals: { theme: "dark" },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...Editor,
  args: {
    ...paneArgs,
    flow: builtInTranslate,
    spec: definitionToSpec(builtInTranslate),
    readOnly: true,
    saveState: "saved",
  },
}`,...H.parameters?.docs?.source},description:{story:`A built-in flow: read-only, with a copy offered instead of edits.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...Editor,
  args: {
    ...paneArgs,
    flow: {
      id: "flow-new",
      name: "Publish check",
      description: "",
      source: "project",
      nodes: [],
      edges: [],
    },
    spec: { steps: [] },
    readOnly: false,
    saveState: "saved",
  },
}`,...U.parameters?.docs?.source},description:{story:`A new flow with no steps yet: the template library and the add controls.`,...U.parameters?.docs?.description}}}})))()}G();export{N as Editor,P as EditorDark,F as EditorDiagram,I as EditorDiagramDark,U as EditorEmpty,B as EditorOptions,V as EditorOptionsDark,H as EditorReadOnly,R as EditorSaveFailed,L as EditorUnsaved,A as Empty,O as List,k as ListDark,j as Loading,W as __namedExportsOrder,D as default};