import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,l as ee,s as n,u as r}from"./iframe-C6gLFNh7.js";import{n as te,t as i}from"./runtime-BJFAgf8r.js";import{t as ne}from"./react-D_lY8FQD.js";import{t as re}from"./jsx-runtime-tLXMZmm6.js";import{t as ie}from"./src-DEDvg_B2.js";import{r as ae,t as a}from"./runtime-CH0o3C3x.js";import{t as o}from"./button-cVaZ6pfC.js";import{t as s}from"./input-fk9lQ0zZ.js";import{t as c}from"./PageHeader-DkvK1ZWT.js";import{t as l}from"./page-container-DWiKF78Z.js";import{a as u}from"./parseAppError-DI6618rY.js";import{t as oe}from"./errors-BI6VA1Me.js";import{a as d,c as f,d as p,i as se,l as m,n as h,o as g,r as _,s as v,t as y,u as b}from"./billingFixtures-B5a55ec-.js";function ce({onReady:e,onPaid:t}){return S.useEffect(e,[e]),C.jsxs(`form`,{className:`grid gap-3 rounded-lg bg-white p-4 text-black`,onSubmit:e=>{e.preventDefault(),t()},children:[C.jsx(s,{"aria-label":a(`lCaEOsgaexS`,`Billing address`),placeholder:a(`dkYiGnzENry`,`Address`)}),C.jsx(s,{"aria-label":a(`9Td1MBn3m8g`,`Card number`),placeholder:a(`27Wz3tK58M4`,`1234 1234 1234 1234`)}),C.jsxs(`div`,{className:`grid grid-cols-2 gap-3`,children:[C.jsx(s,{"aria-label":a(`b2Hi241a8Fw`,`Expiry`),placeholder:a(`5ka7yR6gkbZ`,`MM / YY`)}),C.jsx(s,{"aria-label":a(`i1SVfpu5i4o`,`Security code`),placeholder:a(`gBy9SvyrCh4`,`CVC`)})]}),C.jsx(o,{type:`submit`,children:a(`bUVmRhcCDlB`,`Pay`)})]})}function x(e,t=1){return{overview:g(`team`,{status:e.status,seatCount:e.seats,cancelAt:e.cancelAt}),account:h(e,t),seats:_(t,{paidSeats:e.seats}),invoices:d,actions:{...E,preview:m(e)}}}var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),ae(),S=ne(),ie(),r(),t(),oe(),se(),C=re(),te(),{fn:w}=__STORYBOOK_MODULE_TEST__,T=async()=>({status:`done`}),E={preview:m(),change:w(T),cancel:w(T),keep:w(T),pay:w(T),openForm:w(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finishForm:w(T),confirmWithBank:w(async()=>{}),refresh:w(async()=>!0),openStripe:w(async()=>{}),openInBrowser:w(async()=>{}),openPeople:w()},D={title:`Billing/BillingView`,component:ee,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{plans:f,mode:`page`,actions:E,PaymentForm:ce},decorators:[e=>C.jsxs(l,{width:`standard`,children:[C.jsx(c,{title:a(`bUQhDU83qQ2`,`Acme · Billing`)}),C.jsx(`div`,{className:`flex flex-col gap-8`,children:C.jsx(e,{})})]})]},O={args:{overview:b(`trial_ended`),account:h(void 0,3),seats:_(3),invoices:[]}},k={args:{overview:b(`no_subscription`),mode:`member`}},A={args:{overview:{...g(`team`,{status:`trialing`}),paymentOpen:!1},seats:_(2,{trial:!0}),mode:`unsold`,plans:p}},j={args:{overview:g(`team`,{status:`trialing`,trialEndsAt:`2027-01-24T09:00:00Z`}),account:h(void 0,2),seats:_(2,{trial:!0}),invoices:[]}},M={args:x(v({seats:4}),3)},N={...M,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $12.50`})}},P={...M,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat less`})),await e.findByRole(`button`,{name:`Change on February 1, 2027`})}},F={args:x(v({seats:2}),3)},I={args:{...M.args,actions:{...E,preview:async e=>{let t=await m(v({seats:4}))(e);return{...t,creditUsed:312,dueNow:t.dueNow-312}}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $9.38`})}},L={args:x(v({seats:3,nextPayment:{at:y,amount:2500},scheduled:{plan:`team`,seats:1,amount:2e3,at:y}}))},R={args:x(v({cancelAt:y,nextPayment:void 0}))},z={args:{...x(v({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500,confirm:!0}}))}},B={args:{...x(v({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500}})),invoices:[{...d[0],id:`in_4`,number:`BWR-0004`,status:`open`,total:2500},...d.slice(1)]}},V={args:x(v({seats:2,waiting:{plan:`team`,seats:3,amount:6e3,expiresAt:`2027-01-17T09:00:00Z`}}),2)},H={...O,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Continue to payment`})),await e.findByRole(`region`,{name:`Pay for Team`})}},U={args:{...x(v()),account:{subscription:v(),editors:1}}},W={args:{overview:g(`team`,{seatCount:3}),seats:_(3,{paidSeats:3}),mode:`member`}},G={args:{...x(v({seats:2}),2),mode:`stripe`,plans:{...f,publishable_key:``}}},K={args:{...x(v({seats:3}),2),mode:`browser`}},q={args:{overview:{...g(`enterprise`),stripeSubscriptionId:void 0,paymentOpen:!1},seats:_(1),mode:`unsold`,plans:p}},J={args:{overview:g(`team`)}},Y={args:{overview:g(`team`),accountError:new u(`Failed to fetch`)}},X={render:()=>C.jsx(n,{})},Z={render:()=>C.jsx(n,{error:new u(`Failed to fetch`),onRetry:w()})},Q=[`AfterTheTrial`,`WithoutASubscription`,`TrialWithoutAnEnd`,`Trial`,`Team`,`OneSeatMore`,`FewerSeats`,`MoreEditorsThanSeats`,`WithACredit`,`ScheduledDecrease`,`Cancelled`,`PaymentNeedsConfirmation`,`PaymentFailed`,`WaitsForTheBank`,`PaymentFormOpen`,`CardAtStripe`,`Member`,`OnStripesPages`,`DesktopApp`,`NothingToBuy`,`Loading`,`Offline`,`ServerWithoutBilling`,`OfflineFromTheStart`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    overview: readOnly("trial_ended"),
    account: account(undefined, 3),
    seats: editorSeats(3),
    invoices: [],
  },
}`,...O.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner subscribes.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { overview: readOnly("no_subscription"), mode: "member" },
}`,...k.parameters?.docs?.source},description:{story:`A further workspace of an account, as a member sees it.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("team", { status: "trialing" }), paymentOpen: false },
    seats: editorSeats(2, { trial: true }),
    mode: "unsold",
    plans: unsold,
  },
}`,...A.parameters?.docs?.source},description:{story:`The server takes no payments yet.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { status: "trialing", trialEndsAt: "2027-01-24T09:00:00Z" }),
    account: account(undefined, 2),
    seats: editorSeats(2, { trial: true }),
    invoices: [],
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ args: paying(paid({ seats: 4 }), 3) }`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "One seat more" }));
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
    await canvas.findByRole("region", { name: "Pay for Team" });
  },
}`,...H.parameters?.docs?.source},description:{story:`The payment form for the first payment, with the seller above it.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: { ...paying(paid()), account: { subscription: paid(), editors: 1 } },
}`,...U.parameters?.docs?.source},description:{story:`Stripe has the card and shares none of its details.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { seatCount: 3 }),
    seats: editorSeats(3, { paidSeats: 3 }),
    mode: "member",
  },
}`,...W.parameters?.docs?.source},description:{story:`A member who is not the owner.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid({ seats: 2 }), 2),
    mode: "stripe",
    plans: { ...plans, publishable_key: "" },
  },
}`,...G.parameters?.docs?.source},description:{story:`A server without the key of the payment form. The owner pays on Stripe's pages.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: { ...paying(paid({ seats: 3 }), 2), mode: "browser" },
}`,...K.parameters?.docs?.source},description:{story:`The desktop app. The owner changes the plan in the browser.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("enterprise"), stripeSubscriptionId: undefined, paymentOpen: false },
    seats: editorSeats(1),
    mode: "unsold",
    plans: unsold,
  },
}`,...q.parameters?.docs?.source},description:{story:`A server that puts every workspace on one plan.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{ args: { overview: overview("team") } }`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: { overview: overview("team"), accountError: new NetworkError("Failed to fetch") },
}`,...Y.parameters?.docs?.source},description:{story:`The connection ended after the page had opened.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{ render: () => <BillingUnavailable /> }`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <BillingUnavailable error={new NetworkError("Failed to fetch")} onRetry={fn()} />,
}`,...Z.parameters?.docs?.source}}}})))()}$();export{O as AfterTheTrial,R as Cancelled,U as CardAtStripe,K as DesktopApp,P as FewerSeats,J as Loading,W as Member,F as MoreEditorsThanSeats,q as NothingToBuy,Y as Offline,Z as OfflineFromTheStart,G as OnStripesPages,N as OneSeatMore,B as PaymentFailed,H as PaymentFormOpen,z as PaymentNeedsConfirmation,L as ScheduledDecrease,X as ServerWithoutBilling,M as Team,j as Trial,A as TrialWithoutAnEnd,V as WaitsForTheBank,I as WithACredit,k as WithoutASubscription,Q as __namedExportsOrder,D as default};