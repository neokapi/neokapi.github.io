import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./react-D_lY8FQD.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{t as ee}from"./src-DoFr6dnR.js";import{r as te,t as a}from"./runtime-BwlPUgrj.js";import{i as o,n as s,r as ne,t as c}from"./BillingUnavailable-faIqxl-G.js";import{t as l}from"./button-DbB3gZmL.js";import{t as u}from"./input-fk9lQ0zZ.js";import{t as d}from"./PageHeader-BfYCqFuI.js";import{t as f}from"./page-container-BztqAS7q.js";import{o as p}from"./ErrorNotice-COOLuPU4.js";import{t as m}from"./errors-KxkFLj1m.js";import{a as h,c as g,i as re,l as _,n as v,o as y,r as b,s as x,t as S}from"./billingFixtures-FAZWYdcz.js";function C({onReady:e,onPaid:t}){return T.useEffect(e,[e]),E.jsxs(`form`,{className:`grid gap-3 rounded-lg bg-white p-4 text-black`,onSubmit:e=>{e.preventDefault(),t()},children:[E.jsx(u,{"aria-label":a(`lCaEOsgaexS`,`Billing address`),placeholder:a(`dkYiGnzENry`,`Address`)}),E.jsx(u,{"aria-label":a(`9Td1MBn3m8g`,`Card number`),placeholder:a(`27Wz3tK58M4`,`1234 1234 1234 1234`)}),E.jsxs(`div`,{className:`grid grid-cols-2 gap-3`,children:[E.jsx(u,{"aria-label":a(`b2Hi241a8Fw`,`Expiry`),placeholder:a(`5ka7yR6gkbZ`,`MM / YY`)}),E.jsx(u,{"aria-label":a(`i1SVfpu5i4o`,`Security code`),placeholder:a(`gBy9SvyrCh4`,`CVC`)})]}),E.jsx(l,{type:`submit`,children:a(`bUVmRhcCDlB`,`Pay`)})]})}function w(e,t=1){return{overview:y(`team`,{status:e.status,seatCount:e.seats,cancelAt:e.cancelAt}),account:v(e,t),seats:b(t,{paidSeats:e.seats}),invoices:h,actions:{...k,preview:_(e)}}}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),te(),T=r(),ee(),o(),s(),m(),re(),E=i(),t(),{fn:D}=__STORYBOOK_MODULE_TEST__,O=async()=>({status:`done`}),k={preview:_(),change:D(O),cancel:D(O),keep:D(O),pay:D(O),openForm:D(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finishForm:D(O),confirmWithBank:D(async()=>{}),refresh:D(async()=>!0),openStripe:D(async()=>{}),openInBrowser:D(async()=>{})},A={title:`Billing/BillingView`,component:ne,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{plans:g,mode:`page`,actions:k,PaymentForm:C},decorators:[e=>E.jsxs(f,{width:`standard`,children:[E.jsx(d,{title:a(`bUQhDU83qQ2`,`Acme · Billing`)}),E.jsx(`div`,{className:`flex flex-col gap-8`,children:E.jsx(e,{})})]})]},j={args:{overview:y(`free`),account:v(),seats:b(1,{limit:1}),invoices:[]}},M={args:{overview:y(`free`),account:v(void 0,3),seats:b(3,{limit:1}),invoices:[]}},N={args:{overview:y(`team`,{status:`trialing`,trialEndsAt:`2027-01-24T09:00:00Z`}),account:v(void 0,2),seats:b(2,{trial:!0}),invoices:[]}},P={args:w(x({seats:4}),3)},F={...P,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $12.50`})}},I={...P,play:async({canvas:e,userEvent:t})=>{let n=e.getByRole(`button`,{name:`One seat less`});await t.click(n),await t.click(n),await e.findByRole(`button`,{name:`Change on February 1, 2027`})}},L={args:{...P.args,actions:{...k,preview:async e=>{let t=await _(x({seats:4}))(e);return{...t,creditUsed:312,dueNow:t.dueNow-312}}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $9.38`})}},R={args:w(x({seats:3,nextPayment:{at:S,amount:2500},scheduled:{plan:`team`,seats:1,amount:2e3,at:S}}))},z={args:w(x({cancelAt:S,nextPayment:void 0}))},B={args:{...w(x({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500}})),invoices:[{...h[0],id:`in_4`,number:`BWR-0004`,status:`open`,total:2500},...h.slice(1)]}},V={args:w(x({seats:2,waiting:{plan:`team`,seats:3,amount:6e3,expiresAt:`2027-01-17T09:00:00Z`}}),2)},H={...j,play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Continue to payment`})),await e.findByRole(`region`,{name:`Pay for Team`})}},U={args:{...w(x()),account:{subscription:x(),editors:1}}},W={args:{overview:y(`team`,{seatCount:3}),seats:b(3,{paidSeats:3}),mode:`member`}},G={args:{...w(x({seats:2}),2),mode:`stripe`,plans:{...g,publishable_key:``}}},K={args:{...w(x({seats:3}),2),mode:`browser`}},q={args:{overview:y(`free`),seats:b(1,{limit:1}),mode:`unsold`,plans:{plans:g.plans.map(e=>({...e,purchasable:!1,price:null})),credit_pack:{credits:5e5,purchasable:!1}}}},J={args:{overview:y(`team`)}},Y={args:{overview:y(`team`),accountError:new p(`Failed to fetch`)}},X={render:()=>E.jsx(c,{})},Z={render:()=>E.jsx(c,{error:new p(`Failed to fetch`),onRetry:D()})},Q=[`Free`,`FreeAfterATrial`,`Trial`,`Team`,`OneSeatMore`,`FewerSeats`,`WithACredit`,`ScheduledDecrease`,`Cancelled`,`PaymentFailed`,`WaitsForTheBank`,`PaymentFormOpen`,`CardAtStripe`,`Member`,`OnStripesPages`,`DesktopApp`,`NothingToBuy`,`Loading`,`Offline`,`ServerWithoutBilling`,`OfflineFromTheStart`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("free"),
    account: account(),
    seats: editorSeats(1, { limit: 1 }),
    invoices: [],
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("free"),
    account: account(undefined, 3),
    seats: editorSeats(3, { limit: 1 }),
    invoices: [],
  },
}`,...M.parameters?.docs?.source},description:{story:`After a trial: the rights of the other editors are stored and have no effect.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { status: "trialing", trialEndsAt: "2027-01-24T09:00:00Z" }),
    account: account(undefined, 2),
    seats: editorSeats(2, { trial: true }),
    invoices: [],
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{ args: paying(paid({ seats: 4 }), 3) }`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "One seat more" }));
    await canvas.findByRole("button", { name: "Change and pay $12.50" });
  },
}`,...F.parameters?.docs?.source},description:{story:`One seat more: the amount to pay is on the button that confirms.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    const less = canvas.getByRole("button", { name: "One seat less" });
    await userEvent.click(less);
    await userEvent.click(less);
    await canvas.findByRole("button", { name: "Change on February 1, 2027" });
  },
}`,...I.parameters?.docs?.source},description:{story:`Fewer seats than editors: a note below the seats explains the effect.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{z as Cancelled,U as CardAtStripe,K as DesktopApp,I as FewerSeats,j as Free,M as FreeAfterATrial,J as Loading,W as Member,q as NothingToBuy,Y as Offline,Z as OfflineFromTheStart,G as OnStripesPages,F as OneSeatMore,B as PaymentFailed,H as PaymentFormOpen,R as ScheduledDecrease,X as ServerWithoutBilling,P as Team,N as Trial,V as WaitsForTheBank,L as WithACredit,Q as __namedExportsOrder,A as default};