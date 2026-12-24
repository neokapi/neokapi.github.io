import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as ee}from"./jsx-runtime-tLXMZmm6.js";import{a as r,c as te,l as ne,s as i,t as re,u as ie}from"./screens-Dclkc6Oo.js";import{A as a,E as o,S as s,a as c,c as l,d as u,f as d,g as f,h as p,l as m,m as h,n as g,o as _,p as v,r as ae,s as oe,t as se,u as ce}from"./fixtures-kaDkB5Hv.js";var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),ie(),te(),r(),se(),y=ee(),t(),{expect:b,fn:x,userEvent:S,within:C}=__STORYBOOK_MODULE_TEST__,w={parameters:{docs:{description:{component:`Decide: each suggestion waiting for a person as one question. The list on
the left holds one row per suggestion; the pane on the right asks the
question \`kapi rules\` asks, with the evidence as its options, what keeping
the picked one does, Keep, Not a rule and Later, and each text a check then
reports, read in its document.`}}},title:`Project screens/Rules`,component:ne,tags:[`autodocs`],args:{view:l,passage:o,keyboard:!1,onAnswer:x(async()=>void 0),navigate:x()},decorators:[e=>y.jsx(`div`,{className:`h-[760px] overflow-hidden rounded-lg border border-border bg-background`,children:y.jsx(e,{})})]},T={globals:{theme:`dark`}},E={},D={...T,name:`Many questions (dark)`},O={args:{view:u},play:async({canvasElement:e})=>{let t=C(e);await b(t.getByText(`Which spelling should the project use?`)).toBeInTheDocument();let n=t.getAllByRole(`radio`);await b(n).toHaveLength(3),await S.click(n[1]),await b(e.querySelector(`[data-slot='decide-consequence']`)).toHaveTextContent(`If you keep "Quick cast"`),await b(t.getByText(`1 of the first 10, 13 in all`)).toBeInTheDocument(),await b(await t.findByText(/puts your products beside your stream/)).toBeInTheDocument()}},k={...T,name:`Name with forms (dark)`,args:{view:u}},A={args:{view:f},play:async({canvasElement:e})=>{let t=C(e);await b(t.getByText(`Keep this as a rule?`)).toBeInTheDocument(),await b(t.queryAllByRole(`radio`)).toHaveLength(0)}},j={...T,name:`Yes-or-no rule (dark)`,args:{view:f}},M={args:{view:l,defaultSelected:`suggested:${_.tone}`}},N={args:{view:p},play:async({canvasElement:e})=>{let t=C(e);await b(t.getByRole(`button`,{name:/^Accept/})).toBeEnabled(),await b(t.getByRole(`button`,{name:/^Leave it as it is/})).toBeEnabled()}},P={...T,name:`Voice edit (dark)`,args:{view:p}},F={args:{view:h}},I={args:{view:v}},L={args:{view:l,defaultSelected:`conflict:${_.store}`}},R={args:{view:m},play:async({canvasElement:e,args:t})=>{let n=C(e);await b(n.getByText(`Nothing to decide.`)).toBeInTheDocument(),await S.click(n.getByRole(`button`,{name:`Open the Overview`})),await b(t.navigate).toHaveBeenCalledWith({kind:`overview`})}},z={...T,name:`Nothing to decide (dark)`,args:{view:m}},B={args:{view:ce}},V={args:{view:d},play:async({canvasElement:e})=>{let t=C(e);await b(t.getByText(`Proposed by`)).toBeInTheDocument(),await b(t.getByText(`Mira Holt`)).toBeInTheDocument()}},H={args:{view:c,members:oe,onAssign:x(async()=>void 0),defaultSelected:`suggested:${_.business}`},play:async({canvasElement:e})=>{let t=C(e);await b(t.getByRole(`combobox`,{name:`Assigned to`})).toHaveTextContent(`Mira Holt`),await S.click(t.getByRole(`button`,{name:/Assigned to me/})),await b(e.querySelectorAll(`[data-slot='decide-item']`)).toHaveLength(1)}},U={...T,name:`Assigned (dark)`,args:{...H.args}},W={args:{...H.args,defaultSelected:void 0,defaultAssignedToMe:!0}},G={overviewSummary:async()=>a,readerFile:async()=>s,decideView:async()=>l,passage:o},K={render:()=>y.jsx(re,{port:G,keyboard:!1,navigate:x(),canNavigate:()=>!1})},q={render:()=>y.jsx(`div`,{className:`p-6`,children:y.jsx(i,{rules:g})})},J={...T,name:`Kept by (dark)`,render:q.render},Y={render:()=>y.jsx(`div`,{className:`p-6`,children:y.jsx(i,{rules:[]})})},X={render:()=>y.jsx(`div`,{className:`p-6`,children:y.jsx(i,{rules:ae})})},Z={...T,name:`Kept by, grouped (dark)`,render:X.render},Q=[`ManyQuestions`,`ManyQuestionsDark`,`NameWithForms`,`NameWithFormsDark`,`YesOrNoRule`,`YesOrNoRuleDark`,`Note`,`VoiceEdit`,`VoiceEditDark`,`VoiceEditRefused`,`PlaceNotKnown`,`Disagreement`,`NothingToDecide`,`NothingToDecideDark`,`LongContent`,`Proposed`,`Assigned`,`AssignedDark`,`AssignedToMe`,`ReadOnly`,`KeptBy`,`KeptByDark`,`KeptByEmpty`,`KeptByGrouped`,`KeptByGroupedDark`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source},description:{story:`KapiMart with four questions: a disagreement, a name, a word and a note.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ ...dark, name: "Many questions (dark)" }`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { view: NAME_VIEW },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Which spelling should the project use?")).toBeInTheDocument();
    const options = canvas.getAllByRole("radio");
    await expect(options).toHaveLength(3);
    await userEvent.click(options[1]);
    await expect(canvasElement.querySelector("[data-slot='decide-consequence']")).toHaveTextContent(
      'If you keep "Quick cast"',
    );
    // The first text the picked form would change is read where it stands.
    await expect(canvas.getByText("1 of the first 10, 13 in all")).toBeInTheDocument();
    await expect(
      await canvas.findByText(/puts your products beside your stream/),
    ).toBeInTheDocument();
  },
}`,...O.parameters?.docs?.source},description:{story:`A name with its forms: which one do your files use, the most used first, and Other….`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Name with forms (dark)",
  args: { view: NAME_VIEW },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { view: WORD_VIEW },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Keep this as a rule?")).toBeInTheDocument();
    await expect(canvas.queryAllByRole("radio")).toHaveLength(0);
  },
}`,...A.parameters?.docs?.source},description:{story:`A yes-or-no rule: keep this as a rule, and what keeping it does.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Yes-or-no rule (dark)",
  args: { view: WORD_VIEW },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:"{\n  args: { view: DECIDE_VIEW, defaultSelected: `suggested:${DECIDE_IDS.tone}` },\n}",...M.parameters?.docs?.source},description:{story:`A note, which no check reads: the text it was written about.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: { view: VOICE_VIEW },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: /^Accept/ })).toBeEnabled();
    await expect(canvas.getByRole("button", { name: /^Leave it as it is/ })).toBeEnabled();
  },
}`,...N.parameters?.docs?.source},description:{story:`An edit of a voice: each field as the voice reads now and as the change leaves it.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Voice edit (dark)",
  args: { view: VOICE_VIEW },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{ args: { view: VOICE_REFUSED_VIEW } }`,...F.parameters?.docs?.source},description:{story:`An edit of a voice nobody can accept, with why.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{ args: { view: SEVERAL_VIEW } }`,...I.parameters?.docs?.source},description:{story:`The document says the sentence more than once, so no place is shown.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:"{\n  args: { view: DECIDE_VIEW, defaultSelected: `conflict:${DECIDE_IDS.store}` },\n}",...L.parameters?.docs?.source},description:{story:`Two assistants disagree: each side with its own uses and what keeping it does.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: { view: EMPTY_DECIDE_VIEW },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Nothing to decide.")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Open the Overview" }));
    await expect(args.navigate).toHaveBeenCalledWith({ kind: "overview" });
  },
}`,...R.parameters?.docs?.source},description:{story:`Nothing waits: the rules count and the way back to the Map.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Nothing to decide (dark)",
  args: { view: EMPTY_DECIDE_VIEW },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{ args: { view: LONG_VIEW } }`,...B.parameters?.docs?.source},description:{story:`Forms, a quote and a path that run long.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: { view: PROPOSED_VIEW },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Proposed by")).toBeInTheDocument();
    await expect(canvas.getByText("Mira Holt")).toBeInTheDocument();
  },
}`,...V.parameters?.docs?.source},description:{story:`Rules teammates already kept, whose keeps wait for approval.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    view: ASSIGNED_VIEW,
    members: DECIDE_MEMBERS,
    onAssign: fn(async () => undefined),
    defaultSelected: \`suggested:\${DECIDE_IDS.business}\`,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("combobox", { name: "Assigned to" })).toHaveTextContent(
      "Mira Holt",
    );
    await userEvent.click(canvas.getByRole("button", { name: /Assigned to me/ }));
    await expect(canvasElement.querySelectorAll("[data-slot='decide-item']")).toHaveLength(1);
  },
}`,...H.parameters?.docs?.source},description:{story:`A host that assigns questions: who holds each, the picker, and Assigned to me.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Assigned (dark)",
  args: { ...Assigned.args },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: { ...Assigned.args, defaultSelected: undefined, defaultAssignedToMe: true },
}`,...W.parameters?.docs?.source},description:{story:`Opened on the questions assigned to the reader.`,...W.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DecideScreen port={READ_ONLY} keyboard={false} navigate={fn()} canNavigate={() => false} />
  ),
}`,...K.parameters?.docs?.source},description:{story:`A read-only preview: each question and its evidence, and no Keep, Not a rule or Later.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="p-6">
      <KeptRulesView rules={KEPT_RULES} />
    </div>
  ),
}`,...q.parameters?.docs?.source},description:{story:`Kept by: each rule in force with who kept it, the day and where it holds.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Kept by (dark)",
  render: KeptBy.render,
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="p-6">
      <KeptRulesView rules={[]} />
    </div>
  ),
}`,...Y.parameters?.docs?.source},description:{story:`Kept by with nothing kept.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="p-6">
      <KeptRulesView rules={MANY_KEPT_RULES} />
    </div>
  ),
}`,...X.parameters?.docs?.source},description:{story:`Kept by with more rules than fit one list: a heading per kind, each the newest first.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Kept by, grouped (dark)",
  render: KeptByGrouped.render,
}`,...Z.parameters?.docs?.source}}}})))()}$();export{H as Assigned,U as AssignedDark,W as AssignedToMe,L as Disagreement,q as KeptBy,J as KeptByDark,Y as KeptByEmpty,X as KeptByGrouped,Z as KeptByGroupedDark,B as LongContent,E as ManyQuestions,D as ManyQuestionsDark,O as NameWithForms,k as NameWithFormsDark,M as Note,R as NothingToDecide,z as NothingToDecideDark,I as PlaceNotKnown,V as Proposed,K as ReadOnly,N as VoiceEdit,P as VoiceEditDark,F as VoiceEditRefused,A as YesOrNoRule,j as YesOrNoRuleDark,Q as __namedExportsOrder,w as default};