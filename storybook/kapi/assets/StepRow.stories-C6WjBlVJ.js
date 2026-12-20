import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,Kd as n,Y as r,it as i,pd as a,qd as o}from"./iframe-BXrXMOkD.js";function s(e){let t=r(3,l());return(0,c.jsx)(`ul`,{className:`max-w-xl`,children:(0,c.jsx)(i,{...e,reorder:e.readOnly?void 0:t(e.index)})})}var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),t(),c=a(),o(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={name:`translate`,display_name:`Translate`,description:`Translate with an AI provider.`,has_schema:!0},d={title:`Translate options`,type:`object`,properties:{provider:{type:`string`,title:`Provider`,description:`Which provider handles the translation.`,options:[{value:`openai`,label:`OpenAI`},{value:`anthropic`,label:`Anthropic`}]},temperature:{type:`number`,title:`Temperature`,minimum:0,maximum:1,default:.2}}},f={title:`Flow editor/StepRow`,component:i,tags:[`autodocs`],args:{onRemove:l(),onConfigChange:l()},render:e=>(0,c.jsx)(s,{...e})},p={args:{step:{tool:`translate`},tool:u,index:1,schema:d}},m={args:{step:{tool:`translate`,config:{provider:`anthropic`}},tool:u,index:1,schema:d,defaultOpen:!0}},h={args:{step:{tool:`translate`},tool:u,index:1,schema:d,readOnly:!0}},g=[`Collapsed`,`OptionsExpanded`,`ReadOnly`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { step: { tool: "translate" }, tool: TRANSLATE, index: 1, schema: SCHEMA },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    step: { tool: "translate", config: { provider: "anthropic" } },
    tool: TRANSLATE,
    index: 1,
    schema: SCHEMA,
    defaultOpen: true,
  },
}`,...m.parameters?.docs?.source},description:{story:`The options area open, rendering the tool's own schema form inline.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    step: { tool: "translate" },
    tool: TRANSLATE,
    index: 1,
    schema: SCHEMA,
    readOnly: true,
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{p as Collapsed,m as OptionsExpanded,h as ReadOnly,g as __namedExportsOrder,f as default};