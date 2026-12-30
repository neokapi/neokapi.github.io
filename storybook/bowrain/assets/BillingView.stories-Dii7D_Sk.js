import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as ee,s as te,u as ne}from"./iframe-DM-JqM5u.js";import{n as re,t as ie}from"./runtime-BJFAgf8r.js";import{t as ae}from"./react-D_lY8FQD.js";import{t as oe}from"./jsx-runtime-tLXMZmm6.js";import{t as se}from"./src-DEDvg_B2.js";import{r as ce,t as n}from"./runtime-CH0o3C3x.js";import{t as le}from"./button-cVaZ6pfC.js";import{t as r}from"./input-fk9lQ0zZ.js";import{t as ue}from"./PageHeader-DkvK1ZWT.js";import{t as de}from"./page-container-DWiKF78Z.js";import{a as i}from"./parseAppError-CHIBAe5X.js";import{t as et}from"./errors-DBrmFRap.js";import{_ as tt,a,c as o,d as nt,f as rt,g as it,h as at,i as ot,l as st,m as s,n as c,o as ct,p as lt,r as l,s as u,t as d,u as f}from"./billingFixtures-2JiMrMHE.js";function ut({onReady:e,onPaid:t}){return m.useEffect(e,[e]),h.jsxs(`form`,{className:`grid gap-3 rounded-lg bg-white p-4 text-black`,onSubmit:e=>{e.preventDefault(),t()},children:[h.jsx(r,{"aria-label":n(`lCaEOsgaexS`,`Billing address`),placeholder:n(`dkYiGnzENry`,`Address`)}),h.jsx(r,{"aria-label":n(`9Td1MBn3m8g`,`Card number`),placeholder:n(`27Wz3tK58M4`,`1234 1234 1234 1234`)}),h.jsxs(`div`,{className:`grid grid-cols-2 gap-3`,children:[h.jsx(r,{"aria-label":n(`b2Hi241a8Fw`,`Expiry`),placeholder:n(`5ka7yR6gkbZ`,`MM / YY`)}),h.jsx(r,{"aria-label":n(`i1SVfpu5i4o`,`Security code`),placeholder:n(`gBy9SvyrCh4`,`CVC`)})]}),h.jsx(le,{type:`submit`,children:n(`bUVmRhcCDlB`,`Pay`)})]})}function p(e,t=1){return{overview:u(`team`,{status:e.status,seatCount:e.seats,cancelAt:e.cancelAt}),account:c(e,t),seats:l(t,{paidSeats:e.seats}),invoices:a,actions:{...v,preview:f(e)}}}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,dt;function $(){return($=e((()=>{ie(),ce(),m=ae(),se(),ne(),t(),et(),ot(),h=oe(),re(),{fn:g}=__STORYBOOK_MODULE_TEST__,_=async()=>({status:`done`}),v={preview:f(),change:g(_),cancel:g(_),keep:g(_),pay:g(_),withdraw:g(async()=>`done`),openForm:g(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finishForm:g(_),confirmWithBank:g(async()=>{}),refresh:g(async()=>!0),openStripe:g(async()=>{}),openInBrowser:g(async()=>{}),openPeople:g()},y={title:`Billing/BillingView`,component:ee,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{plans:st,mode:`page`,actions:v,PaymentForm:ut},decorators:[e=>h.jsxs(de,{width:`standard`,children:[h.jsx(ue,{title:n(`bUQhDU83qQ2`,`Acme · Billing`)}),h.jsx(`div`,{className:`flex flex-col gap-8`,children:h.jsx(e,{})})]})]},b={args:{overview:rt(`trial_ended`),account:c(void 0,3),seats:l(3),invoices:[]}},x={args:{overview:lt(3,1),account:c(o({seats:1,amount:2e3}),3),seats:l(3,{paidSeats:1}),actions:{...v,preview:f(o({seats:1,amount:2e3}))}}},S={args:{overview:rt(`no_subscription`),mode:`member`}},C={args:{overview:{...u(`team`,{status:`trialing`}),paymentOpen:!1},seats:l(2,{trial:!0}),mode:`unsold`,plans:tt}},w={args:{overview:u(`team`,{status:`trialing`,trialEndsAt:`2027-01-24T09:00:00Z`}),account:c(void 0,2),seats:l(2,{trial:!0}),invoices:[]}},T={args:{overview:ct(),account:c(void 0,1),seats:l(1),invoices:[],actions:{...v,preview:s}}},E={args:{...at(),actions:{...v,preview:s},invoices:[]}},D={args:{...it(),actions:{...v,preview:s},invoices:[]}},O={args:{...at({cancelAt:`2027-01-24T09:00:00Z`}),invoices:[]}},k={args:{overview:{...u(`team`,{status:`trialing`}),testMode:!0}}},A={args:p(o({seats:4}),3)},j={args:{...p(o({seats:3}),2),purchases:nt,user:{name:`Mika Aaltonen`,email:`mika@acme.example`}}},M={...j,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/Team, 2 seats/}))}},N={...A,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await t.click(await e.findByRole(`checkbox`,{name:/^Start right away/})),await e.findByRole(`button`,{name:`Change and pay $12.50`})}},P={...A,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat less`})),await e.findByRole(`button`,{name:`Change on February 1, 2027`})}},F={args:p(o({seats:2}),3)},I={args:{...A.args,actions:{...v,preview:async e=>{let t=await f(o({seats:4}))(e);return{...t,creditUsed:312,dueNow:t.dueNow-312}}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $9.38`})}},L={args:p(o({seats:3,nextPayment:{at:d,amount:2500},scheduled:{plan:`team`,seats:1,amount:2e3,at:d}}))},R={args:p(o({cancelAt:d,nextPayment:void 0}))},z={args:{...p(o({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500,confirm:!0}}))}},B={args:{...p(o({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500}})),invoices:[{...a[0],id:`in_4`,number:`BWR-0004`,status:`open`,total:2500},...a.slice(1)]}},V={args:p(o({seats:2,waiting:{plan:`team`,seats:3,amount:6e3,expiresAt:`2027-01-17T09:00:00Z`}}),2)},H={...b,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Continue to payment`})),await e.findByRole(`checkbox`,{name:/^Start right away/})}},U={...b,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Continue to payment`})),await t.click(await e.findByRole(`checkbox`,{name:/^Start right away/})),await e.findByRole(`textbox`,{name:`Card number`})}},W={args:{...p(o()),account:{subscription:o(),editors:1}}},G={args:{overview:u(`team`,{seatCount:3}),seats:l(3,{paidSeats:3}),mode:`member`}},K={args:{...p(o({seats:2}),2),mode:`stripe`,plans:{...st,publishable_key:``}}},q={args:{...p(o({seats:3}),2),mode:`browser`}},J={args:{overview:{...u(`enterprise`),stripeSubscriptionId:void 0,paymentOpen:!1},seats:l(1),mode:`unsold`,plans:tt}},Y={args:{overview:u(`team`)}},X={args:{overview:u(`team`),accountError:new i(`Failed to fetch`)}},Z={render:()=>h.jsx(te,{})},Q={render:()=>h.jsx(te,{error:new i(`Failed to fetch`),onRetry:g()})},dt=`AfterTheTrial.TooManyEditors.WithoutASubscription.TrialWithoutAnEnd.Trial.StartTheTrial.TrialWithACard.TrialWithAKnownCard.TrialWithACardCancelled.TestMode.Team.NewPurchases.WithdrawFromAPurchase.OneSeatMore.FewerSeats.MoreEditorsThanSeats.WithACredit.ScheduledDecrease.Cancelled.PaymentNeedsConfirmation.PaymentFailed.WaitsForTheBank.PaymentBeforeTheForm.PaymentFormOpen.CardAtStripe.Member.OnStripesPages.DesktopApp.NothingToBuy.Loading.Offline.ServerWithoutBilling.OfflineFromTheStart`.split(`.`),b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    overview: readOnly("trial_ended"),
    account: account(undefined, 3),
    seats: editorSeats(3),
    invoices: [],
  },
}`,...b.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner subscribes.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    overview: tooManyEditors(3, 1),
    account: account(paid({ seats: 1, amount: 2000 }), 3),
    seats: editorSeats(3, { paidSeats: 1 }),
    actions: { ...actions, preview: previewOf(paid({ seats: 1, amount: 2000 })) },
  },
}`,...x.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner adds seats or removes editors.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { overview: readOnly("no_subscription"), mode: "member" },
}`,...S.parameters?.docs?.source},description:{story:`A further workspace of an account, as a member sees it.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("team", { status: "trialing" }), paymentOpen: false },
    seats: editorSeats(2, { trial: true }),
    mode: "unsold",
    plans: unsold,
  },
}`,...C.parameters?.docs?.source},description:{story:`The server takes no payments yet.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { status: "trialing", trialEndsAt: "2027-01-24T09:00:00Z" }),
    account: account(undefined, 2),
    seats: editorSeats(2, { trial: true }),
    invoices: [],
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    overview: offered(),
    account: account(undefined, 1),
    seats: editorSeats(1),
    invoices: [],
    actions: { ...actions, preview: trialPreview },
  },
}`,...T.parameters?.docs?.source},description:{story:`A new workspace: the trial starts when the owner enters a card.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithCard(), actions: { ...actions, preview: trialPreview }, invoices: [] },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithKnownCard(), actions: { ...actions, preview: trialPreview }, invoices: [] },
}`,...D.parameters?.docs?.source},description:{story:`The card started a trial in another workspace, so this one has no trial credits.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithCard({ cancelAt: "2027-01-24T09:00:00Z" }), invoices: [] },
}`,...O.parameters?.docs?.source},description:{story:`The owner cancelled, and the trial goes on to its last day.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { overview: { ...overview("team", { status: "trialing" }), testMode: true } },
}`,...k.parameters?.docs?.source},description:{story:`A workspace that an administrator put into the sandbox of Stripe.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: paying(paid({ seats: 4 }), 3) }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid({ seats: 3 }), 2),
    purchases,
    user: { name: "Mika Aaltonen", email: "mika@acme.example" },
  },
}`,...j.parameters?.docs?.source},description:{story:`The owner can withdraw from each purchase of the last 14 days.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...NewPurchases,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Team, 2 seats/ }));
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "One seat more" }));
    await userEvent.click(await canvas.findByRole("checkbox", { name: /^Start right away/ }));
    await canvas.findByRole("button", { name: "Change and pay $12.50" });
  },
}`,...N.parameters?.docs?.source},description:{story:`One seat more: the amount to pay is on the button that confirms.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "One seat less" }));
    await canvas.findByRole("button", { name: "Change on February 1, 2027" });
  },
}`,...P.parameters?.docs?.source},description:{story:`Fewer seats, down to one for each editor.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{ args: paying(paid({ seats: 2 }), 3) }`,...F.parameters?.docs?.source},description:{story:`More editors than seats, after a change of the seats at Stripe.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    ...Team.args,
    actions: {
      ...actions,
      preview: async (choice) => {
        const preview = await previewOf(paid({ seats: 4 }))(choice);
        return { ...preview, creditUsed: 312, dueNow: preview.dueNow - 312 };
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "One seat more" }));
    await canvas.findByRole("button", { name: "Change and pay $9.38" });
  },
}`,...I.parameters?.docs?.source},description:{story:`An earlier credit pays a part of the change.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: paying(
    paid({
      seats: 3,
      nextPayment: { at: PERIOD_END, amount: 2500 },
      scheduled: { plan: "team", seats: 1, amount: 2000, at: PERIOD_END },
    }),
  ),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: paying(paid({ cancelAt: PERIOD_END, nextPayment: undefined })),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(
      paid({
        status: "past_due",
        nextPayment: undefined,
        openInvoice: { amount: 2500, confirm: true },
      }),
    ),
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid({ status: "past_due", nextPayment: undefined, openInvoice: { amount: 2500 } })),
    invoices: [
      { ...invoices[0], id: "in_4", number: "BWR-0004", status: "open", total: 2500 },
      ...invoices.slice(1),
    ],
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: paying(
    paid({
      seats: 2,
      waiting: { plan: "team", seats: 3, amount: 6000, expiresAt: "2027-01-17T09:00:00Z" },
    }),
    2,
  ),
}`,...V.parameters?.docs?.source},description:{story:`A change whose payment the card's bank has not confirmed.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  ...AfterTheTrial,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Continue to payment" }));
    await canvas.findByRole("checkbox", { name: /^Start right away/ });
  },
}`,...H.parameters?.docs?.source},description:{story:`Before the form opens, the owner asks for a start before the days for a withdrawal are over.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...AfterTheTrial,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Continue to payment" }));
    await userEvent.click(await canvas.findByRole("checkbox", { name: /^Start right away/ }));
    await canvas.findByRole("textbox", { name: "Card number" });
  },
}`,...U.parameters?.docs?.source},description:{story:`The payment form for the first payment, with the seller above it.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: { ...paying(paid()), account: { subscription: paid(), editors: 1 } },
}`,...W.parameters?.docs?.source},description:{story:`Stripe has the card and shares none of its details.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { seatCount: 3 }),
    seats: editorSeats(3, { paidSeats: 3 }),
    mode: "member",
  },
}`,...G.parameters?.docs?.source},description:{story:`A member who is not the owner.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid({ seats: 2 }), 2),
    mode: "stripe",
    plans: { ...plans, publishable_key: "" },
  },
}`,...K.parameters?.docs?.source},description:{story:`A server without the key of the payment form. The owner pays on Stripe's pages.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: { ...paying(paid({ seats: 3 }), 2), mode: "browser" },
}`,...q.parameters?.docs?.source},description:{story:`The desktop app. The owner changes the plan in the browser.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("enterprise"), stripeSubscriptionId: undefined, paymentOpen: false },
    seats: editorSeats(1),
    mode: "unsold",
    plans: unsold,
  },
}`,...J.parameters?.docs?.source},description:{story:`A server that puts every workspace on one plan.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{ args: { overview: overview("team") } }`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: { overview: overview("team"), accountError: new NetworkError("Failed to fetch") },
}`,...X.parameters?.docs?.source},description:{story:`The connection ended after the page had opened.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{ render: () => <BillingUnavailable /> }`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => <BillingUnavailable error={new NetworkError("Failed to fetch")} onRetry={fn()} />,
}`,...Q.parameters?.docs?.source}}}})))()}$();export{b as AfterTheTrial,R as Cancelled,W as CardAtStripe,q as DesktopApp,P as FewerSeats,Y as Loading,G as Member,F as MoreEditorsThanSeats,j as NewPurchases,J as NothingToBuy,X as Offline,Q as OfflineFromTheStart,K as OnStripesPages,N as OneSeatMore,H as PaymentBeforeTheForm,B as PaymentFailed,U as PaymentFormOpen,z as PaymentNeedsConfirmation,L as ScheduledDecrease,Z as ServerWithoutBilling,T as StartTheTrial,A as Team,k as TestMode,x as TooManyEditors,w as Trial,E as TrialWithACard,O as TrialWithACardCancelled,D as TrialWithAKnownCard,C as TrialWithoutAnEnd,V as WaitsForTheBank,I as WithACredit,M as WithdrawFromAPurchase,S as WithoutASubscription,dt as __namedExportsOrder,y as default};