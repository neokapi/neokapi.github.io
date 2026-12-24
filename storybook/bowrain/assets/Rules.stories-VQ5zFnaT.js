import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as ee}from"./jsx-runtime-tLXMZmm6.js";import{a as te,c as r,l as i,s as a,t as o,u as s}from"./screens-DMWJ8rqA.js";import{O as c,a as l,b as u,c as d,d as f,f as p,l as m,m as h,n as g,o as _,p as v,r as y,s as b,t as ne,u as re,w as x}from"./fixtures-Dbi68jqq.js";var S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),s(),r(),te(),ne(),S=ee(),t(),{expect:C,fn:w,userEvent:T,within:E}=__STORYBOOK_MODULE_TEST__,D={parameters:{docs:{description:{component:`Decide: each suggestion waiting for a person as one question. The list on
the left holds one row per suggestion; the pane on the right asks the
question \`kapi rules\` asks, with the evidence as its options, what keeping
the picked one does, Keep, Not a rule and Later, and each text a check then
reports, read in its document.`}}},title:`Project screens/Rules`,component:i,tags:[`autodocs`],args:{view:d,passage:x,keyboard:!1,onAnswer:w(async()=>void 0),navigate:w()},decorators:[e=>S.jsx(`div`,{className:`h-[760px] overflow-hidden rounded-lg border border-border bg-background`,children:S.jsx(e,{})})]},O={globals:{theme:`dark`}},k={},A={...O,name:`Many questions (dark)`},j={args:{view:f},play:async({canvasElement:e})=>{let t=E(e);await C(t.getByText(`Which spelling should the project use?`)).toBeInTheDocument();let n=t.getAllByRole(`radio`);await C(n).toHaveLength(3),await T.click(n[1]),await C(e.querySelector(`[data-slot='decide-consequence']`)).toHaveTextContent(`If you keep "Quick cast"`),await C(t.getByText(`1 of the first 10, 13 in all`)).toBeInTheDocument(),await C(await t.findByText(/puts your products beside your stream/)).toBeInTheDocument()}},M={...O,name:`Name with forms (dark)`,args:{view:f}},N={args:{view:h},play:async({canvasElement:e})=>{let t=E(e);await C(t.getByText(`Keep this as a rule?`)).toBeInTheDocument(),await C(t.queryAllByRole(`radio`)).toHaveLength(0)}},P={...O,name:`Yes-or-no rule (dark)`,args:{view:h}},F={args:{view:d,defaultSelected:`suggested:${_.tone}`}},I={args:{view:v}},L={args:{view:d,defaultSelected:`conflict:${_.store}`}},R={args:{view:m},play:async({canvasElement:e,args:t})=>{let n=E(e);await C(n.getByText(`Nothing to decide.`)).toBeInTheDocument(),await T.click(n.getByRole(`button`,{name:`Open the Overview`})),await C(t.navigate).toHaveBeenCalledWith({kind:`overview`})}},z={...O,name:`Nothing to decide (dark)`,args:{view:m}},B={args:{view:re}},V={args:{view:p},play:async({canvasElement:e})=>{let t=E(e);await C(t.getByText(`Proposed by`)).toBeInTheDocument(),await C(t.getByText(`Mira Holt`)).toBeInTheDocument()}},H={args:{view:l,members:b,onAssign:w(async()=>void 0),defaultSelected:`suggested:${_.business}`},play:async({canvasElement:e})=>{let t=E(e);await C(t.getByRole(`combobox`,{name:`Assigned to`})).toHaveTextContent(`Mira Holt`),await T.click(t.getByRole(`button`,{name:/Assigned to me/})),await C(e.querySelectorAll(`[data-slot='decide-item']`)).toHaveLength(1)}},U={...O,name:`Assigned (dark)`,args:{...H.args}},W={args:{...H.args,defaultSelected:void 0,defaultAssignedToMe:!0}},G={overviewSummary:async()=>c,readerFile:async()=>u,decideView:async()=>d,passage:x},K={render:()=>S.jsx(o,{port:G,keyboard:!1,navigate:w(),canNavigate:()=>!1})},q={render:()=>S.jsx(`div`,{className:`p-6`,children:S.jsx(a,{rules:g})})},J={...O,name:`Kept by (dark)`,render:q.render},Y={render:()=>S.jsx(`div`,{className:`p-6`,children:S.jsx(a,{rules:[]})})},X={render:()=>S.jsx(`div`,{className:`p-6`,children:S.jsx(a,{rules:y})})},Z={...O,name:`Kept by, grouped (dark)`,render:X.render},Q=[`ManyQuestions`,`ManyQuestionsDark`,`NameWithForms`,`NameWithFormsDark`,`YesOrNoRule`,`YesOrNoRuleDark`,`Note`,`PlaceNotKnown`,`Disagreement`,`NothingToDecide`,`NothingToDecideDark`,`LongContent`,`Proposed`,`Assigned`,`AssignedDark`,`AssignedToMe`,`ReadOnly`,`KeptBy`,`KeptByDark`,`KeptByEmpty`,`KeptByGrouped`,`KeptByGroupedDark`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{}`,...k.parameters?.docs?.source},description:{story:`KapiMart with four questions: a disagreement, a name, a word and a note.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ ...dark, name: "Many questions (dark)" }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source},description:{story:`A name with its forms: which one do your files use, the most used first, and Other….`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Name with forms (dark)",
  args: { view: NAME_VIEW },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: { view: WORD_VIEW },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Keep this as a rule?")).toBeInTheDocument();
    await expect(canvas.queryAllByRole("radio")).toHaveLength(0);
  },
}`,...N.parameters?.docs?.source},description:{story:`A yes-or-no rule: keep this as a rule, and what keeping it does.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Yes-or-no rule (dark)",
  args: { view: WORD_VIEW },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:"{\n  args: { view: DECIDE_VIEW, defaultSelected: `suggested:${DECIDE_IDS.tone}` },\n}",...F.parameters?.docs?.source},description:{story:`A note, which no check reads: the text it was written about.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{ args: { view: SEVERAL_VIEW } }`,...I.parameters?.docs?.source},description:{story:`The document says the sentence more than once, so no place is shown.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:"{\n  args: { view: DECIDE_VIEW, defaultSelected: `conflict:${DECIDE_IDS.store}` },\n}",...L.parameters?.docs?.source},description:{story:`Two assistants disagree: each side with its own uses and what keeping it does.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{H as Assigned,U as AssignedDark,W as AssignedToMe,L as Disagreement,q as KeptBy,J as KeptByDark,Y as KeptByEmpty,X as KeptByGrouped,Z as KeptByGroupedDark,B as LongContent,k as ManyQuestions,A as ManyQuestionsDark,j as NameWithForms,M as NameWithFormsDark,F as Note,R as NothingToDecide,z as NothingToDecideDark,I as PlaceNotKnown,V as Proposed,K as ReadOnly,N as YesOrNoRule,P as YesOrNoRuleDark,Q as __namedExportsOrder,D as default};