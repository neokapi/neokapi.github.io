import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as ee}from"./runtime-DrI35A4S.js";import{t as n}from"./react-D_lY8FQD.js";import{t as te}from"./jsx-runtime-tLXMZmm6.js";import{t as r}from"./src-DtWHDmWs.js";import{r as i,t as a}from"./runtime-BwlPUgrj.js";import{i as o,n as ne,r as re,t as s}from"./BillingUnavailable-DLuOKPI2.js";import{t as ie}from"./button-DbB3gZmL.js";import{t as c}from"./input-fk9lQ0zZ.js";import{t as ae}from"./PageHeader-Cff3sMIB.js";import{t as l}from"./page-container-BztqAS7q.js";import{a as u}from"./parseAppError-DLz7V2UM.js";import{t as d}from"./errors-DXlv2cFr.js";import{a as f,c as p,d as m,i as oe,l as h,n as g,o as _,r as v,s as y,t as b,u as x}from"./billingFixtures-BHtENbFK.js";function se({onReady:e,onPaid:t}){return C.useEffect(e,[e]),w.jsxs(`form`,{className:`grid gap-3 rounded-lg bg-white p-4 text-black`,onSubmit:e=>{e.preventDefault(),t()},children:[w.jsx(c,{"aria-label":a(`lCaEOsgaexS`,`Billing address`),placeholder:a(`dkYiGnzENry`,`Address`)}),w.jsx(c,{"aria-label":a(`9Td1MBn3m8g`,`Card number`),placeholder:a(`27Wz3tK58M4`,`1234 1234 1234 1234`)}),w.jsxs(`div`,{className:`grid grid-cols-2 gap-3`,children:[w.jsx(c,{"aria-label":a(`b2Hi241a8Fw`,`Expiry`),placeholder:a(`5ka7yR6gkbZ`,`MM / YY`)}),w.jsx(c,{"aria-label":a(`i1SVfpu5i4o`,`Security code`),placeholder:a(`gBy9SvyrCh4`,`CVC`)})]}),w.jsx(ie,{type:`submit`,children:a(`bUVmRhcCDlB`,`Pay`)})]})}function S(e,t=1){return{overview:_(`team`,{status:e.status,seatCount:e.seats,cancelAt:e.cancelAt}),account:g(e,t),seats:v(t,{paidSeats:e.seats}),invoices:f,actions:{...D,preview:h(e)}}}var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ee(),i(),C=n(),r(),o(),ne(),d(),oe(),w=te(),t(),{fn:T}=__STORYBOOK_MODULE_TEST__,E=async()=>({status:`done`}),D={preview:h(),change:T(E),cancel:T(E),keep:T(E),pay:T(E),openForm:T(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finishForm:T(E),confirmWithBank:T(async()=>{}),refresh:T(async()=>!0),openStripe:T(async()=>{}),openInBrowser:T(async()=>{}),openPeople:T()},O={title:`Billing/BillingView`,component:re,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{plans:p,mode:`page`,actions:D,PaymentForm:se},decorators:[e=>w.jsxs(l,{width:`standard`,children:[w.jsx(ae,{title:a(`bUQhDU83qQ2`,`Acme · Billing`)}),w.jsx(`div`,{className:`flex flex-col gap-8`,children:w.jsx(e,{})})]})]},k={args:{overview:x(`trial_ended`),account:g(void 0,3),seats:v(3,{limit:1}),invoices:[]}},A={args:{overview:x(`no_subscription`),mode:`member`}},j={args:{overview:{..._(`team`,{status:`trialing`}),paymentOpen:!1},seats:v(2,{trial:!0}),mode:`unsold`,plans:m}},M={args:{overview:_(`team`,{status:`trialing`,trialEndsAt:`2027-01-24T09:00:00Z`}),account:g(void 0,2),seats:v(2,{trial:!0}),invoices:[]}},N={args:S(y({seats:4}),3)},P={...N,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $12.50`})}},F={...N,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat less`})),await e.findByRole(`button`,{name:`Change on February 1, 2027`})}},I={args:S(y({seats:2}),3)},L={args:{...N.args,actions:{...D,preview:async e=>{let t=await h(y({seats:4}))(e);return{...t,creditUsed:312,dueNow:t.dueNow-312}}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $9.38`})}},R={args:S(y({seats:3,nextPayment:{at:b,amount:2500},scheduled:{plan:`team`,seats:1,amount:2e3,at:b}}))},z={args:S(y({cancelAt:b,nextPayment:void 0}))},B={args:{...S(y({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500}})),invoices:[{...f[0],id:`in_4`,number:`BWR-0004`,status:`open`,total:2500},...f.slice(1)]}},V={args:S(y({seats:2,waiting:{plan:`team`,seats:3,amount:6e3,expiresAt:`2027-01-17T09:00:00Z`}}),2)},H={...k,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Continue to payment`})),await e.findByRole(`region`,{name:`Pay for Team`})}},U={args:{...S(y()),account:{subscription:y(),editors:1}}},W={args:{overview:_(`team`,{seatCount:3}),seats:v(3,{paidSeats:3}),mode:`member`}},G={args:{...S(y({seats:2}),2),mode:`stripe`,plans:{...p,publishable_key:``}}},K={args:{...S(y({seats:3}),2),mode:`browser`}},q={args:{overview:{..._(`enterprise`),stripeSubscriptionId:void 0,paymentOpen:!1},seats:v(1),mode:`unsold`,plans:m}},J={args:{overview:_(`team`)}},Y={args:{overview:_(`team`),accountError:new u(`Failed to fetch`)}},X={render:()=>w.jsx(s,{})},Z={render:()=>w.jsx(s,{error:new u(`Failed to fetch`),onRetry:T()})},Q=[`AfterTheTrial`,`WithoutASubscription`,`TrialWithoutAnEnd`,`Trial`,`Team`,`OneSeatMore`,`FewerSeats`,`MoreEditorsThanSeats`,`WithACredit`,`ScheduledDecrease`,`Cancelled`,`PaymentFailed`,`WaitsForTheBank`,`PaymentFormOpen`,`CardAtStripe`,`Member`,`OnStripesPages`,`DesktopApp`,`NothingToBuy`,`Loading`,`Offline`,`ServerWithoutBilling`,`OfflineFromTheStart`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    overview: readOnly("trial_ended"),
    account: account(undefined, 3),
    seats: editorSeats(3, { limit: 1 }),
    invoices: [],
  },
}`,...k.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner subscribes.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { overview: readOnly("no_subscription"), mode: "member" },
}`,...A.parameters?.docs?.source},description:{story:`A further workspace of an account, as a member sees it.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("team", { status: "trialing" }), paymentOpen: false },
    seats: editorSeats(2, { trial: true }),
    mode: "unsold",
    plans: unsold,
  },
}`,...j.parameters?.docs?.source},description:{story:`The server takes no payments yet.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { status: "trialing", trialEndsAt: "2027-01-24T09:00:00Z" }),
    account: account(undefined, 2),
    seats: editorSeats(2, { trial: true }),
    invoices: [],
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{ args: paying(paid({ seats: 4 }), 3) }`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{k as AfterTheTrial,z as Cancelled,U as CardAtStripe,K as DesktopApp,F as FewerSeats,J as Loading,W as Member,I as MoreEditorsThanSeats,q as NothingToBuy,Y as Offline,Z as OfflineFromTheStart,G as OnStripesPages,P as OneSeatMore,B as PaymentFailed,H as PaymentFormOpen,R as ScheduledDecrease,X as ServerWithoutBilling,N as Team,M as Trial,j as TrialWithoutAnEnd,V as WaitsForTheBank,L as WithACredit,A as WithoutASubscription,Q as __namedExportsOrder,O as default};