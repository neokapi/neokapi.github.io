import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{n as r,t as i}from"./ConfirmDialog-EZOobNRB.js";var a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),r(),t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Foundations/ConfirmDialog`,component:i,tags:[`autodocs`]},s={args:{open:!0,onOpenChange:a(),title:`Confirm Action`,description:`Are you sure you want to proceed? This action cannot be undone.`,onConfirm:a()}},c={args:{open:!0,onOpenChange:a(),title:`Delete Project`,description:`This will permanently delete the project and all its translations.`,confirmLabel:`Delete`,variant:`destructive`,onConfirm:a()}},l={args:{open:!0,onOpenChange:a(),title:`Delete Project`,description:`This will permanently delete the project.`,confirmLabel:`Delete`,variant:`destructive`,loading:!0,onConfirm:a()}},u={args:{open:!0,onOpenChange:a(),title:`Archive Stream`,description:`Archive this stream? It can be restored later from the bin.`,confirmLabel:`Yes, archive it`,cancelLabel:`Keep it`,onConfirm:a()}},d=[`Default`,`Destructive`,`Loading`,`CustomLabels`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: fn(),
    title: "Confirm Action",
    description: "Are you sure you want to proceed? This action cannot be undone.",
    onConfirm: fn(),
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: fn(),
    title: "Delete Project",
    description: "This will permanently delete the project and all its translations.",
    confirmLabel: "Delete",
    variant: "destructive",
    onConfirm: fn(),
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: fn(),
    title: "Delete Project",
    description: "This will permanently delete the project.",
    confirmLabel: "Delete",
    variant: "destructive",
    loading: true,
    onConfirm: fn(),
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    onOpenChange: fn(),
    title: "Archive Stream",
    description: "Archive this stream? It can be restored later from the bin.",
    confirmLabel: "Yes, archive it",
    cancelLabel: "Keep it",
    onConfirm: fn(),
  },
}`,...u.parameters?.docs?.source}}}})))()}f();export{u as CustomLabels,s as Default,c as Destructive,l as Loading,d as __namedExportsOrder,o as default};