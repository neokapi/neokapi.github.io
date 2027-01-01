import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BJFAgf8r.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{a as i,t as a}from"./ctrl-fixtures-Da1oIGU4.js";import{n as o,t as s}from"./UserDetails-DOx1RO7N.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),o(),a(),c=r(),t(),{expect:l,fn:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p={title:`Ctrl/UserDetails`,component:s,parameters:{layout:`padded`},args:{detail:i,onInternalAccountChange:u()},decorators:[e=>c.jsx(`div`,{className:`w-full max-w-4xl`,children:c.jsx(e,{})})]},m={play:async({args:e,canvasElement:t})=>{await d.click(f(t).getByRole(`switch`)),await l(e.onInternalAccountChange).toHaveBeenCalledWith(!0)}},h={args:{detail:{...i,user:{...i.user,internal_account:!0}}},play:async({args:e,canvasElement:t})=>{let n=f(t).getByRole(`switch`,{name:`Internal or test account`});await l(n).toBeChecked(),await d.click(n),await l(e.onInternalAccountChange).toHaveBeenCalledWith(!1)}},g={args:{error:`The mark was not saved. Try again.`}},_={args:{detail:{...i,workspaces:null}}},v=[`Default`,`InternalAccount`,`NotSaved`,`NoWorkspaces`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async ({ args, canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("switch"));
    await expect(args.onInternalAccountChange).toHaveBeenCalledWith(true);
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    detail: { ...sampleUserDetail, user: { ...sampleUserDetail.user, internal_account: true } },
  },
  play: async ({ args, canvasElement }) => {
    const mark = within(canvasElement).getByRole("switch", { name: "Internal or test account" });
    await expect(mark).toBeChecked();
    await userEvent.click(mark);
    await expect(args.onInternalAccountChange).toHaveBeenCalledWith(false);
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { error: "The mark was not saved. Try again." },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { detail: { ...sampleUserDetail, workspaces: null } },
}`,..._.parameters?.docs?.source}}}})))()}y();export{m as Default,h as InternalAccount,_ as NoWorkspaces,g as NotSaved,v as __namedExportsOrder,p as default};