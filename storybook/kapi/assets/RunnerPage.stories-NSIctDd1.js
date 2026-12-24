import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ad as t,Bl as n,Co as r,El as i,Hc as a,Hl as o,Qu as s,Ro as c,Tl as l,Ul as u,Vc as d,Vl as f,Xr as p,nl as m,s as h,tl as g,zl as _}from"./iframe-DzMLwDDm.js";import{n as v,t as y}from"./circle-x-CvFuta1V.js";import{n as b,t as x}from"./PipelineProgress-N_fSJmNg.js";var S,C;function w(){return(w=e((()=>{n(),(S={name:`square`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]}).node,C=_(S)})))()}function T({flowName:e,flow:t,autoRun:n=!1,simulateError:i=!1,fileCount:a=3,stepDurationMs:s=800}){let[u,m]=E.useState(`idle`),[h,_]=E.useState({current:0,total:a}),[v,b]=E.useState(``),[S,w]=E.useState(t.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),[T,O]=E.useState([]),[k,A]=E.useState(0),j=E.useCallback((e,t)=>{O(n=>[...n,{type:e,message:t,ts:Date.now()}])},[]),M=E.useCallback(async()=>{m(`running`),_({current:0,total:a}),w(t.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),O([]),A(0);let e=Date.now(),n=Array.from({length:a},(e,t)=>`src/locales/en/messages-${t+1}.json`);j(`state`,`Flow execution started`);for(let r=0;r<n.length;r++){let a=n[r];b(a),_({current:r,total:n.length}),j(`progress`,`Processing ${a}`);for(let n=0;n<t.steps.length;n++)if(j(`trace`,`  ${t.steps[n].tool}: processing ${a}`),w(e=>e.map((e,t)=>t===n?{...e,parts_in:e.parts_in+30}:e)),await new Promise(e=>setTimeout(e,s)),A(Date.now()-e),w(e=>e.map((e,t)=>t===n?{...e,parts_out:e.parts_out+30}:e)),i&&r===1&&n===1){j(`error`,`Error in ${t.steps[n].tool}: connection timeout to AI provider`),m(`error`);return}_({current:r+1,total:n.length}),j(`complete`,`Completed ${a}`)}b(``);let r=((Date.now()-e)/1e3).toFixed(1);j(`complete`,`Flow completed: ${n.length} files in ${r}s`),m(`complete`)},[t,a,s,i,j]),N=E.useCallback(()=>{m(`canceled`),j(`state`,`Flow execution canceled by user`)},[j]);E.useEffect(()=>{if(n){let e=setTimeout(M,500);return()=>clearTimeout(e)}},[n,M]);let P={idle:null,running:D.jsx(g,{size:16,className:`animate-spin text-primary`}),complete:D.jsx(l,{size:16,className:`text-green-500`}),error:D.jsx(y,{size:16,className:`text-destructive`}),canceled:D.jsx(y,{size:16,className:`text-muted-foreground`})},F=h.total>0?Math.round(h.current/h.total*100):0;return D.jsxs(`div`,{className:`p-6`,children:[D.jsxs(`div`,{className:`mb-4 flex items-center gap-3`,children:[D.jsx(`h2`,{className:`text-lg font-medium`,children:o(`3ohd4C0LGfv`,`Run: {flowName}`,{},{flowName:e})}),P[u],u===`running`&&k>0&&D.jsx(`span`,{className:`text-xs text-muted-foreground`,children:o(`7UXXdQsg2Y1`,`{value}s`,{},{value:(k/1e3).toFixed(1)})})]}),D.jsxs(r,{className:`mb-4 p-3`,children:[D.jsx(`h3`,{className:`mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:f(`91dZtZYhGhm`,`Pipeline`)}),D.jsx(x,{steps:t.steps,snapshots:S,runState:u})]}),D.jsxs(`div`,{className:`mb-4 flex gap-2`,children:[u===`idle`&&D.jsx(c,{onClick:M,"data-testid":`run-button`,children:o(`aMBVdvUehjy`,`{=m0} Run Flow`,{"=m0":D.jsx(d,{size:14})})}),u===`running`&&D.jsx(c,{variant:`outline`,onClick:N,className:`border-destructive text-destructive hover:bg-destructive/10`,children:o(`7heE9xPdpdn`,`{=m0} Cancel`,{"=m0":D.jsx(C,{size:14})})}),(u===`complete`||u===`error`||u===`canceled`)&&D.jsx(c,{variant:`outline`,onClick:()=>{m(`idle`),O([]),_({current:0,total:a})},children:f(`kBBGWTmlUYe`,`Reset`)})]}),(u===`running`||u===`complete`)&&D.jsxs(`div`,{className:`mb-4`,children:[D.jsx(`div`,{className:`mb-1 flex justify-between text-xs text-muted-foreground`,children:o(`dz8y44WOCBC`,`{=m0}{value}{/=m0} {=m2}{progressPct}%{/=m2}`,{"=m0":D.jsx(`span`,{children:v||`${h.current} / ${h.total} files`}),"=m2":D.jsxs(`span`,{children:[F,`%`]})},{value:v||`${h.current} / ${h.total} files`,progressPct:F})}),D.jsx(`div`,{className:`h-2 overflow-hidden rounded-full bg-accent`,role:`progressbar`,"aria-valuenow":h.current,"aria-valuemin":0,"aria-valuemax":h.total,children:D.jsx(`div`,{className:`h-full rounded-full bg-primary transition-all duration-500`,style:{width:`${F}%`}})})]}),T.length>0&&D.jsxs(r,{children:[D.jsx(`h3`,{className:`border-b border-border px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:o(`4QsTWLmaaDg`,`Output ({events.length} events)`,{},{"events.length":T.length})}),D.jsx(p,{className:`max-h-48`,children:D.jsx(`div`,{className:`p-3 font-mono text-xs`,children:T.map((e,t)=>D.jsx(`div`,{className:`py-0.5 ${e.type===`error`?`text-destructive`:e.type===`complete`?`text-green-500`:e.type===`trace`?`text-muted-foreground`:`text-foreground`}`,children:e.message},t))})})]})]})}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{u(),E=t(),a(),w(),i(),v(),m(),h(),b(),D=s(),O={title:`Interactions/Flow Execution`,component:T,tags:[`autodocs`],parameters:{docs:{description:{component:`Demonstrates flow execution with live progress bars, step highlighting, event streaming, error handling, and cancellation.`}}}},k={args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`,config:{provider:`anthropic`}},{tool:`qa`}]}}},A={name:`Auto-run (3 files, 2 steps)`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,fileCount:3,stepDurationMs:600}},j={name:`Long pipeline (5 files, 4 steps)`,args:{flowName:`full-pipeline`,flow:{steps:[{tool:`recycle`},{tool:`translate`},{tool:`qa`},{tool:`qa`}]},autoRun:!0,fileCount:5,stepDurationMs:400}},M={name:`Error during execution`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,simulateError:!0,fileCount:3,stepDurationMs:500}},N={name:`Single file (fast)`,args:{flowName:`pseudo`,flow:{steps:[{tool:`pseudo-translate`}]},autoRun:!0,fileCount:1,stepDurationMs:300}},P=[`IdleState`,`AutoRunThreeFiles`,`LongPipeline`,`ErrorDuringExecution`,`SingleFileQuick`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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