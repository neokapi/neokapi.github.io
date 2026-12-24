import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{r as i,t as a}from"./runtime-DV-aikmF.js";import{n as o,t as s}from"./badge-ByJHevvI.js";import{n as c,r as l}from"./place-tabs-BZSyunDS.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),o(),l(),u=r(),t(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Navigation/PlaceTabs`,component:c,tags:[`autodocs`],args:{label:`Review`,active:`translations`,onSelect:d(),tabs:[{id:`translations`,label:`Translations`},{id:`suggestions`,label:`Suggestions`},{id:`changes`,label:`Changes`,count:3},{id:`voice-rules`,label:`Voice rules`}]},parameters:{layout:`fullscreen`}},p={},m={args:{tabs:[{id:`translations`,label:`Translations`}]}},h={args:{tabs:[{id:`translations`,label:`Translations`,count:1204},{id:`changes`,label:`Changes`,count:0}]}},g={args:{active:`changes`,trailing:u.jsx(s,{variant:`secondary`,children:a(`cArCI44bXDo`,`Shared by all projects`)})}},_={args:{...g.args,active:`voice-rules`},decorators:[e=>u.jsx(`div`,{className:`w-[320px] border`,children:u.jsx(e,{})})]},v=[`Default`,`One`,`LargeCount`,`WithANote`,`Phone`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { tabs: [{ id: "translations", label: "Translations" }] },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [
      { id: "translations", label: "Translations", count: 1204 },
      { id: "changes", label: "Changes", count: 0 },
    ],
  },
}`,...h.parameters?.docs?.source},description:{story:`A count past two digits reads 99+.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    active: "changes",
    trailing: <Badge variant="secondary">Shared by all projects</Badge>,
  },
}`,...g.parameters?.docs?.source},description:{story:`The page covers the whole workspace while one project is picked.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { ...WithANote.args, active: "voice-rules" },
  decorators: [
    (Story) => (
      <div className="w-[320px] border">
        <Story />
      </div>
    ),
  ],
}`,..._.parameters?.docs?.source},description:{story:`On a phone the row scrolls, starts at the open tab, and the note goes under it.`,..._.parameters?.docs?.description}}}})))()}y();export{p as Default,h as LargeCount,m as One,_ as Phone,g as WithANote,v as __namedExportsOrder,f as default};