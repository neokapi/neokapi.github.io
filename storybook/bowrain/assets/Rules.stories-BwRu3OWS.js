import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{a as i,c as a,i as o,o as s,s as c,t as l}from"./screens-DOfwtUdj.js";import{C as u,a as d,c as f,d as p,f as m,l as h,n as g,o as _,p as v,r as y,s as b,t as x,u as S,v as C}from"./fixtures-zQMp_B2b.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),s(),a(),o(),x(),w=r(),t(),{expect:T,fn:E,userEvent:D,within:O}=__STORYBOOK_MODULE_TEST__,k={parameters:{docs:{description:{component:`Decide: each suggestion waiting for a person as one question. The list on
the left holds one row per suggestion; the pane on the right asks the
question \`kapi rules\` asks, with the evidence as its options, what keeping
the picked one does, and Keep, Not a rule and Later.`}}},title:`Project screens/Rules`,component:i,tags:[`autodocs`],args:{view:f,keyboard:!1,onAnswer:E(async()=>void 0),navigate:E()},decorators:[e=>w.jsx(`div`,{className:`h-[560px] overflow-hidden rounded-lg border border-border bg-background`,children:w.jsx(e,{})})]},A={globals:{theme:`dark`}},j={},M={...A,name:`Many questions (dark)`},N={args:{view:p},play:async({canvasElement:e})=>{let t=O(e);await T(t.getByText(`Which spelling should the project use?`)).toBeInTheDocument();let n=t.getAllByRole(`radio`);await T(n).toHaveLength(3),await D.click(n[1]),await T(e.querySelector(`[data-slot='decide-consequence']`)).toHaveTextContent(`If you keep "Quick cast"`)}},P={...A,name:`Name with forms (dark)`,args:{view:p}},F={args:{view:v},play:async({canvasElement:e})=>{let t=O(e);await T(t.getByText(`Keep this as a rule?`)).toBeInTheDocument(),await T(t.queryAllByRole(`radio`)).toHaveLength(0)}},I={...A,name:`Yes-or-no rule (dark)`,args:{view:v}},L={args:{view:f,defaultSelected:`conflict:${_.store}`}},R={args:{view:h},play:async({canvasElement:e,args:t})=>{let n=O(e);await T(n.getByText(`Nothing to decide.`)).toBeInTheDocument(),await D.click(n.getByRole(`button`,{name:`Open the Overview`})),await T(t.navigate).toHaveBeenCalledWith({kind:`overview`})}},z={...A,name:`Nothing to decide (dark)`,args:{view:h}},B={args:{view:S}},V={args:{view:m},play:async({canvasElement:e})=>{let t=O(e);await T(t.getByText(`Proposed by`)).toBeInTheDocument(),await T(t.getByText(`Mira Holt`)).toBeInTheDocument()}},H={args:{view:d,members:b,onAssign:E(async()=>void 0),defaultSelected:`suggested:${_.business}`},play:async({canvasElement:e})=>{let t=O(e);await T(t.getByRole(`combobox`,{name:`Assigned to`})).toHaveTextContent(`Mira Holt`),await D.click(t.getByRole(`button`,{name:/Assigned to me/})),await T(e.querySelectorAll(`[data-slot='decide-item']`)).toHaveLength(1)}},U={...A,name:`Assigned (dark)`,args:{...H.args}},W={args:{...H.args,defaultSelected:void 0,defaultAssignedToMe:!0}},G={overviewSummary:async()=>u,readerFile:async()=>C,decideView:async()=>f},K={render:()=>w.jsx(l,{port:G,keyboard:!1,navigate:E(),canNavigate:()=>!1})},q={render:()=>w.jsx(`div`,{className:`p-6`,children:w.jsx(c,{rules:g})})},J={...A,name:`Kept by (dark)`,render:q.render},Y={render:()=>w.jsx(`div`,{className:`p-6`,children:w.jsx(c,{rules:[]})})},X={render:()=>w.jsx(`div`,{className:`p-6`,children:w.jsx(c,{rules:y})})},Z={...A,name:`Kept by, grouped (dark)`,render:X.render},Q=[`ManyQuestions`,`ManyQuestionsDark`,`NameWithForms`,`NameWithFormsDark`,`YesOrNoRule`,`YesOrNoRuleDark`,`Disagreement`,`NothingToDecide`,`NothingToDecideDark`,`LongContent`,`Proposed`,`Assigned`,`AssignedDark`,`AssignedToMe`,`ReadOnly`,`KeptBy`,`KeptByDark`,`KeptByEmpty`,`KeptByGrouped`,`KeptByGroupedDark`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{}`,...j.parameters?.docs?.source},description:{story:`KapiMart with four questions: a disagreement, a name, a word and a note.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ ...dark, name: "Many questions (dark)" }`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
  },
}`,...N.parameters?.docs?.source},description:{story:`A name with its forms: which one do your files use, the most used first, and Other….`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Name with forms (dark)",
  args: { view: NAME_VIEW },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: { view: WORD_VIEW },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Keep this as a rule?")).toBeInTheDocument();
    await expect(canvas.queryAllByRole("radio")).toHaveLength(0);
  },
}`,...F.parameters?.docs?.source},description:{story:`A yes-or-no rule: keep this as a rule, and what keeping it does.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Yes-or-no rule (dark)",
  args: { view: WORD_VIEW },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:"{\n  args: { view: DECIDE_VIEW, defaultSelected: `conflict:${DECIDE_IDS.store}` },\n}",...L.parameters?.docs?.source},description:{story:`Two assistants disagree: each side with its own uses and what keeping it does.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{H as Assigned,U as AssignedDark,W as AssignedToMe,L as Disagreement,q as KeptBy,J as KeptByDark,Y as KeptByEmpty,X as KeptByGrouped,Z as KeptByGroupedDark,B as LongContent,j as ManyQuestions,M as ManyQuestionsDark,N as NameWithForms,P as NameWithFormsDark,R as NothingToDecide,z as NothingToDecideDark,V as Proposed,K as ReadOnly,F as YesOrNoRule,I as YesOrNoRuleDark,Q as __namedExportsOrder,k as default};