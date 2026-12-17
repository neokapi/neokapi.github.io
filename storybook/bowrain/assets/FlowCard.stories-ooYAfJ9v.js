import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{i,t as a}from"./flows-qrK6AkdZ.js";var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),a(),o=r(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Flows/FlowCard`,component:i,tags:[`autodocs`],parameters:{docs:{description:{component:`The outcome-first flow card: name, a one-line outcome, the step chips it runs, and a Default badge. Shared across kapi desktop and the platform's flow list.`}}},render:e=>(0,o.jsx)(`div`,{className:`max-w-md`,children:(0,o.jsx)(i,{...e})})},l={onClick:s()},u={id:`ship`,name:`Ship translations`,description:`Translate with guardrails: memory reuse, AI translate, then deterministic checks.`,steps:[`Memory Reuse`,`Translate`,`Quality Check`],stepCount:3,source:`project`,isDefault:!0},d={name:`Default flow`,args:{...l,item:u}},f={name:`Multi-step (built-in)`,args:{...l,item:{id:`translate-qa`,name:`Translate and check`,description:`Translate content then run an LLM-judged quality check.`,steps:[`Translate`,`Quality Check`],stepCount:2,source:`built-in`},onCopy:s()}},p={name:`Single-step`,args:{...l,item:{id:`pseudo`,name:`Pseudo translate`,description:`Generate pseudo-translations for testing.`,steps:[`Pseudo Translate`],stepCount:1,source:`built-in`},onCopy:s()}},m={name:`No steps yet`,args:{...l,item:{id:`empty`,name:`empty-flow`,steps:[],stepCount:0,source:`user`},onDelete:s()}},h={name:`Loading`,args:{loading:!0}},g=[`DefaultFlow`,`MultiStep`,`SingleStep`,`NoSteps`,`Loading`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Default flow",
  args: { ...base, item: shipFlow },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Multi-step (built-in)",
  args: {
    ...base,
    item: {
      id: "translate-qa",
      name: "Translate and check",
      description: "Translate content then run an LLM-judged quality check.",
      steps: ["Translate", "Quality Check"],
      stepCount: 2,
      source: "built-in",
    },
    onCopy: fn(),
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Single-step",
  args: {
    ...base,
    item: {
      id: "pseudo",
      name: "Pseudo translate",
      description: "Generate pseudo-translations for testing.",
      steps: ["Pseudo Translate"],
      stepCount: 1,
      source: "built-in",
    },
    onCopy: fn(),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "No steps yet",
  args: {
    ...base,
    item: {
      id: "empty",
      name: "empty-flow",
      steps: [],
      stepCount: 0,
      source: "user",
    },
    onDelete: fn(),
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Loading",
  args: { loading: true },
}`,...h.parameters?.docs?.source}}}})))()}_();export{d as DefaultFlow,h as Loading,f as MultiStep,m as NoSteps,p as SingleStep,g as __namedExportsOrder,c as default};