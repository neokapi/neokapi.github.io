import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./react-D_lY8FQD.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{t as a}from"./src-8HFn3jEX.js";import{r as o,t as s}from"./runtime-DV-aikmF.js";import{o as c,t as l}from"./passage-DLHVbYbo.js";import{a as u,n as d,r as f,t as p}from"./ReviewView-lEVCbk30.js";import{t as m}from"./button-DbB3gZmL.js";import{o as h}from"./list-detail-BbSjf6LV.js";import{n as ee,r as te}from"./DecisionBar-Bfg9X2mw.js";import{a as ne,i as re}from"./screens-CxoUMzFz.js";import{D as ie,I as g,M as _,_ as v,a as y,i as b,j as x,n as S,p as C,r as w,t as T}from"./fixtures-C-EK4Ucn.js";function E({entries:e,selected:t,filter:n,...r}){let[i,a]=O.useState(n),o=(e??[]).filter(e=>(!i.kind||e.kind===i.kind)&&(!i.locale||e.locale===i.locale)&&(!i.assigned||e.assignee?.me)),[s,c]=O.useState(t),l=o.find(e=>u(e)===s)??o[0];return k.jsx(p,{...r,entries:e&&o,filter:i,onFilter:a,onShowAll:()=>a({}),selected:l?u(l):null,onSelect:c,detail:l&&k.jsx(D,{entry:l})})}function D({entry:e}){return e.kind===`suggestion`?k.jsx(re,{port:F,id:e.id,onAnswered:j(),gone:k.jsx(`p`,{className:`p-6`,children:s(`2hqa4eFSBbI`,`It no longer waits.`)}),keyboard:!1}):k.jsx(h,{toolbar:k.jsx(ee,{title:k.jsx(`span`,{translate:`no`,children:e.line}),keyboard:!1,actions:[{id:`reject`,label:`Reject`,role:`refuse`,shortcut:`r`,onAct:j()},{id:`approve`,label:`Approve`,role:`confirm`,shortcut:`a`,onAct:j()}]}),children:k.jsx(c,{at:I,read:x})})}var O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),o(),O=r(),a(),l(),te(),d(),f(),ne(),T(),k=i(),t(),{expect:A,fn:j,userEvent:M,within:N}=__STORYBOOK_MODULE_TEST__,P=Array.from({length:31},(e,t)=>({...v,id:`0nk${t}`,short:`0nk${t}`,sentence:`Terminology from the shared workspace: ${61+t} concepts in the project's terms store`,label:`Terminology from the shared workspace: ${61+t} concepts in the project's terms store`,seen:void 0,seen_at:void 0,recorded_by:{kind:`tool`,name:`kapi`},times:t+1,last_at:`2026-11-15T09:12:00Z`})),F={overviewSummary:async()=>g,readerFile:async()=>ie,decideView:async()=>({...C,decisions:[...C.decisions,...P]}),decide:async()=>({answer:`keep`,kept:1,dropped:0,later:0}),passage:x},[I]=_(`shop`).places,L={parameters:{docs:{description:{component:`Review: everything that waits for a person's decision, in one list. The kinds
are filters over it, and the pane beside it reads the open item in its
document and holds the acts that decide it.`}}},title:`Project screens/Review`,component:p,tags:[`autodocs`],args:{entries:b,counts:w,filter:{},selected:null,onFilter:j(),onShowAll:j(),onSelect:j(),showProjects:!0,keyboard:!1},render:e=>k.jsx(E,{...e}),decorators:[e=>k.jsx(`div`,{className:`h-[760px] overflow-hidden rounded-lg border border-border bg-background`,children:k.jsx(e,{})})]},R={globals:{theme:`dark`}},z={play:async({canvasElement:e})=>{let t=N(e);await M.click(t.getByRole(`button`,{name:/^Suggestions/})),await A(t.getAllByRole(`option`)).toHaveLength(4),await A(await t.findByText(`Keep this as a rule?`)).toBeInTheDocument()}},B={...R,name:`Many (dark)`},V={args:{entries:P.map(e=>({id:e.id,kind:`suggestion`,project:`p-shop`,project_name:`KapiMart`,line:e.sentence})),counts:{kinds:[{kind:`suggestion`,waiting:P.length}],languages:[]},filter:{kind:`suggestion`},selected:u({kind:`suggestion`,project:`p-shop`,id:`0nk27`}),showProjects:!1},play:async({canvasElement:e})=>{let t=N(e);await A(await t.findByText(`No document was named with this suggestion.`)).toBeInTheDocument(),await A(t.getAllByRole(`option`)[27]).toHaveAttribute(`aria-selected`,`true`)}},H={args:{entries:[S],counts:{kinds:[{kind:`change`,waiting:1}],languages:[]},showProjects:!1}},U={entries:[],counts:{kinds:[],languages:[]}},W={args:{...U,emptyAction:k.jsx(m,{size:`sm`,variant:`outline`,children:s(`6qUBxRmaxzZ`,`Read what changed`)})}},G={...R,name:`Empty (dark)`,args:W.args},K={args:{entries:y,counts:w,filter:{kind:`source`}}},q={args:{entries:y,counts:{...w,kinds:w.kinds.filter(e=>e.kind!==`change`)},filter:{kind:`change`}}},J={...R,name:`Kind not allowed (dark)`,args:q.args},Y={args:{later:{count:3,onShow:j()},notice:`Approved.`,scopes:[{id:`document`,what:`Document`,label:`docs/tracking.md`,onClear:j()}]}},X={args:{entries:[{...S,own:!0,line:`Write “order confirmation message”, not “purchase acknowledgement e-mail”, in every channel`},{...y[0],locale:`ar`,assignee:{id:`u-1`,name:`Aleksandra Wiśniewska-Kowalczyk`,me:!1},line:`Track every parcel from one page, whichever carrier brings it and whatever country it leaves from.`}],scopes:[{id:`document`,what:`Document`,label:`docs/guides/shipping/international/tracking-a-parcel-from-one-page.md`,onClear:j()}]}},Z={args:{entries:null,error:Error(`The server did not answer.`),onRetry:j()}},Q=[`Many`,`ManyDark`,`ManyWithoutAPlace`,`One`,`Empty`,`EmptyDark`,`EmptyUnderFilter`,`KindNotAllowed`,`KindNotAllowedDark`,`LeftForLater`,`LongContent`,`NotRead`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /^Suggestions/ }));
    await expect(canvas.getAllByRole("option")).toHaveLength(4);
    await expect(await canvas.findByText("Keep this as a rule?")).toBeInTheDocument();
  },
}`,...z.parameters?.docs?.source},description:{story:`Every kind waits, over two projects.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{ ...dark, name: "Many (dark)" }`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    entries: NOTES.map((d) => ({
      id: d.id!,
      kind: "suggestion" as const,
      project: "p-shop",
      project_name: "KapiMart",
      line: d.sentence,
    })),
    counts: { kinds: [{ kind: "suggestion", waiting: NOTES.length }], languages: [] },
    filter: { kind: "suggestion" },
    selected: queueKey({ kind: "suggestion", project: "p-shop", id: "0nk27" }),
    showProjects: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByText("No document was named with this suggestion."),
    ).toBeInTheDocument();
    await expect(canvas.getAllByRole("option")[27]).toHaveAttribute("aria-selected", "true");
  },
}`,...V.parameters?.docs?.source},description:{story:`Many of one kind that no document holds, opened from an address on one far down.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    entries: [QUEUE_CHANGE],
    counts: { kinds: [{ kind: "change", waiting: 1 }], languages: [] },
    showProjects: false,
  },
}`,...H.parameters?.docs?.source},description:{story:`One item, which opens by itself.`,...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    ...NONE,
    emptyAction: (
      <Button size="sm" variant="outline">
        Read what changed
      </Button>
    ),
  },
}`,...W.parameters?.docs?.source},description:{story:`Nothing waits, and the way on.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{ ...dark, name: "Empty (dark)", args: Empty.args }`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: { entries: QUEUE_TRANSLATIONS, counts: QUEUE_COUNTS, filter: { kind: "source" } },
}`,...K.parameters?.docs?.source},description:{story:`Nothing waits under a filter: the way back is the whole queue.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    entries: QUEUE_TRANSLATIONS,
    counts: { ...QUEUE_COUNTS, kinds: QUEUE_COUNTS.kinds.filter((k) => k.kind !== "change") },
    filter: { kind: "change" },
  },
}`,...q.parameters?.docs?.source},description:{story:`The address names a kind that the reader may not decide.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  ...dark,
  name: "Kind not allowed (dark)",
  args: KindNotAllowed.args,
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    later: { count: 3, onShow: fn() },
    notice: "Approved.",
    scopes: [{ id: "document", what: "Document", label: "docs/tracking.md", onClear: fn() }],
  },
}`,...Y.parameters?.docs?.source},description:{story:`The reader put some items off, and narrowed the queue to one document.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    entries: [
      {
        ...QUEUE_CHANGE,
        own: true,
        line: "Write “order confirmation message”, not “purchase acknowledgement e-mail”, in every channel",
      },
      {
        ...QUEUE_TRANSLATIONS[0],
        locale: "ar",
        assignee: { id: "u-1", name: "Aleksandra Wiśniewska-Kowalczyk", me: false },
        line: "Track every parcel from one page, whichever carrier brings it and whatever country it leaves from.",
      },
    ],
    scopes: [
      {
        id: "document",
        what: "Document",
        label: "docs/guides/shipping/international/tracking-a-parcel-from-one-page.md",
        onClear: fn(),
      },
    ],
  },
}`,...X.parameters?.docs?.source},description:{story:`Lines, names and a path that run long, and a language written from the right.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: { entries: null, error: new Error("The server did not answer."), onRetry: fn() },
}`,...Z.parameters?.docs?.source},description:{story:`The queue could not be read.`,...Z.parameters?.docs?.description}}}})))()}$();export{W as Empty,G as EmptyDark,K as EmptyUnderFilter,q as KindNotAllowed,J as KindNotAllowedDark,Y as LeftForLater,X as LongContent,z as Many,B as ManyDark,V as ManyWithoutAPlace,Z as NotRead,H as One,Q as __namedExportsOrder,L as default};