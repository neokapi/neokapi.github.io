import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as ee}from"./runtime-BJFAgf8r.js";import{t as te}from"./jsx-runtime-tLXMZmm6.js";import{t as ne}from"./src-CKMezfxH.js";import{a as re,n as ie}from"./runtime-B1YQ1-U7.js";import{t as ae}from"./PageHeader-CBVvwyf2.js";import{t as oe}from"./page-container-C8JskC6r.js";import{a as se,c as ce}from"./parseAppError-BhrNK-x3.js";import{t as le}from"./errors-BYoxk1Gy.js";import{i as ue,n as de,r as et,t as tt}from"./BillingUnavailable-Dn8vfEXo.js";import{_ as n,a as r,c as i,f as nt,g as rt,h as it,i as at,n as a,o as ot,p as st,r as ct,s as o,t as s,u as lt,v as ut,y as dt}from"./billingFixtures-DSvVF-IZ.js";import{n as en,t as tn}from"./FormOfStripe-CWZJXpGv.js";function c(e){return{overview:o(e.plan,{status:e.status,cancelAt:e.cancelAt}),account:a(e),invoices:r.map(t=>t.total===6125&&e.plan===`pro`?{...t,total:1125}:t)}}var l,u,d,f,p,nn,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,rn;function an(){return(an=e((()=>{ee(),re(),ne(),ue(),de(),le(),at(),en(),l=te(),t(),{fn:u,screen:d}=__STORYBOOK_MODULE_TEST__,f=async()=>({status:`done`}),p={preview:ct,change:u(f),cancel:u(f),keep:u(f),pay:u(f),withdraw:u(async()=>`done`),buy:u(),openCardForm:u(async()=>({id:`cs_1`,clientSecret:`cs_1_secret`})),finishForm:u(f),confirmWithBank:u(async()=>{}),refresh:u(async()=>!0),openStripe:u(async()=>{}),openInBrowser:u(async()=>{}),openPeople:u()},nn={title:`Billing/BillingView`,component:et,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{plans:lt,mode:`page`,suggestedPlan:`team`,actions:p,PaymentForm:tn},decorators:[e=>l.jsxs(oe,{width:`standard`,children:[l.jsx(ae,{title:ie(`bUQhDU83qQ2`,`Acme · Billing`)}),l.jsx(`div`,{className:`flex flex-col gap-8`,children:l.jsx(e,{})})]})]},m={args:{overview:st(`trial_ended`),account:a(),invoices:[]}},h={args:{overview:st(`no_subscription`),mode:`member`}},g={args:{overview:{...o(`team`,{status:`trialing`}),paymentOpen:!1},mode:`unsold`,plans:dt}},_={args:{overview:o(`team`,{status:`trialing`,trialEndsAt:`2027-01-24T09:00:00Z`}),account:a(),invoices:[]}},v={args:{overview:ot(),account:a(),invoices:[]}},y={name:`Mika Aaltonen`,email:`mika@acme.example`},b={args:{...n(),invoices:[],purchases:[rt],user:y}},x={...b,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Cancel trial`})),await d.findByRole(`radio`,{name:`Now`})}},S={args:{...ut(),invoices:[]}},C={args:{...n({cancelAt:`2027-01-24T09:00:00Z`}),invoices:[]}},w={args:{overview:{...o(`team`,{status:`trialing`}),testMode:!0}}},T={args:c(i({plan:`pro`}))},E={args:c(i())},D={...T,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Change plan`})),await t.click(await d.findByRole(`radio`,{name:`Team`})),await d.findByTestId(`plan-change-facts`)}},O={...E,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Change plan`})),await t.click(await d.findByRole(`radio`,{name:`Pro`})),await d.findByTestId(`plan-change-facts`)}},k={args:{...n(),invoices:[],actions:{...p,preview:it}},play:O.play},A={args:{...c(i()),actions:{...p,preview:async()=>{let e={error:`Pro is for one person, and this workspace has 3 members.`,code:`member_limit`,plan:`Pro`,max_members:1,members:3,choosing:!0};throw new ce({message:e.error,status:409,body:e,bodyText:JSON.stringify(e)})}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Change plan`})),await t.click(await d.findByRole(`radio`,{name:`Pro`})),await d.findByRole(`alert`)}},j={args:{...c(i({plan:`pro`})),actions:{...p,change:async()=>{let e={error:`card_declined`,message:`Your card has insufficient funds.`};throw new ce({message:e.message,status:402,code:e.error,body:e,bodyText:JSON.stringify(e)})}}},play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Change plan`})),await t.click(await d.findByRole(`radio`,{name:`Team`})),await t.click(await d.findByRole(`checkbox`,{name:/^Start right away/})),await t.click(d.getByRole(`button`,{name:/^Change and pay/})),await d.findByRole(`alert`)}},M={args:c(i({scheduled:{plan:`pro`,at:s,amount:900,currency:`usd`},nextPayment:{at:s,amount:1125}}))},N={plan:`team`,due:5563,confirm:!1,expiresAt:`2027-01-17T08:00:00Z`},P={args:c(i({plan:`pro`,waiting:N}))},F={args:c(i({plan:`pro`,waiting:{...N,confirm:!0}}))},I={args:{...c(i()),purchases:nt,user:y}},L={...I,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Cancel plan`})),await t.click(await d.findByRole(`radio`,{name:`Now, with $49.00 back`}))}},R={...I,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/^Withdraw from contract/})),await d.findByRole(`button`,{name:`Confirm withdrawal`})}},z={...I,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:/1M credits/})),await d.findByRole(`button`,{name:`Confirm withdrawal`})}},B={args:c(i({cancelAt:s,nextPayment:void 0}))},V={args:{...c(i({status:`past_due`,nextPayment:void 0,openInvoice:{amount:6125,confirm:!0}}))}},H={args:{...c(i({status:`past_due`,nextPayment:void 0,openInvoice:{amount:6125}})),invoices:[{...r[0],id:`in_4`,number:`BWR-0004`,status:`open`,total:6125},...r.slice(1)]}},U={args:{...b.args,bought:`trial`}},W={...E,play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Change card`})),await d.findByRole(`textbox`,{name:`Card number`})}},G={args:{...c(i()),account:{subscription:i()}}},K={args:{overview:o(`team`),mode:`member`}},q={args:{...c(i()),mode:`stripe`,plans:{...lt,publishable_key:``}}},J={args:{...c(i()),mode:`browser`}},Y={args:{overview:{...o(`enterprise`),stripeSubscriptionId:void 0,paymentOpen:!1},mode:`unsold`,plans:dt}},X={args:{overview:o(`team`)}},Z={args:{overview:o(`team`),accountError:new se(`Failed to fetch`)}},Q={render:()=>l.jsx(tt,{})},$={render:()=>l.jsx(tt,{error:new se(`Failed to fetch`),onRetry:u()})},rn=`AfterTheTrial.WithoutASubscription.TrialWithoutAnEnd.Trial.StartTheTrial.TrialWithACard.CancelTheTrial.TrialWithAKnownCard.TrialWithACardCancelled.TestMode.Pro.Team.ChangeToAHigherPlan.ChangeToALowerPlan.ChangeDuringTheTrial.ChangeWithTooManyMembers.ChangeWithADeclinedCard.ChangePlanned.ChangeWaitsForThePayment.ChangeWaitsForTheBank.NewPurchases.CancelThePlan.WithdrawFromTheContract.WithdrawFromACreditPack.Cancelled.PaymentNeedsConfirmation.PaymentFailed.TrialHasStarted.NewCard.CardAtStripe.Member.OnStripesPages.DesktopApp.NothingToBuy.Loading.Offline.ServerWithoutBilling.OfflineFromTheStart`.split(`.`),m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    overview: readOnly("trial_ended"),
    account: account(),
    invoices: [],
  },
}`,...m.parameters?.docs?.source},description:{story:`The workspace is read-only until the owner subscribes.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { overview: readOnly("no_subscription"), mode: "member" },
}`,...h.parameters?.docs?.source},description:{story:`A further workspace of an account, as a member sees it.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("team", { status: "trialing" }), paymentOpen: false },
    mode: "unsold",
    plans: unsold,
  },
}`,...g.parameters?.docs?.source},description:{story:`The server takes no payments yet.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team", { status: "trialing", trialEndsAt: "2027-01-24T09:00:00Z" }),
    account: account(),
    invoices: [],
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    overview: offered(),
    account: account(),
    invoices: [],
  },
}`,...v.parameters?.docs?.source},description:{story:`A new workspace: the trial starts when the owner enters a card.`,...v.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...trialWithCard(),
    invoices: [],
    purchases: [trialPurchase],
    user: mika,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  ...TrialWithACard,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Cancel trial" }));
    await screen.findByRole("radio", { name: "Now" });
  },
}`,...x.parameters?.docs?.source},description:{story:`The owner chooses between the last day of the trial and now.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithKnownCard(), invoices: [] },
}`,...S.parameters?.docs?.source},description:{story:`The card started a trial in another workspace, so this one has no trial credits.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithCard({ cancelAt: "2027-01-24T09:00:00Z" }), invoices: [] },
}`,...C.parameters?.docs?.source},description:{story:`The owner cancelled, and the trial goes on to its last day.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { overview: { ...overview("team", { status: "trialing" }), testMode: true } },
}`,...w.parameters?.docs?.source},description:{story:`A workspace that an administrator put into the sandbox of Stripe.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: paying(paid({ plan: "pro" })) }`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: paying(paid()) }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...Pro,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Change plan" }));
    await userEvent.click(await screen.findByRole("radio", { name: "Team" }));
    await screen.findByTestId("plan-change-facts");
  },
}`,...D.parameters?.docs?.source},description:{story:`A higher plan starts today, and its price is less by the rest of the paid month.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Change plan" }));
    await userEvent.click(await screen.findByRole("radio", { name: "Pro" }));
    await screen.findByTestId("plan-change-facts");
  },
}`,...O.parameters?.docs?.source},description:{story:`A lower plan starts at the end of the paid month.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { ...trialWithCard(), invoices: [], actions: { ...actions, preview: trialPreview } },
  play: ChangeToALowerPlan.play,
}`,...k.parameters?.docs?.source},description:{story:`In a trial, each change starts at once.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid()),
    actions: {
      ...actions,
      preview: async () => {
        const body = {
          error: "Pro is for one person, and this workspace has 3 members.",
          code: "member_limit",
          plan: "Pro",
          max_members: 1,
          members: 3,
          choosing: true,
        };
        throw new ApiError({
          message: body.error,
          status: 409,
          body,
          bodyText: JSON.stringify(body),
        });
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Change plan" }));
    await userEvent.click(await screen.findByRole("radio", { name: "Pro" }));
    await screen.findByRole("alert");
  },
}`,...A.parameters?.docs?.source},description:{story:`The workspace has more members than the plan is for.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid({ plan: "pro" })),
    actions: {
      ...actions,
      change: async () => {
        const body = { error: "card_declined", message: "Your card has insufficient funds." };
        throw new ApiError({
          message: body.message,
          status: 402,
          code: body.error,
          body,
          bodyText: JSON.stringify(body),
        });
      },
    },
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Change plan" }));
    await userEvent.click(await screen.findByRole("radio", { name: "Team" }));
    await userEvent.click(await screen.findByRole("checkbox", { name: /^Start right away/ }));
    await userEvent.click(screen.getByRole("button", { name: /^Change and pay/ }));
    await screen.findByRole("alert");
  },
}`,...j.parameters?.docs?.source},description:{story:`The bank declined the card for the higher plan.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: paying(
    paid({
      scheduled: { plan: "pro", at: PERIOD_END, amount: 900, currency: "usd" },
      nextPayment: { at: PERIOD_END, amount: 1125 },
    }),
  ),
}`,...M.parameters?.docs?.source},description:{story:`A lower plan starts at the end of the paid month.`,...M.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: paying(paid({ plan: "pro", waiting })),
}`,...P.parameters?.docs?.source},description:{story:`A higher plan starts when its payment is complete.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: paying(paid({ plan: "pro", waiting: { ...waiting, confirm: true } })),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid()),
    purchases,
    user: mika,
  },
}`,...I.parameters?.docs?.source},description:{story:`The owner can withdraw from each purchase of the last 14 days.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  ...NewPurchases,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Cancel plan" }));
    await userEvent.click(await screen.findByRole("radio", { name: "Now, with $49.00 back" }));
  },
}`,...L.parameters?.docs?.source},description:{story:`The plan ends on its last day, or now with the money back.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...NewPurchases,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /^Withdraw from contract/ }));
    await screen.findByRole("button", { name: "Confirm withdrawal" });
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...NewPurchases,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /1M credits/ }));
    await screen.findByRole("button", { name: "Confirm withdrawal" });
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: paying(paid({ cancelAt: PERIOD_END, nextPayment: undefined })),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(
      paid({
        status: "past_due",
        nextPayment: undefined,
        openInvoice: { amount: 6125, confirm: true },
      }),
    ),
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid({ status: "past_due", nextPayment: undefined, openInvoice: { amount: 6125 } })),
    invoices: [
      { ...invoices[0], id: "in_4", number: "BWR-0004", status: "open", total: 6125 },
      ...invoices.slice(1),
    ],
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: { ...TrialWithACard.args, bought: "trial" },
}`,...U.parameters?.docs?.source},description:{story:`The owner has paid on the payment page.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...Team,
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Change card" }));
    await screen.findByRole("textbox", { name: "Card number" });
  },
}`,...W.parameters?.docs?.source},description:{story:`The form for a new card opens above the page.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: { ...paying(paid()), account: { subscription: paid() } },
}`,...G.parameters?.docs?.source},description:{story:`Stripe has the card and shares none of its details.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    overview: overview("team"),
    mode: "member",
  },
}`,...K.parameters?.docs?.source},description:{story:`A member who is not the owner.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    ...paying(paid()),
    mode: "stripe",
    plans: { ...plans, publishable_key: "" },
  },
}`,...q.parameters?.docs?.source},description:{story:`A server without the key of the payment form. The owner pays on Stripe's pages.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: { ...paying(paid()), mode: "browser" },
}`,...J.parameters?.docs?.source},description:{story:`The desktop app. The owner manages the plan in the browser.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    overview: { ...overview("enterprise"), stripeSubscriptionId: undefined, paymentOpen: false },
    mode: "unsold",
    plans: unsold,
  },
}`,...Y.parameters?.docs?.source},description:{story:`A server that puts every workspace on one plan.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{ args: { overview: overview("team") } }`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: { overview: overview("team"), accountError: new NetworkError("Failed to fetch") },
}`,...Z.parameters?.docs?.source},description:{story:`The connection ended after the page had opened.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{ render: () => <BillingUnavailable /> }`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => <BillingUnavailable error={new NetworkError("Failed to fetch")} onRetry={fn()} />,
}`,...$.parameters?.docs?.source}}}})))()}an();export{m as AfterTheTrial,L as CancelThePlan,x as CancelTheTrial,B as Cancelled,G as CardAtStripe,k as ChangeDuringTheTrial,M as ChangePlanned,D as ChangeToAHigherPlan,O as ChangeToALowerPlan,F as ChangeWaitsForTheBank,P as ChangeWaitsForThePayment,j as ChangeWithADeclinedCard,A as ChangeWithTooManyMembers,J as DesktopApp,X as Loading,K as Member,W as NewCard,I as NewPurchases,Y as NothingToBuy,Z as Offline,$ as OfflineFromTheStart,q as OnStripesPages,H as PaymentFailed,V as PaymentNeedsConfirmation,T as Pro,Q as ServerWithoutBilling,v as StartTheTrial,E as Team,w as TestMode,_ as Trial,U as TrialHasStarted,b as TrialWithACard,C as TrialWithACardCancelled,S as TrialWithAKnownCard,g as TrialWithoutAnEnd,z as WithdrawFromACreditPack,R as WithdrawFromTheContract,h as WithoutASubscription,rn as __namedExportsOrder,nn as default};