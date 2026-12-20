import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Kd as t,pd as n,qd as r}from"./iframe-D1XPoy0q.js";import{n as i,t as a}from"./FlowPage-CPH33NDA.js";var o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{t(),i(),o=n(),r(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={steps:[{tool:`redact`,config:{detectors:[`entities`]}},{tool:`translate`}]},l={name:`secure-translate`,description:`secure-translate flow on contact-page.md`,nodes:[{id:`reader`,type:`reader`,name:`markdown`,label:`markdown reader`},{id:`tool-0`,type:`tool`,name:`redact`,label:`redact`},{id:`tool-1`,type:`tool`,name:`translate`,label:`translate`},{id:`writer`,type:`writer`,name:`markdown`,label:`markdown writer`}],events:[{ts:40,type:`exit`,node_id:`reader`,part_id:`b1`},{ts:120,type:`enter`,node_id:`tool-0`,part_id:`b1`},{ts:480,type:`exit`,node_id:`tool-0`,part_id:`b1`},{ts:510,type:`enter`,node_id:`tool-1`,part_id:`b1`},{ts:2200,type:`exit`,node_id:`tool-1`,part_id:`b1`},{ts:2210,type:`enter`,node_id:`writer`,part_id:`b1`},{ts:2230,type:`exit`,node_id:`writer`,part_id:`b1`},{ts:2250,type:`exit`,node_id:`reader`,part_id:`b2`},{ts:2300,type:`enter`,node_id:`tool-0`,part_id:`b2`},{ts:2350,type:`exit`,node_id:`tool-0`,part_id:`b2`},{ts:2400,type:`enter`,node_id:`tool-1`,part_id:`b2`},{ts:3100,type:`exit`,node_id:`tool-1`,part_id:`b2`},{ts:3110,type:`enter`,node_id:`writer`,part_id:`b2`},{ts:3140,type:`exit`,node_id:`writer`,part_id:`b2`}],parts:{b1:{initial:{id:`b1`,type:`Block`,summary:`Contact Jane Doe at Acme Corp`,source_text:`Contact Jane Doe at Acme Corp`,detail:{overlays:[{type:`entity`,side:`source`,spans:[{start:8,end:16,text:`Jane Doe`,note:`entity:person`},{start:20,end:29,text:`Acme Corp`,note:`entity:organization`}]}]}},after_node:{"tool-0":{id:`b1`,type:`Block`,summary:`Contact Jane Doe at Acme Corp`,source_text:`Contact [REDACTED:Person] at [REDACTED:Org]`,detail:{annotations:[{key:`redaction.secret`,summary:`2 vaulted originals`}]}},"tool-1":{id:`b1`,type:`Block`,summary:`Contact Jane Doe at Acme Corp`,source_text:`Contact [REDACTED:Person] at [REDACTED:Org]`,target_text:`Contactez [REDACTED:Person] chez [REDACTED:Org]`,detail:{annotations:[{key:`redaction.secret`,summary:`2 vaulted originals`}]}}}},b2:{initial:{id:`b2`,type:`Block`,summary:`Thanks for reaching out!`,source_text:`Thanks for reaching out!`},after_node:{"tool-0":{id:`b2`,type:`Block`,summary:`Thanks for reaching out!`,source_text:`Thanks for reaching out!`},"tool-1":{id:`b2`,type:`Block`,summary:`Thanks for reaching out!`,source_text:`Thanks for reaching out!`,target_text:`Merci de nous avoir contactés !`}}}},duration_us:3200},u={flow_name:`secure-translate`,steps:c.steps,files:[{file_path:`/projects/site/src/contact-page.md`,locale:`fr-FR`},{file_path:`/projects/site/src/pricing.md`,locale:`fr-FR`,truncated:!0}],max_parts:500},d={title:`Pages/FlowPage`,component:a,tags:[`autodocs`],args:{onChange:s(),onRun:s()},parameters:{layout:`fullscreen`},decorators:[e=>(0,o.jsx)(`div`,{style:{height:600},children:(0,o.jsx)(e,{})})]},f={args:{flowName:`translate`,flow:{steps:[{tool:`translate`,config:{provider:`anthropic`}}]}}},p={args:{flowName:`new-flow`,flow:{steps:[]}}},m={name:`With a recorded run`,args:{flowName:`secure-translate`,flow:c,preloadedRun:{run:u,traces:{"/projects/site/src/contact-page.md":l,"/projects/site/src/pricing.md":l}}}},h={name:`Edited since the run (no Run view)`,args:{flowName:`secure-translate`,flow:{steps:[{tool:`translate`}]},preloadedRun:{run:u,traces:{"/projects/site/src/contact-page.md":l}}}},g={name:`Loaded parallel group (invalid)`,args:{flowName:`translate-and-check`,flow:{description:`Translate, then check and count.`,steps:[{tool:`translate`,config:{provider:`anthropic`}},{tool:``,parallel:[{tool:`qa`},{tool:`word-count`}]}]}}},_=[`WithFlows`,`Empty`,`WithRun`,`EditedSinceRun`,`LoadedParallelGroup`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    flowName: "translate",
    flow: {
      steps: [{ tool: "translate", config: { provider: "anthropic" } }],
    },
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    flowName: "new-flow",
    flow: {
      steps: [],
    },
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "With a recorded run",
  args: {
    flowName: "secure-translate",
    flow: recordedFlow,
    preloadedRun: {
      run: recordedRun,
      traces: {
        "/projects/site/src/contact-page.md": recordedTrace,
        "/projects/site/src/pricing.md": recordedTrace,
      },
    },
  },
}`,...m.parameters?.docs?.source},description:{story:`The flow after a run: the Run view replays the retained trace on the
canvas, the view bar names the file (a select when the run covered
several), and a trace the recording budget cut short says so.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Edited since the run (no Run view)",
  args: {
    flowName: "secure-translate",
    flow: { steps: [{ tool: "translate" }] },
    preloadedRun: {
      run: recordedRun,
      traces: { "/projects/site/src/contact-page.md": recordedTrace },
    },
  },
}`,...h.parameters?.docs?.source},description:{story:`The same run after the flow was edited: the trace no longer describes the
steps shown, so the Run view is withheld until the edit is undone.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Loaded parallel group (invalid)",
  args: {
    flowName: "translate-and-check",
    flow: {
      description: "Translate, then check and count.",
      steps: [
        { tool: "translate", config: { provider: "anthropic" } },
        { tool: "", parallel: [{ tool: "qa" }, { tool: "word-count" }] },
      ],
    },
  },
}`,...g.parameters?.docs?.source},description:{story:`A flow loaded with a parallel group. Steps run in order, so both views show
the group invalid with the refusal the runtime gives, and Run is disabled
until "List as ordered steps" puts its tools in its place.`,...g.parameters?.docs?.description}}}})))()}v();export{h as EditedSinceRun,p as Empty,g as LoadedParallelGroup,f as WithFlows,m as WithRun,_ as __namedExportsOrder,d as default};