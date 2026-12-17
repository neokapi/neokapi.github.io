import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{n as i,t as a}from"./VoiceProfileCard-DzNI-6bF.js";import{i as o,m as s,t as c,u as l}from"./fixtures-BFwdhIXe.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),o(),u=r(),t(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Brand/VoiceProfileCard`,component:a,tags:[`autodocs`],decorators:[e=>(0,u.jsx)(`div`,{style:{maxWidth:360,padding:24},children:(0,u.jsx)(e,{})})]},p={args:{profile:l,onClick:d(),onDelete:d()}},m={args:{profile:c,onClick:d()}},h={args:{profile:s,onClick:d(),onDelete:d()}},g={args:{profile:{...l,name:`Enterprise Documentation Style Guide for All Customer-Facing Content`,description:`This profile governs all customer-facing documentation including API references, getting started guides, tutorials, and troubleshooting articles. It enforces formal tone, active voice, and approved terminology across all locales.`},onClick:d(),onDelete:d()}},_=[`Default`,`WithoutDelete`,`Technical`,`LongContent`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    profile: sampleProfile,
    onClick: fn(),
    onDelete: fn(),
  },
}`,...p.parameters?.docs?.source},description:{story:`Formal enterprise profile with delete action.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    profile: casualProfile,
    onClick: fn(),
  },
}`,...m.parameters?.docs?.source},description:{story:`Card without delete button (read-only).`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    profile: technicalProfile,
    onClick: fn(),
    onDelete: fn(),
  },
}`,...h.parameters?.docs?.source},description:{story:`Technical profile with fewer personality tags.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    profile: {
      ...sampleProfile,
      name: "Enterprise Documentation Style Guide for All Customer-Facing Content",
      description:
        "This profile governs all customer-facing documentation including API references, getting started guides, tutorials, and troubleshooting articles. It enforces formal tone, active voice, and approved terminology across all locales.",
    },
    onClick: fn(),
    onDelete: fn(),
  },
}`,...g.parameters?.docs?.source},description:{story:`Profile with a long name and description to test truncation.`,...g.parameters?.docs?.description}}}})))()}v();export{p as Default,g as LongContent,h as Technical,m as WithoutDelete,_ as __namedExportsOrder,f as default};