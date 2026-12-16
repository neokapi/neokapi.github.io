import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{$o as t,Al as n,Gc as r,Kc as i,No as a,To as o,Zo as s,_u as c,dl as l,fl as u,gu as d,hu as f,kl as p,nu as m,s as h,tu as g,ys as _}from"./iframe-0-UyRUUE.js";import{t as v}from"./react-DhWBMtWe.js";import{t as y}from"./jsx-runtime-IuMkZvhw.js";import{n as b,t as x}from"./circle-x-CkgY8-S2.js";import{n as S,t as C}from"./key-round-B5JFhgvc.js";import{i as w,n as T,r as E,t as D}from"./CredentialsPage-ChONzaRF.js";function O(){let[e,n]=(0,k.useState)([{id:`1`,name:`Production Anthropic`,provider_type:`anthropic`,model:`claude-sonnet-4-5-20241022`}]),[i,c]=(0,k.useState)(null),[u,m]=(0,k.useState)(``),[h,v]=(0,k.useState)(!1),y=()=>{c({id:``,name:``,provider_type:`anthropic`}),m(``)},b=(0,k.useCallback)(async()=>{if(!i)return;v(!0),await new Promise(e=>setTimeout(e,800));let e={...i,id:i.id||crypto.randomUUID().slice(0,8)};n(t=>{let n=t.findIndex(t=>t.id===e.id);if(n>=0){let r=[...t];return r[n]=e,r}return[...t,e]}),v(!1),c(null),m(``)},[i]),S=(0,k.useCallback)(e=>{n(t=>t.filter(t=>t.id!==e))},[]),w=(0,k.useCallback)(async e=>{n(t=>t.map(t=>t.id===e?{...t,testResult:`testing`}:t)),await new Promise(e=>setTimeout(e,1200));let t=Math.random()>.3;n(n=>n.map(n=>n.id===e?{...n,testResult:t?`success`:`error`}:n))},[]);return(0,A.jsxs)(`div`,{className:`p-6`,children:[(0,A.jsxs)(`div`,{className:`mb-6 flex items-center justify-between`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(`h1`,{className:`text-xl font-semibold`,children:f(`dHzdnLMlCa8`,`AI Credentials`)}),(0,A.jsx)(`p`,{className:`mt-1 text-sm text-muted-foreground`,children:f(`j9NAq1hCIuE`,`API keys are stored in your OS keychain`)})]}),(0,A.jsx)(s,{size:`sm`,onClick:y,children:d(`1Yzt4RJlQZ1`,`{=m0} Add Provider`,{"=m0":(0,A.jsx)(l,{size:12})})})]}),(0,A.jsx)(`div`,{className:`space-y-2`,children:e.map(e=>(0,A.jsxs)(a,{className:`flex items-center gap-3 p-4`,children:[(0,A.jsx)(C,{size:18,className:`shrink-0 text-primary`}),(0,A.jsxs)(`div`,{className:`flex-1`,children:[(0,A.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,A.jsx)(`span`,{className:`text-sm font-medium`,children:e.name}),(0,A.jsx)(t,{variant:`secondary`,children:e.provider_type}),e.testResult===`success`&&(0,A.jsx)(g,{size:14,className:`text-green-500`}),e.testResult===`error`&&(0,A.jsx)(x,{size:14,className:`text-destructive`})]}),e.model&&(0,A.jsx)(`p`,{className:`mt-0.5 text-xs text-muted-foreground`,children:d(`2V2ld5t3oYM`,`Model: {provider.model}`,{},{"provider.model":e.model})})]}),(0,A.jsx)(s,{variant:`ghost`,size:`icon-sm`,onClick:()=>w(e.id),disabled:e.testResult===`testing`,"aria-label":f(`8N3pbKs9gxr`,`Test {name}`,{name:e.name}),children:e.testResult===`testing`?(0,A.jsx)(p,{size:14,className:`animate-spin`}):(0,A.jsx)(E,{size:14})}),(0,A.jsx)(s,{variant:`ghost`,size:`icon-sm`,onClick:()=>S(e.id),className:`hover:bg-destructive/10 hover:text-destructive`,"aria-label":f(`fps6VI8jjsM`,`Delete {name}`,{name:e.name}),children:(0,A.jsx)(r,{size:14})})]},e.id))}),i&&(0,A.jsxs)(a,{className:`mt-4 p-4`,children:[(0,A.jsx)(`h3`,{className:`mb-3 text-sm font-medium`,children:f(`i7frhhVzfcp`,`New Provider`)}),(0,A.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,A.jsxs)(`div`,{children:[(0,A.jsx)(_,{className:`mb-1 block text-xs text-muted-foreground`,children:f(`7FAPLVXTDKm`,`Name`)}),(0,A.jsx)(o,{type:`text`,value:i.name,onChange:e=>c({...i,name:e.target.value}),placeholder:f(`cWjF50spG0b`,`My OpenAI Key`)})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(_,{className:`mb-1 block text-xs text-muted-foreground`,children:f(`lhQziaJnSKQ`,`Provider`)}),(0,A.jsx)(`select`,{value:i.provider_type,onChange:e=>c({...i,provider_type:e.target.value}),className:`h-8 w-full rounded-lg border border-input bg-transparent px-2 py-1 text-base md:text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30`,children:j.map(e=>(0,A.jsx)(`option`,{value:e.name,translate:`no`,children:e.label},e.name))})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(_,{className:`mb-1 block text-xs text-muted-foreground`,children:f(`43TfMXOjTZ0`,`Model`)}),(0,A.jsx)(o,{type:`text`,value:i.model??``,onChange:e=>c({...i,model:e.target.value}),placeholder:f(`9RqveZHAfpV`,`gpt-4o`)})]}),(0,A.jsxs)(`div`,{children:[(0,A.jsx)(_,{className:`mb-1 block text-xs text-muted-foreground`,children:f(`5JsM8VvKiCY`,`API Key`)}),(0,A.jsx)(o,{type:`password`,value:u,onChange:e=>m(e.target.value),placeholder:f(`hsyglyj9j2L`,`sk-...`)})]})]}),(0,A.jsxs)(`div`,{className:`mt-3 flex gap-2`,children:[(0,A.jsxs)(s,{size:`sm`,onClick:b,disabled:!i.name||h,children:[h&&(0,A.jsx)(p,{size:12,className:`animate-spin`}),h?f(`gmO5XozAjmf`,`Saving...`):f(`8Jj1Z4mucyU`,`Save to Keychain`)]}),(0,A.jsx)(s,{variant:`outline`,size:`sm`,onClick:()=>c(null),children:f(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}var k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{c(),k=v(),u(),i(),w(),S(),n(),m(),b(),h(),T(),A=y(),j=[{name:`anthropic`,label:`Anthropic`},{name:`openai`,label:`OpenAI`},{name:`gemini`,label:`Gemini`},{name:`azureopenai`,label:`Azure OpenAI`},{name:`ollama`,label:`Ollama`}],M={title:`Interactions/Credential Management`,component:O,tags:[`autodocs`],parameters:{docs:{description:{component:`Demonstrates adding AI providers, saving API keys to the OS keychain with a spinner, testing connections with success/failure states, and deletion.`}}}},N={},P={render:()=>(0,A.jsx)(D,{providers:[{id:`1`,name:`Production Anthropic`,provider_type:`anthropic`,model:`claude-sonnet-4-5-20241022`},{id:`2`,name:`OpenAI GPT-4o`,provider_type:`openai`,model:`gpt-4o`}],providerTypes:[...j]})},F={render:()=>(0,A.jsx)(D,{providers:[],providerTypes:[...j]})},I={render:()=>(0,A.jsx)(D,{providers:[],providerTypes:[{name:`claude-code`,label:`Claude Code`,keyless:!0,subscription:!0},{name:`anthropic`,label:`Anthropic`},{name:`openai`,label:`OpenAI`},{name:`ollama`,label:`Ollama`,local:!0,keyless:!0}],models:[{model:`sonnet`,provider:`claude-code`,label:`Claude Code`,local:!1,installed:!0,needs_key:!1,subscription:!0,note:`uses your Claude subscription`,is_default:!1},{model:`llama3.2:3b`,provider:`ollama`,label:`Ollama`,local:!0,installed:!0,needs_key:!1,is_default:!1},{model:`claude-sonnet-4-20250514`,provider:`anthropic`,label:`Anthropic`,local:!1,installed:!1,needs_key:!0,is_default:!1}],detection:{detected:[{provider:`claude-code`,label:`Claude Code`,model:`sonnet`,detail:`signed in on this Mac · uses your Claude subscription`,subscription:!0},{provider:`ollama`,label:`Ollama`,model:`llama3.2:3b`,detail:`running locally · content stays on this machine`,subscription:!1}],configured:!1}})},L=[`Default`,`WithProviders`,`Empty`,`DetectedProviders`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <CredentialsPage providers={[{
    id: "1",
    name: "Production Anthropic",
    provider_type: "anthropic",
    model: "claude-sonnet-4-5-20241022"
  }, {
    id: "2",
    name: "OpenAI GPT-4o",
    provider_type: "openai",
    model: "gpt-4o"
  }]} providerTypes={[...PROVIDER_TYPES]} />
}`,...P.parameters?.docs?.source},description:{story:`Real component with pre-loaded providers (no Wails API calls).`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <CredentialsPage providers={[]} providerTypes={[...PROVIDER_TYPES]} />
}`,...F.parameters?.docs?.source},description:{story:`Real component with empty providers list.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <CredentialsPage providers={[]} providerTypes={[{
    name: "claude-code",
    label: "Claude Code",
    keyless: true,
    subscription: true
  }, {
    name: "anthropic",
    label: "Anthropic"
  }, {
    name: "openai",
    label: "OpenAI"
  }, {
    name: "ollama",
    label: "Ollama",
    local: true,
    keyless: true
  }]} models={[{
    model: "sonnet",
    provider: "claude-code",
    label: "Claude Code",
    local: false,
    installed: true,
    needs_key: false,
    subscription: true,
    note: "uses your Claude subscription",
    is_default: false
  }, {
    model: "llama3.2:3b",
    provider: "ollama",
    label: "Ollama",
    local: true,
    installed: true,
    needs_key: false,
    is_default: false
  }, {
    model: "claude-sonnet-4-20250514",
    provider: "anthropic",
    label: "Anthropic",
    local: false,
    installed: false,
    needs_key: true,
    is_default: false
  }]} detection={{
    detected: [{
      provider: "claude-code",
      label: "Claude Code",
      model: "sonnet",
      detail: "signed in on this Mac · uses your Claude subscription",
      subscription: true
    }, {
      provider: "ollama",
      label: "Ollama",
      model: "llama3.2:3b",
      detail: "running locally · content stays on this machine",
      subscription: false
    }],
    configured: false
  }} />
}`,...I.parameters?.docs?.source},description:{story:`Settings → AI Models with the "Detected" section: Claude Code (uses your
Claude subscription) and a running Ollama, one Select click each — plus the
keyless Claude Code provider group with no key management.`,...I.parameters?.docs?.description}}}})))()}R();export{N as Default,I as DetectedProviders,F as Empty,P as WithProviders,L as __namedExportsOrder,M as default};