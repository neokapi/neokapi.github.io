import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Kd as t,pd as n,qd as r}from"./iframe-CB6hGZgO.js";import{n as i,t as a}from"./ContextDigest-D-gFmPdi.js";import{n as o,r as s,t as c}from"./ContextWidenDialog-COabC0V5.js";import{a as l,c as u,i as d,l as f,n as p,o as m,r as h,s as g,t as _,u as v}from"./contextDigest-CDNzaV-G.js";var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=e((()=>{t(),i(),o(),g(),y=n(),r(),{expect:b,fn:x,userEvent:S,waitFor:C,within:w}=__STORYBOOK_MODULE_TEST__,T={parameters:{docs:{description:{component:`What's new for a project, as a list and a detail pane: Needs you,
Suggested, Established, Earlier and Drift on the left, one line each, and
the selected row's evidence and decisions on the right.`}}},title:`Components/ContextDigest`,component:a,tags:[`autodocs`],args:{digest:l,since:h,keyboard:!1,onKeep:x(),onKeepGroup:x(),onDrop:x(),onChoose:x(),onWiden:x(),onOpenFile:x()},decorators:[e=>(0,y.jsx)(`div`,{className:`h-[560px] overflow-hidden rounded-lg border border-border bg-background`,children:(0,y.jsx)(e,{})})]},E={globals:{theme:`dark`}},D={},O={...E,name:`Sample (dark)`},k={args:{defaultSelected:`suggested:${m.kapiMart}`}},A={...E,name:`Suggestion selected (dark)`,args:{defaultSelected:`suggested:${m.kapiMart}`}},j={args:{digest:_,defaultSelected:`conflict:${_.conflicts[0].sides[0].id}`}},M={...E,name:`Conflict selected (dark)`,args:{digest:_}},N={args:{digest:_,defaultSelected:`established:${v().id}`}},P={...E,name:`Established selected (dark)`,args:{digest:_,defaultSelected:`established:${v().id}`}},F={args:{defaultSelected:`suggested:${m.cart}`},play:async({canvasElement:e})=>{let t=w(e);await S.click(t.getByRole(`button`,{name:`Change`}));let n=await t.findByRole(`textbox`,{name:`What to write instead`});await b(n).toHaveValue(`cart`)}},I={...F,...E,name:`Change form open (dark)`},L={args:{digest:f(`drift`),defaultSelected:`drift:${_.drift[0].rule.id}`}},R={...L,...E,name:`Drift (dark)`},z={args:{digest:u(40)}},B={...z,...E,name:`Many items (dark)`},V={args:{digest:d}},H={args:{digest:p,since:void 0,onConnectAssistant:x()}},U={...H,...E,name:`Empty (dark)`},W={args:{canDecide:!1,onOpenFile:void 0,defaultSelected:`suggested:${m.kapiMart}`}},G={args:{keyboard:!0,defaultSelected:`suggested:${m.kapiMart}`},play:async({canvasElement:e,args:t})=>{let n=w(e),r=()=>e.querySelector(`[data-slot="digest-item"][aria-selected="true"]`);await b(r()).toHaveAttribute(`data-id`,m.kapiMart),await S.keyboard(`a`),await b(t.onKeep).toHaveBeenCalledWith(b.objectContaining({id:m.kapiMart}),void 0),await C(()=>b(r()).toHaveAttribute(`data-id`,m.cart)),await S.keyboard(`k`),await b(r()).toHaveAttribute(`data-id`,m.kapiMart),await b(n.getByRole(`heading`,{level:2})).toHaveTextContent(`Write KapiMart`)}},K={render:()=>(0,y.jsx)(c,{rule:s(`fernwell`,v()),to:`workspace`,onClose:x(),onConfirm:x(),preview:{to:`workspace`,from:{level:`project`,describe:`project product=studio`},scope:{level:`workspace`,describe:`workspace product=studio`},rule:{kind:`term`,term:`business`,replacement:`studio`},projects:[{project_key:`fernwell-site`,project_name:`Fernwell site`,checked_out:!0}],points:[],units:[{project_key:`fernwell-site`,document:`pages/about.md`,unit:`p2`,text:`The business opened its doors in 2019.`,matches:1}],coverage:{examined:[{project_key:`fernwell`,project_name:`Fernwell`,units:48,matched:0},{project_key:`fernwell-site`,project_name:`Fernwell site`,units:21,matched:1}],not_examined:[],truncated:!1}}})},q=[`Sample`,`SampleDark`,`SuggestionSelected`,`SuggestionSelectedDark`,`ConflictSelected`,`ConflictSelectedDark`,`EstablishedSelected`,`EstablishedSelectedDark`,`ChangeFormOpen`,`ChangeFormOpenDark`,`Drift`,`DriftDark`,`ManyItems`,`ManyItemsDark`,`NothingNew`,`Empty`,`EmptyDark`,`ReadOnly`,`Keyboard`,`ApplyMoreWidelyPreview`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{}`,...D.parameters?.docs?.source},description:{story:`The KapiMart sample on first open: one disagreement, selected, and five suggestions.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ ...dark, name: "Sample (dark)" }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:"{\n  args: { defaultSelected: `suggested:${SAMPLE_IDS.kapiMart}` },\n}",...k.parameters?.docs?.source},description:{story:`A suggestion selected: Keep, Change and Drop in the toolbar, the evidence and the facts below.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Suggestion selected (dark)",
  args: { defaultSelected: \`suggested:\${SAMPLE_IDS.kapiMart}\` },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    digest: CONTEXT_DIGEST,
    defaultSelected: \`conflict:\${CONTEXT_DIGEST.conflicts[0].sides[0].id}\`,
  },
}`,...j.parameters?.docs?.source},description:{story:`A disagreement selected: its two sides beside each other, each with its own Choose this side.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Conflict selected (dark)",
  args: { digest: CONTEXT_DIGEST },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:"{\n  args: { digest: CONTEXT_DIGEST, defaultSelected: `established:${studioRule().id}` },\n}",...N.parameters?.docs?.source},description:{story:`A rule in force selected: Apply more widely and Drop, and how it was established.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Established selected (dark)",
  args: { digest: CONTEXT_DIGEST, defaultSelected: \`established:\${studioRule().id}\` },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: \`suggested:\${SAMPLE_IDS.cart}\` },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Change" }));
    const field = await canvas.findByRole("textbox", { name: "What to write instead" });
    await expect(field).toHaveValue("cart");
  },
}`,...F.parameters?.docs?.source},description:{story:`Change: the field takes the toolbar's place, holding the form the suggestion asks for.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...ChangeFormOpen,
  ...dark,
  name: "Change form open (dark)",
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    digest: onlySection("drift"),
    defaultSelected: \`drift:\${CONTEXT_DIGEST.drift[0].rule.id}\`,
  },
}`,...L.parameters?.docs?.source},description:{story:`Content moving away from a rule in force, with the project's own words back to it.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{ ...Drift, ...dark, name: "Drift (dark)" }`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{ args: { digest: manySuggestions(40) } }`,...z.parameters?.docs?.source},description:{story:`Forty suggestions: each theme takes a sticky header of its own as the list scrolls.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{ ...ManyItems, ...dark, name: "Many items (dark)" }`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{ args: { digest: QUIET_DIGEST } }`,...V.parameters?.docs?.source},description:{story:`Nothing new since the last look: one muted line above the list, and the rules from before under Earlier.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: { digest: EMPTY_DIGEST, since: undefined, onConnectAssistant: fn() },
}`,...H.parameters?.docs?.source},description:{story:`A project nobody has recorded anything about: what would appear here, and Connect an assistant.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{ ...Empty, ...dark, name: "Empty (dark)" }`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    canDecide: false,
    onOpenFile: undefined,
    defaultSelected: \`suggested:\${SAMPLE_IDS.kapiMart}\`,
  },
}`,...W.parameters?.docs?.source},description:{story:`No checkout of the project on this machine: the digest reads, and offers no decisions.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: { keyboard: true, defaultSelected: \`suggested:\${SAMPLE_IDS.kapiMart}\` },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const selected = () =>
      canvasElement.querySelector('[data-slot="digest-item"][aria-selected="true"]');
    await expect(selected()).toHaveAttribute("data-id", SAMPLE_IDS.kapiMart);
    await userEvent.keyboard("a");
    await expect(args.onKeep).toHaveBeenCalledWith(
      expect.objectContaining({ id: SAMPLE_IDS.kapiMart }),
      undefined,
    );
    await waitFor(() => expect(selected()).toHaveAttribute("data-id", SAMPLE_IDS.cart));
    await userEvent.keyboard("k");
    await expect(selected()).toHaveAttribute("data-id", SAMPLE_IDS.kapiMart);
    await expect(canvas.getByRole("heading", { level: 2 })).toHaveTextContent("Write KapiMart");
  },
}`,...G.parameters?.docs?.source},description:{story:`The keyboard session: j moves the selection, a keeps the selected
suggestion and the selection moves on to the next one.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ContextWidenDialog
      rule={widenRuleOfDigestItem("fernwell", studioRule())}
      to="workspace"
      onClose={fn()}
      onConfirm={fn()}
      preview={{
        to: "workspace",
        from: { level: "project", describe: "project product=studio" },
        scope: { level: "workspace", describe: "workspace product=studio" },
        rule: { kind: "term", term: "business", replacement: "studio" },
        projects: [
          { project_key: "fernwell-site", project_name: "Fernwell site", checked_out: true },
        ],
        points: [],
        units: [
          {
            project_key: "fernwell-site",
            document: "pages/about.md",
            unit: "p2",
            text: "The business opened its doors in 2019.",
            matches: 1,
          },
        ],
        coverage: {
          examined: [
            { project_key: "fernwell", project_name: "Fernwell", units: 48, matched: 0 },
            { project_key: "fernwell-site", project_name: "Fernwell site", units: 21, matched: 1 },
          ],
          not_examined: [],
          truncated: false,
        },
      }}
    />
  ),
}`,...K.parameters?.docs?.source},description:{story:`The preview "Apply more widely" opens before the rule answers in every project.`,...K.parameters?.docs?.description}}}})))()}J();export{K as ApplyMoreWidelyPreview,F as ChangeFormOpen,I as ChangeFormOpenDark,j as ConflictSelected,M as ConflictSelectedDark,L as Drift,R as DriftDark,H as Empty,U as EmptyDark,N as EstablishedSelected,P as EstablishedSelectedDark,G as Keyboard,z as ManyItems,B as ManyItemsDark,V as NothingNew,W as ReadOnly,D as Sample,O as SampleDark,k as SuggestionSelected,A as SuggestionSelectedDark,q as __namedExportsOrder,T as default};