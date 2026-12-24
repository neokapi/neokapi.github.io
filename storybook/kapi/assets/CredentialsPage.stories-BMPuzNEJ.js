import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ad as t,Bc as n,Bo as r,Co as i,El as a,Hl as o,Qu as s,Ro as c,Tl as l,Ul as u,Vl as d,bc as f,ho as p,nl as m,os as h,s as g,tl as _,yc as v,zc as y}from"./iframe-D30diXXw.js";import{n as b,t as x}from"./circle-x-CFYMDJR_.js";import{n as S,t as C}from"./key-round-BPTqS7tm.js";import{i as w,n as T,r as E,t as D}from"./CredentialsPage-pJ6ideYh.js";function O(){let[e,t]=k.useState([{id:`1`,name:`Production Anthropic`,provider_type:`anthropic`,model:`claude-sonnet-4-5-20241022`}]),[n,a]=k.useState(null),[s,u]=k.useState(``),[f,m]=k.useState(!1),g=()=>{a({id:``,name:``,provider_type:`anthropic`}),u(``)},b=k.useCallback(async()=>{if(!n)return;m(!0),await new Promise(e=>setTimeout(e,800));let e={...n,id:n.id||crypto.randomUUID().slice(0,8)};t(t=>{let n=t.findIndex(t=>t.id===e.id);if(n>=0){let r=[...t];return r[n]=e,r}return[...t,e]}),m(!1),a(null),u(``)},[n]),S=k.useCallback(e=>{t(t=>t.filter(t=>t.id!==e))},[]),w=k.useCallback(async e=>{t(t=>t.map(t=>t.id===e?{...t,testResult:`testing`}:t)),await new Promise(e=>setTimeout(e,1200));let n=Math.random()>.3;t(t=>t.map(t=>t.id===e?{...t,testResult:n?`success`:`error`}:t))},[]);return A.jsxs(`div`,{className:`p-6`,children:[A.jsxs(`div`,{className:`mb-6 flex items-center justify-between`,children:[A.jsxs(`div`,{children:[A.jsx(`h1`,{className:`text-xl font-semibold`,children:d(`dHzdnLMlCa8`,`AI Credentials`)}),A.jsx(`p`,{className:`mt-1 text-sm text-muted-foreground`,children:d(`j9NAq1hCIuE`,`API keys are stored in your OS keychain`)})]}),A.jsx(c,{size:`sm`,onClick:g,children:o(`1Yzt4RJlQZ1`,`{=m0} Add Provider`,{"=m0":A.jsx(y,{size:12})})})]}),A.jsx(`div`,{className:`space-y-2`,children:e.map(e=>A.jsxs(i,{className:`flex items-center gap-3 p-4`,children:[A.jsx(C,{size:18,className:`shrink-0 text-primary`}),A.jsxs(`div`,{className:`flex-1`,children:[A.jsxs(`div`,{className:`flex items-center gap-2`,children:[A.jsx(`span`,{className:`text-sm font-medium`,children:e.name}),A.jsx(r,{variant:`secondary`,children:e.provider_type}),e.testResult===`success`&&A.jsx(l,{size:14,className:`text-green-500`}),e.testResult===`error`&&A.jsx(x,{size:14,className:`text-destructive`})]}),e.model&&A.jsx(`p`,{className:`mt-0.5 text-xs text-muted-foreground`,children:o(`2V2ld5t3oYM`,`Model: {provider.model}`,{},{"provider.model":e.model})})]}),A.jsx(c,{variant:`ghost`,size:`icon-sm`,onClick:()=>w(e.id),disabled:e.testResult===`testing`,"aria-label":d(`8N3pbKs9gxr`,`Test {name}`,{name:e.name}),children:e.testResult===`testing`?A.jsx(_,{size:14,className:`animate-spin`}):A.jsx(E,{size:14})}),A.jsx(c,{variant:`ghost`,size:`icon-sm`,onClick:()=>S(e.id),className:`hover:bg-destructive/10 hover:text-destructive`,"aria-label":d(`fps6VI8jjsM`,`Delete {name}`,{name:e.name}),children:A.jsx(v,{size:14})})]},e.id))}),n&&A.jsxs(i,{className:`mt-4 p-4`,children:[A.jsx(`h3`,{className:`mb-3 text-sm font-medium`,children:d(`i7frhhVzfcp`,`New Provider`)}),A.jsxs(`div`,{className:`grid grid-cols-2 gap-3`,children:[A.jsxs(`div`,{children:[A.jsx(h,{className:`mb-1 block text-xs text-muted-foreground`,children:d(`7FAPLVXTDKm`,`Name`)}),A.jsx(p,{type:`text`,value:n.name,onChange:e=>a({...n,name:e.target.value}),placeholder:d(`cWjF50spG0b`,`My OpenAI Key`)})]}),A.jsxs(`div`,{children:[A.jsx(h,{className:`mb-1 block text-xs text-muted-foreground`,children:d(`lhQziaJnSKQ`,`Provider`)}),A.jsx(`select`,{value:n.provider_type,onChange:e=>a({...n,provider_type:e.target.value}),className:`h-8 w-full rounded-lg border border-input bg-transparent px-2 py-1 text-base md:text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30`,children:j.map(e=>A.jsx(`option`,{value:e.name,translate:`no`,children:e.label},e.name))})]}),A.jsxs(`div`,{children:[A.jsx(h,{className:`mb-1 block text-xs text-muted-foreground`,children:d(`43TfMXOjTZ0`,`Model`)}),A.jsx(p,{type:`text`,value:n.model??``,onChange:e=>a({...n,model:e.target.value}),placeholder:d(`9RqveZHAfpV`,`gpt-4o`)})]}),A.jsxs(`div`,{children:[A.jsx(h,{className:`mb-1 block text-xs text-muted-foreground`,children:d(`5JsM8VvKiCY`,`API Key`)}),A.jsx(p,{type:`password`,value:s,onChange:e=>u(e.target.value),placeholder:d(`hsyglyj9j2L`,`sk-...`)})]})]}),A.jsxs(`div`,{className:`mt-3 flex gap-2`,children:[A.jsxs(c,{size:`sm`,onClick:b,disabled:!n.name||f,children:[f&&A.jsx(_,{size:12,className:`animate-spin`}),f?d(`gmO5XozAjmf`,`Saving...`):d(`8Jj1Z4mucyU`,`Save to Keychain`)]}),A.jsx(c,{variant:`outline`,size:`sm`,onClick:()=>a(null),children:d(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}var k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{u(),k=t(),n(),f(),w(),S(),m(),a(),b(),g(),T(),A=s(),j=[{name:`anthropic`,label:`Anthropic`},{name:`openai`,label:`OpenAI`},{name:`gemini`,label:`Gemini`},{name:`azureopenai`,label:`Azure OpenAI`},{name:`ollama`,label:`Ollama`}],M={title:`Interactions/Credential Management`,component:O,tags:[`autodocs`],parameters:{docs:{description:{component:`Demonstrates adding AI providers, saving API keys to the OS keychain with a spinner, testing connections with success/failure states, and deletion.`}}}},N={},P={render:()=>A.jsx(D,{providers:[{id:`1`,name:`Production Anthropic`,provider_type:`anthropic`,model:`claude-sonnet-4-5-20241022`},{id:`2`,name:`OpenAI GPT-4o`,provider_type:`openai`,model:`gpt-4o`}],providerTypes:[...j]})},F={render:()=>A.jsx(D,{providers:[],providerTypes:[...j]})},I={render:()=>A.jsx(D,{providers:[],providerTypes:[{name:`claude-code`,label:`Claude Code`,keyless:!0,subscription:!0},{name:`anthropic`,label:`Anthropic`},{name:`openai`,label:`OpenAI`},{name:`ollama`,label:`Ollama`,local:!0,keyless:!0}],models:[{model:`sonnet`,provider:`claude-code`,label:`Claude Code`,local:!1,installed:!0,needs_key:!1,subscription:!0,note:`uses your Claude subscription`,is_default:!1},{model:`llama3.2:3b`,provider:`ollama`,label:`Ollama`,local:!0,installed:!0,needs_key:!1,is_default:!1},{model:`claude-sonnet-4-20250514`,provider:`anthropic`,label:`Anthropic`,local:!1,installed:!1,needs_key:!0,is_default:!1}],detection:{detected:[{provider:`claude-code`,label:`Claude Code`,model:`sonnet`,detail:`signed in on this Mac · uses your Claude subscription`,subscription:!0},{provider:`ollama`,label:`Ollama`,model:`llama3.2:3b`,detail:`running locally · content stays on this machine`,subscription:!1}],configured:!1}})},L=[`Default`,`WithProviders`,`Empty`,`DetectedProviders`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CredentialsPage
      providers={[
        {
          id: "1",
          name: "Production Anthropic",
          provider_type: "anthropic",
          model: "claude-sonnet-4-5-20241022",
        },
        {
          id: "2",
          name: "OpenAI GPT-4o",
          provider_type: "openai",
          model: "gpt-4o",
        },
      ]}
      providerTypes={[...PROVIDER_TYPES]}
    />
  ),
}`,...P.parameters?.docs?.source},description:{story:`Real component with pre-loaded providers (no Wails API calls).`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <CredentialsPage providers={[]} providerTypes={[...PROVIDER_TYPES]} />,
}`,...F.parameters?.docs?.source},description:{story:`Real component with empty providers list.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CredentialsPage
      providers={[]}
      providerTypes={[
        { name: "claude-code", label: "Claude Code", keyless: true, subscription: true },
        { name: "anthropic", label: "Anthropic" },
        { name: "openai", label: "OpenAI" },
        { name: "ollama", label: "Ollama", local: true, keyless: true },
      ]}
      models={[
        {
          model: "sonnet",
          provider: "claude-code",
          label: "Claude Code",
          local: false,
          installed: true,
          needs_key: false,
          subscription: true,
          note: "uses your Claude subscription",
          is_default: false,
        },
        {
          model: "llama3.2:3b",
          provider: "ollama",
          label: "Ollama",
          local: true,
          installed: true,
          needs_key: false,
          is_default: false,
        },
        {
          model: "claude-sonnet-4-20250514",
          provider: "anthropic",
          label: "Anthropic",
          local: false,
          installed: false,
          needs_key: true,
          is_default: false,
        },
      ]}
      detection={{
        detected: [
          {
            provider: "claude-code",
            label: "Claude Code",
            model: "sonnet",
            detail: "signed in on this Mac · uses your Claude subscription",
            subscription: true,
          },
          {
            provider: "ollama",
            label: "Ollama",
            model: "llama3.2:3b",
            detail: "running locally · content stays on this machine",
            subscription: false,
          },
        ],
        configured: false,
      }}
    />
  ),
}`,...I.parameters?.docs?.source},description:{story:`Settings → AI Models with the "Detected" section: Claude Code (uses your
Claude subscription) and a running Ollama, one Select click each — plus the
keyless Claude Code provider group with no key management.`,...I.parameters?.docs?.description}}}})))()}R();export{N as Default,I as DetectedProviders,F as Empty,P as WithProviders,L as __namedExportsOrder,M as default};