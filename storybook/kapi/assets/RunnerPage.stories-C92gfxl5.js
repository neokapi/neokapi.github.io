import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{Al as t,No as n,Zo as r,_u as i,gu as a,hu as o,kl as s,ml as c,mu as l,nu as u,pl as d,pu as f,ri as p,s as m,tu as h}from"./iframe-DtbWVCqj.js";import{t as g}from"./react-DhWBMtWe.js";import{t as _}from"./jsx-runtime-IuMkZvhw.js";import{n as v,t as y}from"./circle-x-CLgybYT1.js";import{n as b,t as x}from"./PipelineProgress-DVt_x0op.js";var S,C;function w(){return(w=e((()=>{l(),S={name:`square`,size:24,node:[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}]]},S.node,C=f(S)})))()}function T({flowName:e,flow:t,autoRun:i=!1,simulateError:c=!1,fileCount:l=3,stepDurationMs:u=800}){let[f,m]=(0,E.useState)(`idle`),[g,_]=(0,E.useState)({current:0,total:l}),[v,b]=(0,E.useState)(``),[S,w]=(0,E.useState)(t.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),[T,O]=(0,E.useState)([]),[k,A]=(0,E.useState)(0),j=(0,E.useCallback)((e,t)=>{O(n=>[...n,{type:e,message:t,ts:Date.now()}])},[]),M=(0,E.useCallback)(async()=>{m(`running`),_({current:0,total:l}),w(t.steps.map(e=>({name:e.tool,parts_in:0,parts_out:0}))),O([]),A(0);let e=Date.now(),n=Array.from({length:l},(e,t)=>`src/locales/en/messages-${t+1}.json`);j(`state`,`Flow execution started`);for(let r=0;r<n.length;r++){let i=n[r];b(i),_({current:r,total:n.length}),j(`progress`,`Processing ${i}`);for(let n=0;n<t.steps.length;n++)if(j(`trace`,`  ${t.steps[n].tool}: processing ${i}`),w(e=>e.map((e,t)=>t===n?{...e,parts_in:e.parts_in+30}:e)),await new Promise(e=>setTimeout(e,u)),A(Date.now()-e),w(e=>e.map((e,t)=>t===n?{...e,parts_out:e.parts_out+30}:e)),c&&r===1&&n===1){j(`error`,`Error in ${t.steps[n].tool}: connection timeout to AI provider`),m(`error`);return}_({current:r+1,total:n.length}),j(`complete`,`Completed ${i}`)}b(``);let r=((Date.now()-e)/1e3).toFixed(1);j(`complete`,`Flow completed: ${n.length} files in ${r}s`),m(`complete`)},[t,l,u,c,j]),N=(0,E.useCallback)(()=>{m(`canceled`),j(`state`,`Flow execution canceled by user`)},[j]);(0,E.useEffect)(()=>{if(i){let e=setTimeout(M,500);return()=>clearTimeout(e)}},[i,M]);let P={idle:null,running:(0,D.jsx)(s,{size:16,className:`animate-spin text-primary`}),complete:(0,D.jsx)(h,{size:16,className:`text-green-500`}),error:(0,D.jsx)(y,{size:16,className:`text-destructive`}),canceled:(0,D.jsx)(y,{size:16,className:`text-muted-foreground`})},F=g.total>0?Math.round(g.current/g.total*100):0;return(0,D.jsxs)(`div`,{className:`p-6`,children:[(0,D.jsxs)(`div`,{className:`mb-4 flex items-center gap-3`,children:[(0,D.jsx)(`h2`,{className:`text-lg font-medium`,children:a(`3ohd4C0LGfv`,`Run: {flowName}`,{},{flowName:e})}),P[f],f===`running`&&k>0&&(0,D.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:a(`7UXXdQsg2Y1`,`{value}s`,{},{value:(k/1e3).toFixed(1)})})]}),(0,D.jsxs)(n,{className:`mb-4 p-3`,children:[(0,D.jsx)(`h3`,{className:`mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:o(`91dZtZYhGhm`,`Pipeline`)}),(0,D.jsx)(x,{steps:t.steps,snapshots:S,runState:f})]}),(0,D.jsxs)(`div`,{className:`mb-4 flex gap-2`,children:[f===`idle`&&(0,D.jsx)(r,{onClick:M,"data-testid":`run-button`,children:a(`aMBVdvUehjy`,`{=m0} Run Flow`,{"=m0":(0,D.jsx)(d,{size:14})})}),f===`running`&&(0,D.jsx)(r,{variant:`outline`,onClick:N,className:`border-destructive text-destructive hover:bg-destructive/10`,children:a(`7heE9xPdpdn`,`{=m0} Cancel`,{"=m0":(0,D.jsx)(C,{size:14})})}),(f===`complete`||f===`error`||f===`canceled`)&&(0,D.jsx)(r,{variant:`outline`,onClick:()=>{m(`idle`),O([]),_({current:0,total:l})},children:o(`kBBGWTmlUYe`,`Reset`)})]}),(f===`running`||f===`complete`)&&(0,D.jsxs)(`div`,{className:`mb-4`,children:[(0,D.jsx)(`div`,{className:`mb-1 flex justify-between text-xs text-muted-foreground`,children:a(`dz8y44WOCBC`,`{=m0}{value}{/=m0} {=m2}{progressPct}%{/=m2}`,{"=m0":(0,D.jsx)(`span`,{children:v||`${g.current} / ${g.total} files`}),"=m2":(0,D.jsxs)(`span`,{children:[F,`%`]})},{value:v||`${g.current} / ${g.total} files`,progressPct:F})}),(0,D.jsx)(`div`,{className:`h-2 overflow-hidden rounded-full bg-accent`,role:`progressbar`,"aria-valuenow":g.current,"aria-valuemin":0,"aria-valuemax":g.total,children:(0,D.jsx)(`div`,{className:`h-full rounded-full bg-primary transition-all duration-500`,style:{width:`${F}%`}})})]}),T.length>0&&(0,D.jsxs)(n,{children:[(0,D.jsx)(`h3`,{className:`border-b border-border px-3 py-2 text-xs font-medium uppercase tracking-wide text-muted-foreground`,children:a(`4QsTWLmaaDg`,`Output ({events.length} events)`,{},{"events.length":T.length})}),(0,D.jsx)(p,{className:`max-h-48`,children:(0,D.jsx)(`div`,{className:`p-3 font-mono text-xs`,children:T.map((e,t)=>(0,D.jsx)(`div`,{className:`py-0.5 ${e.type===`error`?`text-destructive`:e.type===`complete`?`text-green-500`:e.type===`trace`?`text-muted-foreground`:`text-foreground`}`,children:e.message},t))})})]})]})}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{i(),E=g(),c(),w(),u(),v(),t(),m(),b(),D=_(),O={title:`Interactions/Flow Execution`,component:T,tags:[`autodocs`],parameters:{docs:{description:{component:`Demonstrates flow execution with live progress bars, step highlighting, event streaming, error handling, and cancellation.`}}}},k={args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`,config:{provider:`anthropic`}},{tool:`qa`}]}}},A={name:`Auto-run (3 files, 2 steps)`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,fileCount:3,stepDurationMs:600}},j={name:`Long pipeline (5 files, 4 steps)`,args:{flowName:`full-pipeline`,flow:{steps:[{tool:`recycle`},{tool:`translate`},{tool:`qa`},{tool:`qa`}]},autoRun:!0,fileCount:5,stepDurationMs:400}},M={name:`Error during execution`,args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`},{tool:`qa`}]},autoRun:!0,simulateError:!0,fileCount:3,stepDurationMs:500}},N={name:`Single file (fast)`,args:{flowName:`pseudo`,flow:{steps:[{tool:`pseudo-translate`}]},autoRun:!0,fileCount:1,stepDurationMs:300}},P=[`IdleState`,`AutoRunThreeFiles`,`LongPipeline`,`ErrorDuringExecution`,`SingleFileQuick`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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