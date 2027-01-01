import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BJFAgf8r.js";import{a as r}from"./parseAppError-DOjwDwEy.js";import{t as i}from"./errors-DnQwCzXz.js";import{r as a,t as o}from"./PaymentPage-C3T1xjzn.js";import{c as s,f as c,l,r as u}from"./billingFixtures-CLFazmhc.js";import{n as d,t as f}from"./FormOfStripe-CWZJXpGv.js";var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((async()=>{n(),a(),i(),u(),d(),t(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={kind:`plan`,name:`Team`,preview:await c(`team`)},h={title:`Billing/PaymentPage`,component:o,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{order:m,publishableKey:`pk_test_1`,open:p(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finish:p(async()=>({status:`done`})),onFinished:p(),onBack:p(),Form:f}},g={},_={play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`checkbox`,{name:/^Start right away/})),await e.findByRole(`textbox`,{name:`Card number`})}},v={args:{order:{kind:`plan`,name:`Team`,preview:await s(`team`)}}},y={args:{order:{kind:`credit_pack`,pack:l.credit_pack}}},b={args:{testMode:!0}},x={args:{open:p(async()=>{throw new r(`Failed to fetch`)})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`checkbox`,{name:/^Start right away/})),await e.findByRole(`alert`)}},S=[`StartTheTrial`,`FormOpen`,`SubscribeToTeam`,`CreditPack`,`TestMode`,`Offline`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source},description:{story:`Before the form opens, the owner asks for a start before the days for a withdrawal are over.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: /^Start right away/ }));
    await canvas.findByRole("textbox", { name: "Card number" });
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    order: {
      kind: "plan",
      name: "Team",
      preview: await planPreview("team"),
    },
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { order: { kind: "credit_pack", pack: plans.credit_pack } },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { testMode: true } }`,...b.parameters?.docs?.source},description:{story:`A workspace that an administrator put into the sandbox of Stripe.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    open: fn(async () => {
      throw new NetworkError("Failed to fetch");
    }),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: /^Start right away/ }));
    await canvas.findByRole("alert");
  },
}`,...x.parameters?.docs?.source}}}})))()}await C();export{y as CreditPack,_ as FormOpen,x as Offline,g as StartTheTrial,v as SubscribeToTeam,b as TestMode,S as __namedExportsOrder,h as default};