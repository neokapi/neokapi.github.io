import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{hn as t,pn as n}from"./iframe-BN_moK7L.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{t as i}from"./ConvergenceRunView-VI_Xz4L2.js";var a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),a=r(),o={id:`run-8f2a1c0e`,project_id:`proj-demo`,trigger:`manual`,state:`running`,passes:1,created_at:new Date().toISOString()},s={title:`Pages/Convergence/ConvergenceRunView`,component:i,tags:[`autodocs`],decorators:[e=>(0,a.jsx)(`div`,{style:{maxWidth:720,padding:24},children:(0,a.jsx)(e,{})})]},c=[{type:`pass_start`,pass:1,max_passes:3,pending:[`fr-FR`,`de-DE`]},{type:`locale_start`,pass:1,locale:`fr-FR`,units:12},{type:`locale_done`,pass:1,locale:`fr-FR`,units:12,done:12,via_memory:8,via_ai:4,state:`shippable`},{type:`locale_start`,pass:1,locale:`de-DE`,units:9},{type:`unit_progress`,pass:1,locale:`de-DE`,done:5,via_memory:2,via_ai:3}],l=[...c,{type:`locale_done`,pass:1,locale:`de-DE`,units:9,done:9,via_memory:3,via_ai:6,state:`shippable`},{type:`pass_done`,pass:1,produced:21,produced_delta:21,failing_checks:0,pending:[]},{type:`materialized`,files:2},{type:`done`,state:`converged`}],u=[{type:`pass_start`,pass:1,max_passes:2,pending:[`ja-JP`]},{type:`locale_start`,pass:1,locale:`ja-JP`,units:10},{type:`locale_done`,pass:1,locale:`ja-JP`,units:10,done:6,via_ai:6,state:`parked`},{type:`pass_done`,pass:1,produced:6,produced_delta:6,failing_checks:4,pending:[`ja-JP`]},{type:`log`,message:`ja-JP short of ship gate after max passes`},{type:`done`,state:`parked`}],d={args:{model:t(c),run:o,connecting:!1}},f={args:{model:t([]),run:o,connecting:!0}},p={args:{model:t(l),run:o}},m={args:{model:t(u),run:{...o,trigger:`cli`}}},h=[`Running`,`Connecting`,`Converged`,`WaitingForReview`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    model: reduceRun(liveEvents),
    run,
    connecting: false
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    model: reduceRun([]),
    run,
    connecting: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    model: reduceRun(convergedEvents),
    run
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    model: reduceRun(parkedEvents),
    run: {
      ...run,
      trigger: "cli"
    }
  }
}`,...m.parameters?.docs?.source}}}})))()}g();export{f as Connecting,p as Converged,d as Running,m as WaitingForReview,h as __namedExportsOrder,s as default};