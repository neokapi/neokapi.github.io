import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gl as t,Kl as n,Lo as r,Sd as i,al as a,au as o,bl as s,cu as c,ef as l,lu as u,ol as d,ou as f,ri as p,s as m,su as h,ts as g,yl as _}from"./iframe-DtXClsPA.js";import{n as v,t as y}from"./circle-x-BU3V-mM2.js";import{n as b,t as x}from"./PipelineProgress-VRc_TARG.js";var S,C;function w(){return(w=e((()=>{f(),(S={name:`square`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]}).node,C=o(S)})))()}function T({flowName:e,flow:n,autoRun:i=!1,simulateError:o=!1,fileCount:s=3,stepDurationMs:l=800}){let[u,d]=E.useState(`idle`),[f,m]=E.useState({current:0,total:s}),[v,b]=E.useState(``),[S,w]=E.useState(n.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),[T,O]=E.useState([]),[k,A]=E.useState(0),j=E.useCallback((e,t)=>{O(n=>[...n,{type:e,message:t,ts:Date.now()}])},[]),M=E.useCallback(async()=>{d(`running`),m({current:0,total:s}),w(n.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),O([]),A(0);let e=Date.now(),t=Array.from({length:s},(e,t)=>`src/locales/en/messages-${t+1}.json`);j(`state`,`Flow execution started`);for(let r=0;r<t.length;r++){let i=t[r];b(i),m({current:r,total:t.length}),j(`progress`,`Processing ${i}`);for(let t=0;t<n.steps.length;t++)if(j(`trace`,`  ${n.steps[t].tool}: processing ${i}`),w(e=>e.map((e,n)=>n===t?{...e,parts_in:e.parts_in+30}:e)),await new Promise(e=>setTimeout(e,l)),A(Date.now()-e),w(e=>e.map((e,n)=>n===t?{...e,parts_out:e.parts_out+30}:e)),o&&r===1&&t===1){j(`error`,`Error in ${n.steps[t].tool}: connection timeout to AI provider`),d(`error`);return}m({current:r+1,total:t.length}),j(`complete`,`Completed ${i}`)}b(``);let r=((Date.now()-e)/1e3).toFixed(1);j(`complete`,`Flow completed: ${t.length} files in ${r}s`),d(`complete`)},[n,s,l,o,j]),N=E.useCallback(()=>{d(`canceled`),j(`state`,`Flow execution canceled by user`)},[j]);E.useEffect(()=>{if(i){let e=setTimeout(M,500);return()=>clearTimeout(e)}},[i,M]);let P={idle:null,running:D.jsx(_,{size:16,className:`animate-spin text-primary`}),complete:D.jsx(t,{size:16,className:`text-green-500`}),error:D.jsx(y,{size:16,className:`text-destructive`}),canceled:D.jsx(y,{size:16,className:`text-muted-foreground`})},F=f.total>0?Math.round(f.current/f.total*100):0;return D.jsxs(`div`,{className:`p-6`,children:[D.jsxs(`div`,{className:`mb-4 flex items-center gap-3`,children:[D.jsx(`h2`,{className:`text-lg font-medium`,children:c(`3ohd4C0LGfv`,`Run: {flowName}`,{},{flowName:e})}),P[u],u===`running`&&k>0&&D.jsx(`span`,{className:`text-xs text-muted-foreground`,children:c(`7UXXdQsg2Y1`,`{value}s`,{},{value:(k/1e3).toFixed(1)})})]}),D.jsxs(r,{className:`mb-4 p-3`,children:[D.jsx(`h3`,{className:`mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:h(`91dZtZYhGhm`,`Pipeline`)}),D.jsx(x,{steps:n.steps,snapshots:S,runState:u})]}),D.jsxs(`div`,{className:`mb-4 flex gap-2`,children:[u===`idle`&&D.jsx(g,{onClick:M,"data-testid":`run-button`,children:c(`aMBVdvUehjy`,`{=m0} Run Flow`,{"=m0":D.jsx(a,{size:14})})}),u===`running`&&D.jsx(g,{variant:`outline`,onClick:N,className:`border-destructive text-destructive hover:bg-destructive/10`,children:c(`7heE9xPdpdn`,`{=m0} Cancel`,{"=m0":D.jsx(C,{size:14})})}),(u===`complete`||u===`error`||u===`canceled`)&&D.jsx(g,{variant:`outline`,onClick:()=>{d(`idle`),O([]),m({current:0,total:s})},children:h(`kBBGWTmlUYe`,`Reset`)})]}),(u===`running`||u===`complete`)&&D.jsxs(`div`,{className:`mb-4`,children:[D.jsx(`div`,{className:`mb-1 flex justify-between text-xs text-muted-foreground`,children:c(`dz8y44WOCBC`,`{=m0}{value}{/=m0} {=m2}{progressPct}%{/=m2}`,{"=m0":D.jsx(`span`,{children:v||`${f.current} / ${f.total} files`}),"=m2":D.jsxs(`span`,{children:[F,`%`]})},{value:v||`${f.current} / ${f.total} files`,progressPct:F})}),D.jsx(`div`,{className:`h-2 overflow-hidden rounded-full bg-accent`,role:`progressbar`,"aria-valuenow":f.current,"aria-valuemin":0,"aria-valuemax":f.total,children:D.jsx(`div`,{className:`h-full rounded-full bg-primary transition-all duration-500`,style:{width:`${F}%`}})})]}),T.length>0&&D.jsxs(r,{children:[D.jsx(`h3`,{className:`border-b border-border px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:c(`4QsTWLmaaDg`,`Output ({events.length} events)`,{},{"events.length":T.length})}),D.jsx(p,{className:`max-h-48`,children:D.jsx(`div`,{className:`p-3 font-mono text-xs`,children:T.map((e,t)=>D.jsx(`div`,{className:`py-0.5 ${e.type===`error`?`text-destructive`:e.type===`complete`?`text-green-500`:e.type===`trace`?`text-muted-foreground`:`text-foreground`}`,children:e.message},t))})})]})]})}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{u(),E=l(),d(),w(),n(),v(),s(),m(),b(),D=i(),O={title:`Interactions/Flow Execution`,component:T,tags:[`autodocs`],parameters:{docs:{description:{component:`Demonstrates flow execution with live progress bars, step highlighting, event streaming, error handling, and cancellation.`}}}},k={args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`,config:{provider:`anthropic`}},{tool:`qa`}]}}},A={name:`Auto-run (3 files, 2 steps)`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,fileCount:3,stepDurationMs:600}},j={name:`Long pipeline (5 files, 4 steps)`,args:{flowName:`full-pipeline`,flow:{steps:[{tool:`recycle`},{tool:`translate`},{tool:`qa`},{tool:`qa`}]},autoRun:!0,fileCount:5,stepDurationMs:400}},M={name:`Error during execution`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,simulateError:!0,fileCount:3,stepDurationMs:500}},N={name:`Single file (fast)`,args:{flowName:`pseudo`,flow:{steps:[{tool:`pseudo-translate`}]},autoRun:!0,fileCount:1,stepDurationMs:300}},P=[`IdleState`,`AutoRunThreeFiles`,`LongPipeline`,`ErrorDuringExecution`,`SingleFileQuick`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    flowName: "translate-and-qa",
    flow: {
      steps: [{ tool: "translate", config: { provider: "anthropic" } }, { tool: "qa" }],
    },
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Auto-run (3 files, 2 steps)",
  args: {
    flowName: "translate-and-qa",
    flow: {
      steps: [{ tool: "translate" }, { tool: "qa" }],
    },
    autoRun: true,
    fileCount: 3,
    stepDurationMs: 600,
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Long pipeline (5 files, 4 steps)",
  args: {
    flowName: "full-pipeline",
    flow: {
      steps: [{ tool: "recycle" }, { tool: "translate" }, { tool: "qa" }, { tool: "qa" }],
    },
    autoRun: true,
    fileCount: 5,
    stepDurationMs: 400,
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Error during execution",
  args: {
    flowName: "translate-and-qa",
    flow: {
      steps: [{ tool: "translate" }, { tool: "qa" }],
    },
    autoRun: true,
    simulateError: true,
    fileCount: 3,
    stepDurationMs: 500,
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Single file (fast)",
  args: {
    flowName: "pseudo",
    flow: {
      steps: [{ tool: "pseudo-translate" }],
    },
    autoRun: true,
    fileCount: 1,
    stepDurationMs: 300,
  },
}`,...N.parameters?.docs?.source}}}})))()}F();export{A as AutoRunThreeFiles,M as ErrorDuringExecution,k as IdleState,j as LongPipeline,N as SingleFileQuick,P as __namedExportsOrder,O as default};