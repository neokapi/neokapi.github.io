import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./bravo-tool-ui-CXdv_tqL.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o=r(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Bravo/BravoToolUI`,component:a,tags:[`autodocs`],decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:480,padding:16},children:(0,o.jsx)(e,{})})]},l={args:{toolName:`translate_block`,toolCallId:`call_001`,args:{block_id:`seg-42`,source:`Hello, world!`,target_locale:`fr-FR`},result:{translation:`Bonjour le monde !`},status:{type:`complete`}}},u={args:{toolName:`quality_check`,toolCallId:`call_002`,args:{file:`messages.json`,locale:`de-DE`},status:{type:`running`}}},d={args:{toolName:`push_connector`,toolCallId:`call_003`,args:{connector:`github`,branch:`l10n/main`},result:{error:`Authentication failed: token expired`},isError:!0,status:{type:`error`}}},f={args:{toolName:`delete_translations`,toolCallId:`call_004`,args:{locale:`ja-JP`,count:47},status:{type:`requires-action`},addResult:s()}},p={args:{toolName:`batch_translate`,toolCallId:`call_005`,args:{source_locale:`en-US`,target_locales:[`fr-FR`,`de-DE`,`es-ES`]},status:{type:`pending`}}},m=[`Completed`,`Running`,`Error`,`RequiresApproval`,`Pending`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    toolName: "translate_block",
    toolCallId: "call_001",
    args: {
      block_id: "seg-42",
      source: "Hello, world!",
      target_locale: "fr-FR",
    },
    result: { translation: "Bonjour le monde !" },
    status: { type: "complete" },
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    toolName: "quality_check",
    toolCallId: "call_002",
    args: {
      file: "messages.json",
      locale: "de-DE",
    },
    status: { type: "running" },
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    toolName: "push_connector",
    toolCallId: "call_003",
    args: {
      connector: "github",
      branch: "l10n/main",
    },
    result: { error: "Authentication failed: token expired" },
    isError: true,
    status: { type: "error" },
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    toolName: "delete_translations",
    toolCallId: "call_004",
    args: {
      locale: "ja-JP",
      count: 47,
    },
    status: { type: "requires-action" },
    addResult: fn(),
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    toolName: "batch_translate",
    toolCallId: "call_005",
    args: {
      source_locale: "en-US",
      target_locales: ["fr-FR", "de-DE", "es-ES"],
    },
    status: { type: "pending" },
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{l as Completed,d as Error,p as Pending,f as RequiresApproval,u as Running,m as __namedExportsOrder,c as default};