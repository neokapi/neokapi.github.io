import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./BravoConfigPanel-DjBCljc_.js";import{i as o,n as s,t as c}from"./fixtures-Cne-lNo5.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),i(),c(),l=r(),t(),{fn:u}=__STORYBOOK_MODULE_TEST__,d={title:`Bravo/BravoConfigPanel`,component:a,tags:[`autodocs`],decorators:[e=>(0,l.jsx)(`div`,{style:{maxWidth:480,border:`1px solid #ddd`,borderRadius:8,padding:16},children:(0,l.jsx)(e,{})})]},f={args:{config:s,tools:o,onSave:u()}},p={args:{config:{...s,enabled:!1},tools:o,onSave:u()}},m={args:{config:{...s,denied_tools:o.map(e=>e.name),require_approval:[]},tools:o,onSave:u()}},h={args:{config:{...s,denied_tools:[],require_approval:o.map(e=>e.name)},tools:o,onSave:u()}},g={args:{config:{...s,denied_tools:[`execute_script`],require_approval:[`connector_push`,`connector_pull`,`create_version`]},tools:[...o,{name:`create_version`,require_approval:!0},{name:`list_streams`,require_approval:!1},{name:`diff_streams`,require_approval:!1},{name:`merge_stream`,require_approval:!0},{name:`update_block`,require_approval:!1},{name:`term_search`,require_approval:!1},{name:`term_add`,require_approval:!1},{name:`tm_import`,require_approval:!1},{name:`execute_script`,require_approval:!1},{name:`check_vocabulary`,require_approval:!1},{name:`list_profiles`,require_approval:!1}],onSave:u()}},_={args:{config:s,tools:o,onSave:u(),saving:!0}},v={args:{config:s,tools:[],onSave:u()}},y=[`Default`,`Disabled`,`AllToolsDenied`,`AllToolsRequireApproval`,`ManyTools`,`Saving`,`NoTools`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    config: sampleConfig,
    tools: sampleTools,
    onSave: fn(),
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    config: { ...sampleConfig, enabled: false },
    tools: sampleTools,
    onSave: fn(),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    config: {
      ...sampleConfig,
      denied_tools: sampleTools.map((t) => t.name),
      require_approval: [],
    },
    tools: sampleTools,
    onSave: fn(),
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    config: {
      ...sampleConfig,
      denied_tools: [],
      require_approval: sampleTools.map((t) => t.name),
    },
    tools: sampleTools,
    onSave: fn(),
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    config: {
      ...sampleConfig,
      denied_tools: ["execute_script"],
      require_approval: ["connector_push", "connector_pull", "create_version"],
    },
    tools: [
      ...sampleTools,
      { name: "create_version", require_approval: true },
      { name: "list_streams", require_approval: false },
      { name: "diff_streams", require_approval: false },
      { name: "merge_stream", require_approval: true },
      { name: "update_block", require_approval: false },
      { name: "term_search", require_approval: false },
      { name: "term_add", require_approval: false },
      { name: "tm_import", require_approval: false },
      { name: "execute_script", require_approval: false },
      { name: "check_vocabulary", require_approval: false },
      { name: "list_profiles", require_approval: false },
    ],
    onSave: fn(),
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    config: sampleConfig,
    tools: sampleTools,
    onSave: fn(),
    saving: true,
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    config: sampleConfig,
    tools: [],
    onSave: fn(),
  },
}`,...v.parameters?.docs?.source}}}})))()}b();export{m as AllToolsDenied,h as AllToolsRequireApproval,f as Default,p as Disabled,g as ManyTools,v as NoTools,_ as Saving,y as __namedExportsOrder,d as default};