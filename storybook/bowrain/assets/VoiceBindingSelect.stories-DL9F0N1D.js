import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./react-CmFeEs_D.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{a,t as o}from"./governance-BAbIJBN8.js";var s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),s=r(),o(),c=i(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=[{value:`file:.kapi/voice.yaml`,label:`.kapi/voice.yaml`,group:`Files`},{value:`file:.kapi/profiles/support/voice.yaml`,label:`.kapi/profiles/support/voice.yaml`,group:`Files`},{value:`pack:technical-docs`,label:`technical-docs`,group:`Starter packs`,hint:`read-only`},{value:`pack:friendly-dtc`,label:`friendly-dtc`,group:`Starter packs`,hint:`read-only`}],d=[{value:`vp-1`,label:`Northsea support`},{value:`vp-2`,label:`Northsea campaigns`}],f={title:`Governance/VoiceBindingSelect`,component:a,tags:[`autodocs`],parameters:{docs:{description:{component:`The voice profile governing content at a point, as one picker. A recipe offers its files and starter packs; a workspace offers its stored profiles. The inherit row says what governs when nothing is bound here.`}}},args:{onChange:l()},render:function(e){let[t,n]=(0,s.useState)(e.value);return(0,c.jsx)(`div`,{className:`max-w-md`,children:(0,c.jsx)(a,{...e,value:t,onChange:t=>{n(t),e.onChange(t)}})})}},p={name:`Nothing bound (recipe)`,args:{value:void 0,options:u,inheritLabel:`None bound`}},m={name:`A file bound, with packs offered`,args:{value:`file:.kapi/voice.yaml`,options:u,inheritLabel:`None bound`,help:`A file is edited on the Voice page. A starter pack is read-only.`}},h={name:`Workspace profiles (platform)`,args:{value:`vp-2`,options:d,inheritLabel:`Workspace default`,help:`Governs checks and scoring for this project. Streams and collections can override it.`}},g={args:{value:`vp-1`,options:d,inheritLabel:`Workspace default`,disabled:!0}},_={name:`Bound to a profile no option names`,args:{value:`file:.kapi/removed.yaml`,options:u,inheritLabel:`None bound`,help:`The bound file is gone from the tree; clear or rebind it.`}},v={globals:{theme:`dark`},args:{value:`pack:technical-docs`,options:u,inheritLabel:`None bound`,help:`A file is edited on the Voice page. A starter pack is read-only.`}},y=[`Empty`,`Populated`,`WorkspaceProfiles`,`Disabled`,`NotFound`,`Dark`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Nothing bound (recipe)",
  args: { value: undefined, options: recipeOptions, inheritLabel: "None bound" },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "A file bound, with packs offered",
  args: {
    value: "file:.kapi/voice.yaml",
    options: recipeOptions,
    inheritLabel: "None bound",
    help: "A file is edited on the Voice page. A starter pack is read-only.",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Workspace profiles (platform)",
  args: {
    value: "vp-2",
    options: workspaceOptions,
    inheritLabel: "Workspace default",
    help: "Governs checks and scoring for this project. Streams and collections can override it.",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    value: "vp-1",
    options: workspaceOptions,
    inheritLabel: "Workspace default",
    disabled: true,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Bound to a profile no option names",
  args: {
    value: "file:.kapi/removed.yaml",
    options: recipeOptions,
    inheritLabel: "None bound",
    help: "The bound file is gone from the tree; clear or rebind it.",
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  globals: { theme: "dark" },
  args: {
    value: "pack:technical-docs",
    options: recipeOptions,
    inheritLabel: "None bound",
    help: "A file is edited on the Voice page. A starter pack is read-only.",
  },
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as Dark,g as Disabled,p as Empty,_ as NotFound,m as Populated,h as WorkspaceProfiles,y as __namedExportsOrder,f as default};