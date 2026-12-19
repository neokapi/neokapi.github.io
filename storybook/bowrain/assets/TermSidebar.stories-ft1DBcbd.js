import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./TermSidebar-BQi9vRAg.js";import{S as o,s}from"./fixtures-D3H89cpR.js";import{r as c}from"./fixtures-D-RHRfdb.js";var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),i(),c(),l=r(),t(),{fn:u}=__STORYBOOK_MODULE_TEST__,d={title:`Editor/Terminology/TermSidebar`,component:a,tags:[`autodocs`],args:{onInsertTerm:u()},decorators:[e=>(0,l.jsx)(`div`,{style:{height:500,display:`flex`,justifyContent:`flex-end`},children:(0,l.jsx)(e,{})})]},f={args:{termMatches:o}},p={args:{termMatches:[]}},m={args:{termMatches:[],loading:!0}},h={args:{termMatches:o,editorMode:`enrich`,onAddTerm:u()}},g={args:{termMatches:[s]}},_={args:{termMatches:[o[0]]}},v={args:{termMatches:[...o,s]}},y=[`WithMatches`,`Empty`,`Loading`,`EnrichMode`,`NoTargetTerms`,`SingleMatch`,`AllStatuses`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    termMatches: sampleTermMatches,
  },
}`,...f.parameters?.docs?.source},description:{story:`Sidebar with multiple term matches`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    termMatches: [],
  },
}`,...p.parameters?.docs?.source},description:{story:`Empty state — no terminology matches`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    termMatches: [],
    loading: true,
  },
}`,...m.parameters?.docs?.source},description:{story:`Loading state`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    termMatches: sampleTermMatches,
    editorMode: "enrich",
    onAddTerm: fn(),
  },
}`,...h.parameters?.docs?.source},description:{story:`Enrich mode — shows add term button`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    termMatches: [deprecatedTermMatch],
  },
}`,...g.parameters?.docs?.source},description:{story:`Term with no target translations defined`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    termMatches: [sampleTermMatches[0]],
  },
}`,..._.parameters?.docs?.source},description:{story:`Single match with domain badge`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    termMatches: [...sampleTermMatches, deprecatedTermMatch],
  },
}`,...v.parameters?.docs?.source},description:{story:`All term statuses displayed`,...v.parameters?.docs?.description}}}})))()}b();export{v as AllStatuses,p as Empty,h as EnrichMode,m as Loading,g as NoTargetTerms,_ as SingleMatch,f as WithMatches,y as __namedExportsOrder,d as default};