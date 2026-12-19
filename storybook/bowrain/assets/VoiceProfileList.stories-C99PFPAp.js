import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./VoiceProfileList-R1KvIB8D.js";import{n as o,r as s}from"./decorators-BBSZyjtx.js";import{i as c,m as l,t as u,u as d}from"./fixtures-BFwdhIXe.js";var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),i(),o(),c(),f=r(),t(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Brand/VoiceProfileList`,component:a,tags:[`autodocs`],decorators:[s,e=>(0,f.jsx)(`div`,{style:{maxWidth:960,padding:24},children:(0,f.jsx)(e,{})})]},h={args:{profiles:[],onSelect:p(),onCreate:p(),onDelete:p()}},g={args:{profiles:[d],onSelect:p(),onCreate:p(),onDelete:p()}},_={args:{profiles:[d,u,l],onSelect:p(),onCreate:p(),onDelete:p()}},v={args:{profiles:[d,u,l,{...d,id:`vp-4`,name:`Support Articles`},{...u,id:`vp-5`,name:`Social Media Posts`},{...l,id:`vp-6`,name:`Internal Wiki`}],onSelect:p(),onCreate:p(),onDelete:p()}},y=[`Empty`,`SingleProfile`,`MultipleProfiles`,`ManyProfiles`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    profiles: [],
    onSelect: fn(),
    onCreate: fn(),
    onDelete: fn(),
  },
}`,...h.parameters?.docs?.source},description:{story:`Empty state — no profiles yet.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    profiles: [sampleProfile],
    onSelect: fn(),
    onCreate: fn(),
    onDelete: fn(),
  },
}`,...g.parameters?.docs?.source},description:{story:`Single profile.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    profiles: [sampleProfile, casualProfile, technicalProfile],
    onSelect: fn(),
    onCreate: fn(),
    onDelete: fn(),
  },
}`,..._.parameters?.docs?.source},description:{story:`Multiple profiles in a grid.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    profiles: [
      sampleProfile,
      casualProfile,
      technicalProfile,
      { ...sampleProfile, id: "vp-4", name: "Support Articles" },
      { ...casualProfile, id: "vp-5", name: "Social Media Posts" },
      { ...technicalProfile, id: "vp-6", name: "Internal Wiki" },
    ],
    onSelect: fn(),
    onCreate: fn(),
    onDelete: fn(),
  },
}`,...v.parameters?.docs?.source},description:{story:`Many profiles to test grid scaling and search.`,...v.parameters?.docs?.description}}}})))()}b();export{h as Empty,v as ManyProfiles,_ as MultipleProfiles,g as SingleProfile,y as __namedExportsOrder,m as default};