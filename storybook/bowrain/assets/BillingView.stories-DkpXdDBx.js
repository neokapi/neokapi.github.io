import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as ee,s as te,u as ne}from"./iframe-pLxlF-8z.js";import{n as re,t as ie}from"./runtime-BJFAgf8r.js";import{t as ae}from"./react-D_lY8FQD.js";import{t as oe}from"./jsx-runtime-tLXMZmm6.js";import{t as se}from"./src-DEDvg_B2.js";import{r as ce,t as n}from"./runtime-CH0o3C3x.js";import{t as le}from"./button-cVaZ6pfC.js";import{t as r}from"./input-fk9lQ0zZ.js";import{t as ue}from"./PageHeader-DkvK1ZWT.js";import{t as de}from"./page-container-DWiKF78Z.js";import{a as et}from"./parseAppError-CHIBAe5X.js";import{t as tt}from"./errors-DBrmFRap.js";import{a as i,c as a,d as nt,f as o,g as s,h as c,i as rt,l,m as u,n as d,o as it,p as at,r as f,s as p,t as m,u as h}from"./billingFixtures-jAC1w9CE.js";function ot({onReady:e,onPaid:t}){return _.useEffect(e,[e]),v.jsxs(`form`,{className:`grid gap-3 rounded-lg bg-white p-4 text-black`,onSubmit:e=>{e.preventDefault(),t()},children:[v.jsx(r,{"aria-label":n(`lCaEOsgaexS`,`Billing address`),placeholder:n(`dkYiGnzENry`,`Address`)}),v.jsx(r,{"aria-label":n(`9Td1MBn3m8g`,`Card number`),placeholder:n(`27Wz3tK58M4`,`1234 1234 1234 1234`)}),v.jsxs(`div`,{className:`grid grid-cols-2 gap-3`,children:[v.jsx(r,{"aria-label":n(`b2Hi241a8Fw`,`Expiry`),placeholder:n(`5ka7yR6gkbZ`,`MM / YY`)}),v.jsx(r,{"aria-label":n(`i1SVfpu5i4o`,`Security code`),placeholder:n(`gBy9SvyrCh4`,`CVC`)})]}),v.jsx(le,{type:`submit`,children:n(`bUVmRhcCDlB`,`Pay`)})]})}function g(e,t=1){return{overview:p(`team`,{status:e.status,seatCount:e.seats,cancelAt:e.cancelAt}),account:d(e,t),seats:f(t,{paidSeats:e.seats}),invoices:i,actions:{...x,preview:h(e)}}}var _,v,y,b,x,st,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ct;function lt(){return(lt=e((()=>{ie(),ce(),_=ae(),se(),ne(),t(),tt(),rt(),v=oe(),re(),{fn:y}=__STORYBOOK_MODULE_TEST__,b=async()=>({status:`done`}),x={preview:h(),change:y(b),cancel:y(b),keep:y(b),pay:y(b),withdraw:y(async()=>`done`),openForm:y(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finishForm:y(b),confirmWithBank:y(async()=>{}),refresh:y(async()=>!0),openStripe:y(async()=>{}),openInBrowser:y(async()=>{}),openPeople:y()},st={title:`Billing/BillingView`,component:ee,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{plans:l,mode:`page`,actions:x,PaymentForm:ot},decorators:[e=>v.jsxs(de,{width:`standard`,children:[v.jsx(ue,{title:n(`bUQhDU83qQ2`,`Acme · Billing`)}),v.jsx(`div`,{className:`flex flex-col gap-8`,children:v.jsx(e,{})})]})]},S={args:{overview:o(`trial_ended`),account:d(void 0,3),seats:f(3),invoices:[]}},C={args:{overview:at(3,1),account:d(a({seats:1,amount:2e3}),3),seats:f(3,{paidSeats:1}),actions:{...x,preview:h(a({seats:1,amount:2e3}))}}},w={args:{overview:o(`no_subscription`),mode:`member`}},T={args:{overview:{...p(`team`,{status:`trialing`}),paymentOpen:!1},seats:f(2,{trial:!0}),mode:`unsold`,plans:s}},E={args:{overview:p(`team`,{status:`trialing`,trialEndsAt:`2027-01-24T09:00:00Z`}),account:d(void 0,2),seats:f(2,{trial:!0}),invoices:[]}},D={args:{overview:it(),account:d(void 0,1),seats:f(1),invoices:[],actions:{...x,preview:u}}},O={args:{...c(),actions:{...x,preview:u},invoices:[]}},k={args:{...c({cancelAt:`2027-01-24T09:00:00Z`}),invoices:[]}},A={args:{overview:{...p(`team`,{status:`trialing`}),testMode:!0}}},j={args:g(a({seats:4}),3)},M={args:{...g(a({seats:3}),2),purchases:nt,user:{name:`Mika Aaltonen`,email:`mika@acme.example`}}},N={...M,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/Team, 2 seats/}))}},P={...j,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await t.click(await e.findByRole(`checkbox`,{name:/^Start right away/})),await e.findByRole(`button`,{name:`Change and pay $12.50`})}},F={...j,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat less`})),await e.findByRole(`button`,{name:`Change on February 1, 2027`})}},I={args:g(a({seats:2}),3)},L={args:{...j.args,actions:{...x,preview:async e=>{let t=await h(a({seats:4}))(e);return{...t,creditUsed:312,dueNow:t.dueNow-312}}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $9.38`})}},R={args:g(a({seats:3,nextPayment:{at:m,amount:2500},scheduled:{plan:`team`,seats:1,amount:2e3,at:m}}))},z={args:g(a({cancelAt:m,nextPayment:void 0}))},B={args:{...g(a({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500,confirm:!0}}))}},V={args:{...g(a({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500}})),invoices:[{...i[0],id:`in_4`,number:`BWR-0004`,status:`open`,total:2500},...i.slice(1)]}},H={args:g(a({seats:2,waiting:{plan:`team`,seats:3,amount:6e3,expiresAt:`2027-01-17T09:00:00Z`}}),2)},U={...S,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Continue to payment`})),await e.findByRole(`checkbox`,{name:/^Start right away/})}},W={...S,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Continue to payment`})),await t.click(await e.findByRole(`checkbox`,{name:/^Start right away/})),await e.findByRole(`textbox`,{name:`Card number`})}},G={args:{...g(a()),account:{subscription:a(),editors:1}}},K={args:{overview:p(`team`,{seatCount:3}),seats:f(3,{paidSeats:3}),mode:`member`}},q={args:{...g(a({seats:2}),2),mode:`stripe`,plans:{...l,publishable_key:``}}},J={args:{...g(a({seats:3}),2),mode:`browser`}},Y={args:{overview:{...p(`enterprise`),stripeSubscriptionId:void 0,paymentOpen:!1},seats:f(1),mode:`unsold`,plans:s}},X={args:{overview:p(`team`)}},Z={args:{overview:p(`team`),accountError:new et(`Failed to fetch`)}},Q={render:()=>v.jsx(te,{})},$={render:()=>v.jsx(te,{error:new et(`Failed to fetch`),onRetry:y()})},ct=`AfterTheTrial.TooManyEditors.WithoutASubscription.TrialWithoutAnEnd.Trial.StartTheTrial.TrialWithACard.TrialWithACardCancelled.TestMode.Team.NewPurchases.WithdrawFromAPurchase.OneSeatMore.FewerSeats.MoreEditorsThanSeats.WithACredit.ScheduledDecrease.Cancelled.PaymentNeedsConfirmation.PaymentFailed.WaitsForTheBank.PaymentBeforeTheForm.PaymentFormOpen.CardAtStripe.Member.OnStripesPages.DesktopApp.NothingToBuy.Loading.Offline.ServerWithoutBilling.OfflineFromTheStart`.split(`.`),S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    overview: readOnly("trial_ended"),
    account: account(undefined, 3),
    seats: editorSeats(3),
    invoices: [],
  },
}`,...S.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner subscribes.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    overview: tooManyEditors(3, 1),
    account: account(paid({ seats: 1, amount: 2000 }), 3),
    seats: editorSeats(3, { paidSeats: 1 }),
    actions: { ...actions, preview: previewOf(paid({ seats: 1, amount: 2000 })) },
  },
}`,...C.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner adds seats or removes editors.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { overview: readOnly("no_subscription"), mode: "member" },
}`,...w.parameters?.docs?.source},description:{story:`A further workspace of an account, as a member sees it.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("team", { status: "trialing" }), paymentOpen: false },
    seats: editorSeats(2, { trial: true }),
    mode: "unsold",
    plans: unsold,
  },
}`,...T.parameters?.docs?.source},description:{story:`The server takes no payments yet.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { status: "trialing", trialEndsAt: "2027-01-24T09:00:00Z" }),
    account: account(undefined, 2),
    seats: editorSeats(2, { trial: true }),
    invoices: [],
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    overview: offered(),
    account: account(undefined, 1),
    seats: editorSeats(1),
    invoices: [],
    actions: { ...actions, preview: trialPreview },
  },
}`,...D.parameters?.docs?.source},description:{story:`A new workspace: the trial starts when the owner enters a card.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithCard(), actions: { ...actions, preview: trialPreview }, invoices: [] },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithCard({ cancelAt: "2027-01-24T09:00:00Z" }), invoices: [] },
}`,...k.parameters?.docs?.source},description:{story:`The owner cancelled, and the trial goes on to its last day.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { overview: { ...overview("team", { status: "trialing" }), testMode: true } },
}`,...A.parameters?.docs?.source},description:{story:`A workspace that an administrator put into the sandbox of Stripe.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: paying(paid({ seats: 4 }), 3) }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid({ seats: 3 }), 2),
    purchases,
    user: { name: "Mika Aaltonen", email: "mika@acme.example" },
  },
}`,...M.parameters?.docs?.source},description:{story:`The owner can withdraw from each purchase of the last 14 days.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...NewPurchases,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Team, 2 seats/ }));
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "One seat more" }));
    await userEvent.click(await canvas.findByRole("checkbox", { name: /^Start right away/ }));
    await canvas.findByRole("button", { name: "Change and pay $12.50" });
  },
}`,...P.parameters?.docs?.source},description:{story:`One seat more: the amount to pay is on the button that confirms.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "One seat less" }));
    await canvas.findByRole("button", { name: "Change on February 1, 2027" });
  },
}`,...F.parameters?.docs?.source},description:{story:`Fewer seats, down to one for each editor.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{ args: paying(paid({ seats: 2 }), 3) }`,...I.parameters?.docs?.source},description:{story:`More editors than seats, after a change of the seats at Stripe.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source},description:{story:`An earlier credit pays a part of the change.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: paying(
    paid({
      seats: 3,
      nextPayment: { at: PERIOD_END, amount: 2500 },
      scheduled: { plan: "team", seats: 1, amount: 2000, at: PERIOD_END },
    }),
  ),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: paying(paid({ cancelAt: PERIOD_END, nextPayment: undefined })),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(
      paid({
        status: "past_due",
        nextPayment: undefined,
        openInvoice: { amount: 2500, confirm: true },
      }),
    ),
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid({ status: "past_due", nextPayment: undefined, openInvoice: { amount: 2500 } })),
    invoices: [
      { ...invoices[0], id: "in_4", number: "BWR-0004", status: "open", total: 2500 },
      ...invoices.slice(1),
    ],
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: paying(
    paid({
      seats: 2,
      waiting: { plan: "team", seats: 3, amount: 6000, expiresAt: "2027-01-17T09:00:00Z" },
    }),
    2,
  ),
}`,...H.parameters?.docs?.source},description:{story:`A change whose payment the card's bank has not confirmed.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...AfterTheTrial,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Continue to payment" }));
    await canvas.findByRole("checkbox", { name: /^Start right away/ });
  },
}`,...U.parameters?.docs?.source},description:{story:`Before the form opens, the owner asks for a start before the days for a withdrawal are over.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...AfterTheTrial,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Continue to payment" }));
    await userEvent.click(await canvas.findByRole("checkbox", { name: /^Start right away/ }));
    await canvas.findByRole("textbox", { name: "Card number" });
  },
}`,...W.parameters?.docs?.source},description:{story:`The payment form for the first payment, with the seller above it.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: { ...paying(paid()), account: { subscription: paid(), editors: 1 } },
}`,...G.parameters?.docs?.source},description:{story:`Stripe has the card and shares none of its details.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { seatCount: 3 }),
    seats: editorSeats(3, { paidSeats: 3 }),
    mode: "member",
  },
}`,...K.parameters?.docs?.source},description:{story:`A member who is not the owner.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid({ seats: 2 }), 2),
    mode: "stripe",
    plans: { ...plans, publishable_key: "" },
  },
}`,...q.parameters?.docs?.source},description:{story:`A server without the key of the payment form. The owner pays on Stripe's pages.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: { ...paying(paid({ seats: 3 }), 2), mode: "browser" },
}`,...J.parameters?.docs?.source},description:{story:`The desktop app. The owner changes the plan in the browser.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("enterprise"), stripeSubscriptionId: undefined, paymentOpen: false },
    seats: editorSeats(1),
    mode: "unsold",
    plans: unsold,
  },
}`,...Y.parameters?.docs?.source},description:{story:`A server that puts every workspace on one plan.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{ args: { overview: overview("team") } }`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: { overview: overview("team"), accountError: new NetworkError("Failed to fetch") },
}`,...Z.parameters?.docs?.source},description:{story:`The connection ended after the page had opened.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{ render: () => <BillingUnavailable /> }`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => <BillingUnavailable error={new NetworkError("Failed to fetch")} onRetry={fn()} />,
}`,...$.parameters?.docs?.source}}}})))()}lt();export{S as AfterTheTrial,z as Cancelled,G as CardAtStripe,J as DesktopApp,F as FewerSeats,X as Loading,K as Member,I as MoreEditorsThanSeats,M as NewPurchases,Y as NothingToBuy,Z as Offline,$ as OfflineFromTheStart,q as OnStripesPages,P as OneSeatMore,U as PaymentBeforeTheForm,V as PaymentFailed,W as PaymentFormOpen,B as PaymentNeedsConfirmation,R as ScheduledDecrease,Q as ServerWithoutBilling,D as StartTheTrial,j as Team,A as TestMode,C as TooManyEditors,E as Trial,O as TrialWithACard,k as TrialWithACardCancelled,T as TrialWithoutAnEnd,H as WaitsForTheBank,L as WithACredit,N as WithdrawFromAPurchase,w as WithoutASubscription,ct as __namedExportsOrder,st as default};