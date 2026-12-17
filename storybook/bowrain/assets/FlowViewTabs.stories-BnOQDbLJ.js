import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./react-CmFeEs_D.js";import{t as i}from"./jsx-runtime-CGQs7z0l.js";import{r as a,t as o}from"./runtime-ChYC8qiC.js";import{n as s,t as c}from"./FlowTemplateLibrary-u9N9wMMF.js";import{n as l,t as u}from"./FlowViewTabs-CUxpb4Ib.js";import{i as d,n as f,r as p,t as m}from"./fixtures-D7oIfDKL.js";function h(e){let[t,n]=(0,g.useState)(e.flow);return(0,_.jsx)(u,{...e,flow:t,onChange:t=>{n(t),e.onChange(t)}})}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),a(),g=r(),l(),s(),m(),_=i(),t(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={title:`Translate options`,type:`object`,properties:{provider:{type:`string`,title:`Provider`,description:`Which provider handles the translation.`,options:[{value:`openai`,label:`OpenAI`},{value:`anthropic`,label:`Anthropic`}]},temperature:{type:`number`,title:`Temperature`,minimum:0,maximum:1,default:.2}}},b=e=>e===`translate`?y:null,x={description:`Reuse approved wording, translate the rest, and check the result.`,steps:[{tool:`recycle`},{tool:`translate`,config:{provider:`anthropic`}},{tool:`qa`},{tool:`word-count`}]},S={title:`Flow Editor/FlowViewTabs`,component:u,tags:[`autodocs`],parameters:{layout:`fullscreen`,docs:{description:{component:`The flow workbench: Steps (the shared linear step editor, where authoring happens), Diagram (the same steps as a read-only canvas with the IO diagnostics) and, once a run of the flow is loaded, Run (the replay). Both kapi desktop and the platform render this composition.`}}},args:{flowName:`translate-and-check`,flow:x,tools:p,onChange:v(),onGetSchema:b,onRun:v(),isDefault:!0,onToggleDefault:v(),onRename:v(),templateLibrary:(0,_.jsx)(c,{onSelect:v()})},render:e=>(0,_.jsx)(`div`,{style:{height:640},children:(0,_.jsx)(h,{...e})})},C={},w={args:{defaultView:`diagram`}},T={name:`With a recorded run`,args:{flowName:`secure-translate`,flow:{steps:[{tool:`redact`,config:{detectors:[`entities`]}},{tool:`translate`}]},tools:d,trace:f,runControls:(0,_.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:o(`fzo630U91Ds`,`contact-page.md · fr-FR`)}),defaultView:`run`,isDefault:!1}},E={name:`Read-only (built-in flow)`,args:{readOnly:!0,isDefault:!1,onToggleDefault:void 0,onRename:void 0}},D={args:{flowName:`new-flow`,flow:{steps:[]},isDefault:!1}},O={name:`Steps (dark)`,globals:{theme:`dark`}},k={name:`Diagram (dark)`,globals:{theme:`dark`},args:{defaultView:`diagram`}},A=[`Steps`,`Diagram`,`WithRun`,`ReadOnly`,`EmptyFlow`,`StepsDark`,`DiagramDark`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { defaultView: "diagram" },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "With a recorded run",
  args: {
    flowName: "secure-translate",
    flow: {
      steps: [{ tool: "redact", config: { detectors: ["entities"] } }, { tool: "translate" }],
    },
    tools: transformerAwareTools,
    trace: runReviewTrace,
    runControls: <span className="text-xs text-muted-foreground">contact-page.md · fr-FR</span>,
    defaultView: "run",
    isDefault: false,
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Read-only (built-in flow)",
  args: { readOnly: true, isDefault: false, onToggleDefault: undefined, onRename: undefined },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: { flowName: "new-flow", flow: { steps: [] }, isDefault: false },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Steps (dark)",
  globals: { theme: "dark" },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Diagram (dark)",
  globals: { theme: "dark" },
  args: { defaultView: "diagram" },
}`,...k.parameters?.docs?.source}}}})))()}j();export{w as Diagram,k as DiagramDark,D as EmptyFlow,E as ReadOnly,C as Steps,O as StepsDark,T as WithRun,A as __namedExportsOrder,S as default};