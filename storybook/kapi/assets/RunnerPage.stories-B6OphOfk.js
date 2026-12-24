import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Jc as t,Jl as n,Kl as r,Ld as i,Ml as a,Nl as o,Xl as s,Xr as c,Yc as l,Yl as u,ad as d,cl as f,ll as p,ql as m,s as h,wo as g,zo as _}from"./iframe-C4bCliJN.js";import{n as v,t as y}from"./circle-x-LDMZabcF.js";import{n as b,t as x}from"./PipelineProgress-BuKhNe0A.js";var S,C;function w(){return(w=e((()=>{m(),(S={name:`square`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]}).node,C=r(S)})))()}function T({flowName:e,flow:r,autoRun:i=!1,simulateError:o=!1,fileCount:s=3,stepDurationMs:l=800}){let[d,p]=E.useState(`idle`),[m,h]=E.useState({current:0,total:s}),[v,b]=E.useState(``),[S,w]=E.useState(r.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),[T,O]=E.useState([]),[k,A]=E.useState(0),j=E.useCallback((e,t)=>{O(n=>[...n,{type:e,message:t,ts:Date.now()}])},[]),M=E.useCallback(async()=>{p(`running`),h({current:0,total:s}),w(r.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),O([]),A(0);let e=Date.now(),t=Array.from({length:s},(e,t)=>`src/locales/en/messages-${t+1}.json`);j(`state`,`Flow execution started`);for(let n=0;n<t.length;n++){let i=t[n];b(i),h({current:n,total:t.length}),j(`progress`,`Processing ${i}`);for(let t=0;t<r.steps.length;t++)if(j(`trace`,`  ${r.steps[t].tool}: processing ${i}`),w(e=>e.map((e,n)=>n===t?{...e,parts_in:e.parts_in+30}:e)),await new Promise(e=>setTimeout(e,l)),A(Date.now()-e),w(e=>e.map((e,n)=>n===t?{...e,parts_out:e.parts_out+30}:e)),o&&n===1&&t===1){j(`error`,`Error in ${r.steps[t].tool}: connection timeout to AI provider`),p(`error`);return}h({current:n+1,total:t.length}),j(`complete`,`Completed ${i}`)}b(``);let n=((Date.now()-e)/1e3).toFixed(1);j(`complete`,`Flow completed: ${t.length} files in ${n}s`),p(`complete`)},[r,s,l,o,j]),N=E.useCallback(()=>{p(`canceled`),j(`state`,`Flow execution canceled by user`)},[j]);E.useEffect(()=>{if(i){let e=setTimeout(M,500);return()=>clearTimeout(e)}},[i,M]);let P={idle:null,running:D.jsx(f,{size:16,className:`animate-spin text-primary`}),complete:D.jsx(a,{size:16,className:`text-green-500`}),error:D.jsx(y,{size:16,className:`text-destructive`}),canceled:D.jsx(y,{size:16,className:`text-muted-foreground`})},F=m.total>0?Math.round(m.current/m.total*100):0;return D.jsxs(`div`,{className:`p-6`,children:[D.jsxs(`div`,{className:`mb-4 flex items-center gap-3`,children:[D.jsx(`h2`,{className:`text-lg font-medium`,children:u(`3ohd4C0LGfv`,`Run: {flowName}`,{},{flowName:e})}),P[d],d===`running`&&k>0&&D.jsx(`span`,{className:`text-xs text-muted-foreground`,children:u(`7UXXdQsg2Y1`,`{value}s`,{},{value:(k/1e3).toFixed(1)})})]}),D.jsxs(g,{className:`mb-4 p-3`,children:[D.jsx(`h3`,{className:`mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:n(`91dZtZYhGhm`,`Pipeline`)}),D.jsx(x,{steps:r.steps,snapshots:S,runState:d})]}),D.jsxs(`div`,{className:`mb-4 flex gap-2`,children:[d===`idle`&&D.jsx(_,{onClick:M,"data-testid":`run-button`,children:u(`aMBVdvUehjy`,`{=m0} Run Flow`,{"=m0":D.jsx(t,{size:14})})}),d===`running`&&D.jsx(_,{variant:`outline`,onClick:N,className:`border-destructive text-destructive hover:bg-destructive/10`,children:u(`7heE9xPdpdn`,`{=m0} Cancel`,{"=m0":D.jsx(C,{size:14})})}),(d===`complete`||d===`error`||d===`canceled`)&&D.jsx(_,{variant:`outline`,onClick:()=>{p(`idle`),O([]),h({current:0,total:s})},children:n(`kBBGWTmlUYe`,`Reset`)})]}),(d===`running`||d===`complete`)&&D.jsxs(`div`,{className:`mb-4`,children:[D.jsx(`div`,{className:`mb-1 flex justify-between text-xs text-muted-foreground`,children:u(`dz8y44WOCBC`,`{=m0}{value}{/=m0} {=m2}{progressPct}%{/=m2}`,{"=m0":D.jsx(`span`,{children:v||`${m.current} / ${m.total} files`}),"=m2":D.jsxs(`span`,{children:[F,`%`]})},{value:v||`${m.current} / ${m.total} files`,progressPct:F})}),D.jsx(`div`,{className:`h-2 overflow-hidden rounded-full bg-accent`,role:`progressbar`,"aria-valuenow":m.current,"aria-valuemin":0,"aria-valuemax":m.total,children:D.jsx(`div`,{className:`h-full rounded-full bg-primary transition-all duration-500`,style:{width:`${F}%`}})})]}),T.length>0&&D.jsxs(g,{children:[D.jsx(`h3`,{className:`border-b border-border px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:u(`4QsTWLmaaDg`,`Output ({events.length} events)`,{},{"events.length":T.length})}),D.jsx(c,{className:`max-h-48`,children:D.jsx(`div`,{className:`p-3 font-mono text-xs`,children:T.map((e,t)=>D.jsx(`div`,{className:`py-0.5 ${e.type===`error`?`text-destructive`:e.type===`complete`?`text-green-500`:e.type===`trace`?`text-muted-foreground`:`text-foreground`}`,children:e.message},t))})})]})]})}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{s(),E=i(),l(),w(),o(),v(),p(),h(),b(),D=d(),O={title:`Interactions/Flow Execution`,component:T,tags:[`autodocs`],parameters:{docs:{description:{component:`Demonstrates flow execution with live progress bars, step highlighting, event streaming, error handling, and cancellation.`}}}},k={args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`,config:{provider:`anthropic`}},{tool:`qa`}]}}},A={name:`Auto-run (3 files, 2 steps)`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,fileCount:3,stepDurationMs:600}},j={name:`Long pipeline (5 files, 4 steps)`,args:{flowName:`full-pipeline`,flow:{steps:[{tool:`recycle`},{tool:`translate`},{tool:`qa`},{tool:`qa`}]},autoRun:!0,fileCount:5,stepDurationMs:400}},M={name:`Error during execution`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,simulateError:!0,fileCount:3,stepDurationMs:500}},N={name:`Single file (fast)`,args:{flowName:`pseudo`,flow:{steps:[{tool:`pseudo-translate`}]},autoRun:!0,fileCount:1,stepDurationMs:300}},P=[`IdleState`,`AutoRunThreeFiles`,`LongPipeline`,`ErrorDuringExecution`,`SingleFileQuick`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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