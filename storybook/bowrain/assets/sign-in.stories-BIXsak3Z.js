import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BJFAgf8r.js";import{n as r,r as i,t as a}from"./AppPage-Dokf9-m8.js";import{t as o}from"./src-CM8liGHe.js";import{u as s}from"./parseAppError-v42xgrai.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),o(),i(),t(),{userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Pages/Sign in`,component:a,render:r,parameters:{layout:`fullscreen`}},d=e=>({getSignIn:async()=>({step:`email`,flow:`web`,resend_in_seconds:0,passkeys:!0,...e})}),f={step:`code`,email:`dana@example.com`},p=(e,t,n)=>async()=>{throw s(e,JSON.stringify({error:t,...n}))},m=async({canvasElement:e})=>{let t=l(e);await c.type(await t.findByLabelText(`Code`),`123456`),await c.click(t.getByRole(`button`,{name:`Continue`}))},h=async({canvasElement:e})=>{let t=l(e);await c.type(await t.findByLabelText(`Email address`),`dana@example.com`),await c.click(t.getByRole(`button`,{name:`Continue`}))},g={args:{path:`/signin`,api:d({})}},_={args:{path:`/signin`,api:d({passkeys:!1})}},v={args:{path:`/signin?state=s1`,api:d({flow:`desktop`})}},y={args:{path:`/signin?state=s1`,api:d({flow:`device`,user_code:`ABCD-EFGH`})}},b={args:{path:`/signin`,api:{...d({}),signInWithEmail:()=>new Promise(()=>{})}},play:h},x={args:{path:`/signin`,api:d({email:`dana@example.com`,code_not_sent:!0})}},S={args:{path:`/signin`,api:{...d({}),signInWithEmail:p(429,`too_many_codes`,{retry_after_seconds:1500})}},play:h},C={args:{path:`/signin`,api:d({...f,resend_in_seconds:24})}},w={args:{path:`/signin`,api:d(f)}},T={args:{path:`/signin`,api:d({...f,second_code:!0})}},E={args:{path:`/signin`,api:{...d(f),signInWithCode:p(422,`wrong_code`)}},play:m},D={args:{path:`/signin`,api:{...d(f),signInWithCode:p(422,`code_expired`)}},play:m},O={args:{path:`/signin`,api:{...d(f),signInWithCode:p(429,`too_many_tries`)}},play:m},k={args:{path:`/signin`,api:{...d(f),signInWithCode:p(409,`too_many_wrong_codes`)}},play:m},A={args:{path:`/signin?state=s1`,api:{getSignIn:p(409,`sign_in_ended`)}}},j={args:{path:`/signin?state=s1`,api:{...d({...f,flow:`desktop`}),signInWithCode:async()=>({next:`bowrain://auth/callback`,flow:`desktop`})}},play:m},M={args:{path:`/signin/passkey?next=%2Fwelcome`}},N=[`Address`,`AddressWithoutPasskeys`,`AddressForTheApp`,`AddressForATerminal`,`Sending`,`CodeNotSent`,`TooManyCodes`,`Code`,`CodeAgain`,`SecondCode`,`WrongCode`,`ExpiredCode`,`TooManyTries`,`TooManyWrongCodes`,`Ended`,`SignedInToTheApp`,`PasskeyOffer`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { path: "/signin", api: at({}) } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { path: "/signin", api: at({ passkeys: false }) },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { path: "/signin?state=s1", api: at({ flow: "desktop" }) },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { path: "/signin?state=s1", api: at({ flow: "device", user_code: "ABCD-EFGH" }) },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { path: "/signin", api: { ...at({}), signInWithEmail: () => new Promise(() => {}) } },
  play: enterAddress,
}`,...b.parameters?.docs?.source},description:{story:`The code is on its way, and the button shows it.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { path: "/signin", api: at({ email: "dana@example.com", code_not_sent: true }) },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/signin",
    api: {
      ...at({}),
      signInWithEmail: turnedDown(429, "too_many_codes", { retry_after_seconds: 1500 }),
    },
  },
  play: enterAddress,
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { path: "/signin", api: at({ ...atCode, resend_in_seconds: 24 }) },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { path: "/signin", api: at(atCode) } }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: { path: "/signin", api: at({ ...atCode, second_code: true }) },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/signin",
    api: { ...at(atCode), signInWithCode: turnedDown(422, "wrong_code") },
  },
  play: enterCode,
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/signin",
    api: { ...at(atCode), signInWithCode: turnedDown(422, "code_expired") },
  },
  play: enterCode,
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/signin",
    api: { ...at(atCode), signInWithCode: turnedDown(429, "too_many_tries") },
  },
  play: enterCode,
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/signin",
    api: { ...at(atCode), signInWithCode: turnedDown(409, "too_many_wrong_codes") },
  },
  play: enterCode,
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/signin?state=s1",
    api: { getSignIn: turnedDown(409, "sign_in_ended") },
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/signin?state=s1",
    api: {
      ...at({ ...atCode, flow: "desktop" }),
      signInWithCode: async () => ({ next: "bowrain://auth/callback", flow: "desktop" }),
    },
  },
  play: enterCode,
}`,...j.parameters?.docs?.source},description:{story:`The app has opened by itself, or the button opens it.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ args: { path: "/signin/passkey?next=%2Fwelcome" } }`,...M.parameters?.docs?.source}}}})))()}P();export{g as Address,y as AddressForATerminal,v as AddressForTheApp,_ as AddressWithoutPasskeys,C as Code,w as CodeAgain,x as CodeNotSent,A as Ended,D as ExpiredCode,M as PasskeyOffer,T as SecondCode,b as Sending,j as SignedInToTheApp,S as TooManyCodes,O as TooManyTries,k as TooManyWrongCodes,E as WrongCode,N as __namedExportsOrder,u as default};