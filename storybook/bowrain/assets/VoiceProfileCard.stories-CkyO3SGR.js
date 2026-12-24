import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./VoiceProfileCard-Ba2LEagp.js";import{c as o,r as s,s as c,t as l}from"./fixtures-_KCmCQfL.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),s(),u=r(),t(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Brand/VoiceProfileCard`,component:a,tags:[`autodocs`],decorators:[e=>u.jsx(`div`,{style:{maxWidth:360,padding:24},children:u.jsx(e,{})})]},p={args:{profile:c,onClick:d(),onDelete:d()}},m={args:{profile:l,onClick:d()}},h={args:{profile:o,onClick:d(),onDelete:d()}},g={args:{profile:{...c,name:`Enterprise Documentation Style Guide for All Customer-Facing Content`,description:`This profile governs all customer-facing documentation including API references, getting started guides, tutorials, and troubleshooting articles. It enforces formal tone, active voice, and approved terminology across all locales.`},onClick:d(),onDelete:d()}},_=[`Default`,`WithoutDelete`,`Technical`,`LongContent`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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