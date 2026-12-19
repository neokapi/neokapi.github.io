import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./EntityPopover-BZU4YLW-.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o=r(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={key:`ent-1`,text:`John Smith`,type:`entity:person`,start:0,end:10,dnt:!1},l={key:`ent-2`,text:`Acme Corp`,type:`entity:organization`,start:22,end:31,dnt:!0,source:`manual`},u={title:`Editor/Entities/EntityPopover`,component:a,tags:[`autodocs`],decorators:[e=>(0,o.jsx)(`div`,{style:{position:`relative`,padding:80},children:(0,o.jsx)(e,{})})]},d={args:{entity:c,onClose:s(),onUpdate:s(),onDelete:s(),onPromote:s()}},f={args:{entity:l,onClose:s(),onUpdate:s(),onDelete:s()}},p={args:{entity:c,onClose:s()}},m=[`WithAllActions`,`DNTEntity`,`ReadOnly`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    entity: sampleEntity,
    onClose: fn(),
    onUpdate: fn(),
    onDelete: fn(),
    onPromote: fn(),
  },
}`,...d.parameters?.docs?.source},description:{story:`View/edit an existing entity with all actions.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    entity: dntEntity,
    onClose: fn(),
    onUpdate: fn(),
    onDelete: fn(),
  },
}`,...f.parameters?.docs?.source},description:{story:`Do-not-translate entity.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    entity: sampleEntity,
    onClose: fn(),
  },
}`,...p.parameters?.docs?.source},description:{story:`Read-only — no update/delete actions.`,...p.parameters?.docs?.description}}}})))()}h();export{f as DNTEntity,p as ReadOnly,d as WithAllActions,m as __namedExportsOrder,u as default};