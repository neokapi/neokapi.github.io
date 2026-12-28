import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as ee}from"./runtime-DrI35A4S.js";import{t as n}from"./react-D_lY8FQD.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{t as te}from"./src-DcugzNyo.js";import{r as i,t as a}from"./runtime-BwlPUgrj.js";import{i as o,n as s,r as c,t as l}from"./BillingUnavailable-D0BrS-ab.js";import{t as u}from"./button-DbB3gZmL.js";import{t as d}from"./input-fk9lQ0zZ.js";import{t as ne}from"./PageHeader-BfYCqFuI.js";import{t as re}from"./page-container-BztqAS7q.js";import{o as f}from"./ErrorNotice-CAwdrkoJ.js";import{t as p}from"./errors-XhYpXVNd.js";import{a as m,c as h,i as ie,l as g,n as _,o as v,r as y,s as b,t as x}from"./billingFixtures-YWAq4xge.js";function S({onReady:e,onPaid:t}){return w.useEffect(e,[e]),T.jsxs(`form`,{className:`grid gap-3 rounded-lg bg-white p-4 text-black`,onSubmit:e=>{e.preventDefault(),t()},children:[T.jsx(d,{"aria-label":a(`lCaEOsgaexS`,`Billing address`),placeholder:a(`dkYiGnzENry`,`Address`)}),T.jsx(d,{"aria-label":a(`9Td1MBn3m8g`,`Card number`),placeholder:a(`27Wz3tK58M4`,`1234 1234 1234 1234`)}),T.jsxs(`div`,{className:`grid grid-cols-2 gap-3`,children:[T.jsx(d,{"aria-label":a(`b2Hi241a8Fw`,`Expiry`),placeholder:a(`5ka7yR6gkbZ`,`MM / YY`)}),T.jsx(d,{"aria-label":a(`i1SVfpu5i4o`,`Security code`),placeholder:a(`gBy9SvyrCh4`,`CVC`)})]}),T.jsx(u,{type:`submit`,children:a(`bUVmRhcCDlB`,`Pay`)})]})}function C(e,t=1){return{overview:v(`team`,{status:e.status,seatCount:e.seats,cancelAt:e.cancelAt}),account:_(e,t),seats:y(t,{paidSeats:e.seats}),invoices:m,actions:{...O,preview:g(e)}}}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ee(),i(),w=n(),te(),o(),s(),p(),ie(),T=r(),t(),{fn:E}=__STORYBOOK_MODULE_TEST__,D=async()=>({status:`done`}),O={preview:g(),change:E(D),cancel:E(D),keep:E(D),pay:E(D),openForm:E(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finishForm:E(D),confirmWithBank:E(async()=>{}),refresh:E(async()=>!0),openStripe:E(async()=>{}),openInBrowser:E(async()=>{}),openPeople:E()},k={title:`Billing/BillingView`,component:c,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{plans:h,mode:`page`,actions:O,PaymentForm:S},decorators:[e=>T.jsxs(re,{width:`standard`,children:[T.jsx(ne,{title:a(`bUQhDU83qQ2`,`Acme · Billing`)}),T.jsx(`div`,{className:`flex flex-col gap-8`,children:T.jsx(e,{})})]})]},A={args:{overview:v(`free`),account:_(),seats:y(1,{limit:1}),invoices:[]}},j={args:{overview:v(`free`),account:_(void 0,3),seats:y(3,{limit:1}),invoices:[]}},M={args:{overview:v(`team`,{status:`trialing`,trialEndsAt:`2027-01-24T09:00:00Z`}),account:_(void 0,2),seats:y(2,{trial:!0}),invoices:[]}},N={args:C(b({seats:4}),3)},P={...N,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $12.50`})}},F={...N,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat less`})),await e.findByRole(`button`,{name:`Change on February 1, 2027`})}},I={args:C(b({seats:2}),3)},L={args:{...N.args,actions:{...O,preview:async e=>{let t=await g(b({seats:4}))(e);return{...t,creditUsed:312,dueNow:t.dueNow-312}}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $9.38`})}},R={args:C(b({seats:3,nextPayment:{at:x,amount:2500},scheduled:{plan:`team`,seats:1,amount:2e3,at:x}}))},z={args:C(b({cancelAt:x,nextPayment:void 0}))},B={args:{...C(b({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500}})),invoices:[{...m[0],id:`in_4`,number:`BWR-0004`,status:`open`,total:2500},...m.slice(1)]}},V={args:C(b({seats:2,waiting:{plan:`team`,seats:3,amount:6e3,expiresAt:`2027-01-17T09:00:00Z`}}),2)},H={...A,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Continue to payment`})),await e.findByRole(`region`,{name:`Pay for Team`})}},U={args:{...C(b()),account:{subscription:b(),editors:1}}},W={args:{overview:v(`team`,{seatCount:3}),seats:y(3,{paidSeats:3}),mode:`member`}},G={args:{...C(b({seats:2}),2),mode:`stripe`,plans:{...h,publishable_key:``}}},K={args:{...C(b({seats:3}),2),mode:`browser`}},q={args:{overview:v(`free`),seats:y(1,{limit:1}),mode:`unsold`,plans:{plans:h.plans.map(e=>({...e,purchasable:!1,price:null})),credit_pack:{credits:5e5,purchasable:!1}}}},J={args:{overview:v(`team`)}},Y={args:{overview:v(`team`),accountError:new f(`Failed to fetch`)}},X={render:()=>T.jsx(l,{})},Z={render:()=>T.jsx(l,{error:new f(`Failed to fetch`),onRetry:E()})},Q=[`Free`,`FreeAfterATrial`,`Trial`,`Team`,`OneSeatMore`,`FewerSeats`,`MoreEditorsThanSeats`,`WithACredit`,`ScheduledDecrease`,`Cancelled`,`PaymentFailed`,`WaitsForTheBank`,`PaymentFormOpen`,`CardAtStripe`,`Member`,`OnStripesPages`,`DesktopApp`,`NothingToBuy`,`Loading`,`Offline`,`ServerWithoutBilling`,`OfflineFromTheStart`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("free"),
    account: account(),
    seats: editorSeats(1, { limit: 1 }),
    invoices: [],
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("free"),
    account: account(undefined, 3),
    seats: editorSeats(3, { limit: 1 }),
    invoices: [],
  },
}`,...j.parameters?.docs?.source},description:{story:`After a trial: the rights of the other editors are stored and have no effect.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
  ...Free,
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
    overview: overview("free"),
    seats: editorSeats(1, { limit: 1 }),
    mode: "unsold",
    plans: {
      plans: plans.plans.map((p) => ({ ...p, purchasable: false, price: null })),
      credit_pack: { credits: 500_000, purchasable: false },
    },
  },
}`,...q.parameters?.docs?.source},description:{story:`A server that sells no plans.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{ args: { overview: overview("team") } }`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: { overview: overview("team"), accountError: new NetworkError("Failed to fetch") },
}`,...Y.parameters?.docs?.source},description:{story:`The connection ended after the page had opened.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{ render: () => <BillingUnavailable /> }`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <BillingUnavailable error={new NetworkError("Failed to fetch")} onRetry={fn()} />,
}`,...Z.parameters?.docs?.source}}}})))()}$();export{z as Cancelled,U as CardAtStripe,K as DesktopApp,F as FewerSeats,A as Free,j as FreeAfterATrial,J as Loading,W as Member,I as MoreEditorsThanSeats,q as NothingToBuy,Y as Offline,Z as OfflineFromTheStart,G as OnStripesPages,P as OneSeatMore,B as PaymentFailed,H as PaymentFormOpen,R as ScheduledDecrease,X as ServerWithoutBilling,N as Team,M as Trial,V as WaitsForTheBank,L as WithACredit,Q as __namedExportsOrder,k as default};