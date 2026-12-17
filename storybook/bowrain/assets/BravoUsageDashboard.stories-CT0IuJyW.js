import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{n as i,t as a}from"./BravoUsageDashboard-BB7kGN9H.js";import{a as o,t as s}from"./fixtures-Cne-lNo5.js";var c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),s(),c=r(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Bravo/BravoUsageDashboard`,component:a,tags:[`autodocs`],decorators:[e=>(0,c.jsx)(`div`,{style:{maxWidth:600,padding:16},children:(0,c.jsx)(e,{})})]},d={args:{usage:o}},f={args:{usage:o,onDateRangeChange:l()}},p={args:{usage:{workspace_id:`ws-1`,total_input_tokens:1200,total_output_tokens:400,total_container_sec:45,message_count:3}}},m={args:{usage:{workspace_id:`ws-1`,total_input_tokens:245e4,total_output_tokens:89e4,total_container_sec:48200,message_count:1240},onDateRangeChange:l()}},h=[`Default`,`WithDateRange`,`LowUsage`,`HighUsage`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    usage: sampleUsage,
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    usage: sampleUsage,
    onDateRangeChange: fn(),
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    usage: {
      workspace_id: "ws-1",
      total_input_tokens: 1200,
      total_output_tokens: 400,
      total_container_sec: 45,
      message_count: 3,
    },
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    usage: {
      workspace_id: "ws-1",
      total_input_tokens: 2450000,
      total_output_tokens: 890000,
      total_container_sec: 48200,
      message_count: 1240,
    },
    onDateRangeChange: fn(),
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{d as Default,m as HighUsage,p as LowUsage,f as WithDateRange,h as __namedExportsOrder,u as default};