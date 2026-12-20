import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./ToolPalette-CgwIvxwf.js";import{n as o,t as s}from"./tools-metadata-BF3B8l7A.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),s(),c=r(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=o,d={title:`Flow Editor/ToolPalette`,component:a,tags:[`autodocs`],args:{onAddTool:l()},parameters:{layout:`fullscreen`},decorators:[e=>(0,c.jsx)(`div`,{style:{height:600,display:`flex`},children:(0,c.jsx)(e,{})})]},f={args:{tools:u}},p={args:{tools:u.filter(e=>!e.name.startsWith(`okapi:`))}},m={args:{tools:u.filter(e=>e.name.startsWith(`okapi:`))}},h={args:{tools:u.slice(0,8)}},g=[{name:`redact`,display_name:`Redact`,description:`Replace sensitive spans with placeholders before translation`,category:`transform`,has_schema:!0,tags:[`privacy`,`pre-processing`],isSourceTransform:!0,recoverable:!0},{name:`source-normalise`,display_name:`Source Normalise`,description:`Normalise quotes, punctuation, and whitespace in source text`,category:`transform`,has_schema:!0,tags:[`text-processing`],isSourceTransform:!0},{name:`source-simplifier`,display_name:`Source Simplifier`,description:`Simplify complex source sentences to aid machine translation`,category:`transform`,has_schema:!1,tags:[`ai-powered`],isSourceTransform:!0},{name:`translate`,display_name:`AI Translate`,description:`Translate content using AI/LLM`,category:`translate`,has_schema:!1,tags:[`ai-powered`,`translation`]},{name:`qa`,display_name:`Quality Check`,description:`Run rule-based quality checks`,category:`validate`,has_schema:!0,tags:[`quality`]}],_={name:`Transformer Badges`,args:{tools:g}},v=[`AllTools`,`BuiltInOnly`,`OkapiOnly`,`FewTools`,`WithTransformerBadges`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { tools },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    tools: tools.filter((t) => !t.name.startsWith("okapi:")),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    tools: tools.filter((t) => t.name.startsWith("okapi:")),
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    tools: tools.slice(0, 8),
  },
}`,...h.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Transformer Badges",
  args: {
    tools: transformerTools,
  },
}`,..._.parameters?.docs?.source},description:{story:`Palette with transformer tools showing their badge next to the tool name.
Non-transformer tools show no badge.`,..._.parameters?.docs?.description}}}})))()}y();export{f as AllTools,p as BuiltInOnly,h as FewTools,m as OkapiOnly,_ as WithTransformerBadges,v as __namedExportsOrder,d as default};