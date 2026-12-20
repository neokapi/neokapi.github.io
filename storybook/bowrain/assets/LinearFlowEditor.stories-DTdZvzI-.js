import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i,t as a}from"./runtime-CAmW7vUW.js";import{n as o,t as s}from"./flow-editor-BNHMe4nG.js";import{c,t as l}from"./card-Dw_GsATe.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),i(),s(),c(),u=r(),t(),{fn:d}=__STORYBOOK_MODULE_TEST__,f=[{name:`recycle`,display_name:`Recycle`,description:`Reuse approved wording from content memory.`,has_schema:!1},{name:`translate`,display_name:`Translate`,description:`Translate with an AI provider.`,has_schema:!0},{name:`qa`,display_name:`Quality Check`,description:`Check the result against the rules.`,has_schema:!1},{name:`voice-vocab-check`,display_name:`Voice check`,description:`Hold the wording to the voice profile.`,has_schema:!1},{name:`word-count`,display_name:`Word count`,description:`Count words and segments.`,has_schema:!1}],p={title:`Translate options`,type:`object`,properties:{provider:{type:`string`,title:`Provider`,description:`Which provider handles the translation.`,options:[{value:`openai`,label:`OpenAI`},{value:`anthropic`,label:`Anthropic`}]},temperature:{type:`number`,title:`Temperature`,minimum:0,maximum:1,default:.2}}},m=e=>e===`translate`?p:null,h={title:`Flow editor/LinearFlowEditor`,component:o,tags:[`autodocs`],parameters:{layout:`fullscreen`,docs:{description:{component:`The shared linear flow editor: a flow is an ordered pipeline of tool steps, edited as a reorderable list rather than a node canvas. It is surface-agnostic, so kapi and bowrain pass their own flow objects and tool lists.`}}},args:{onChange:d(),tools:f},render:e=>(0,u.jsx)(`div`,{style:{height:640},children:(0,u.jsx)(o,{...e})})},g={args:{flowName:`new-flow`,flow:{steps:[]},templateLibrary:(0,u.jsx)(l,{className:`p-4 text-sm text-muted-foreground`,children:a(`3Xcatqg3S7J`,`Template library (provided by the host)`)})}},_={args:{flowName:`word-count`,flow:{description:`Count the words in the source.`,steps:[{tool:`word-count`}]}}},v={args:{flowName:`translate-and-qa`,flow:{description:`Recycle, translate with AI, then run the quality checks.`,steps:[{tool:`recycle`},{tool:`translate`},{tool:`qa`}]},onGetSchema:m,onRun:d()}},y={args:{flowName:`translate-and-qa`,flow:{description:`The project's default flow.`,steps:[{tool:`recycle`},{tool:`translate`},{tool:`qa`}]},isDefault:!0,onToggleDefault:d(),onRename:d(),onGetSchema:m,onRun:d()}},b={args:{flowName:`translate-and-qa`,flow:{steps:[{tool:`translate`,config:{provider:`anthropic`}},{tool:`qa`}]},onGetSchema:m}},x={args:{flowName:`translate-and-check`,flow:{description:`Translate, then check quality and voice.`,steps:[{tool:`recycle`},{tool:`translate`},{tool:``,parallel:[{tool:`qa`},{tool:`voice-vocab-check`}]}]},onGetSchema:m,onRun:d()}},S={args:{flowName:`built-in-convert`,flow:{description:`A built-in flow. Copy it to edit.`,steps:[{tool:`recycle`},{tool:`translate`},{tool:`qa`},{tool:`voice-vocab-check`}]},readOnly:!0,onRun:d()}},C=[`Empty`,`SingleStep`,`MultiStep`,`DefaultOn`,`StepWithOptions`,`LoadedParallelGroup`,`ReadOnly`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    flowName: "new-flow",
    flow: { steps: [] },
    templateLibrary: (
      <Card className="p-4 text-sm text-muted-foreground">
        Template library (provided by the host)
      </Card>
    ),
  },
}`,...g.parameters?.docs?.source},description:{story:`A new flow: the template slot plus a blank-start "Add step".`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    flowName: "word-count",
    flow: { description: "Count the words in the source.", steps: [{ tool: "word-count" }] },
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    flowName: "translate-and-qa",
    flow: {
      description: "Recycle, translate with AI, then run the quality checks.",
      steps: [{ tool: "recycle" }, { tool: "translate" }, { tool: "qa" }],
    },
    onGetSchema: getSchema,
    onRun: fn(),
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    flowName: "translate-and-qa",
    flow: {
      description: "The project's default flow.",
      steps: [{ tool: "recycle" }, { tool: "translate" }, { tool: "qa" }],
    },
    isDefault: true,
    onToggleDefault: fn(),
    onRename: fn(),
    onGetSchema: getSchema,
    onRun: fn(),
  },
}`,...y.parameters?.docs?.source},description:{story:`The Default toggle on, with the name editable and Run wired.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    flowName: "translate-and-qa",
    flow: { steps: [{ tool: "translate", config: { provider: "anthropic" } }, { tool: "qa" }] },
    onGetSchema: getSchema,
  },
}`,...b.parameters?.docs?.source},description:{story:`A step whose tool has options: the row gains an Options control to expand the form.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    flowName: "translate-and-check",
    flow: {
      description: "Translate, then check quality and voice.",
      steps: [
        { tool: "recycle" },
        { tool: "translate" },
        { tool: "", parallel: [{ tool: "qa" }, { tool: "voice-vocab-check" }] },
      ],
    },
    onGetSchema: getSchema,
    onRun: fn(),
  },
}`,...x.parameters?.docs?.source},description:{story:`A flow loaded with a parallel group. Steps run in order, so the group shows
the refusal the runtime gives, Run is disabled, and "List as ordered steps"
puts its tools in its place.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    flowName: "built-in-convert",
    flow: {
      description: "A built-in flow. Copy it to edit.",
      steps: [
        { tool: "recycle" },
        { tool: "translate" },
        { tool: "qa" },
        { tool: "voice-vocab-check" },
      ],
    },
    readOnly: true,
    onRun: fn(),
  },
}`,...S.parameters?.docs?.source},description:{story:`A built-in flow: read-only, no add/remove/reorder.`,...S.parameters?.docs?.description}}}})))()}w();export{y as DefaultOn,g as Empty,x as LoadedParallelGroup,v as MultiStep,S as ReadOnly,_ as SingleStep,b as StepWithOptions,C as __namedExportsOrder,h as default};