import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BJFAgf8r.js";import{a as r}from"./parseAppError-v42xgrai.js";import{t as i}from"./errors-CXKoNPLv.js";import{r as a,t as o}from"./PaymentPage-CG6FU_AG.js";import{d as s,h as c,i as l,l as u,m as d,u as f}from"./billingFixtures-DSvVF-IZ.js";import{n as p,r as m}from"./FormOfStripe-Cf4Pnq0P.js";var h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((async()=>{n(),a(),i(),l(),m(),t(),{fn:h}=__STORYBOOK_MODULE_TEST__,g={kind:`plan`,plan:d,preview:await c(`team`)},_={title:`Billing/PaymentPage`,component:o,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{order:g,publishableKey:`pk_test_1`,open:h(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finish:h(async()=>({status:`done`})),onFinished:h(),onBack:h(),onOtherPlan:h(),Form:p}},v={},y={play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`checkbox`,{name:/^Start right away/})),await e.findByRole(`textbox`,{name:`Card number`})}},b={args:{order:{kind:`plan`,plan:d,preview:await u(`team`)}}},x={args:{order:{kind:`plan`,plan:s,preview:await u(`pro`)}}},S={args:{onOtherPlan:void 0,order:{kind:`credit_pack`,pack:f.credit_pack}}},C={args:{testMode:!0}},w={args:{open:h(async()=>{throw new r(`Failed to fetch`)})},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`checkbox`,{name:/^Start right away/})),await e.findByRole(`alert`)}},T=[`StartTheTrial`,`FormOpen`,`SubscribeToTeam`,`SubscribeToPro`,`CreditPack`,`TestMode`,`Offline`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source},description:{story:`Before the form opens, the owner asks for a start before the days for a withdrawal are over.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: /^Start right away/ }));
    await canvas.findByRole("textbox", { name: "Card number" });
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    order: {
      kind: "plan",
      plan: team,
      preview: await planPreview("team"),
    },
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { order: { kind: "plan", plan: pro, preview: await planPreview("pro") } },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { onOtherPlan: undefined, order: { kind: "credit_pack", pack: plans.credit_pack } },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { testMode: true } }`,...C.parameters?.docs?.source},description:{story:`A workspace that an administrator put into the sandbox of Stripe.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    open: fn(async () => {
      throw new NetworkError("Failed to fetch");
    }),
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: /^Start right away/ }));
    await canvas.findByRole("alert");
  },
}`,...w.parameters?.docs?.source}}}})))()}await E();export{S as CreditPack,y as FormOpen,w as Offline,v as StartTheTrial,x as SubscribeToPro,b as SubscribeToTeam,C as TestMode,T as __namedExportsOrder,_ as default};