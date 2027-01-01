import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BJFAgf8r.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./ApiContext-LHvtbNsw.js";import{c as o}from"./parseAppError-BhrNK-x3.js";import{t as s}from"./errors-BYoxk1Gy.js";import{n as c,t as l}from"./InviteManager-Dxbr7wlO.js";import{n as u,t as d}from"./mock-adapter-Dgx2z-DY.js";import{n as f,r as p}from"./decorators-ByoGWWC0.js";import{a as m,g as h,h as g}from"./fixtures-CkzwnoGv.js";var _,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),c(),i(),s(),u(),f(),m(),_=r(),t(),{fn:v,screen:y}=__STORYBOOK_MODULE_TEST__,b={title:`Workspace/Access/InviteManager`,component:l,tags:[`autodocs`],decorators:[p,e=>_.jsx(`div`,{style:{maxWidth:800,padding:24},children:_.jsx(e,{})})]},x={args:{workspace:g}},S={args:{workspace:g,sendsEmail:!1}},C={error:`Pro is for one person.`,code:`member_limit`,plan:`Pro`,max_members:1,members:1},w={args:{workspace:g,onOpenBilling:v()},decorators:[e=>_.jsx(a,{adapter:{...d(),createInvite:async()=>{throw new o({message:C.error,status:409,body:C,bodyText:JSON.stringify(C)})}},children:_.jsx(e,{})})],play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByTestId(`invite-open-dialog-btn`)),await t.type(await y.findByTestId(`invite-email-input`),`mika@acme.example`),await t.click(y.getByTestId(`invite-submit-btn`)),await y.findByRole(`button`,{name:`Open Billing`})}},T={args:{workspace:h}},E=[`OwnerView`,`ServerSendsNoEmails`,`PlanIsFull`,`ViewerHidden`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { workspace: sampleWorkspace },
}`,...x.parameters?.docs?.source},description:{story:`Owner view with full access.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { workspace: sampleWorkspace, sendsEmail: false },
}`,...S.parameters?.docs?.source},description:{story:`A server that sends no emails: the invitation is a link to copy.`,...S.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { workspace: sampleWorkspace, onOpenBilling: fn() },
  decorators: [
    (Story) => (
      <ApiProvider
        adapter={{
          ...createMockAdapter(),
          createInvite: async () => {
            throw new ApiError({
              message: full.error,
              status: 409,
              body: full,
              bodyText: JSON.stringify(full),
            });
          },
        }}
      >
        <Story />
      </ApiProvider>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByTestId("invite-open-dialog-btn"));
    await userEvent.type(await screen.findByTestId("invite-email-input"), "mika@acme.example");
    await userEvent.click(screen.getByTestId("invite-submit-btn"));
    await screen.findByRole("button", { name: "Open Billing" });
  },
}`,...w.parameters?.docs?.source},description:{story:`The plan has no room for another person. The owner can change it on Billing.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: { workspace: viewerWorkspace },
}`,...T.parameters?.docs?.source},description:{story:`Viewer — component returns null since role is not owner/admin.`,...T.parameters?.docs?.description}}}})))()}D();export{x as OwnerView,w as PlanIsFull,S as ServerSendsNoEmails,T as ViewerHidden,E as __namedExportsOrder,b as default};