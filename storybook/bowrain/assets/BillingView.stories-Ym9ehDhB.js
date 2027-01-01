import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as ee}from"./runtime-BJFAgf8r.js";import{t as te}from"./jsx-runtime-tLXMZmm6.js";import{t as ne}from"./src-CKMezfxH.js";import{a as re,n as ie}from"./runtime-B1YQ1-U7.js";import{i as ae,n as oe,r as se,t as ce}from"./BillingUnavailable-DBdjBoAj.js";import{t as le}from"./PageHeader-CBVvwyf2.js";import{t as ue}from"./page-container-C8JskC6r.js";import{a as n}from"./parseAppError-CXNiyx_h.js";import{t as de}from"./errors-CKp0ag6G.js";import{_ as et,a as r,c as i,d as tt,f as nt,g as rt,h as it,i as at,l as ot,m as a,n as o,o as st,p as ct,r as s,s as c,t as l,u,v as lt}from"./billingFixtures-LRDRXTLD.js";import{n as ut,t as dt}from"./FormOfStripe-CWZJXpGv.js";function d(e,t=1){return{overview:c(`team`,{status:e.status,seatCount:e.seats,cancelAt:e.cancelAt}),account:o(e,t),seats:s(t,{paidSeats:e.seats}),invoices:r,actions:{...g,preview:u(e)}}}var f,p,m,h,g,en,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,tn;function nn(){return(nn=e((()=>{ee(),re(),ne(),ae(),oe(),de(),at(),ut(),f=te(),t(),{fn:p,screen:m}=__STORYBOOK_MODULE_TEST__,h=async()=>({status:`done`}),g={preview:u(),change:p(h),cancel:p(h),keep:p(h),pay:p(h),withdraw:p(async()=>`done`),buy:p(),openCardForm:p(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finishForm:p(h),confirmWithBank:p(async()=>{}),refresh:p(async()=>!0),openStripe:p(async()=>{}),openInBrowser:p(async()=>{}),openPeople:p()},en={title:`Billing/BillingView`,component:se,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{plans:ot,mode:`page`,actions:g,PaymentForm:dt},decorators:[e=>f.jsxs(ue,{width:`standard`,children:[f.jsx(le,{title:ie(`bUQhDU83qQ2`,`Acme · Billing`)}),f.jsx(`div`,{className:`flex flex-col gap-8`,children:f.jsx(e,{})})]})]},_={args:{overview:nt(`trial_ended`),account:o(void 0,3),seats:s(3),invoices:[]}},v={args:{overview:ct(3,1),account:o(i({seats:1,amount:2e3}),3),seats:s(3,{paidSeats:1}),actions:{...g,preview:u(i({seats:1,amount:2e3}))}}},y={args:{overview:nt(`no_subscription`),mode:`member`}},b={args:{overview:{...c(`team`,{status:`trialing`}),paymentOpen:!1},seats:s(2,{trial:!0}),mode:`unsold`,plans:lt}},x={args:{overview:c(`team`,{status:`trialing`,trialEndsAt:`2027-01-24T09:00:00Z`}),account:o(void 0,2),seats:s(2,{trial:!0}),invoices:[]}},S={args:{overview:st(),account:o(void 0,1),seats:s(1),invoices:[],actions:{...g,preview:a}}},C={name:`Mika Aaltonen`,email:`mika@acme.example`},w={args:{...rt(),actions:{...g,preview:a},invoices:[],purchases:[it],user:C}},T={...w,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Cancel trial`})),await m.findByRole(`radio`,{name:`Now`})}},E={args:{...et(),actions:{...g,preview:a},invoices:[]}},D={args:{...rt({cancelAt:`2027-01-24T09:00:00Z`}),invoices:[]}},O={args:{overview:{...c(`team`,{status:`trialing`}),testMode:!0}}},k={args:d(i({seats:4}),3)},A={args:{...d(i({seats:3}),2),purchases:tt,user:C}},j={...A,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Cancel plan`})),await t.click(await m.findByRole(`radio`,{name:`Now, with $37.50 back`}))}},M={...A,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/^Withdraw from contract/})),await m.findByRole(`button`,{name:`Confirm withdrawal`})}},N={...A,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/500K credits/})),await m.findByRole(`button`,{name:`Confirm withdrawal`})}},P={...k,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await t.click(await e.findByRole(`checkbox`,{name:/^Start right away/})),await e.findByRole(`button`,{name:`Change and pay $12.50`})}},F={...k,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat less`})),await e.findByRole(`button`,{name:`Change on February 1, 2027`})}},I={args:d(i({seats:2}),3)},L={args:{...k.args,actions:{...g,preview:async e=>{let t=await u(i({seats:4}))(e);return{...t,creditUsed:312,dueNow:t.dueNow-312}}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`One seat more`})),await e.findByRole(`button`,{name:`Change and pay $9.38`})}},R={args:d(i({seats:3,nextPayment:{at:l,amount:2500},scheduled:{plan:`team`,seats:1,amount:2e3,at:l}}))},z={args:d(i({cancelAt:l,nextPayment:void 0}))},B={args:{...d(i({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500,confirm:!0}}))}},V={args:{...d(i({status:`past_due`,nextPayment:void 0,openInvoice:{amount:2500}})),invoices:[{...r[0],id:`in_4`,number:`BWR-0004`,status:`open`,total:2500},...r.slice(1)]}},H={args:d(i({seats:2,waiting:{plan:`team`,seats:3,amount:6e3,expiresAt:`2027-01-17T09:00:00Z`}}),2)},U={args:{...w.args,bought:`trial`}},W={...k,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Change card`})),await m.findByRole(`textbox`,{name:`Card number`})}},G={args:{...d(i()),account:{subscription:i(),editors:1}}},K={args:{overview:c(`team`,{seatCount:3}),seats:s(3,{paidSeats:3}),mode:`member`}},q={args:{...d(i({seats:2}),2),mode:`stripe`,plans:{...ot,publishable_key:``}}},J={args:{...d(i({seats:3}),2),mode:`browser`}},Y={args:{overview:{...c(`enterprise`),stripeSubscriptionId:void 0,paymentOpen:!1},seats:s(1),mode:`unsold`,plans:lt}},X={args:{overview:c(`team`)}},Z={args:{overview:c(`team`),accountError:new n(`Failed to fetch`)}},Q={render:()=>f.jsx(ce,{})},$={render:()=>f.jsx(ce,{error:new n(`Failed to fetch`),onRetry:p()})},tn=`AfterTheTrial.TooManyEditors.WithoutASubscription.TrialWithoutAnEnd.Trial.StartTheTrial.TrialWithACard.CancelTheTrial.TrialWithAKnownCard.TrialWithACardCancelled.TestMode.Team.NewPurchases.CancelThePlan.WithdrawFromTheContract.WithdrawFromACreditPack.OneSeatMore.FewerSeats.MoreEditorsThanSeats.WithACredit.ScheduledDecrease.Cancelled.PaymentNeedsConfirmation.PaymentFailed.WaitsForTheBank.TrialHasStarted.NewCard.CardAtStripe.Member.OnStripesPages.DesktopApp.NothingToBuy.Loading.Offline.ServerWithoutBilling.OfflineFromTheStart`.split(`.`),_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    overview: readOnly("trial_ended"),
    account: account(undefined, 3),
    seats: editorSeats(3),
    invoices: [],
  },
}`,..._.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner subscribes.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    overview: tooManyEditors(3, 1),
    account: account(paid({ seats: 1, amount: 2000 }), 3),
    seats: editorSeats(3, { paidSeats: 1 }),
    actions: { ...actions, preview: previewOf(paid({ seats: 1, amount: 2000 })) },
  },
}`,...v.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner adds seats or removes editors.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { overview: readOnly("no_subscription"), mode: "member" },
}`,...y.parameters?.docs?.source},description:{story:`A further workspace of an account, as a member sees it.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("team", { status: "trialing" }), paymentOpen: false },
    seats: editorSeats(2, { trial: true }),
    mode: "unsold",
    plans: unsold,
  },
}`,...b.parameters?.docs?.source},description:{story:`The server takes no payments yet.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { status: "trialing", trialEndsAt: "2027-01-24T09:00:00Z" }),
    account: account(undefined, 2),
    seats: editorSeats(2, { trial: true }),
    invoices: [],
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    overview: offered(),
    account: account(undefined, 1),
    seats: editorSeats(1),
    invoices: [],
    actions: { ...actions, preview: trialPreview },
  },
}`,...S.parameters?.docs?.source},description:{story:`A new workspace: the trial starts when the owner enters a card.`,...S.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...trialWithCard(),
    actions: { ...actions, preview: trialPreview },
    invoices: [],
    purchases: [trialPurchase],
    user: mika,
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...TrialWithACard,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Cancel trial" }));
    await screen.findByRole("radio", { name: "Now" });
  },
}`,...T.parameters?.docs?.source},description:{story:`The owner chooses between the last day of the trial and now.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithKnownCard(), actions: { ...actions, preview: trialPreview }, invoices: [] },
}`,...E.parameters?.docs?.source},description:{story:`The card started a trial in another workspace, so this one has no trial credits.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithCard({ cancelAt: "2027-01-24T09:00:00Z" }), invoices: [] },
}`,...D.parameters?.docs?.source},description:{story:`The owner cancelled, and the trial goes on to its last day.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { overview: { ...overview("team", { status: "trialing" }), testMode: true } },
}`,...O.parameters?.docs?.source},description:{story:`A workspace that an administrator put into the sandbox of Stripe.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ args: paying(paid({ seats: 4 }), 3) }`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid({ seats: 3 }), 2),
    purchases,
    user: mika,
  },
}`,...A.parameters?.docs?.source},description:{story:`The owner can withdraw from each purchase of the last 14 days.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...NewPurchases,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Cancel plan" }));
    await userEvent.click(await screen.findByRole("radio", { name: "Now, with $37.50 back" }));
  },
}`,...j.parameters?.docs?.source},description:{story:`The plan ends on its last day, or now with the money back.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...NewPurchases,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /^Withdraw from contract/ }));
    await screen.findByRole("button", { name: "Confirm withdrawal" });
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...NewPurchases,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /500K credits/ }));
    await screen.findByRole("button", { name: "Confirm withdrawal" });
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
    await screen.findByRole("textbox", { name: "Card number" });
  },
}`,...W.parameters?.docs?.source},description:{story:`The form for a new card opens above the page.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}nn();export{_ as AfterTheTrial,j as CancelThePlan,T as CancelTheTrial,z as Cancelled,G as CardAtStripe,J as DesktopApp,F as FewerSeats,X as Loading,K as Member,I as MoreEditorsThanSeats,W as NewCard,A as NewPurchases,Y as NothingToBuy,Z as Offline,$ as OfflineFromTheStart,q as OnStripesPages,P as OneSeatMore,V as PaymentFailed,B as PaymentNeedsConfirmation,R as ScheduledDecrease,Q as ServerWithoutBilling,S as StartTheTrial,k as Team,O as TestMode,v as TooManyEditors,x as Trial,U as TrialHasStarted,w as TrialWithACard,D as TrialWithACardCancelled,E as TrialWithAKnownCard,b as TrialWithoutAnEnd,H as WaitsForTheBank,L as WithACredit,N as WithdrawFromACreditPack,M as WithdrawFromTheContract,y as WithoutASubscription,tn as __namedExportsOrder,en as default};