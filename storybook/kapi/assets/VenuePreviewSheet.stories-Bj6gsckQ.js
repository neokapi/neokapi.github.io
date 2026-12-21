import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Kd as t,qd as n}from"./iframe-D6mn4Wap.js";import{S as r,_ as i,c as a,n as o,t as s}from"./fixtures-CW68uWYg.js";import{i as c,n as l,r as u,t as d}from"./VenuePreviewSheet-BxrkmrYz.js";function f(e){let t=async()=>{throw new u(e)};return{overviewSummary:t,readerFile:t,decideView:t,keptRules:t}}var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{t(),s(),l(),c(),n(),{expect:p,fn:m,screen:h,userEvent:g,waitFor:_,within:v}=__STORYBOOK_MODULE_TEST__,y={overviewSummary:async()=>r,readerFile:async()=>i,decideView:async()=>a,keptRules:async()=>o},b={parameters:{docs:{description:{component:`Preview on the Share page's Bowrain rung: the project's Overview and Rules as a
Bowrain project page draws them, read from this Mac, with no Keep, Fix or
check action.`}}},title:`Components/VenuePreviewSheet`,component:d,args:{open:!0,onOpenChange:m(),projectName:`Fernwell`,port:y}},x={play:async()=>{let e=await h.findByRole(`dialog`);await v(e).findByRole(`heading`,{name:`Fernwell`}),await p(v(e).queryByRole(`button`,{name:`Run on everything`})).toBeNull()}},S={name:`Overview tab (dark)`,globals:{theme:`dark`}},C={args:{defaultTab:`rules`},play:async()=>{let e=await h.findByRole(`dialog`);await v(e).findByRole(`region`,{name:`Kept by`}),await p(v(e).queryByRole(`button`,{name:/^Keep/})).toBeNull()}},w={name:`Rules tab (dark)`,args:{defaultTab:`rules`},globals:{theme:`dark`}},T={play:async()=>{let e=await h.findByRole(`dialog`);await v(e).findByRole(`heading`,{name:`Fernwell`}),await g.click(v(e).getAllByRole(`button`,{name:`Open`})[0]),await _(()=>p(v(e).getByRole(`heading`,{name:i.path})).toBeInTheDocument()),await p(v(e).queryByRole(`button`,{name:/^Fix/})).toBeNull()}},E={...y,actorName:e=>e.name||(e.kind===`person`?`Mira Holt`:void 0)},D={source:`venue`,serverURL:`https://app.bowrain.cloud`,projectURL:`https://app.bowrain.cloud/acme/help`},O=f({status:403,message:`insufficient project permissions`,action:`open`}),k=f({status:401,message:`invalid token`,action:`sign_in`}),A={args:{...D,port:E,defaultTab:`rules`},play:async()=>{let e=await h.findByRole(`dialog`);await p(v(e).getByText(`As Bowrain shows it`)).toBeInTheDocument();let t=await v(e).findByRole(`region`,{name:`Kept by`});await _(()=>p(v(t).getAllByText(/Mira Holt$/).length).toBeGreaterThan(0))}},j={name:`Connected rules (dark)`,args:{...D,port:E,defaultTab:`rules`},globals:{theme:`dark`}},M={args:{...D,port:O},play:async()=>{let e=await h.findByRole(`dialog`),t=await v(e).findByRole(`alert`);await p(t).toHaveTextContent(`insufficient project permissions`),await p(v(t).getByRole(`link`,{name:/Open Bowrain/})).toBeInTheDocument()}},N={args:{serverURL:D.serverURL,projectURL:D.projectURL,source:`local`,signedOut:!0},play:async()=>{let e=await h.findByRole(`dialog`);await p(v(e).getByText(`As this Mac shows it`)).toBeInTheDocument(),await p(v(e).getByText(`Not signed in to app.bowrain.cloud`)).toBeInTheDocument(),await p(v(e).getByText(`kapi auth login --server https://app.bowrain.cloud`)).toBeInTheDocument(),await v(e).findByRole(`heading`,{name:`Fernwell`})}},P={name:`Connected signed out (dark)`,args:{serverURL:D.serverURL,projectURL:D.projectURL,source:`local`,signedOut:!0},globals:{theme:`dark`}},F={args:{...D,port:k},play:async()=>{let e=await h.findByRole(`dialog`),t=await v(e).findByRole(`alert`);await p(t).toHaveTextContent(`kapi auth login --server https://app.bowrain.cloud`)}},I=[`MapTab`,`OverviewTabDark`,`RulesTab`,`RulesTabDark`,`ReaderInside`,`ConnectedRules`,`ConnectedRulesDark`,`ConnectedNoPermission`,`ConnectedSignedOut`,`ConnectedSignedOutDark`,`ConnectedSignInRefused`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await within(sheet).findByRole("heading", { name: "Fernwell" });
    await expect(within(sheet).queryByRole("button", { name: "Run on everything" })).toBeNull();
  },
}`,...x.parameters?.docs?.source},description:{story:`The Overview tab: the counts, the suggestions and the files.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ name: "Overview tab (dark)", globals: { theme: "dark" } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { defaultTab: "rules" },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await within(sheet).findByRole("region", { name: "Kept by" });
    await expect(within(sheet).queryByRole("button", { name: /^Keep/ })).toBeNull();
  },
}`,...C.parameters?.docs?.source},description:{story:`The Rules tab: the questions waiting, then Kept by with who kept each rule.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Rules tab (dark)",
  args: { defaultTab: "rules" },
  globals: { theme: "dark" },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:`A file on the Overview opened in the Reader inside the sheet, with Back to the Map.`,...T.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { ...CONNECTED, port: FERNWELL_SERVER, defaultTab: "rules" },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    await expect(within(sheet).getByText("As Bowrain shows it")).toBeInTheDocument();
    const kept = await within(sheet).findByRole("region", { name: "Kept by" });
    await waitFor(() => expect(within(kept).getAllByText(/Mira Holt$/).length).toBeGreaterThan(0));
  },
}`,...A.parameters?.docs?.source},description:{story:`Connected and signed in: the server's own Rules, with its member names.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Connected rules (dark)",
  args: { ...CONNECTED, port: FERNWELL_SERVER, defaultTab: "rules" },
  globals: { theme: "dark" },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: { ...CONNECTED, port: NO_PERMISSION },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    const body = await within(sheet).findByRole("alert");
    await expect(body).toHaveTextContent("insufficient project permissions");
    await expect(within(body).getByRole("link", { name: /Open Bowrain/ })).toBeInTheDocument();
  },
}`,...M.parameters?.docs?.source},description:{story:`The server refuses the project: its words, and Open Bowrain.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source},description:{story:`A connected project this Mac holds no sign-in for: previewed from this Mac,
with the server named and the command that signs in.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "Connected signed out (dark)",
  args: {
    serverURL: CONNECTED.serverURL,
    projectURL: CONNECTED.projectURL,
    source: "local",
    signedOut: true,
  },
  globals: { theme: "dark" },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: { ...CONNECTED, port: SIGNED_OUT },
  play: async () => {
    const sheet = await screen.findByRole("dialog");
    const body = await within(sheet).findByRole("alert");
    await expect(body).toHaveTextContent("kapi auth login --server https://app.bowrain.cloud");
  },
}`,...F.parameters?.docs?.source},description:{story:`The server does not take the sign-in: its words, and the command that signs in.`,...F.parameters?.docs?.description}}}})))()}L();export{M as ConnectedNoPermission,A as ConnectedRules,j as ConnectedRulesDark,F as ConnectedSignInRefused,N as ConnectedSignedOut,P as ConnectedSignedOutDark,x as MapTab,S as OverviewTabDark,T as ReaderInside,C as RulesTab,w as RulesTabDark,I as __namedExportsOrder,b as default};