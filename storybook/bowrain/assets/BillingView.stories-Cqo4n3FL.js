import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as ee}from"./runtime-BJFAgf8r.js";import{t as te}from"./jsx-runtime-tLXMZmm6.js";import{t as n}from"./src-CKMezfxH.js";import{a as ne,n as re}from"./runtime-B1YQ1-U7.js";import{t as ie}from"./PageHeader-CBVvwyf2.js";import{t as ae}from"./page-container-C8JskC6r.js";import{a as r}from"./parseAppError-DOjwDwEy.js";import{t as oe}from"./errors-DnQwCzXz.js";import{i,n as se,r as ce,t as a}from"./BillingUnavailable-CWUTx2Zd.js";import{a as le,c as ue,d as o,f as de,g as s,h as et,i as c,l,m as u,n as d,o as f,p as tt,r as nt,s as p,t as m,u as rt}from"./billingFixtures-CLFazmhc.js";import{n as it,t as at}from"./FormOfStripe-CWZJXpGv.js";function h(e){return{overview:f(`team`,{status:e.status,cancelAt:e.cancelAt}),account:d(e),invoices:c}}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ee(),ne(),n(),i(),se(),oe(),nt(),it(),g=te(),t(),{fn:_,screen:v}=__STORYBOOK_MODULE_TEST__,y=async()=>({status:`done`}),b={preview:ue,cancel:_(y),keep:_(y),pay:_(y),withdraw:_(async()=>`done`),buy:_(),openCardForm:_(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finishForm:_(y),confirmWithBank:_(async()=>{}),refresh:_(async()=>!0),openStripe:_(async()=>{}),openInBrowser:_(async()=>{})},x={title:`Billing/BillingView`,component:ce,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{plans:l,mode:`page`,actions:b,PaymentForm:at},decorators:[e=>g.jsxs(ae,{width:`standard`,children:[g.jsx(ie,{title:re(`bUQhDU83qQ2`,`Acme · Billing`)}),g.jsx(`div`,{className:`flex flex-col gap-8`,children:g.jsx(e,{})})]})]},S={args:{overview:o(`trial_ended`),account:d(),invoices:[]}},C={args:{overview:o(`no_subscription`),mode:`member`}},w={args:{overview:{...f(`team`,{status:`trialing`}),paymentOpen:!1},mode:`unsold`,plans:s}},T={args:{overview:f(`team`,{status:`trialing`,trialEndsAt:`2027-01-24T09:00:00Z`}),account:d(),invoices:[]}},E={args:{overview:le(),account:d(),invoices:[],actions:{...b,preview:de}}},D={name:`Mika Aaltonen`,email:`mika@acme.example`},O={args:{...u(),invoices:[],purchases:[tt],user:D}},k={...O,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Cancel trial`})),await v.findByRole(`radio`,{name:`Now`})}},A={args:{...et(),invoices:[]}},j={args:{...u({cancelAt:`2027-01-24T09:00:00Z`}),invoices:[]}},M={args:{overview:{...f(`team`,{status:`trialing`}),testMode:!0}}},N={args:h(p())},P={args:{...h(p()),purchases:rt,user:D}},F={...P,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Cancel plan`})),await t.click(await v.findByRole(`radio`,{name:`Now, with $49.00 back`}))}},I={...P,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/^Withdraw from contract/})),await v.findByRole(`button`,{name:`Confirm withdrawal`})}},L={...P,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/1M credits/})),await v.findByRole(`button`,{name:`Confirm withdrawal`})}},R={args:h(p({cancelAt:m,nextPayment:void 0}))},z={args:{...h(p({status:`past_due`,nextPayment:void 0,openInvoice:{amount:6125,confirm:!0}}))}},B={args:{...h(p({status:`past_due`,nextPayment:void 0,openInvoice:{amount:6125}})),invoices:[{...c[0],id:`in_4`,number:`BWR-0004`,status:`open`,total:6125},...c.slice(1)]}},V={args:{...O.args,bought:`trial`}},H={...N,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Change card`})),await v.findByRole(`textbox`,{name:`Card number`})}},U={args:{...h(p()),account:{subscription:p()}}},W={args:{overview:f(`team`),mode:`member`}},G={args:{...h(p()),mode:`stripe`,plans:{...l,publishable_key:``}}},K={args:{...h(p()),mode:`browser`}},q={args:{overview:{...f(`enterprise`),stripeSubscriptionId:void 0,paymentOpen:!1},mode:`unsold`,plans:s}},J={args:{overview:f(`team`)}},Y={args:{overview:f(`team`),accountError:new r(`Failed to fetch`)}},X={render:()=>g.jsx(a,{})},Z={render:()=>g.jsx(a,{error:new r(`Failed to fetch`),onRetry:_()})},Q=`AfterTheTrial.WithoutASubscription.TrialWithoutAnEnd.Trial.StartTheTrial.TrialWithACard.CancelTheTrial.TrialWithAKnownCard.TrialWithACardCancelled.TestMode.Team.NewPurchases.CancelThePlan.WithdrawFromTheContract.WithdrawFromACreditPack.Cancelled.PaymentNeedsConfirmation.PaymentFailed.TrialHasStarted.NewCard.CardAtStripe.Member.OnStripesPages.DesktopApp.NothingToBuy.Loading.Offline.ServerWithoutBilling.OfflineFromTheStart`.split(`.`),S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    overview: readOnly("trial_ended"),
    account: account(),
    invoices: [],
  },
}`,...S.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner subscribes.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { overview: readOnly("no_subscription"), mode: "member" },
}`,...C.parameters?.docs?.source},description:{story:`A further workspace of an account, as a member sees it.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("team", { status: "trialing" }), paymentOpen: false },
    mode: "unsold",
    plans: unsold,
  },
}`,...w.parameters?.docs?.source},description:{story:`The server takes no payments yet.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { status: "trialing", trialEndsAt: "2027-01-24T09:00:00Z" }),
    account: account(),
    invoices: [],
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    overview: offered(),
    account: account(),
    invoices: [],
    actions: { ...actions, preview: trialPreview },
  },
}`,...E.parameters?.docs?.source},description:{story:`A new workspace: the trial starts when the owner enters a card.`,...E.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...trialWithCard(),
    invoices: [],
    purchases: [trialPurchase],
    user: mika,
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...TrialWithACard,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Cancel trial" }));
    await screen.findByRole("radio", { name: "Now" });
  },
}`,...k.parameters?.docs?.source},description:{story:`The owner chooses between the last day of the trial and now.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithKnownCard(), invoices: [] },
}`,...A.parameters?.docs?.source},description:{story:`The card started a trial in another workspace, so this one has no trial credits.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithCard({ cancelAt: "2027-01-24T09:00:00Z" }), invoices: [] },
}`,...j.parameters?.docs?.source},description:{story:`The owner cancelled, and the trial goes on to its last day.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: { overview: { ...overview("team", { status: "trialing" }), testMode: true } },
}`,...M.parameters?.docs?.source},description:{story:`A workspace that an administrator put into the sandbox of Stripe.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ args: paying(paid()) }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid()),
    purchases,
    user: mika,
  },
}`,...P.parameters?.docs?.source},description:{story:`The owner can withdraw from each purchase of the last 14 days.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...NewPurchases,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Cancel plan" }));
    await userEvent.click(await screen.findByRole("radio", { name: "Now, with $49.00 back" }));
  },
}`,...F.parameters?.docs?.source},description:{story:`The plan ends on its last day, or now with the money back.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...NewPurchases,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /^Withdraw from contract/ }));
    await screen.findByRole("button", { name: "Confirm withdrawal" });
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...NewPurchases,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /1M credits/ }));
    await screen.findByRole("button", { name: "Confirm withdrawal" });
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: paying(paid({ cancelAt: PERIOD_END, nextPayment: undefined })),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(
      paid({
        status: "past_due",
        nextPayment: undefined,
        openInvoice: { amount: 6125, confirm: true },
      }),
    ),
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid({ status: "past_due", nextPayment: undefined, openInvoice: { amount: 6125 } })),
    invoices: [
      { ...invoices[0], id: "in_4", number: "BWR-0004", status: "open", total: 6125 },
      ...invoices.slice(1),
    ],
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: { ...TrialWithACard.args, bought: "trial" },
}`,...V.parameters?.docs?.source},description:{story:`The owner has paid on the payment page.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Change card" }));
    await screen.findByRole("textbox", { name: "Card number" });
  },
}`,...H.parameters?.docs?.source},description:{story:`The form for a new card opens above the page.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: { ...paying(paid()), account: { subscription: paid() } },
}`,...U.parameters?.docs?.source},description:{story:`Stripe has the card and shares none of its details.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team"),
    mode: "member",
  },
}`,...W.parameters?.docs?.source},description:{story:`A member who is not the owner.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid()),
    mode: "stripe",
    plans: { ...plans, publishable_key: "" },
  },
}`,...G.parameters?.docs?.source},description:{story:`A server without the key of the payment form. The owner pays on Stripe's pages.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: { ...paying(paid()), mode: "browser" },
}`,...K.parameters?.docs?.source},description:{story:`The desktop app. The owner manages the plan in the browser.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("enterprise"), stripeSubscriptionId: undefined, paymentOpen: false },
    mode: "unsold",
    plans: unsold,
  },
}`,...q.parameters?.docs?.source},description:{story:`A server that puts every workspace on one plan.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{ args: { overview: overview("team") } }`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: { overview: overview("team"), accountError: new NetworkError("Failed to fetch") },
}`,...Y.parameters?.docs?.source},description:{story:`The connection ended after the page had opened.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{ render: () => <BillingUnavailable /> }`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <BillingUnavailable error={new NetworkError("Failed to fetch")} onRetry={fn()} />,
}`,...Z.parameters?.docs?.source}}}})))()}$();export{S as AfterTheTrial,F as CancelThePlan,k as CancelTheTrial,R as Cancelled,U as CardAtStripe,K as DesktopApp,J as Loading,W as Member,H as NewCard,P as NewPurchases,q as NothingToBuy,Y as Offline,Z as OfflineFromTheStart,G as OnStripesPages,B as PaymentFailed,z as PaymentNeedsConfirmation,X as ServerWithoutBilling,E as StartTheTrial,N as Team,M as TestMode,T as Trial,V as TrialHasStarted,O as TrialWithACard,j as TrialWithACardCancelled,A as TrialWithAKnownCard,w as TrialWithoutAnEnd,L as WithdrawFromACreditPack,I as WithdrawFromTheContract,C as WithoutASubscription,Q as __namedExportsOrder,x as default};