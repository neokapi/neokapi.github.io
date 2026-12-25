import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{ef as t,tf as n}from"./iframe-zdMlrgit.js";import{n as r,t as i}from"./previewPort-Baqeoegz.js";import{n as a,t as o}from"./VenuePreviewSheet-DKhhbzPH.js";import{n as s,t as c}from"./fernwellPort-DWD2lun8.js";function l(e){let t=async()=>{throw new i(e)};return{overviewSummary:t,readerFile:t,decideView:t,keptRules:t,passage:t}}var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{t(),a(),r(),s(),n(),{expect:u,fn:d,screen:f,userEvent:p,waitFor:m,within:h}=__STORYBOOK_MODULE_TEST__,g={parameters:{docs:{description:{component:`Preview on the Share page's Bowrain rung: the project's Overview and Rules as a
Bowrain project page draws them, read from this Mac, with no Keep, Fix or
check action.`}}},title:`Components/VenuePreviewSheet`,component:o,args:{open:!0,onOpenChange:d(),projectName:`Fernwell`,port:c}},_={play:async()=>{let e=await f.findByRole(`dialog`);await h(e).findByRole(`heading`,{name:`Fernwell`}),await u(h(e).queryByRole(`button`,{name:`Run on everything`})).toBeNull()}},v={name:`Overview tab (dark)`,globals:{theme:`dark`}},y={args:{defaultTab:`rules`},play:async()=>{let e=await f.findByRole(`dialog`);await h(e).findByRole(`region`,{name:`Kept by`}),await u(h(e).queryByRole(`button`,{name:/^Keep/})).toBeNull()}},b={name:`Rules tab (dark)`,args:{defaultTab:`rules`},globals:{theme:`dark`}},x={play:async()=>{let e=await f.findByRole(`dialog`);await h(e).findByRole(`heading`,{name:`Fernwell`}),await p.click(h(e).getAllByRole(`button`,{name:`Open`})[0]),await h(e).findByRole(`heading`,{level:1,name:`Billing`}),await h(e).findByRole(`heading`,{name:`Rules here`}),await u(h(e).queryByRole(`button`,{name:/^(Fix|Edit)/})).toBeNull()}},S={...x,name:`Document inside (dark)`,globals:{theme:`dark`}},C={...c,actorName:e=>e.name||(e.kind===`person`?`Mira Holt`:void 0)},w={source:`venue`,serverURL:`https://app.bowrain.cloud`,projectURL:`https://app.bowrain.cloud/acme/help`},T=l({status:403,message:`insufficient project permissions`,action:`open`}),E=l({status:401,message:`invalid token`,action:`sign_in`}),D={args:{...w,port:C,defaultTab:`rules`},play:async()=>{let e=await f.findByRole(`dialog`);await u(h(e).getByText(`As Bowrain shows it`)).toBeInTheDocument();let t=await h(e).findByRole(`region`,{name:`Kept by`});await m(()=>u(h(t).getAllByText(/Mira Holt$/).length).toBeGreaterThan(0))}},O={name:`Connected rules (dark)`,args:{...w,port:C,defaultTab:`rules`},globals:{theme:`dark`}},k={args:{...w,port:T},play:async()=>{let e=await f.findByRole(`dialog`),t=await h(e).findByRole(`alert`);await u(t).toHaveTextContent(`insufficient project permissions`),await u(h(t).getByRole(`link`,{name:/Open Bowrain/})).toBeInTheDocument()}},A={args:{serverURL:w.serverURL,projectURL:w.projectURL,source:`local`,signedOut:!0},play:async()=>{let e=await f.findByRole(`dialog`);await u(h(e).getByText(`As this Mac shows it`)).toBeInTheDocument(),await u(h(e).getByText(`Not signed in to app.bowrain.cloud`)).toBeInTheDocument(),await u(h(e).getByText(`kapi auth login --server https://app.bowrain.cloud`)).toBeInTheDocument(),await h(e).findByRole(`heading`,{name:`Fernwell`})}},j={name:`Connected signed out (dark)`,args:{serverURL:w.serverURL,projectURL:w.projectURL,source:`local`,signedOut:!0},globals:{theme:`dark`}},M={args:{...w,port:E},play:async()=>{let e=await f.findByRole(`dialog`),t=await h(e).findByRole(`alert`);await u(t).toHaveTextContent(`kapi auth login --server https://app.bowrain.cloud`)}},N=[`MapTab`,`OverviewTabDark`,`RulesTab`,`RulesTabDark`,`DocumentInside`,`DocumentInsideDark`,`ConnectedRules`,`ConnectedRulesDark`,`ConnectedNoPermission`,`ConnectedSignedOut`,`ConnectedSignedOutDark`,`ConnectedSignInRefused`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await within(sheet).findByRole("heading", { name: "Fernwell" });
    await expect(within(sheet).queryByRole("button", { name: "Run on everything" })).toBeNull();
  },
}`,..._.parameters?.docs?.source},description:{story:`The Overview tab: the counts, the suggestions and the files.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ name: "Overview tab (dark)", globals: { theme: "dark" } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { defaultTab: "rules" },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await within(sheet).findByRole("region", { name: "Kept by" });
    await expect(within(sheet).queryByRole("button", { name: /^Keep/ })).toBeNull();
  },
}`,...y.parameters?.docs?.source},description:{story:`The Rules tab: the questions waiting, then Kept by with who kept each rule.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Rules tab (dark)",
  args: { defaultTab: "rules" },
  globals: { theme: "dark" },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await within(sheet).findByRole("heading", { name: "Fernwell" });
    await userEvent.click(within(sheet).getAllByRole("button", { name: "Open" })[0]);
    await within(sheet).findByRole("heading", { level: 1, name: "Billing" });
    await within(sheet).findByRole("heading", { name: "Rules here" });
    await expect(within(sheet).queryByRole("button", { name: /^(Fix|Edit)/ })).toBeNull();
  },
}`,...x.parameters?.docs?.source},description:{story:`A document on Home opened inside the sheet, with the way back to Home.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...DocumentInside,
  name: "Document inside (dark)",
  globals: { theme: "dark" },
}`,...S.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: { ...CONNECTED, port: FERNWELL_SERVER, defaultTab: "rules" },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await expect(within(sheet).getByText("As Bowrain shows it")).toBeInTheDocument();
    const kept = await within(sheet).findByRole("region", { name: "Kept by" });
    await waitFor(() => expect(within(kept).getAllByText(/Mira Holt$/).length).toBeGreaterThan(0));
  },
}`,...D.parameters?.docs?.source},description:{story:`Connected and signed in: the server's own Rules, with its member names.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Connected rules (dark)",
  args: { ...CONNECTED, port: FERNWELL_SERVER, defaultTab: "rules" },
  globals: { theme: "dark" },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { ...CONNECTED, port: NO_PERMISSION },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    const body = await within(sheet).findByRole("alert");
    await expect(body).toHaveTextContent("insufficient project permissions");
    await expect(within(body).getByRole("link", { name: /Open Bowrain/ })).toBeInTheDocument();
  },
}`,...k.parameters?.docs?.source},description:{story:`The server refuses the project: its words, and Open Bowrain.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:`A connected project this Mac holds no sign-in for: previewed from this Mac,
with the server named and the command that signs in.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Connected signed out (dark)",
  args: {
    serverURL: CONNECTED.serverURL,
    projectURL: CONNECTED.projectURL,
    source: "local",
    signedOut: true,
  },
  globals: { theme: "dark" },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: { ...CONNECTED, port: SIGNED_OUT },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    const body = await within(sheet).findByRole("alert");
    await expect(body).toHaveTextContent("kapi auth login --server https://app.bowrain.cloud");
  },
}`,...M.parameters?.docs?.source},description:{story:`The server does not take the sign-in: its words, and the command that signs in.`,...M.parameters?.docs?.description}}}})))()}P();export{k as ConnectedNoPermission,D as ConnectedRules,O as ConnectedRulesDark,M as ConnectedSignInRefused,A as ConnectedSignedOut,j as ConnectedSignedOutDark,x as DocumentInside,S as DocumentInsideDark,_ as MapTab,v as OverviewTabDark,y as RulesTab,b as RulesTabDark,N as __namedExportsOrder,g as default};