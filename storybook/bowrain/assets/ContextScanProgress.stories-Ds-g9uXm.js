import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{bt as t,yt as n}from"./iframe-CwjwyMRa.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{t(),i=r(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Context Scan/ContextScanProgress`,component:n,tags:[`autodocs`],decorators:[e=>(0,i.jsx)(`div`,{style:{maxWidth:520,padding:24},children:(0,i.jsx)(e,{})})]},s={args:{job:{id:`scan-1`,status:`queued`,progress:0,message:``,tokens_used:0}}},c={args:{job:{id:`scan-1`,status:`processing`,progress:10,message:`reading-sources`,tokens_used:0}}},l={args:{job:{id:`scan-1`,status:`processing`,progress:60,message:`drafting-voice`,tokens_used:8400}}},u={args:{job:{id:`scan-1`,status:`failed`,progress:40,message:`assembling-corpus`,tokens_used:0,error:`none of the sources produced any text`},onRetry:a()}},d=[`Queued`,`ReadingSources`,`DraftingVoice`,`Failed`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    job: {
      id: "scan-1",
      status: "queued",
      progress: 0,
      message: "",
      tokens_used: 0
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    job: {
      id: "scan-1",
      status: "processing",
      progress: 10,
      message: "reading-sources",
      tokens_used: 0
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    job: {
      id: "scan-1",
      status: "processing",
      progress: 60,
      message: "drafting-voice",
      tokens_used: 8400
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    job: {
      id: "scan-1",
      status: "failed",
      progress: 40,
      message: "assembling-corpus",
      tokens_used: 0,
      error: "none of the sources produced any text"
    },
    onRetry: fn()
  }
}`,...u.parameters?.docs?.source}}}})))()}f();export{l as DraftingVoice,u as Failed,s as Queued,c as ReadingSources,d as __namedExportsOrder,o as default};