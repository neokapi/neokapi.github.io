import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as ee,s as n,u as te}from"./iframe-Cy3Jz4qC.js";import{n as ne,t as re}from"./runtime-BJFAgf8r.js";import{t as ie}from"./react-D_lY8FQD.js";import{t as ae}from"./jsx-runtime-tLXMZmm6.js";import{t as oe}from"./src-DEDvg_B2.js";import{r as se,t as r}from"./runtime-CH0o3C3x.js";import{t as ce}from"./button-cVaZ6pfC.js";import{t as i}from"./input-fk9lQ0zZ.js";import{t as le}from"./PageHeader-DkvK1ZWT.js";import{t as ue}from"./page-container-DWiKF78Z.js";import{a}from"./parseAppError-D72Gu604.js";import{t as de}from"./errors-oRpMm-jD.js";import{a as o,c as s,d as c,f as l,i as et,l as u,m as d,n as f,o as tt,p,r as m,s as h,t as g,u as _}from"./billingFixtures-C1mevhsf.js";function nt({onReady:e,onPaid:t}){return y.useEffect(e,[e]),b.jsxs(`form`,{className:`grid gap-3 rounded-lg bg-white p-4 text-black`,onSubmit:e=>{e.preventDefault(),t()},children:[b.jsx(i,{"aria-label":r(`lCaEOsgaexS`,`Billing address`),placeholder:r(`dkYiGnzENry`,`Address`)}),b.jsx(i,{"aria-label":r(`9Td1MBn3m8g`,`Card number`),placeholder:r(`27Wz3tK58M4`,`1234 1234 1234 1234`)}),b.jsxs(`div`,{className:`grid grid-cols-2 gap-3`,children:[b.jsx(i,{"aria-label":r(`b2Hi241a8Fw`,`Expiry`),placeholder:r(`5ka7yR6gkbZ`,`MM / YY`)}),b.jsx(i,{"aria-label":r(`i1SVfpu5i4o`,`Security code`),placeholder:r(`gBy9SvyrCh4`,`CVC`)})]}),b.jsx(ce,{type:`submit`,children:r(`bUVmRhcCDlB`,`Pay`)})]})}function v(e,t=1){return{overview:h(`team`,{status:e.status,seatCount:e.seats,cancelAt:e.cancelAt}),account:f(e,t),seats:m(t,{paidSeats:e.seats}),invoices:o,actions:{...C,preview:_(e)}}}var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function rt(){return(rt=e((()=>{re(),se(),y=ie(),oe(),te(),t(),de(),et(),b=ae(),ne(),{fn:x}=__STORYBOOK_MODULE_TEST__,S=async()=>({status:`done`}),C={preview:_(),change:x(S),cancel:x(S),keep:x(S),pay:x(S),openForm:x(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finishForm:x(S),confirmWithBank:x(async()=>{}),refresh:x(async()=>!0),openStripe:x(async()=>{}),openInBrowser:x(async()=>{}),openPeople:x()},w={title:`Billing/BillingView`,component:ee,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{plans:u,mode:`page`,actions:C,PaymentForm:nt},decorators:[e=>b.jsxs(ue,{width:`standard`,children:[b.jsx(le,{title:r(`bUQhDU83qQ2`,`Acme · Billing`)}),b.jsx(`div`,{className:`flex flex-col gap-8`,children:b.jsx(e,{})})]})]},T={args:{overview:c(`trial_ended`),account:f(void 0,3),seats:m(3),invoices:[]}},E={args:{overview:c(`no_subscription`),mode:`member`}},D={args:{overview:{...h(`team`,{status:`trialing`}),paymentOpen:!1},seats:m(2,{trial:!0}),mode:`unsold`,plans:d}},O={args:{overview:h(`team`,{status:`trialing`,trialEndsAt:`2027-01-24T09:00:00Z`}),account:f(void 0,2),seats:m(2,{trial:!0}),invoices:[]}},k={args:{overview:tt(),account:f(void 0,1),seats:m(1),invoices:[],actions:{...C,preview:l}}},A={args:{...p(),actions:{...C,preview:l},invoices:[]}},j={args:{...p({cancelAt:`2027-01-24T09:00:00Z`}),invoices:[]}},M={args:{overview:{...h(`team`,{status:`trialing`}),testMode:!0}}},N={args:v(s({seats:4}),3)},P={...N,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $12.50`})}},F={...N,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat less`})),await e.findByRole(`button`,{name:`Change on February 1, 2027`})}},I={args:v(s({seats:2}),3)},L={args:{...N.args,actions:{...C,preview:async e=>{let t=await _(s({seats:4}))(e);return{...t,creditUsed:312,dueNow:t.dueNow-312}}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $9.38`})}},R={args:v(s({seats:3,nextPayment:{at:g,amount:2500},scheduled:{plan:`team`,seats:1,amount:2e3,at:g}}))},z={args:v(s({cancelAt:g,nextPayment:void 0}))},B={args:{...v(s({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500,confirm:!0}}))}},V={args:{...v(s({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500}})),invoices:[{...o[0],id:`in_4`,number:`BWR-0004`,status:`open`,total:2500},...o.slice(1)]}},H={args:v(s({seats:2,waiting:{plan:`team`,seats:3,amount:6e3,expiresAt:`2027-01-17T09:00:00Z`}}),2)},U={...T,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Continue to payment`})),await e.findByRole(`region`,{name:`Pay for Team`})}},W={args:{...v(s()),account:{subscription:s(),editors:1}}},G={args:{overview:h(`team`,{seatCount:3}),seats:m(3,{paidSeats:3}),mode:`member`}},K={args:{...v(s({seats:2}),2),mode:`stripe`,plans:{...u,publishable_key:``}}},q={args:{...v(s({seats:3}),2),mode:`browser`}},J={args:{overview:{...h(`enterprise`),stripeSubscriptionId:void 0,paymentOpen:!1},seats:m(1),mode:`unsold`,plans:d}},Y={args:{overview:h(`team`)}},X={args:{overview:h(`team`),accountError:new a(`Failed to fetch`)}},Z={render:()=>b.jsx(n,{})},Q={render:()=>b.jsx(n,{error:new a(`Failed to fetch`),onRetry:x()})},$=`AfterTheTrial.WithoutASubscription.TrialWithoutAnEnd.Trial.StartTheTrial.TrialWithACard.TrialWithACardCancelled.TestMode.Team.OneSeatMore.FewerSeats.MoreEditorsThanSeats.WithACredit.ScheduledDecrease.Cancelled.PaymentNeedsConfirmation.PaymentFailed.WaitsForTheBank.PaymentFormOpen.CardAtStripe.Member.OnStripesPages.DesktopApp.NothingToBuy.Loading.Offline.ServerWithoutBilling.OfflineFromTheStart`.split(`.`),T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    overview: readOnly("trial_ended"),
    account: account(undefined, 3),
    seats: editorSeats(3),
    invoices: [],
  },
}`,...T.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner subscribes.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: { overview: readOnly("no_subscription"), mode: "member" },
}`,...E.parameters?.docs?.source},description:{story:`A further workspace of an account, as a member sees it.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("team", { status: "trialing" }), paymentOpen: false },
    seats: editorSeats(2, { trial: true }),
    mode: "unsold",
    plans: unsold,
  },
}`,...D.parameters?.docs?.source},description:{story:`The server takes no payments yet.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { status: "trialing", trialEndsAt: "2027-01-24T09:00:00Z" }),
    account: account(undefined, 2),
    seats: editorSeats(2, { trial: true }),
    invoices: [],
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    overview: offered(),
    account: account(undefined, 1),
    seats: editorSeats(1),
    invoices: [],
    actions: { ...actions, preview: trialPreview },
  },
}`,...k.parameters?.docs?.source},description:{story:`A new workspace: the trial starts when the owner enters a card.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithCard(), actions: { ...actions, preview: trialPreview }, invoices: [] },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithCard({ cancelAt: "2027-01-24T09:00:00Z" }), invoices: [] },
}`,...j.parameters?.docs?.source},description:{story:`The owner cancelled, and the trial goes on to its last day.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: { overview: { ...overview("team", { status: "trialing" }), testMode: true } },
}`,...M.parameters?.docs?.source},description:{story:`A workspace that an administrator put into the sandbox of Stripe.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ args: paying(paid({ seats: 4 }), 3) }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "One seat more" }));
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
    await canvas.findByRole("region", { name: "Pay for Team" });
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
}`,...Q.parameters?.docs?.source}}}})))()}rt();export{T as AfterTheTrial,z as Cancelled,W as CardAtStripe,q as DesktopApp,F as FewerSeats,Y as Loading,G as Member,I as MoreEditorsThanSeats,J as NothingToBuy,X as Offline,Q as OfflineFromTheStart,K as OnStripesPages,P as OneSeatMore,V as PaymentFailed,U as PaymentFormOpen,B as PaymentNeedsConfirmation,R as ScheduledDecrease,Z as ServerWithoutBilling,k as StartTheTrial,N as Team,M as TestMode,O as Trial,A as TrialWithACard,j as TrialWithACardCancelled,D as TrialWithoutAnEnd,H as WaitsForTheBank,L as WithACredit,E as WithoutASubscription,$ as __namedExportsOrder,w as default};