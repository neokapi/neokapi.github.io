import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BJFAgf8r.js";import{t as ee}from"./jsx-runtime-tLXMZmm6.js";import{c as r,d as te,l as ne,o as re,t as ie,u as ae}from"./screens-CwAQCpBO.js";import{C as oe,N as i,S as a,T as o,_ as se,b as ce,c as le,d as ue,f as s,g as c,h as l,k as de,l as et,m as u,p as tt,t as nt,v as d,w as f,x as rt}from"./fixtures-C0vRfMz1.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),te(),ne(),re(),nt(),p=ee(),t(),{expect:m,fn:h,userEvent:g,within:_}=__STORYBOOK_MODULE_TEST__,v={parameters:{docs:{description:{component:`Decide: each suggestion waiting for a person as one question. The list on
the left holds one row per suggestion; the pane on the right asks the
question \`kapi rules\` asks, with the evidence as its options, what keeping
the picked one does, Keep, Not a rule and Later, and each text a check then
reports, read in its document.`}}},title:`Project screens/Rules`,component:ae,tags:[`autodocs`],args:{view:u,passage:i,keyboard:!1,onAnswer:h(async()=>void 0),navigate:h()},decorators:[e=>p.jsx(`div`,{className:`h-[760px] overflow-hidden rounded-lg border border-border bg-background`,children:p.jsx(e,{})})]},y={globals:{theme:`dark`}},b={},x={...y,name:`Many questions (dark)`},S={args:{view:d},play:async({canvasElement:e})=>{let t=_(e);await m(t.getByText(`Which spelling should the project use?`)).toBeInTheDocument();let n=t.getAllByRole(`radio`);await m(n).toHaveLength(3),await g.click(n[1]),await m(e.querySelector(`[data-slot='decide-consequence']`)).toHaveTextContent(`If you keep "Quick cast"`),await m(t.getByText(`1 of the first 10, 13 in all`)).toBeInTheDocument(),await m(await t.findByText(/puts your products beside your stream/)).toBeInTheDocument()}},C={...y,name:`Name with forms (dark)`,args:{view:d}},w={args:{view:o},play:async({canvasElement:e})=>{let t=_(e);await m(t.getByText(`Keep this as a rule?`)).toBeInTheDocument(),await m(t.queryAllByRole(`radio`)).toHaveLength(0)}},T={...y,name:`Yes-or-no rule (dark)`,args:{view:o}},E={args:{view:c},play:async({canvasElement:e})=>{let t=_(e);await m(t.getByText(`plans → packages`)).toBeInTheDocument(),await g.click(t.getByRole(`button`,{name:`Leave out tiers`})),await m(t.queryByText(`tiers → packages`)).toBeNull(),await g.click(t.getByRole(`button`,{name:`Undo`})),await m(t.getByText(`tiers → packages`)).toBeInTheDocument()}},D={...y,name:`Other forms (dark)`,args:{view:c}},O={args:{view:u,defaultSelected:`suggested:${s.tone}`}},k={args:{view:f},play:async({canvasElement:e})=>{let t=_(e);await m(t.getByRole(`button`,{name:/^Accept/})).toBeEnabled(),await m(t.getByRole(`button`,{name:/^Leave it as it is/})).toBeEnabled()}},A={...y,name:`Voice edit (dark)`,args:{view:f}},j={args:{view:oe}},M={args:{view:rt}},N={args:{view:u,defaultSelected:`conflict:${s.store}`}},P={view:null,status:`reading`},F={args:{view:a,counts:P,defaultSelected:`suggested:${s.quickcast}`}},I={args:{view:a,counts:P,defaultSelected:`conflict:${s.store}`}},L={args:{view:a,counts:{view:null,status:`failed`,again:h()},defaultSelected:`conflict:${s.store}`}},R={args:{view:l},play:async({canvasElement:e,args:t})=>{let n=_(e);await m(n.getByText(`Nothing to decide.`)).toBeInTheDocument(),await g.click(n.getByRole(`button`,{name:`Open the Overview`})),await m(t.navigate).toHaveBeenCalledWith({kind:`overview`})}},z={...y,name:`Nothing to decide (dark)`,args:{view:l}},B={args:{view:se}},V={args:{view:ce},play:async({canvasElement:e})=>{let t=_(e);await m(t.getByText(`Proposed by`)).toBeInTheDocument(),await m(t.getByText(`Mira Holt`)).toBeInTheDocument()}},H={args:{view:ue,members:tt,onAssign:h(async()=>void 0),defaultSelected:`suggested:${s.business}`},play:async({canvasElement:e})=>{let t=_(e);await m(t.getByRole(`combobox`,{name:`Assigned to`})).toHaveTextContent(`Mira Holt`),await g.click(t.getByRole(`button`,{name:/Assigned to me/})),await m(e.querySelectorAll(`[data-slot='decide-item']`)).toHaveLength(1)}},U={...y,name:`Assigned (dark)`,args:{...H.args}},W={args:{...H.args,defaultSelected:void 0,defaultAssignedToMe:!0}},G={readerFile:async()=>de,decideView:async()=>u,passage:i},K={render:()=>p.jsx(ie,{port:G,keyboard:!1,navigate:h(),canNavigate:()=>!1})},q={render:()=>p.jsx(`div`,{className:`p-6`,children:p.jsx(r,{rules:le})})},J={...y,name:`Kept by (dark)`,render:q.render},Y={render:()=>p.jsx(`div`,{className:`p-6`,children:p.jsx(r,{rules:[]})})},X={render:()=>p.jsx(`div`,{className:`p-6`,children:p.jsx(r,{rules:et})})},Z={...y,name:`Kept by, grouped (dark)`,render:X.render},Q=`ManyQuestions.ManyQuestionsDark.NameWithForms.NameWithFormsDark.YesOrNoRule.YesOrNoRuleDark.OtherForms.OtherFormsDark.Note.VoiceEdit.VoiceEditDark.VoiceEditRefused.PlaceNotKnown.Disagreement.Counting.CountingDisagreement.CouldNotCount.NothingToDecide.NothingToDecideDark.LongContent.Proposed.Assigned.AssignedDark.AssignedToMe.ReadOnly.KeptBy.KeptByDark.KeptByEmpty.KeptByGrouped.KeptByGroupedDark`.split(`.`),b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source},description:{story:`KapiMart with four questions: a disagreement, a name, a word and a note.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ ...dark, name: "Many questions (dark)" }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source},description:{story:`A name with its forms: which one do your files use, the most used first, and Other….`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Name with forms (dark)",
  args: { view: NAME_VIEW },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { view: WORD_VIEW },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Keep this as a rule?")).toBeInTheDocument();
    await expect(canvas.queryAllByRole("radio")).toHaveLength(0);
  },
}`,...w.parameters?.docs?.source},description:{story:`A yes-or-no rule: keep this as a rule, and what keeping it does.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Yes-or-no rule (dark)",
  args: { view: WORD_VIEW },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: { view: FORMS_VIEW },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("plans → packages")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Leave out tiers" }));
    await expect(canvas.queryByText("tiers → packages")).toBeNull();
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await expect(canvas.getByText("tiers → packages")).toBeInTheDocument();
  },
}`,...E.parameters?.docs?.source},description:{story:`The other forms of the words a rule avoids. A keep adds the ones that are shown.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Other forms (dark)",
  args: { view: FORMS_VIEW },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:"{\n  args: { view: DECIDE_VIEW, defaultSelected: `suggested:${DECIDE_IDS.tone}` },\n}",...O.parameters?.docs?.source},description:{story:`A note, which no check reads: the text it was written about.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { view: VOICE_VIEW },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("button", { name: /^Accept/ })).toBeEnabled();
    await expect(canvas.getByRole("button", { name: /^Leave it as it is/ })).toBeEnabled();
  },
}`,...k.parameters?.docs?.source},description:{story:`An edit of a voice: each field as the voice reads now and as the change leaves it.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Voice edit (dark)",
  args: { view: VOICE_VIEW },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{ args: { view: VOICE_REFUSED_VIEW } }`,...j.parameters?.docs?.source},description:{story:`An edit of a voice nobody can accept, with why.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{ args: { view: SEVERAL_VIEW } }`,...M.parameters?.docs?.source},description:{story:`The document says the sentence more than once, so no place is shown.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:"{\n  args: { view: DECIDE_VIEW, defaultSelected: `conflict:${DECIDE_IDS.store}` },\n}",...N.parameters?.docs?.source},description:{story:`Two assistants disagree: each side with its own uses and what keeping it does.`,...N.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    view: UNCOUNTED_VIEW,
    counts: COUNTING,
    defaultSelected: \`suggested:\${DECIDE_IDS.quickcast}\`,
  },
}`,...F.parameters?.docs?.source},description:{story:`The question and its document are there while the texts it changes are counted.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    view: UNCOUNTED_VIEW,
    counts: COUNTING,
    defaultSelected: \`conflict:\${DECIDE_IDS.store}\`,
  },
}`,...I.parameters?.docs?.source},description:{story:`While it is counted, a disagreement is kept once a side is picked.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    view: UNCOUNTED_VIEW,
    counts: { view: null, status: "failed", again: fn() },
    defaultSelected: \`conflict:\${DECIDE_IDS.store}\`,
  },
}`,...L.parameters?.docs?.source},description:{story:`The count did not come. The question can be decided without it.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: { view: EMPTY_DECIDE_VIEW },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Nothing to decide.")).toBeInTheDocument();
    await userEvent.click(canvas.getByRole("button", { name: "Open the Overview" }));
    await expect(args.navigate).toHaveBeenCalledWith({ kind: "overview" });
  },
}`,...R.parameters?.docs?.source},description:{story:`Nothing waits: the rules count and the way back to the Overview.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{H as Assigned,U as AssignedDark,W as AssignedToMe,L as CouldNotCount,F as Counting,I as CountingDisagreement,N as Disagreement,q as KeptBy,J as KeptByDark,Y as KeptByEmpty,X as KeptByGrouped,Z as KeptByGroupedDark,B as LongContent,b as ManyQuestions,x as ManyQuestionsDark,S as NameWithForms,C as NameWithFormsDark,O as Note,R as NothingToDecide,z as NothingToDecideDark,E as OtherForms,D as OtherFormsDark,M as PlaceNotKnown,V as Proposed,K as ReadOnly,k as VoiceEdit,A as VoiceEditDark,j as VoiceEditRefused,w as YesOrNoRule,T as YesOrNoRuleDark,Q as __namedExportsOrder,v as default};