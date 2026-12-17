import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{a as i,c as a,l as o,o as s,s as c,t as l}from"./screens-Bf27Dc_O.js";import{S as u,_ as d,a as f,c as p,d as m,f as h,l as g,n as _,o as v,r as y,s as b,t as x,u as S}from"./fixtures-BbnvNEC7.js";var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{n(),c(),o(),i(),x(),C=r(),t(),{expect:w,fn:T,userEvent:E,within:D}=__STORYBOOK_MODULE_TEST__,O={parameters:{docs:{description:{component:`Decide: each suggestion waiting for a person as one question. The list on
the left holds one row per suggestion; the pane on the right asks the
question \`kapi rules\` asks, with the evidence as its options, what keeping
the picked one does, and Keep, Not a rule and Later.`}}},title:`Project screens/Rules`,component:s,tags:[`autodocs`],args:{view:p,keyboard:!1,onAnswer:T(async()=>void 0),navigate:T()},decorators:[e=>(0,C.jsx)(`div`,{className:`h-[560px] overflow-hidden rounded-lg border border-border bg-background`,children:(0,C.jsx)(e,{})})]},k={globals:{theme:`dark`}},A={},j={...k,name:`Many questions (dark)`},M={args:{view:m},play:async({canvasElement:e})=>{let t=D(e);await w(t.getByText(`Which spelling should the project use?`)).toBeInTheDocument();let n=t.getAllByRole(`radio`);await w(n).toHaveLength(3),await E.click(n[1]),await w(e.querySelector(`[data-slot='decide-consequence']`)).toHaveTextContent(`If you keep "Quick cast"`)}},N={...k,name:`Name with forms (dark)`,args:{view:m}},P={args:{view:h},play:async({canvasElement:e})=>{let t=D(e);await w(t.getByText(`Keep this as a rule?`)).toBeInTheDocument(),await w(t.queryAllByRole(`radio`)).toHaveLength(0)}},F={...k,name:`Yes-or-no rule (dark)`,args:{view:h}},I={args:{view:p,defaultSelected:`conflict:${v.store}`}},L={args:{view:g},play:async({canvasElement:e,args:t})=>{let n=D(e);await w(n.getByText(`Nothing to decide.`)).toBeInTheDocument(),await E.click(n.getByRole(`button`,{name:`Open the Overview`})),await w(t.navigate).toHaveBeenCalledWith({kind:`overview`})}},R={...k,name:`Nothing to decide (dark)`,args:{view:g}},z={args:{view:S}},B={args:{view:f,members:b,onAssign:T(async()=>void 0),defaultSelected:`suggested:${v.business}`},play:async({canvasElement:e})=>{let t=D(e);await w(t.getByRole(`combobox`,{name:`Assigned to`})).toHaveTextContent(`Mira Holt`),await E.click(t.getByRole(`button`,{name:/Assigned to me/})),await w(e.querySelectorAll(`[data-slot='decide-item']`)).toHaveLength(1)}},V={...k,name:`Assigned (dark)`,args:{...B.args}},H={args:{...B.args,defaultSelected:void 0,defaultAssignedToMe:!0}},U={overviewSummary:async()=>u,readerFile:async()=>d,decideView:async()=>p},W={render:()=>(0,C.jsx)(l,{port:U,keyboard:!1,navigate:T(),canNavigate:()=>!1})},G={render:()=>(0,C.jsx)(`div`,{className:`p-6`,children:(0,C.jsx)(a,{rules:_})})},K={...k,name:`Kept by (dark)`,render:G.render},q={render:()=>(0,C.jsx)(`div`,{className:`p-6`,children:(0,C.jsx)(a,{rules:[]})})},J={render:()=>(0,C.jsx)(`div`,{className:`p-6`,children:(0,C.jsx)(a,{rules:y})})},Y={...k,name:`Kept by, grouped (dark)`,render:J.render},X=[`ManyQuestions`,`ManyQuestionsDark`,`NameWithForms`,`NameWithFormsDark`,`YesOrNoRule`,`YesOrNoRuleDark`,`Disagreement`,`NothingToDecide`,`NothingToDecideDark`,`LongContent`,`Assigned`,`AssignedDark`,`AssignedToMe`,`ReadOnly`,`KeptBy`,`KeptByDark`,`KeptByEmpty`,`KeptByGrouped`,`KeptByGroupedDark`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{}`,...A.parameters?.docs?.source},description:{story:`KapiMart with four questions: a disagreement, a name, a word and a note.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ ...dark, name: "Many questions (dark)" }`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source},description:{story:`A name with its forms: which one do your files use, the most used first, and Other….`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Name with forms (dark)",
  args: { view: NAME_VIEW },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: { view: WORD_VIEW },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Keep this as a rule?")).toBeInTheDocument();
    await expect(canvas.queryAllByRole("radio")).toHaveLength(0);
  },
}`,...P.parameters?.docs?.source},description:{story:`A yes-or-no rule: keep this as a rule, and what keeping it does.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Yes-or-no rule (dark)",
  args: { view: WORD_VIEW },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:"{\n  args: { view: DECIDE_VIEW, defaultSelected: `conflict:${DECIDE_IDS.store}` },\n}",...I.parameters?.docs?.source},description:{story:`Two assistants disagree: each side with its own uses and what keeping it does.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: { view: EMPTY_DECIDE_VIEW },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Nothing to decide.")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Open the Overview" }));
    await expect(args.navigate).toHaveBeenCalledWith({ kind: "overview" });
  },
}`,...L.parameters?.docs?.source},description:{story:`Nothing waits: the rules count and the way back to the Map.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Nothing to decide (dark)",
  args: { view: EMPTY_DECIDE_VIEW },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{ args: { view: LONG_VIEW } }`,...z.parameters?.docs?.source},description:{story:`Forms, a quote and a path that run long.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:`A host that assigns questions: who holds each, the picker, and Assigned to me.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Assigned (dark)",
  args: { ...Assigned.args },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: { ...Assigned.args, defaultSelected: undefined, defaultAssignedToMe: true },
}`,...H.parameters?.docs?.source},description:{story:`Opened on the questions assigned to the reader.`,...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DecideScreen port={READ_ONLY} keyboard={false} navigate={fn()} canNavigate={() => false} />
  ),
}`,...W.parameters?.docs?.source},description:{story:`A read-only preview: each question and its evidence, and no Keep, Not a rule or Later.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="p-6">
      <KeptRulesView rules={KEPT_RULES} />
    </div>
  ),
}`,...G.parameters?.docs?.source},description:{story:`Kept by: each rule in force with who kept it, the day and where it holds.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Kept by (dark)",
  render: KeptBy.render,
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="p-6">
      <KeptRulesView rules={[]} />
    </div>
  ),
}`,...q.parameters?.docs?.source},description:{story:`Kept by with nothing kept.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="p-6">
      <KeptRulesView rules={MANY_KEPT_RULES} />
    </div>
  ),
}`,...J.parameters?.docs?.source},description:{story:`Kept by with more rules than fit one list: a heading per kind, each the newest first.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Kept by, grouped (dark)",
  render: KeptByGrouped.render,
}`,...Y.parameters?.docs?.source}}}})))()}Z();export{B as Assigned,V as AssignedDark,H as AssignedToMe,I as Disagreement,G as KeptBy,K as KeptByDark,q as KeptByEmpty,J as KeptByGrouped,Y as KeptByGroupedDark,z as LongContent,A as ManyQuestions,j as ManyQuestionsDark,M as NameWithForms,N as NameWithFormsDark,L as NothingToDecide,R as NothingToDecideDark,W as ReadOnly,P as YesOrNoRule,F as YesOrNoRuleDark,X as __namedExportsOrder,O as default};