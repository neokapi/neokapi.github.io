import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./ContextScanProgress-D3L7oMKL.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o=r(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Context Scan/ContextScanProgress`,component:a,tags:[`autodocs`],decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:520,padding:24},children:(0,o.jsx)(e,{})})]},l={args:{job:{id:`scan-1`,status:`queued`,progress:0,message:``,tokens_used:0}}},u={args:{job:{id:`scan-1`,status:`processing`,progress:10,message:`reading-sources`,tokens_used:0}}},d={args:{job:{id:`scan-1`,status:`processing`,progress:60,message:`drafting-voice`,tokens_used:8400}}},f={args:{job:{id:`scan-1`,status:`failed`,progress:40,message:`assembling-corpus`,tokens_used:0,error:`none of the sources produced any text`},onRetry:s()}},p=[`Queued`,`ReadingSources`,`DraftingVoice`,`Failed`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    job: { id: "scan-1", status: "queued", progress: 0, message: "", tokens_used: 0 },
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    job: {
      id: "scan-1",
      status: "processing",
      progress: 10,
      message: "reading-sources",
      tokens_used: 0,
    },
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    job: {
      id: "scan-1",
      status: "processing",
      progress: 60,
      message: "drafting-voice",
      tokens_used: 8400,
    },
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    job: {
      id: "scan-1",
      status: "failed",
      progress: 40,
      message: "assembling-corpus",
      tokens_used: 0,
      error: "none of the sources produced any text",
    },
    onRetry: fn(),
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{d as DraftingVoice,f as Failed,l as Queued,u as ReadingSources,p as __namedExportsOrder,c as default};