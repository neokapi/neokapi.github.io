import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gd as t,Wd as n}from"./iframe-gsqKowTB.js";import{N as r,R as i,k as a,p as o,s,t as c}from"./fixtures-CUnOVnK2.js";import{n as l,t as u}from"./previewPort-Bc8N5lvi.js";import{n as d,t as f}from"./VenuePreviewSheet-DUIdnE-S.js";function p(e){let t=async()=>{throw new u(e)};return{overviewSummary:t,readerFile:t,decideView:t,keptRules:t,passage:t}}var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{n(),c(),d(),l(),t(),{expect:m,fn:h,screen:g,userEvent:_,waitFor:v,within:y}=__STORYBOOK_MODULE_TEST__,b={overviewSummary:async()=>i,readerFile:async()=>a,decideView:async()=>o,keptRules:async()=>s,passage:r},x={parameters:{docs:{description:{component:`Preview on the Share page's Bowrain rung: the project's Overview and Rules as a
Bowrain project page draws them, read from this Mac, with no Keep, Fix or
check action.`}}},title:`Components/VenuePreviewSheet`,component:f,args:{open:!0,onOpenChange:h(),projectName:`Fernwell`,port:b}},S={play:async()=>{let e=await g.findByRole(`dialog`);await y(e).findByRole(`heading`,{name:`Fernwell`}),await m(y(e).queryByRole(`button`,{name:`Run on everything`})).toBeNull()}},C={name:`Overview tab (dark)`,globals:{theme:`dark`}},w={args:{defaultTab:`rules`},play:async()=>{let e=await g.findByRole(`dialog`);await y(e).findByRole(`region`,{name:`Kept by`}),await m(y(e).queryByRole(`button`,{name:/^Keep/})).toBeNull()}},T={name:`Rules tab (dark)`,args:{defaultTab:`rules`},globals:{theme:`dark`}},E={play:async()=>{let e=await g.findByRole(`dialog`);await y(e).findByRole(`heading`,{name:`Fernwell`}),await _.click(y(e).getAllByRole(`button`,{name:`Open`})[0]),await v(()=>m(y(e).getByRole(`heading`,{name:a.path})).toBeInTheDocument()),await m(y(e).queryByRole(`button`,{name:/^Fix/})).toBeNull()}},D={...b,actorName:e=>e.name||(e.kind===`person`?`Mira Holt`:void 0)},O={source:`venue`,serverURL:`https://app.bowrain.cloud`,projectURL:`https://app.bowrain.cloud/acme/help`},k=p({status:403,message:`insufficient project permissions`,action:`open`}),A=p({status:401,message:`invalid token`,action:`sign_in`}),j={args:{...O,port:D,defaultTab:`rules`},play:async()=>{let e=await g.findByRole(`dialog`);await m(y(e).getByText(`As Bowrain shows it`)).toBeInTheDocument();let t=await y(e).findByRole(`region`,{name:`Kept by`});await v(()=>m(y(t).getAllByText(/Mira Holt$/).length).toBeGreaterThan(0))}},M={name:`Connected rules (dark)`,args:{...O,port:D,defaultTab:`rules`},globals:{theme:`dark`}},N={args:{...O,port:k},play:async()=>{let e=await g.findByRole(`dialog`),t=await y(e).findByRole(`alert`);await m(t).toHaveTextContent(`insufficient project permissions`),await m(y(t).getByRole(`link`,{name:/Open Bowrain/})).toBeInTheDocument()}},P={args:{serverURL:O.serverURL,projectURL:O.projectURL,source:`local`,signedOut:!0},play:async()=>{let e=await g.findByRole(`dialog`);await m(y(e).getByText(`As this Mac shows it`)).toBeInTheDocument(),await m(y(e).getByText(`Not signed in to app.bowrain.cloud`)).toBeInTheDocument(),await m(y(e).getByText(`kapi auth login --server https://app.bowrain.cloud`)).toBeInTheDocument(),await y(e).findByRole(`heading`,{name:`Fernwell`})}},F={name:`Connected signed out (dark)`,args:{serverURL:O.serverURL,projectURL:O.projectURL,source:`local`,signedOut:!0},globals:{theme:`dark`}},I={args:{...O,port:A},play:async()=>{let e=await g.findByRole(`dialog`),t=await y(e).findByRole(`alert`);await m(t).toHaveTextContent(`kapi auth login --server https://app.bowrain.cloud`)}},L=[`MapTab`,`OverviewTabDark`,`RulesTab`,`RulesTabDark`,`ReaderInside`,`ConnectedRules`,`ConnectedRulesDark`,`ConnectedNoPermission`,`ConnectedSignedOut`,`ConnectedSignedOutDark`,`ConnectedSignInRefused`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await within(sheet).findByRole("heading", { name: "Fernwell" });
    await expect(within(sheet).queryByRole("button", { name: "Run on everything" })).toBeNull();
  },
}`,...S.parameters?.docs?.source},description:{story:`The Overview tab: the counts, the suggestions and the files.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ name: "Overview tab (dark)", globals: { theme: "dark" } }`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { defaultTab: "rules" },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await within(sheet).findByRole("region", { name: "Kept by" });
    await expect(within(sheet).queryByRole("button", { name: /^Keep/ })).toBeNull();
  },
}`,...w.parameters?.docs?.source},description:{story:`The Rules tab: the questions waiting, then Kept by with who kept each rule.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Rules tab (dark)",
  args: { defaultTab: "rules" },
  globals: { theme: "dark" },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await within(sheet).findByRole("heading", { name: "Fernwell" });
    await userEvent.click(within(sheet).getAllByRole("button", { name: "Open" })[0]);
    await waitFor(() =>
      expect(
        within(sheet).getByRole("heading", { name: READER_WITH_FIXES.path }),
      ).toBeInTheDocument(),
    );
    await expect(within(sheet).queryByRole("button", { name: /^Fix/ })).toBeNull();
  },
}`,...E.parameters?.docs?.source},description:{story:`A file on Home opened in the Reader inside the sheet, with the way back to Home.`,...E.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: { ...CONNECTED, port: FERNWELL_SERVER, defaultTab: "rules" },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await expect(within(sheet).getByText("As Bowrain shows it")).toBeInTheDocument();
    const kept = await within(sheet).findByRole("region", { name: "Kept by" });
    await waitFor(() => expect(within(kept).getAllByText(/Mira Holt$/).length).toBeGreaterThan(0));
  },
}`,...j.parameters?.docs?.source},description:{story:`Connected and signed in: the server's own Rules, with its member names.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Connected rules (dark)",
  args: { ...CONNECTED, port: FERNWELL_SERVER, defaultTab: "rules" },
  globals: { theme: "dark" },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: { ...CONNECTED, port: NO_PERMISSION },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    const body = await within(sheet).findByRole("alert");
    await expect(body).toHaveTextContent("insufficient project permissions");
    await expect(within(body).getByRole("link", { name: /Open Bowrain/ })).toBeInTheDocument();
  },
}`,...N.parameters?.docs?.source},description:{story:`The server refuses the project: its words, and Open Bowrain.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    serverURL: CONNECTED.serverURL,
    projectURL: CONNECTED.projectURL,
    source: "local",
    signedOut: true,
  },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await expect(within(sheet).getByText("As this Mac shows it")).toBeInTheDocument();
    await expect(within(sheet).getByText("Not signed in to app.bowrain.cloud")).toBeInTheDocument();
    await expect(
      within(sheet).getByText("kapi auth login --server https://app.bowrain.cloud"),
    ).toBeInTheDocument();
    await within(sheet).findByRole("heading", { name: "Fernwell" });
  },
}`,...P.parameters?.docs?.source},description:{story:`A connected project this Mac holds no sign-in for: previewed from this Mac,
with the server named and the command that signs in.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "Connected signed out (dark)",
  args: {
    serverURL: CONNECTED.serverURL,
    projectURL: CONNECTED.projectURL,
    source: "local",
    signedOut: true,
  },
  globals: { theme: "dark" },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: { ...CONNECTED, port: SIGNED_OUT },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    const body = await within(sheet).findByRole("alert");
    await expect(body).toHaveTextContent("kapi auth login --server https://app.bowrain.cloud");
  },
}`,...I.parameters?.docs?.source},description:{story:`The server does not take the sign-in: its words, and the command that signs in.`,...I.parameters?.docs?.description}}}})))()}R();export{N as ConnectedNoPermission,j as ConnectedRules,M as ConnectedRulesDark,I as ConnectedSignInRefused,P as ConnectedSignedOut,F as ConnectedSignedOutDark,S as MapTab,C as OverviewTabDark,E as ReaderInside,w as RulesTab,T as RulesTabDark,L as __namedExportsOrder,x as default};