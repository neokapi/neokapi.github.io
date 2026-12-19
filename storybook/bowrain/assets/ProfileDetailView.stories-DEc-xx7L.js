import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./ProfileDetailView-JGeArK73.js";import{a as o,i as s,o as c,t as l}from"./contextProfileFixtures-ZssNBR13.js";var u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),i(),s(),u=r(),t(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Context/Profiles/ProfileDetailView`,component:a,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{onBack:d(),onOpenVoice:d(),onOpenTerms:d(),onOpenChanges:d(),onScanVoice:d()},decorators:[e=>(0,u.jsx)(`div`,{style:{padding:24},children:(0,u.jsx)(e,{})})]},p={args:{slug:`channel~docs.product~bowrain`},decorators:[c(o)]},m={args:{slug:`channel~app.product~bowrain`},decorators:[c(o)]},h={args:{slug:`default`},decorators:[c(o)]},g={args:{slug:`default`},decorators:[c(l)]},_={args:{slug:`voice~v-support`},decorators:[c(o)]},v={args:{slug:`channel~print`},decorators:[c(o)]},y=[`DeclaredPoint`,`WithoutVoice`,`DefaultProfile`,`DefaultProfileEmpty`,`UnboundVoice`,`NotFound`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { slug: "channel~docs.product~bowrain" },
  decorators: [withProfiles(populatedProfiles)],
}`,...p.parameters?.docs?.source},description:{story:`A declared point with a voice, two collections, and changes in review.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { slug: "channel~app.product~bowrain" },
  decorators: [withProfiles(populatedProfiles)],
}`,...m.parameters?.docs?.source},description:{story:`A point content sits at with no voice bound to it.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { slug: "default" },
  decorators: [withProfiles(populatedProfiles)],
}`,...h.parameters?.docs?.source},description:{story:`The workspace's own point, which carries the workspace-wide scan.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { slug: "default" },
  decorators: [withProfiles(emptyProfiles)],
}`,...g.parameters?.docs?.source},description:{story:`The default point before anything has been pushed or scanned.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { slug: "voice~v-support" },
  decorators: [withProfiles(populatedProfiles)],
}`,..._.parameters?.docs?.source},description:{story:`A voice the workspace holds that governs nothing.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { slug: "channel~print" },
  decorators: [withProfiles(populatedProfiles)],
}`,...v.parameters?.docs?.source},description:{story:`A slug no profile answers to.`,...v.parameters?.docs?.description}}}})))()}b();export{p as DeclaredPoint,h as DefaultProfile,g as DefaultProfileEmpty,v as NotFound,_ as UnboundVoice,m as WithoutVoice,y as __namedExportsOrder,f as default};