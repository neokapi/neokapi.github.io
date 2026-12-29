import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BJFAgf8r.js";import{t as r}from"./react-D_lY8FQD.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{t as a}from"./src-DEDvg_B2.js";import{r as o,t as s}from"./runtime-CH0o3C3x.js";import{o as c,t as l}from"./passage-CpOITU50.js";import{n as u,t as d}from"./ReviewView-BN96pRf-.js";import{t as f}from"./button-cVaZ6pfC.js";import{o as p}from"./list-detail-CqeiSpoX.js";import{n as ee,r as te}from"./DecisionBar-BDCoYevP.js";import{a as ne,o as re}from"./screens-vd1jlLFi.js";import{c as m,o as ie}from"./NeedsYou-D4ApsC3C.js";import{N as h,P as g,a as _,i as v,k as y,m as b,n as x,o as S,r as C,t as w,y as T}from"./fixtures-CQof5l6I.js";function ae({entries:e,selected:t,filter:n,...r}){let[i,a]=D.useState(n),o=(e??[]).filter(e=>(!i.kind||e.kind===i.kind)&&(!i.locale||e.locale===i.locale)&&(!i.assigned||e.assignee?.me)),[s,c]=D.useState(t),l=o.find(e=>m(e)===s)??o[0];return O.jsx(d,{...r,entries:e&&o,filter:i,onFilter:a,onShowAll:()=>a({}),selected:l?m(l):null,onSelect:c,detail:l&&O.jsx(E,{entry:l})})}function E({entry:e}){return e.kind===`suggestion`?O.jsx(ne,{port:P,id:e.id,onAnswered:A(),gone:O.jsx(`p`,{className:`p-6`,children:s(`2hqa4eFSBbI`,`It no longer waits.`)}),keyboard:!1}):O.jsx(p,{toolbar:O.jsx(ee,{title:O.jsx(`span`,{translate:`no`,children:e.line}),keyboard:!1,actions:[{id:`reject`,label:`Reject`,role:`refuse`,shortcut:`r`,onAct:A()},{id:`approve`,label:`Approve`,role:`confirm`,shortcut:`a`,onAct:A()}]}),children:O.jsx(c,{at:F,read:h})})}var D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),o(),D=r(),a(),l(),te(),u(),ie(),re(),w(),O=i(),t(),{expect:k,fn:A,userEvent:j,within:M}=__STORYBOOK_MODULE_TEST__,N=Array.from({length:31},(e,t)=>({...T,id:`0nk${t}`,short:`0nk${t}`,sentence:`Terminology from the shared workspace: ${61+t} concepts in the project's terms store`,label:`Terminology from the shared workspace: ${61+t} concepts in the project's terms store`,seen:void 0,seen_at:void 0,recorded_by:{kind:`tool`,name:`kapi`},times:t+1,last_at:`2026-11-15T09:12:00Z`})),P={readerFile:async()=>y,decideView:async()=>({...b,decisions:[...b.decisions,...N]}),decide:async()=>({answer:`keep`,kept:1,dropped:0,later:0}),passage:h},[F]=g(`shop`).places,I={title:`Project screens/Review`,parameters:{docs:{description:{component:`Review: everything that waits for a person's decision, in one list. The kinds
are filters over it, and the pane beside it reads the open item in its
document and holds the acts that decide it.`}},layout:`fullscreen`},component:d,tags:[`autodocs`],args:{entries:v,counts:C,filter:{},selected:null,onFilter:A(),onShowAll:A(),onSelect:A(),showProjects:!0,keyboard:!1},render:e=>O.jsx(ae,{...e}),decorators:[e=>O.jsx(`div`,{className:`h-[760px] overflow-hidden rounded-lg border border-border bg-background`,children:O.jsx(e,{})})]},L={globals:{theme:`dark`}},R={play:async({canvasElement:e})=>{let t=M(e);await j.click(t.getByRole(`button`,{name:/^Suggestions/})),await k(t.getAllByRole(`option`)).toHaveLength(4),await k(await t.findByText(`Keep this as a rule?`)).toBeInTheDocument()}},z={...L,name:`Many (dark)`},B={args:{entries:N.map(e=>({id:e.id,kind:`suggestion`,project:`p-shop`,project_name:`KapiMart`,line:e.sentence})),counts:{kinds:[{kind:`suggestion`,waiting:N.length}],languages:[]},filter:{kind:`suggestion`},selected:m({kind:`suggestion`,project:`p-shop`,id:`0nk27`}),showProjects:!1},play:async({canvasElement:e})=>{let t=M(e);await k(await t.findByText(`No document was named with this suggestion.`)).toBeInTheDocument(),await k(t.getAllByRole(`option`)[27]).toHaveAttribute(`aria-selected`,`true`)}},V={args:{entries:[x],counts:{kinds:[{kind:`change`,waiting:1}],languages:[]},showProjects:!1}},H={args:{entries:[{..._,outdated:`changed`}],counts:{kinds:[{kind:`source`,waiting:1}],languages:[]},showProjects:!1}},U={entries:[],counts:{kinds:[],languages:[]}},W={args:{...U,emptyAction:O.jsx(f,{size:`sm`,variant:`outline`,children:s(`6qUBxRmaxzZ`,`Read what changed`)})}},G={...L,name:`Empty (dark)`,args:W.args},K={args:{entries:S,counts:C,filter:{kind:`source`}}},q={args:{entries:S,counts:{...C,kinds:C.kinds.filter(e=>e.kind!==`change`)},filter:{kind:`change`}}},J={...L,name:`Kind not allowed (dark)`,args:q.args},Y={args:{later:{count:3,onShow:A()},notice:`Approved.`,scopes:[{id:`document`,what:`Document`,label:`docs/tracking.md`,onClear:A()}]}},X={args:{entries:[{...x,own:!0,line:`Write “order confirmation message”, not “purchase acknowledgement e-mail”, in every channel`},{...S[0],locale:`ar`,assignee:{id:`u-1`,name:`Aleksandra Wiśniewska-Kowalczyk`,me:!1},line:`Track every parcel from one page, whichever carrier brings it and whatever country it leaves from.`}],scopes:[{id:`document`,what:`Document`,label:`docs/guides/shipping/international/tracking-a-parcel-from-one-page.md`,onClear:A()}]}},Z={args:{entries:null,error:Error(`The server did not answer.`),onRetry:A()}},Q=[`Many`,`ManyDark`,`ManyWithoutAPlace`,`One`,`OutOfDate`,`Empty`,`EmptyDark`,`EmptyUnderFilter`,`KindNotAllowed`,`KindNotAllowedDark`,`LeftForLater`,`LongContent`,`NotRead`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: /^Suggestions/ }));
    await expect(canvas.getAllByRole("option")).toHaveLength(4);
    await expect(await canvas.findByText("Keep this as a rule?")).toBeInTheDocument();
  },
}`,...R.parameters?.docs?.source},description:{story:`Every kind waits, over two projects.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{ ...dark, name: "Many (dark)" }`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source},description:{story:`Many of one kind that no document holds, opened from an address on one far down.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    entries: [QUEUE_CHANGE],
    counts: { kinds: [{ kind: "change", waiting: 1 }], languages: [] },
    showProjects: false,
  },
}`,...V.parameters?.docs?.source},description:{story:`One item, which opens by itself.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    entries: [{ ...QUEUE_SOURCE, outdated: "changed" }],
    counts: { kinds: [{ kind: "source", waiting: 1 }], languages: [] },
    showProjects: false,
  },
}`,...H.parameters?.docs?.source},description:{story:`A proposed change to the source whose text has changed since.`,...H.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source},description:{story:`The queue could not be read.`,...Z.parameters?.docs?.description}}}})))()}$();export{W as Empty,G as EmptyDark,K as EmptyUnderFilter,q as KindNotAllowed,J as KindNotAllowedDark,Y as LeftForLater,X as LongContent,R as Many,z as ManyDark,B as ManyWithoutAPlace,Z as NotRead,V as One,H as OutOfDate,Q as __namedExportsOrder,I as default};