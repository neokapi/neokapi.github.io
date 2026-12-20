import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{o as i,t as a}from"./flow-editor-BNHMe4nG.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),a(),o=r(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Flow editor/ParallelGroupRow`,component:i,tags:[`autodocs`],args:{index:0,tools:[{name:`qa`,display_name:`Quality Check`,description:`Check the result against the rules.`},{name:`voice-vocab-check`,display_name:`Voice check`,description:`Hold the wording to the voice profile.`},{name:`word-count`,display_name:`Word count`,description:`Count words and segments.`}],onChange:s(),onRemove:s()},render:e=>(0,o.jsx)(`ul`,{className:`max-w-2xl`,children:(0,o.jsx)(i,{...e})})},l={args:{step:{tool:``,parallel:[{tool:`qa`},{tool:`voice-vocab-check`}]}}},u={args:{step:{tool:``,parallel:[{tool:`qa`}]}}},d={args:{step:{tool:``,parallel:[]}}},f={args:{step:{tool:``,parallel:[{tool:`qa`},{tool:`voice-vocab-check`}]},readOnly:!0}},p=[`TwoBranches`,`OneBranch`,`Empty`,`ReadOnly`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    step: { tool: "", parallel: [{ tool: "qa" }, { tool: "voice-vocab-check" }] },
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    step: { tool: "", parallel: [{ tool: "qa" }] },
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    step: { tool: "", parallel: [] },
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    step: { tool: "", parallel: [{ tool: "qa" }, { tool: "voice-vocab-check" }] },
    readOnly: true,
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{d as Empty,u as OneBranch,f as ReadOnly,l as TwoBranches,p as __namedExportsOrder,c as default};