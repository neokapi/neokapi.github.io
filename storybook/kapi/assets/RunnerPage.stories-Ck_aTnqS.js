import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{$l as t,Dl as n,No as r,Ol as i,Zo as a,dl as o,du as s,eu as c,fl as l,fu as u,hu as d,mu as f,pu as p,ri as m,s as h}from"./iframe-BOsKRsOt.js";import{t as g}from"./react-DhWBMtWe.js";import{t as _}from"./jsx-runtime-IuMkZvhw.js";import{n as v,t as y}from"./circle-x-Dijqt95z.js";import{n as b,t as x}from"./PipelineProgress-kUKsQ5qQ.js";var S,C;function w(){return(w=e((()=>{u(),S={name:`square`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]},S.node,C=s(S)})))()}function T({flowName:e,flow:i,autoRun:s=!1,simulateError:c=!1,fileCount:l=3,stepDurationMs:u=800}){let[d,h]=(0,E.useState)(`idle`),[g,_]=(0,E.useState)({current:0,total:l}),[v,b]=(0,E.useState)(``),[S,w]=(0,E.useState)(i.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),[T,O]=(0,E.useState)([]),[k,A]=(0,E.useState)(0),j=(0,E.useCallback)((e,t)=>{O(n=>[...n,{type:e,message:t,ts:Date.now()}])},[]),M=(0,E.useCallback)(async()=>{h(`running`),_({current:0,total:l}),w(i.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),O([]),A(0);let e=Date.now(),t=Array.from({length:l},(e,t)=>`src/locales/en/messages-${t+1}.json`);j(`state`,`Flow execution started`);for(let n=0;n<t.length;n++){let r=t[n];b(r),_({current:n,total:t.length}),j(`progress`,`Processing ${r}`);for(let t=0;t<i.steps.length;t++)if(j(`trace`,`  ${i.steps[t].tool}: processing ${r}`),w(e=>e.map((e,n)=>n===t?{...e,parts_in:e.parts_in+30}:e)),await new Promise(e=>setTimeout(e,u)),A(Date.now()-e),w(e=>e.map((e,n)=>n===t?{...e,parts_out:e.parts_out+30}:e)),c&&n===1&&t===1){j(`error`,`Error in ${i.steps[t].tool}: connection timeout to AI provider`),h(`error`);return}_({current:n+1,total:t.length}),j(`complete`,`Completed ${r}`)}b(``);let n=((Date.now()-e)/1e3).toFixed(1);j(`complete`,`Flow completed: ${t.length} files in ${n}s`),h(`complete`)},[i,l,u,c,j]),N=(0,E.useCallback)(()=>{h(`canceled`),j(`state`,`Flow execution canceled by user`)},[j]);(0,E.useEffect)(()=>{if(s){let e=setTimeout(M,500);return()=>clearTimeout(e)}},[s,M]);let P={idle:null,running:(0,D.jsx)(n,{size:16,className:`animate-spin text-primary`}),complete:(0,D.jsx)(t,{size:16,className:`text-green-500`}),error:(0,D.jsx)(y,{size:16,className:`text-destructive`}),canceled:(0,D.jsx)(y,{size:16,className:`text-muted-foreground`})},F=g.total>0?Math.round(g.current/g.total*100):0;return(0,D.jsxs)(`div`,{className:`p-6`,children:[(0,D.jsxs)(`div`,{className:`mb-4 flex items-center gap-3`,children:[(0,D.jsx)(`h2`,{className:`text-lg font-medium`,children:f(`3ohd4C0LGfv`,`Run: {flowName}`,{},{flowName:e})}),P[d],d===`running`&&k>0&&(0,D.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:f(`7UXXdQsg2Y1`,`{value}s`,{},{value:(k/1e3).toFixed(1)})})]}),(0,D.jsxs)(r,{className:`mb-4 p-3`,children:[(0,D.jsx)(`h3`,{className:`mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:p(`91dZtZYhGhm`,`Pipeline`)}),(0,D.jsx)(x,{steps:i.steps,snapshots:S,runState:d})]}),(0,D.jsxs)(`div`,{className:`mb-4 flex gap-2`,children:[d===`idle`&&(0,D.jsx)(a,{onClick:M,"data-testid":`run-button`,children:f(`aMBVdvUehjy`,`{=m0} Run Flow`,{"=m0":(0,D.jsx)(o,{size:14})})}),d===`running`&&(0,D.jsx)(a,{variant:`outline`,onClick:N,className:`border-destructive text-destructive hover:bg-destructive/10`,children:f(`7heE9xPdpdn`,`{=m0} Cancel`,{"=m0":(0,D.jsx)(C,{size:14})})}),(d===`complete`||d===`error`||d===`canceled`)&&(0,D.jsx)(a,{variant:`outline`,onClick:()=>{h(`idle`),O([]),_({current:0,total:l})},children:p(`kBBGWTmlUYe`,`Reset`)})]}),(d===`running`||d===`complete`)&&(0,D.jsxs)(`div`,{className:`mb-4`,children:[(0,D.jsx)(`div`,{className:`mb-1 flex justify-between text-xs text-muted-foreground`,children:f(`dz8y44WOCBC`,`{=m0}{value}{/=m0} {=m2}{progressPct}%{/=m2}`,{"=m0":(0,D.jsx)(`span`,{children:v||`${g.current} / ${g.total} files`}),"=m2":(0,D.jsxs)(`span`,{children:[F,`%`]})},{value:v||`${g.current} / ${g.total} files`,progressPct:F})}),(0,D.jsx)(`div`,{className:`h-2 overflow-hidden rounded-full bg-accent`,role:`progressbar`,"aria-valuenow":g.current,"aria-valuemin":0,"aria-valuemax":g.total,children:(0,D.jsx)(`div`,{className:`h-full rounded-full bg-primary transition-all duration-500`,style:{width:`${F}%`}})})]}),T.length>0&&(0,D.jsxs)(r,{children:[(0,D.jsx)(`h3`,{className:`border-b border-border px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:f(`4QsTWLmaaDg`,`Output ({events.length} events)`,{},{"events.length":T.length})}),(0,D.jsx)(m,{className:`max-h-48`,children:(0,D.jsx)(`div`,{className:`p-3 font-mono text-xs`,children:T.map((e,t)=>(0,D.jsx)(`div`,{className:`py-0.5 ${e.type===`error`?`text-destructive`:e.type===`complete`?`text-green-500`:e.type===`trace`?`text-muted-foreground`:`text-foreground`}`,children:e.message},t))})})]})]})}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{d(),E=g(),l(),w(),c(),v(),i(),h(),b(),D=_(),O={title:`Interactions/Flow Execution`,component:T,tags:[`autodocs`],parameters:{docs:{description:{component:`Demonstrates flow execution with live progress bars, step highlighting, event streaming, error handling, and cancellation.`}}}},k={args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`,config:{provider:`anthropic`}},{tool:`qa`}]}}},A={name:`Auto-run (3 files, 2 steps)`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,fileCount:3,stepDurationMs:600}},j={name:`Long pipeline (5 files, 4 steps)`,args:{flowName:`full-pipeline`,flow:{steps:[{tool:`recycle`},{tool:`translate`},{tool:`qa`},{tool:`qa`}]},autoRun:!0,fileCount:5,stepDurationMs:400}},M={name:`Error during execution`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,simulateError:!0,fileCount:3,stepDurationMs:500}},N={name:`Single file (fast)`,args:{flowName:`pseudo`,flow:{steps:[{tool:`pseudo-translate`}]},autoRun:!0,fileCount:1,stepDurationMs:300}},P=[`IdleState`,`AutoRunThreeFiles`,`LongPipeline`,`ErrorDuringExecution`,`SingleFileQuick`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    flowName: "translate-and-qa",
    flow: {
      steps: [{
        tool: "translate",
        config: {
          provider: "anthropic"
        }
      }, {
        tool: "qa"
      }]
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Auto-run (3 files, 2 steps)",
  args: {
    flowName: "translate-and-qa",
    flow: {
      steps: [{
        tool: "translate"
      }, {
        tool: "qa"
      }]
    },
    autoRun: true,
    fileCount: 3,
    stepDurationMs: 600
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Long pipeline (5 files, 4 steps)",
  args: {
    flowName: "full-pipeline",
    flow: {
      steps: [{
        tool: "recycle"
      }, {
        tool: "translate"
      }, {
        tool: "qa"
      }, {
        tool: "qa"
      }]
    },
    autoRun: true,
    fileCount: 5,
    stepDurationMs: 400
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Error during execution",
  args: {
    flowName: "translate-and-qa",
    flow: {
      steps: [{
        tool: "translate"
      }, {
        tool: "qa"
      }]
    },
    autoRun: true,
    simulateError: true,
    fileCount: 3,
    stepDurationMs: 500
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Single file (fast)",
  args: {
    flowName: "pseudo",
    flow: {
      steps: [{
        tool: "pseudo-translate"
      }]
    },
    autoRun: true,
    fileCount: 1,
    stepDurationMs: 300
  }
}`,...N.parameters?.docs?.source}}}})))()}F();export{A as AutoRunThreeFiles,M as ErrorDuringExecution,k as IdleState,j as LongPipeline,N as SingleFileQuick,P as __namedExportsOrder,O as default};