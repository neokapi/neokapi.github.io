import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$l as t,Al as n,Ed as r,Po as i,Yo as a,_u as o,ei as s,eu as c,gl as l,gu as u,hl as d,hu as f,if as p,kl as m,mu as h,pu as g,s as _}from"./iframe-Cm6A0rsz.js";import{n as v,t as y}from"./circle-x-C1zCxjSj.js";import{n as b,t as x}from"./PipelineProgress-C2IgMTnu.js";var S,C;function w(){return(w=e((()=>{h(),(S={name:`square`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]}).node,C=g(S)})))()}function T({flowName:e,flow:n,autoRun:r=!1,simulateError:o=!1,fileCount:c=3,stepDurationMs:l=800}){let[p,h]=E.useState(`idle`),[g,_]=E.useState({current:0,total:c}),[v,b]=E.useState(``),[S,w]=E.useState(n.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),[T,O]=E.useState([]),[k,A]=E.useState(0),j=E.useCallback((e,t)=>{O(n=>[...n,{type:e,message:t,ts:Date.now()}])},[]),M=E.useCallback(async()=>{h(`running`),_({current:0,total:c}),w(n.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),O([]),A(0);let e=Date.now(),t=Array.from({length:c},(e,t)=>`src/locales/en/messages-${t+1}.json`);j(`state`,`Flow execution started`);for(let r=0;r<t.length;r++){let i=t[r];b(i),_({current:r,total:t.length}),j(`progress`,`Processing ${i}`);for(let t=0;t<n.steps.length;t++)if(j(`trace`,`  ${n.steps[t].tool}: processing ${i}`),w(e=>e.map((e,n)=>n===t?{...e,parts_in:e.parts_in+30}:e)),await new Promise(e=>setTimeout(e,l)),A(Date.now()-e),w(e=>e.map((e,n)=>n===t?{...e,parts_out:e.parts_out+30}:e)),o&&r===1&&t===1){j(`error`,`Error in ${n.steps[t].tool}: connection timeout to AI provider`),h(`error`);return}_({current:r+1,total:t.length}),j(`complete`,`Completed ${i}`)}b(``);let r=((Date.now()-e)/1e3).toFixed(1);j(`complete`,`Flow completed: ${t.length} files in ${r}s`),h(`complete`)},[n,c,l,o,j]),N=E.useCallback(()=>{h(`canceled`),j(`state`,`Flow execution canceled by user`)},[j]);E.useEffect(()=>{if(r){let e=setTimeout(M,500);return()=>clearTimeout(e)}},[r,M]);let P={idle:null,running:D.jsx(m,{size:16,className:`animate-spin text-primary`}),complete:D.jsx(t,{size:16,className:`text-green-500`}),error:D.jsx(y,{size:16,className:`text-destructive`}),canceled:D.jsx(y,{size:16,className:`text-muted-foreground`})},F=g.total>0?Math.round(g.current/g.total*100):0;return D.jsxs(`div`,{className:`p-6`,children:[D.jsxs(`div`,{className:`mb-4 flex items-center gap-3`,children:[D.jsx(`h2`,{className:`text-lg font-medium`,children:u(`3ohd4C0LGfv`,`Run: {flowName}`,{},{flowName:e})}),P[p],p===`running`&&k>0&&D.jsx(`span`,{className:`text-xs text-muted-foreground`,children:u(`7UXXdQsg2Y1`,`{value}s`,{},{value:(k/1e3).toFixed(1)})})]}),D.jsxs(i,{className:`mb-4 p-3`,children:[D.jsx(`h3`,{className:`mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:f(`91dZtZYhGhm`,`Pipeline`)}),D.jsx(x,{steps:n.steps,snapshots:S,runState:p})]}),D.jsxs(`div`,{className:`mb-4 flex gap-2`,children:[p===`idle`&&D.jsx(a,{onClick:M,"data-testid":`run-button`,children:u(`aMBVdvUehjy`,`{=m0} Run Flow`,{"=m0":D.jsx(d,{size:14})})}),p===`running`&&D.jsx(a,{variant:`outline`,onClick:N,className:`border-destructive text-destructive hover:bg-destructive/10`,children:u(`7heE9xPdpdn`,`{=m0} Cancel`,{"=m0":D.jsx(C,{size:14})})}),(p===`complete`||p===`error`||p===`canceled`)&&D.jsx(a,{variant:`outline`,onClick:()=>{h(`idle`),O([]),_({current:0,total:c})},children:f(`kBBGWTmlUYe`,`Reset`)})]}),(p===`running`||p===`complete`)&&D.jsxs(`div`,{className:`mb-4`,children:[D.jsx(`div`,{className:`mb-1 flex justify-between text-xs text-muted-foreground`,children:u(`dz8y44WOCBC`,`{=m0}{value}{/=m0} {=m2}{progressPct}%{/=m2}`,{"=m0":D.jsx(`span`,{children:v||`${g.current} / ${g.total} files`}),"=m2":D.jsxs(`span`,{children:[F,`%`]})},{value:v||`${g.current} / ${g.total} files`,progressPct:F})}),D.jsx(`div`,{className:`h-2 overflow-hidden rounded-full bg-accent`,role:`progressbar`,"aria-valuenow":g.current,"aria-valuemin":0,"aria-valuemax":g.total,children:D.jsx(`div`,{className:`h-full rounded-full bg-primary transition-all duration-500`,style:{width:`${F}%`}})})]}),T.length>0&&D.jsxs(i,{children:[D.jsx(`h3`,{className:`border-b border-border px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:u(`4QsTWLmaaDg`,`Output ({events.length} events)`,{},{"events.length":T.length})}),D.jsx(s,{className:`max-h-48`,children:D.jsx(`div`,{className:`p-3 font-mono text-xs`,children:T.map((e,t)=>D.jsx(`div`,{className:`py-0.5 ${e.type===`error`?`text-destructive`:e.type===`complete`?`text-green-500`:e.type===`trace`?`text-muted-foreground`:`text-foreground`}`,children:e.message},t))})})]})]})}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{o(),E=p(),l(),w(),c(),v(),n(),_(),b(),D=r(),O={title:`Interactions/Flow Execution`,component:T,tags:[`autodocs`],parameters:{docs:{description:{component:`Demonstrates flow execution with live progress bars, step highlighting, event streaming, error handling, and cancellation.`}}}},k={args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`,config:{provider:`anthropic`}},{tool:`qa`}]}}},A={name:`Auto-run (3 files, 2 steps)`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,fileCount:3,stepDurationMs:600}},j={name:`Long pipeline (5 files, 4 steps)`,args:{flowName:`full-pipeline`,flow:{steps:[{tool:`recycle`},{tool:`translate`},{tool:`qa`},{tool:`qa`}]},autoRun:!0,fileCount:5,stepDurationMs:400}},M={name:`Error during execution`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,simulateError:!0,fileCount:3,stepDurationMs:500}},N={name:`Single file (fast)`,args:{flowName:`pseudo`,flow:{steps:[{tool:`pseudo-translate`}]},autoRun:!0,fileCount:1,stepDurationMs:300}},P=[`IdleState`,`AutoRunThreeFiles`,`LongPipeline`,`ErrorDuringExecution`,`SingleFileQuick`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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