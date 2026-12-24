import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bc as t,Bl as n,Hl as r,Lo as i,Rl as a,So as o,Tl as s,Vc as c,Vl as l,Yr as u,Zu as d,el as f,kd as p,s as m,tl as h,wl as g,zl as _}from"./iframe-D2bu5ei3.js";import{n as v,t as y}from"./circle-x-CKegyrV5.js";import{n as b,t as x}from"./PipelineProgress-DS2kgGmT.js";var S,C;function w(){return(w=e((()=>{_(),(S={name:`square`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]}).node,C=a(S)})))()}function T({flowName:e,flow:r,autoRun:a=!1,simulateError:s=!1,fileCount:c=3,stepDurationMs:d=800}){let[p,m]=E.useState(`idle`),[h,_]=E.useState({current:0,total:c}),[v,b]=E.useState(``),[S,w]=E.useState(r.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),[T,O]=E.useState([]),[k,A]=E.useState(0),j=E.useCallback((e,t)=>{O(n=>[...n,{type:e,message:t,ts:Date.now()}])},[]),M=E.useCallback(async()=>{m(`running`),_({current:0,total:c}),w(r.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),O([]),A(0);let e=Date.now(),t=Array.from({length:c},(e,t)=>`src/locales/en/messages-${t+1}.json`);j(`state`,`Flow execution started`);for(let n=0;n<t.length;n++){let i=t[n];b(i),_({current:n,total:t.length}),j(`progress`,`Processing ${i}`);for(let t=0;t<r.steps.length;t++)if(j(`trace`,`  ${r.steps[t].tool}: processing ${i}`),w(e=>e.map((e,n)=>n===t?{...e,parts_in:e.parts_in+30}:e)),await new Promise(e=>setTimeout(e,d)),A(Date.now()-e),w(e=>e.map((e,n)=>n===t?{...e,parts_out:e.parts_out+30}:e)),s&&n===1&&t===1){j(`error`,`Error in ${r.steps[t].tool}: connection timeout to AI provider`),m(`error`);return}_({current:n+1,total:t.length}),j(`complete`,`Completed ${i}`)}b(``);let n=((Date.now()-e)/1e3).toFixed(1);j(`complete`,`Flow completed: ${t.length} files in ${n}s`),m(`complete`)},[r,c,d,s,j]),N=E.useCallback(()=>{m(`canceled`),j(`state`,`Flow execution canceled by user`)},[j]);E.useEffect(()=>{if(a){let e=setTimeout(M,500);return()=>clearTimeout(e)}},[a,M]);let P={idle:null,running:D.jsx(f,{size:16,className:`animate-spin text-primary`}),complete:D.jsx(g,{size:16,className:`text-green-500`}),error:D.jsx(y,{size:16,className:`text-destructive`}),canceled:D.jsx(y,{size:16,className:`text-muted-foreground`})},F=h.total>0?Math.round(h.current/h.total*100):0;return D.jsxs(`div`,{className:`p-6`,children:[D.jsxs(`div`,{className:`mb-4 flex items-center gap-3`,children:[D.jsx(`h2`,{className:`text-lg font-medium`,children:l(`3ohd4C0LGfv`,`Run: {flowName}`,{},{flowName:e})}),P[p],p===`running`&&k>0&&D.jsx(`span`,{className:`text-xs text-muted-foreground`,children:l(`7UXXdQsg2Y1`,`{value}s`,{},{value:(k/1e3).toFixed(1)})})]}),D.jsxs(o,{className:`mb-4 p-3`,children:[D.jsx(`h3`,{className:`mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:n(`91dZtZYhGhm`,`Pipeline`)}),D.jsx(x,{steps:r.steps,snapshots:S,runState:p})]}),D.jsxs(`div`,{className:`mb-4 flex gap-2`,children:[p===`idle`&&D.jsx(i,{onClick:M,"data-testid":`run-button`,children:l(`aMBVdvUehjy`,`{=m0} Run Flow`,{"=m0":D.jsx(t,{size:14})})}),p===`running`&&D.jsx(i,{variant:`outline`,onClick:N,className:`border-destructive text-destructive hover:bg-destructive/10`,children:l(`7heE9xPdpdn`,`{=m0} Cancel`,{"=m0":D.jsx(C,{size:14})})}),(p===`complete`||p===`error`||p===`canceled`)&&D.jsx(i,{variant:`outline`,onClick:()=>{m(`idle`),O([]),_({current:0,total:c})},children:n(`kBBGWTmlUYe`,`Reset`)})]}),(p===`running`||p===`complete`)&&D.jsxs(`div`,{className:`mb-4`,children:[D.jsx(`div`,{className:`mb-1 flex justify-between text-xs text-muted-foreground`,children:l(`dz8y44WOCBC`,`{=m0}{value}{/=m0} {=m2}{progressPct}%{/=m2}`,{"=m0":D.jsx(`span`,{children:v||`${h.current} / ${h.total} files`}),"=m2":D.jsxs(`span`,{children:[F,`%`]})},{value:v||`${h.current} / ${h.total} files`,progressPct:F})}),D.jsx(`div`,{className:`h-2 overflow-hidden rounded-full bg-accent`,role:`progressbar`,"aria-valuenow":h.current,"aria-valuemin":0,"aria-valuemax":h.total,children:D.jsx(`div`,{className:`h-full rounded-full bg-primary transition-all duration-500`,style:{width:`${F}%`}})})]}),T.length>0&&D.jsxs(o,{children:[D.jsx(`h3`,{className:`border-b border-border px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:l(`4QsTWLmaaDg`,`Output ({events.length} events)`,{},{"events.length":T.length})}),D.jsx(u,{className:`max-h-48`,children:D.jsx(`div`,{className:`p-3 font-mono text-xs`,children:T.map((e,t)=>D.jsx(`div`,{className:`py-0.5 ${e.type===`error`?`text-destructive`:e.type===`complete`?`text-green-500`:e.type===`trace`?`text-muted-foreground`:`text-foreground`}`,children:e.message},t))})})]})]})}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{r(),E=p(),c(),w(),s(),v(),h(),m(),b(),D=d(),O={title:`Interactions/Flow Execution`,component:T,tags:[`autodocs`],parameters:{docs:{description:{component:`Demonstrates flow execution with live progress bars, step highlighting, event streaming, error handling, and cancellation.`}}}},k={args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`,config:{provider:`anthropic`}},{tool:`qa`}]}}},A={name:`Auto-run (3 files, 2 steps)`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,fileCount:3,stepDurationMs:600}},j={name:`Long pipeline (5 files, 4 steps)`,args:{flowName:`full-pipeline`,flow:{steps:[{tool:`recycle`},{tool:`translate`},{tool:`qa`},{tool:`qa`}]},autoRun:!0,fileCount:5,stepDurationMs:400}},M={name:`Error during execution`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,simulateError:!0,fileCount:3,stepDurationMs:500}},N={name:`Single file (fast)`,args:{flowName:`pseudo`,flow:{steps:[{tool:`pseudo-translate`}]},autoRun:!0,fileCount:1,stepDurationMs:300}},P=[`IdleState`,`AutoRunThreeFiles`,`LongPipeline`,`ErrorDuringExecution`,`SingleFileQuick`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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