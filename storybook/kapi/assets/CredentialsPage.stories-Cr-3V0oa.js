import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$c as t,Bl as n,Co as r,Jo as i,Ko as a,Nc as o,Pc as s,Wd as c,el as l,fd as u,gl as d,hl as f,jo as p,ms as m,nu as h,ru as g,s as _,tu as v,zl as y}from"./iframe-xnhsufEQ.js";import{n as b,t as x}from"./circle-x-Db1EJHXS.js";import{n as S,t as C}from"./key-round-CL9NOO_m.js";import{i as w,n as T,r as E,t as D}from"./CredentialsPage-CWl55IMS.js";function O(){let[e,n]=k.useState([{id:`1`,name:`Production Anthropic`,provider_type:`anthropic`,model:`claude-sonnet-4-5-20241022`}]),[s,c]=k.useState(null),[l,u]=k.useState(``),[d,g]=k.useState(!1),_=()=>{c({id:``,name:``,provider_type:`anthropic`}),u(``)},b=k.useCallback(async()=>{if(!s)return;g(!0),await new Promise(e=>setTimeout(e,800));let e={...s,id:s.id||crypto.randomUUID().slice(0,8)};n(t=>{let n=t.findIndex(t=>t.id===e.id);if(n>=0){let r=[...t];return r[n]=e,r}return[...t,e]}),g(!1),c(null),u(``)},[s]),S=k.useCallback(e=>{n(t=>t.filter(t=>t.id!==e))},[]),w=k.useCallback(async e=>{n(t=>t.map(t=>t.id===e?{...t,testResult:`testing`}:t)),await new Promise(e=>setTimeout(e,1200));let t=Math.random()>.3;n(n=>n.map(n=>n.id===e?{...n,testResult:t?`success`:`error`}:n))},[]);return A.jsxs(`div`,{className:`p-6`,children:[A.jsxs(`div`,{className:`mb-6 flex items-center justify-between`,children:[A.jsxs(`div`,{children:[A.jsx(`h1`,{className:`text-xl font-semibold`,children:v(`dHzdnLMlCa8`,`AI Credentials`)}),A.jsx(`p`,{className:`mt-1 text-sm text-muted-foreground`,children:v(`j9NAq1hCIuE`,`API keys are stored in your OS keychain`)})]}),A.jsx(a,{size:`sm`,onClick:_,children:h(`1Yzt4RJlQZ1`,`{=m0} Add Provider`,{"=m0":A.jsx(t,{size:12})})})]}),A.jsx(`div`,{className:`space-y-2`,children:e.map(e=>A.jsxs(p,{className:`flex items-center gap-3 p-4`,children:[A.jsx(C,{size:18,className:`shrink-0 text-primary`}),A.jsxs(`div`,{className:`flex-1`,children:[A.jsxs(`div`,{className:`flex items-center gap-2`,children:[A.jsx(`span`,{className:`text-sm font-medium`,children:e.name}),A.jsx(i,{variant:`secondary`,children:e.provider_type}),e.testResult===`success`&&A.jsx(y,{size:14,className:`text-green-500`}),e.testResult===`error`&&A.jsx(x,{size:14,className:`text-destructive`})]}),e.model&&A.jsx(`p`,{className:`mt-0.5 text-xs text-muted-foreground`,children:h(`2V2ld5t3oYM`,`Model: {provider.model}`,{},{"provider.model":e.model})})]}),A.jsx(a,{variant:`ghost`,size:`icon-sm`,onClick:()=>w(e.id),disabled:e.testResult===`testing`,"aria-label":v(`8N3pbKs9gxr`,`Test {name}`,{name:e.name}),children:e.testResult===`testing`?A.jsx(f,{size:14,className:`animate-spin`}):A.jsx(E,{size:14})}),A.jsx(a,{variant:`ghost`,size:`icon-sm`,onClick:()=>S(e.id),className:`hover:bg-destructive/10 hover:text-destructive`,"aria-label":v(`fps6VI8jjsM`,`Delete {name}`,{name:e.name}),children:A.jsx(o,{size:14})})]},e.id))}),s&&A.jsxs(p,{className:`mt-4 p-4`,children:[A.jsx(`h3`,{className:`mb-3 text-sm font-medium`,children:v(`i7frhhVzfcp`,`New Provider`)}),A.jsxs(`div`,{className:`grid grid-cols-2 gap-3`,children:[A.jsxs(`div`,{children:[A.jsx(m,{className:`mb-1 block text-xs text-muted-foreground`,children:v(`7FAPLVXTDKm`,`Name`)}),A.jsx(r,{type:`text`,value:s.name,onChange:e=>c({...s,name:e.target.value}),placeholder:v(`cWjF50spG0b`,`My OpenAI Key`)})]}),A.jsxs(`div`,{children:[A.jsx(m,{className:`mb-1 block text-xs text-muted-foreground`,children:v(`lhQziaJnSKQ`,`Provider`)}),A.jsx(`select`,{value:s.provider_type,onChange:e=>c({...s,provider_type:e.target.value}),className:`h-8 w-full rounded-lg border border-input bg-transparent px-2 py-1 text-base md:text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 dark:bg-input/30`,children:j.map(e=>A.jsx(`option`,{value:e.name,translate:`no`,children:e.label},e.name))})]}),A.jsxs(`div`,{children:[A.jsx(m,{className:`mb-1 block text-xs text-muted-foreground`,children:v(`43TfMXOjTZ0`,`Model`)}),A.jsx(r,{type:`text`,value:s.model??``,onChange:e=>c({...s,model:e.target.value}),placeholder:v(`9RqveZHAfpV`,`gpt-4o`)})]}),A.jsxs(`div`,{children:[A.jsx(m,{className:`mb-1 block text-xs text-muted-foreground`,children:v(`5JsM8VvKiCY`,`API Key`)}),A.jsx(r,{type:`password`,value:l,onChange:e=>u(e.target.value),placeholder:v(`hsyglyj9j2L`,`sk-...`)})]})]}),A.jsxs(`div`,{className:`mt-3 flex gap-2`,children:[A.jsxs(a,{size:`sm`,onClick:b,disabled:!s.name||d,children:[d&&A.jsx(f,{size:12,className:`animate-spin`}),d?v(`gmO5XozAjmf`,`Saving...`):v(`8Jj1Z4mucyU`,`Save to Keychain`)]}),A.jsx(a,{variant:`outline`,size:`sm`,onClick:()=>c(null),children:v(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}var k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{g(),k=c(),l(),s(),w(),S(),d(),n(),b(),_(),T(),A=u(),j=[{name:`anthropic`,label:`Anthropic`},{name:`openai`,label:`OpenAI`},{name:`gemini`,label:`Gemini`},{name:`azureopenai`,label:`Azure OpenAI`},{name:`ollama`,label:`Ollama`}],M={title:`Interactions/Credential Management`,component:O,tags:[`autodocs`],parameters:{docs:{description:{component:`Demonstrates adding AI providers, saving API keys to the OS keychain with a spinner, testing connections with success/failure states, and deletion.`}}}},N={},P={render:()=>A.jsx(D,{providers:[{id:`1`,name:`Production Anthropic`,provider_type:`anthropic`,model:`claude-sonnet-4-5-20241022`},{id:`2`,name:`OpenAI GPT-4o`,provider_type:`openai`,model:`gpt-4o`}],providerTypes:[...j]})},F={render:()=>A.jsx(D,{providers:[],providerTypes:[...j]})},I={render:()=>A.jsx(D,{providers:[],providerTypes:[{name:`claude-code`,label:`Claude Code`,keyless:!0,subscription:!0},{name:`anthropic`,label:`Anthropic`},{name:`openai`,label:`OpenAI`},{name:`ollama`,label:`Ollama`,local:!0,keyless:!0}],models:[{model:`sonnet`,provider:`claude-code`,label:`Claude Code`,local:!1,installed:!0,needs_key:!1,subscription:!0,note:`uses your Claude subscription`,is_default:!1},{model:`llama3.2:3b`,provider:`ollama`,label:`Ollama`,local:!0,installed:!0,needs_key:!1,is_default:!1},{model:`claude-sonnet-4-20250514`,provider:`anthropic`,label:`Anthropic`,local:!1,installed:!1,needs_key:!0,is_default:!1}],detection:{detected:[{provider:`claude-code`,label:`Claude Code`,model:`sonnet`,detail:`signed in on this Mac · uses your Claude subscription`,subscription:!0},{provider:`ollama`,label:`Ollama`,model:`llama3.2:3b`,detail:`running locally · content stays on this machine`,subscription:!1}],configured:!1}})},L=[`Default`,`WithProviders`,`Empty`,`DetectedProviders`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source},description:{story:`App settings › AI Models with the "Detected" section: Claude Code (uses your
Claude subscription) and a running Ollama, one Select click each — plus the
keyless Claude Code provider group with no key management.`,...I.parameters?.docs?.description}}}})))()}R();export{N as Default,I as DetectedProviders,F as Empty,P as WithProviders,L as __namedExportsOrder,M as default};