import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./react-CmFeEs_D.js";import{t as i}from"./jsx-runtime-CGQs7z0l.js";import{n as a,t as o}from"./governance-BYpKgE0G.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),s=r(),o(),c=i(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=[{axis:`product`,declarable:!1,refusal:`recipe: "product" is derived from a collection's channel, not declared: remove it from the point or set the collection's channel instead`},{axis:`channel`,declarable:!1,refusal:`recipe: "channel" is derived from a collection's channel, not declared: remove it from the point or set the collection's channel instead`},{axis:`brand`},{axis:`mode`,values:[`tutorial`,`how-to`,`reference`,`explanation`]}],d={title:`Governance/CoordinatesEditor`,component:a,tags:[`autodocs`],parameters:{docs:{description:{component:`A point, or a region of one, as rows of axis and value. The consumer passes the axes it knows: which may be declared, which are refused and why, and which carry a closed value set. A recipe may mint an axis (free text); a collection or a membership picks from the vocabulary.`}}},args:{onChange:l()},render:function(e){let[t,n]=(0,s.useState)(e.value);return(0,c.jsx)(`div`,{className:`max-w-lg`,children:(0,c.jsx)(a,{...e,value:t,onChange:t=>{n(t??{}),e.onChange(t)}})})}},f={name:`Empty (the project's own point)`,args:{value:{},axes:u,allowNewAxis:!0,label:`Default point`,emptyText:`Every collection sits at the project's own point.`,note:`product and channel come from a collection's channel.`}},p={name:`A declared point with a closed value set`,args:{value:{brand:`northsea`,mode:`reference`},axes:u,allowNewAxis:!0,label:`Default point`,note:`product and channel come from a collection's channel.`}},m={name:`Picks from the declared axes (collection)`,args:{value:{brand:`northsea`},axes:u,label:`Coordinates here`,emptyText:`Inherits the project's declared axes.`}},h={name:`A region refusing a blank value (membership)`,args:{value:{brand:`acme`,channel:``},allowNewAxis:!0,requireValues:!0,label:`Governs`,emptyText:`The whole space.`}},g={args:{value:{brand:`northsea`,mode:`tutorial`},axes:u,allowNewAxis:!0,label:`Default point`,disabled:!0}},_={globals:{theme:`dark`},args:{value:{brand:`northsea`,mode:`reference`},axes:u,allowNewAxis:!0,label:`Default point`,note:`product and channel come from a collection's channel.`}},v=[`Empty`,`Populated`,`DeclarableOnly`,`Validation`,`Disabled`,`Dark`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Empty (the project's own point)",
  args: {
    value: {},
    axes: recipeAxes,
    allowNewAxis: true,
    label: "Default point",
    emptyText: "Every collection sits at the project's own point.",
    note: "product and channel come from a collection's channel.",
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "A declared point with a closed value set",
  args: {
    value: { brand: "northsea", mode: "reference" },
    axes: recipeAxes,
    allowNewAxis: true,
    label: "Default point",
    note: "product and channel come from a collection's channel.",
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Picks from the declared axes (collection)",
  args: {
    value: { brand: "northsea" },
    axes: recipeAxes,
    label: "Coordinates here",
    emptyText: "Inherits the project's declared axes.",
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "A region refusing a blank value (membership)",
  args: {
    value: { brand: "acme", channel: "" },
    allowNewAxis: true,
    requireValues: true,
    label: "Governs",
    emptyText: "The whole space.",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    value: { brand: "northsea", mode: "tutorial" },
    axes: recipeAxes,
    allowNewAxis: true,
    label: "Default point",
    disabled: true,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  globals: { theme: "dark" },
  args: {
    value: { brand: "northsea", mode: "reference" },
    axes: recipeAxes,
    allowNewAxis: true,
    label: "Default point",
    note: "product and channel come from a collection's channel.",
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as Dark,m as DeclarableOnly,g as Disabled,f as Empty,p as Populated,h as Validation,v as __namedExportsOrder,d as default};