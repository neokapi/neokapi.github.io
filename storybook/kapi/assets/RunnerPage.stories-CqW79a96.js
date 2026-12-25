import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$d as t,Jl as n,Jo as r,No as i,Tl as a,Yl as o,cu as s,dl as c,du as l,fu as u,ii as d,lu as f,s as p,ul as m,uu as h,wl as g,xd as _}from"./iframe-zM6wRWtY.js";import{n as v,t as y}from"./circle-x-BHTAgKGV.js";import{n as b,t as x}from"./PipelineProgress-CCdwFFRG.js";var S,C;function w(){return(w=e((()=>{f(),(S={name:`square`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]}).node,C=s(S)})))()}function T({flowName:e,flow:t,autoRun:a=!1,simulateError:o=!1,fileCount:s=3,stepDurationMs:c=800}){let[u,f]=E.useState(`idle`),[p,_]=E.useState({current:0,total:s}),[v,b]=E.useState(``),[S,w]=E.useState(t.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),[T,O]=E.useState([]),[k,A]=E.useState(0),j=E.useCallback((e,t)=>{O(n=>[...n,{type:e,message:t,ts:Date.now()}])},[]),M=E.useCallback(async()=>{f(`running`),_({current:0,total:s}),w(t.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),O([]),A(0);let e=Date.now(),n=Array.from({length:s},(e,t)=>`src/locales/en/messages-${t+1}.json`);j(`state`,`Flow execution started`);for(let r=0;r<n.length;r++){let i=n[r];b(i),_({current:r,total:n.length}),j(`progress`,`Processing ${i}`);for(let n=0;n<t.steps.length;n++)if(j(`trace`,`  ${t.steps[n].tool}: processing ${i}`),w(e=>e.map((e,t)=>t===n?{...e,parts_in:e.parts_in+30}:e)),await new Promise(e=>setTimeout(e,c)),A(Date.now()-e),w(e=>e.map((e,t)=>t===n?{...e,parts_out:e.parts_out+30}:e)),o&&r===1&&n===1){j(`error`,`Error in ${t.steps[n].tool}: connection timeout to AI provider`),f(`error`);return}_({current:r+1,total:n.length}),j(`complete`,`Completed ${i}`)}b(``);let r=((Date.now()-e)/1e3).toFixed(1);j(`complete`,`Flow completed: ${n.length} files in ${r}s`),f(`complete`)},[t,s,c,o,j]),N=E.useCallback(()=>{f(`canceled`),j(`state`,`Flow execution canceled by user`)},[j]);E.useEffect(()=>{if(a){let e=setTimeout(M,500);return()=>clearTimeout(e)}},[a,M]);let P={idle:null,running:D.jsx(g,{size:16,className:`animate-spin text-primary`}),complete:D.jsx(n,{size:16,className:`text-green-500`}),error:D.jsx(y,{size:16,className:`text-destructive`}),canceled:D.jsx(y,{size:16,className:`text-muted-foreground`})},F=p.total>0?Math.round(p.current/p.total*100):0;return D.jsxs(`div`,{className:`p-6`,children:[D.jsxs(`div`,{className:`mb-4 flex items-center gap-3`,children:[D.jsx(`h2`,{className:`text-lg font-medium`,children:l(`3ohd4C0LGfv`,`Run: {flowName}`,{},{flowName:e})}),P[u],u===`running`&&k>0&&D.jsx(`span`,{className:`text-xs text-muted-foreground`,children:l(`7UXXdQsg2Y1`,`{value}s`,{},{value:(k/1e3).toFixed(1)})})]}),D.jsxs(i,{className:`mb-4 p-3`,children:[D.jsx(`h3`,{className:`mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:h(`91dZtZYhGhm`,`Pipeline`)}),D.jsx(x,{steps:t.steps,snapshots:S,runState:u})]}),D.jsxs(`div`,{className:`mb-4 flex gap-2`,children:[u===`idle`&&D.jsx(r,{onClick:M,"data-testid":`run-button`,children:l(`aMBVdvUehjy`,`{=m0} Run Flow`,{"=m0":D.jsx(m,{size:14})})}),u===`running`&&D.jsx(r,{variant:`outline`,onClick:N,className:`border-destructive text-destructive hover:bg-destructive/10`,children:l(`7heE9xPdpdn`,`{=m0} Cancel`,{"=m0":D.jsx(C,{size:14})})}),(u===`complete`||u===`error`||u===`canceled`)&&D.jsx(r,{variant:`outline`,onClick:()=>{f(`idle`),O([]),_({current:0,total:s})},children:h(`kBBGWTmlUYe`,`Reset`)})]}),(u===`running`||u===`complete`)&&D.jsxs(`div`,{className:`mb-4`,children:[D.jsx(`div`,{className:`mb-1 flex justify-between text-xs text-muted-foreground`,children:l(`dz8y44WOCBC`,`{=m0}{value}{/=m0} {=m2}{progressPct}%{/=m2}`,{"=m0":D.jsx(`span`,{children:v||`${p.current} / ${p.total} files`}),"=m2":D.jsxs(`span`,{children:[F,`%`]})},{value:v||`${p.current} / ${p.total} files`,progressPct:F})}),D.jsx(`div`,{className:`h-2 overflow-hidden rounded-full bg-accent`,role:`progressbar`,"aria-valuenow":p.current,"aria-valuemin":0,"aria-valuemax":p.total,children:D.jsx(`div`,{className:`h-full rounded-full bg-primary transition-all duration-500`,style:{width:`${F}%`}})})]}),T.length>0&&D.jsxs(i,{children:[D.jsx(`h3`,{className:`border-b border-border px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:l(`4QsTWLmaaDg`,`Output ({events.length} events)`,{},{"events.length":T.length})}),D.jsx(d,{className:`max-h-48`,children:D.jsx(`div`,{className:`p-3 font-mono text-xs`,children:T.map((e,t)=>D.jsx(`div`,{className:`py-0.5 ${e.type===`error`?`text-destructive`:e.type===`complete`?`text-green-500`:e.type===`trace`?`text-muted-foreground`:`text-foreground`}`,children:e.message},t))})})]})]})}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{u(),E=t(),c(),w(),o(),v(),a(),p(),b(),D=_(),O={title:`Interactions/Flow Execution`,component:T,tags:[`autodocs`],parameters:{docs:{description:{component:`Demonstrates flow execution with live progress bars, step highlighting, event streaming, error handling, and cancellation.`}}}},k={args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`,config:{provider:`anthropic`}},{tool:`qa`}]}}},A={name:`Auto-run (3 files, 2 steps)`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,fileCount:3,stepDurationMs:600}},j={name:`Long pipeline (5 files, 4 steps)`,args:{flowName:`full-pipeline`,flow:{steps:[{tool:`recycle`},{tool:`translate`},{tool:`qa`},{tool:`qa`}]},autoRun:!0,fileCount:5,stepDurationMs:400}},M={name:`Error during execution`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,simulateError:!0,fileCount:3,stepDurationMs:500}},N={name:`Single file (fast)`,args:{flowName:`pseudo`,flow:{steps:[{tool:`pseudo-translate`}]},autoRun:!0,fileCount:1,stepDurationMs:300}},P=[`IdleState`,`AutoRunThreeFiles`,`LongPipeline`,`ErrorDuringExecution`,`SingleFileQuick`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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