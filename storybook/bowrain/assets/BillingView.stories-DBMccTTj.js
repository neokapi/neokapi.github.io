import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as ee}from"./runtime-BJFAgf8r.js";import{t as te}from"./jsx-runtime-tLXMZmm6.js";import{t as ne}from"./src-D02WXqJN.js";import{a as re,n as ie}from"./runtime-B1YQ1-U7.js";import{i as ae,n as oe,r as se,t as n}from"./BillingUnavailable-DH7zqTdR.js";import{t as ce}from"./PageHeader-CBVvwyf2.js";import{t as le}from"./page-container-C8JskC6r.js";import{a as r}from"./parseAppError-C8rc_6f4.js";import{t as ue}from"./errors-DyDXA48h.js";import{_ as i,a,c as o,d as de,f as s,g as et,h as c,i as tt,l as nt,m as l,n as u,o as rt,p as it,r as d,s as f,t as p,u as m}from"./billingFixtures-2JiMrMHE.js";import{n as at,t as ot}from"./FormOfStripe-BYPDN0N2.js";function h(e,t=1){return{overview:f(`team`,{status:e.status,seatCount:e.seats,cancelAt:e.cancelAt}),account:u(e,t),seats:d(t,{paidSeats:e.seats}),invoices:a,actions:{...y,preview:m(e)}}}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,st;function ct(){return(ct=e((()=>{ee(),re(),ne(),ae(),oe(),ue(),tt(),at(),g=te(),t(),{fn:_}=__STORYBOOK_MODULE_TEST__,v=async()=>({status:`done`}),y={preview:m(),change:_(v),cancel:_(v),keep:_(v),pay:_(v),withdraw:_(async()=>`done`),buy:_(),openCardForm:_(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finishForm:_(v),confirmWithBank:_(async()=>{}),refresh:_(async()=>!0),openStripe:_(async()=>{}),openInBrowser:_(async()=>{}),openPeople:_()},b={title:`Billing/BillingView`,component:se,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{plans:nt,mode:`page`,actions:y,PaymentForm:ot},decorators:[e=>g.jsxs(le,{width:`standard`,children:[g.jsx(ce,{title:ie(`bUQhDU83qQ2`,`Acme · Billing`)}),g.jsx(`div`,{className:`flex flex-col gap-8`,children:g.jsx(e,{})})]})]},x={args:{overview:s(`trial_ended`),account:u(void 0,3),seats:d(3),invoices:[]}},S={args:{overview:it(3,1),account:u(o({seats:1,amount:2e3}),3),seats:d(3,{paidSeats:1}),actions:{...y,preview:m(o({seats:1,amount:2e3}))}}},C={args:{overview:s(`no_subscription`),mode:`member`}},w={args:{overview:{...f(`team`,{status:`trialing`}),paymentOpen:!1},seats:d(2,{trial:!0}),mode:`unsold`,plans:i}},T={args:{overview:f(`team`,{status:`trialing`,trialEndsAt:`2027-01-24T09:00:00Z`}),account:u(void 0,2),seats:d(2,{trial:!0}),invoices:[]}},E={args:{overview:rt(),account:u(void 0,1),seats:d(1),invoices:[],actions:{...y,preview:l}}},D={args:{...c(),actions:{...y,preview:l},invoices:[]}},O={args:{...et(),actions:{...y,preview:l},invoices:[]}},k={args:{...c({cancelAt:`2027-01-24T09:00:00Z`}),invoices:[]}},A={args:{overview:{...f(`team`,{status:`trialing`}),testMode:!0}}},j={args:h(o({seats:4}),3)},M={args:{...h(o({seats:3}),2),purchases:de,user:{name:`Mika Aaltonen`,email:`mika@acme.example`}}},N={...M,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/Team, 2 seats/}))}},P={...j,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await t.click(await e.findByRole(`checkbox`,{name:/^Start right away/})),await e.findByRole(`button`,{name:`Change and pay $12.50`})}},F={...j,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat less`})),await e.findByRole(`button`,{name:`Change on February 1, 2027`})}},I={args:h(o({seats:2}),3)},L={args:{...j.args,actions:{...y,preview:async e=>{let t=await m(o({seats:4}))(e);return{...t,creditUsed:312,dueNow:t.dueNow-312}}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $9.38`})}},R={args:h(o({seats:3,nextPayment:{at:p,amount:2500},scheduled:{plan:`team`,seats:1,amount:2e3,at:p}}))},z={args:h(o({cancelAt:p,nextPayment:void 0}))},B={args:{...h(o({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500,confirm:!0}}))}},V={args:{...h(o({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500}})),invoices:[{...a[0],id:`in_4`,number:`BWR-0004`,status:`open`,total:2500},...a.slice(1)]}},H={args:h(o({seats:2,waiting:{plan:`team`,seats:3,amount:6e3,expiresAt:`2027-01-17T09:00:00Z`}}),2)},U={args:{...D.args,bought:`trial`}},W={...j,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Change card`})),await e.findByRole(`textbox`,{name:`Card number`})}},G={args:{...h(o()),account:{subscription:o(),editors:1}}},K={args:{overview:f(`team`,{seatCount:3}),seats:d(3,{paidSeats:3}),mode:`member`}},q={args:{...h(o({seats:2}),2),mode:`stripe`,plans:{...nt,publishable_key:``}}},J={args:{...h(o({seats:3}),2),mode:`browser`}},Y={args:{overview:{...f(`enterprise`),stripeSubscriptionId:void 0,paymentOpen:!1},seats:d(1),mode:`unsold`,plans:i}},X={args:{overview:f(`team`)}},Z={args:{overview:f(`team`),accountError:new r(`Failed to fetch`)}},Q={render:()=>g.jsx(n,{})},$={render:()=>g.jsx(n,{error:new r(`Failed to fetch`),onRetry:_()})},st=`AfterTheTrial.TooManyEditors.WithoutASubscription.TrialWithoutAnEnd.Trial.StartTheTrial.TrialWithACard.TrialWithAKnownCard.TrialWithACardCancelled.TestMode.Team.NewPurchases.WithdrawFromAPurchase.OneSeatMore.FewerSeats.MoreEditorsThanSeats.WithACredit.ScheduledDecrease.Cancelled.PaymentNeedsConfirmation.PaymentFailed.WaitsForTheBank.TrialHasStarted.NewCard.CardAtStripe.Member.OnStripesPages.DesktopApp.NothingToBuy.Loading.Offline.ServerWithoutBilling.OfflineFromTheStart`.split(`.`),x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    overview: readOnly("trial_ended"),
    account: account(undefined, 3),
    seats: editorSeats(3),
    invoices: [],
  },
}`,...x.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner subscribes.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    overview: tooManyEditors(3, 1),
    account: account(paid({ seats: 1, amount: 2000 }), 3),
    seats: editorSeats(3, { paidSeats: 1 }),
    actions: { ...actions, preview: previewOf(paid({ seats: 1, amount: 2000 })) },
  },
}`,...S.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner adds seats or removes editors.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { overview: readOnly("no_subscription"), mode: "member" },
}`,...C.parameters?.docs?.source},description:{story:`A further workspace of an account, as a member sees it.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("team", { status: "trialing" }), paymentOpen: false },
    seats: editorSeats(2, { trial: true }),
    mode: "unsold",
    plans: unsold,
  },
}`,...w.parameters?.docs?.source},description:{story:`The server takes no payments yet.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { status: "trialing", trialEndsAt: "2027-01-24T09:00:00Z" }),
    account: account(undefined, 2),
    seats: editorSeats(2, { trial: true }),
    invoices: [],
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    overview: offered(),
    account: account(undefined, 1),
    seats: editorSeats(1),
    invoices: [],
    actions: { ...actions, preview: trialPreview },
  },
}`,...E.parameters?.docs?.source},description:{story:`A new workspace: the trial starts when the owner enters a card.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithCard(), actions: { ...actions, preview: trialPreview }, invoices: [] },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithKnownCard(), actions: { ...actions, preview: trialPreview }, invoices: [] },
}`,...O.parameters?.docs?.source},description:{story:`The card started a trial in another workspace, so this one has no trial credits.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
  args: { ...TrialWithACard.args, bought: "trial" },
}`,...U.parameters?.docs?.source},description:{story:`The owner has paid on the payment page.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Change card" }));
    await canvas.findByRole("textbox", { name: "Card number" });
  },
}`,...W.parameters?.docs?.source},description:{story:`The form for a new card opens below the present one.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}ct();export{x as AfterTheTrial,z as Cancelled,G as CardAtStripe,J as DesktopApp,F as FewerSeats,X as Loading,K as Member,I as MoreEditorsThanSeats,W as NewCard,M as NewPurchases,Y as NothingToBuy,Z as Offline,$ as OfflineFromTheStart,q as OnStripesPages,P as OneSeatMore,V as PaymentFailed,B as PaymentNeedsConfirmation,R as ScheduledDecrease,Q as ServerWithoutBilling,E as StartTheTrial,j as Team,A as TestMode,S as TooManyEditors,T as Trial,U as TrialHasStarted,D as TrialWithACard,k as TrialWithACardCancelled,O as TrialWithAKnownCard,w as TrialWithoutAnEnd,H as WaitsForTheBank,L as WithACredit,N as WithdrawFromAPurchase,C as WithoutASubscription,st as __namedExportsOrder,b as default};