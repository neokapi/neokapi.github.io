import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./react-CmFeEs_D.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{r as a,t as o}from"./runtime-CajTBCH7.js";import{n as s,t as c}from"./AutomationRuleEditor-DxyZkN0M.js";import{c as l,r as u}from"./fixtures-D-RHRfdb.js";import{n as d,r as f}from"./decorators-BcRGr_-Q.js";function p(){let[e,t]=(0,m.useState)(!0);return(0,h.jsxs)(`div`,{children:[(0,h.jsx)(`button`,{onClick:()=>t(!0),className:`px-3 py-1.5 text-sm border rounded`,children:o(`9kIpFBP7lZG`,`Open Editor`)}),(0,h.jsx)(c,{open:e,onOpenChange:t,workspaceSlug:`demo`,projectId:`proj-demo-1`,onSave:e=>{console.log(`Saved:`,e),t(!1)}})]})}var m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),a(),m=r(),s(),d(),u(),h=i(),t(),{fn:g}=__STORYBOOK_MODULE_TEST__,_={title:`Pages/Automation/AutomationRuleEditor`,component:c,tags:[`autodocs`],decorators:[f]},v={args:{open:!0,onOpenChange:g(),workspaceSlug:`demo`,projectId:`proj-demo-1`,onSave:g()}},y={args:{open:!0,onOpenChange:g(),workspaceSlug:`demo`,projectId:`proj-demo-1`,rule:l[0],onSave:g()}},b={args:{open:!0,onOpenChange:g(),workspaceSlug:`demo`,projectId:`proj-demo-1`,rule:l[1],onSave:g()}},x={args:{open:!0,onOpenChange:g(),workspaceSlug:`demo`,projectId:`proj-demo-1`,rule:l[3],onSave:g()}},S={args:{open:!0,onOpenChange:g(),workspaceSlug:`demo`,projectId:`proj-demo-1`,rule:l[4],onSave:g()}},C={args:{open:!0,onOpenChange:g(),workspaceSlug:`demo`,projectId:`proj-demo-1`,rule:l[0],onSave:g(),saving:!0}},w={render:()=>(0,h.jsx)(p,{})},T=[`NewRule`,`EditExistingRule`,`EditRunFlowRule`,`EditWorkflowRule`,`EditSourceReviewRule`,`SavingState`,`Interactive`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: fn(),
    workspaceSlug: "demo",
    projectId: "proj-demo-1",
    onSave: fn(),
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: fn(),
    workspaceSlug: "demo",
    projectId: "proj-demo-1",
    rule: sampleAutomationRules[0],
    onSave: fn(),
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: fn(),
    workspaceSlug: "demo",
    projectId: "proj-demo-1",
    rule: sampleAutomationRules[1], // run_flow rule: the flow picker shows the chosen flow
    onSave: fn(),
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: fn(),
    workspaceSlug: "demo",
    projectId: "proj-demo-1",
    rule: sampleAutomationRules[3], // create_review_tasks rule
    onSave: fn(),
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: fn(),
    workspaceSlug: "demo",
    projectId: "proj-demo-1",
    rule: sampleAutomationRules[4], // create_source_review rule
    onSave: fn(),
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: fn(),
    workspaceSlug: "demo",
    projectId: "proj-demo-1",
    rule: sampleAutomationRules[0],
    onSave: fn(),
    saving: true,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <InteractiveWrapper />,
}`,...w.parameters?.docs?.source}}}})))()}E();export{y as EditExistingRule,b as EditRunFlowRule,S as EditSourceReviewRule,x as EditWorkflowRule,w as Interactive,v as NewRule,C as SavingState,T as __namedExportsOrder,_ as default};