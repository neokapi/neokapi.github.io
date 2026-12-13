import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{t}from"./react-DhWBMtWe.js";import{t as n}from"./jsx-runtime-IuMkZvhw.js";import{f as r,r as i,t as a,y as o}from"./GatePrompt-MOzkyrTk.js";import{r as s,t as c}from"./src-DxPRcV1w.js";import{n as l,t as u}from"./EditionEditPanel-DVwN8yHn.js";import{n as d,t as f}from"./memoryChanges-p77wUdg-.js";import{n as p,t as m}from"./ChangesCard-CqWk6xBz.js";function h({block:e,moved:t}){let n=(0,_.useMemo)(()=>new f([e]),[e]),[i,a]=(0,_.useState)(null),[o,c]=(0,_.useState)(0),l=(0,_.useCallback)(async()=>{let t=await n.read({doc:e.doc,blocks:[e.block]});a(t.blocks[0]?r(t.blocks[0]):null),c(e=>e+1)},[n,e]);(0,_.useEffect)(()=>{l()},[l]),(0,_.useEffect)(()=>{t&&o===1&&n.touch(e.doc,e.block,t)},[t,o,n,e]);let d=s(n,{onApplied:l,onReload:l});return(0,v.jsx)(`div`,{className:`max-w-xl`,children:(0,v.jsx)(u,{sender:d,content:i,locale:`en`,"data-slot":`story-edit`})})}function g(){let e={doc:`docs/guide.md`,block:`intro`,text:`We use the widget every day.`},t=(0,_.useMemo)(()=>new f([e],{},[{term:`utilize`,replacement:`use`}]),[]),[n,i]=(0,_.useState)(null),a=(0,_.useCallback)(async()=>{let n=await t.read({doc:e.doc,blocks:[e.block]});i(n.blocks[0]?r(n.blocks[0]):null)},[t]);(0,_.useEffect)(()=>{a()},[a]);let c=s(t,{onApplied:a,onReload:a}),[l,d]=(0,_.useState)(!1),{send:p}=c;return(0,_.useEffect)(()=>{n&&!l&&(d(!0),p(o(n,[{text:`We utilize the widget every day.`}]),`Say utilize`))},[n,l,p]),(0,v.jsx)(`div`,{className:`max-w-xl`,children:(0,v.jsx)(u,{sender:c,content:n,locale:`en`,"data-slot":`story-edit`})})}var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{_=t(),p(),l(),c(),d(),v=n(),y={title:`Edit/Edition panels`,parameters:{layout:`padded`,docs:{description:{component:`The pieces every Kapi Desktop edit is made of: an edition in the editor, the
save that sends it to the change service with the revision it read, the
prompt a moved revision brings up, the prompt a failing rule brings up with
its "Save anyway", and the recorded changes of the edition.`}}}},b={doc:`docs/guide.html`,block:`p`,text:`Read the <x id="1"/>shop guide<x id="/1"/> before you <x id="2"/>order<x id="/2"/>.`,codes:{1:{kind:`paired`,type:`link:hyperlink`,attrs:{href:`https://old.example/guide`}},2:{kind:`paired`,type:`fmt:bold`}}},x={doc:`src/cart.kbf.json`,block:`cart-count`,text:`<x id="1/"/> items in your cart`,codes:{"1/":{kind:`placeholder`,type:`jsx:var`,equiv:`count`,disp:`count`}},structures:[{path:[0],kind:`plural`,pivot:`count`,branches:{zero:`Your cart is empty`,one:`1 item in your cart`,other:`<x id="1/"/> items in your cart`}}]},S={name:`Formatted text`,render:()=>(0,v.jsx)(h,{block:b})},C={name:`Plural forms`,render:()=>(0,v.jsx)(h,{block:x})},w={doc:`Localizable.xcstrings`,block:`shared-items`,text:`<x id="1/"/> shared <x id="2/"/> items`,codes:{"1/":{kind:`placeholder`,type:`printf`,equiv:`%@`},"2/":{kind:`placeholder`,type:`printf`,equiv:`%@`}},structures:[{path:[0],kind:`plural`,pivot:`count`,branches:{one:`<x id="1/"/> shared one item with <x id="2/"/>`,other:`<x id="1/"/> shared items with <x id="2/"/>`}}]},T={name:`Plural forms with codes that look alike`,render:()=>(0,v.jsx)(h,{block:w})},E={name:`Changed since it was opened`,render:()=>(0,v.jsx)(h,{block:b,moved:`Read the <x id="1"/>handbook<x id="/1"/> before you <x id="2"/>order<x id="/2"/>.`})},D={name:`Stale prompt`,render:()=>(0,v.jsx)(`div`,{className:`max-w-xl`,children:(0,v.jsx)(i,{current:{rev:`r:0d71f30c75e4a087`,text:`Read the <x id="1"/>store guide<x id="/1"/> before you <x id="2"/>order<x id="/2"/>.`},codes:b.codes,locale:`en`,onReapply:()=>{},onDiscard:()=>{}})})},O={name:`A rule fails on the wording`,render:()=>(0,v.jsx)(g,{})},k={name:`Gate prompt`,render:()=>(0,v.jsx)(`div`,{className:`max-w-xl`,children:(0,v.jsx)(a,{findings:[{rule:`terms.vocabulary`,message:`Use “use” instead of “utilize”`,fails:!0},{rule:`voice.pattern`,message:`Say what to do without minimising it: “simply”`,fails:!0}],onOverride:()=>{},onDismiss:()=>{}})})},A={ref:{doc:`locales/en.json`,block:`greeting`,edition:`nb`},rev:`r:3333333333333333`,entries:[{record:`op-9`,before:`r:2222222222222222`,after:`r:3333333333333333`,actor:{kind:`person`,name:`Ingrid`},origin:`desktop`,at:`2026-10-02T14:12:00Z`},{record:`op-7`,before:`r:1111111111111111`,after:`r:2222222222222222`,actor:{kind:`agent`,name:`claude`,session:`s_01J9Q4`},origin:`mcp`,at:`2026-10-01T16:40:00Z`},{record:`op-3`,before:`absent`,after:`r:1111111111111111`,basis:`r:0000000000000000`,actor:{kind:`tool`,name:`translate`},origin:`flow:up`,at:`2026-09-30T09:30:00Z`},{record:`op-2`,before:`r:1111111111111111`,after:`r:1111111111111112`,actor:null,origin:`observed`,at:`2026-09-29T08:00:00Z`}]},j={name:`Recorded changes`,render:()=>(0,v.jsx)(`div`,{className:`max-w-xl`,children:(0,v.jsx)(m,{history:A,defaultOpen:!0})})},M={name:`Recorded changes (none)`,render:()=>(0,v.jsx)(`div`,{className:`max-w-xl`,children:(0,v.jsx)(m,{history:{...A,entries:[]},defaultOpen:!0})})},N=[`FormattedEdit`,`PluralEdit`,`PluralEditTwinCodes`,`StaleOnSave`,`StalePromptAlone`,`SaveAnyway`,`GatePromptAlone`,`HistoryList`,`HistoryEmpty`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Formatted text",
  render: () => <Panel block={FORMATTED} />
}`,...S.parameters?.docs?.source},description:{story:`Formatted text: each inline code is a chip, and the text is typed around them.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: "Plural forms",
  render: () => <Panel block={PLURAL} />
}`,...C.parameters?.docs?.source},description:{story:`A plural, edited a form at a time; each changed form is saved by its path.`,...C.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Plural forms with codes that look alike",
  render: () => <Panel block={PLURAL_TWINS} />
}`,...T.parameters?.docs?.source},description:{story:`A plural whose forms hold two codes that show the same text: each form is
edited in the inline-code editor, where every code is a chip of its own id,
so neither is lost or doubled.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Changed since it was opened",
  render: () => <Panel block={FORMATTED} moved='Read the <x id="1"/>handbook<x id="/1"/> before you <x id="2"/>order<x id="/2"/>.' />
}`,...E.parameters?.docs?.source},description:{story:`Type an edit and save: the block moved after it was read, so the prompt asks first.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Stale prompt",
  render: () => <div className="max-w-xl">
      <StalePrompt current={{
      rev: "r:0d71f30c75e4a087",
      text: 'Read the <x id="1"/>store guide<x id="/1"/> before you <x id="2"/>order<x id="/2"/>.'
    }} codes={FORMATTED.codes} locale="en" onReapply={() => {}} onDiscard={() => {}} />
    </div>
}`,...D.parameters?.docs?.source},description:{story:`The prompt itself, as a stale refusal draws it.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "A rule fails on the wording",
  render: () => <GatedPanel />
}`,...O.parameters?.docs?.source},description:{story:`A save a failing rule refuses, with the findings and "Save anyway".`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Gate prompt",
  render: () => <div className="max-w-xl">
      <GatePrompt findings={[{
      rule: "terms.vocabulary",
      message: "Use \\u201cuse\\u201d instead of \\u201cutilize\\u201d",
      fails: true
    }, {
      rule: "voice.pattern",
      message: "Say what to do without minimising it: \\u201csimply\\u201d",
      fails: true
    }]} onOverride={() => {}} onDismiss={() => {}} />
    </div>
}`,...k.parameters?.docs?.source},description:{story:`The prompt itself, as a gate_failed refusal draws it.`,...k.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Recorded changes",
  render: () => <div className="max-w-xl">
      <ChangesCard history={HISTORY} defaultOpen />
    </div>
}`,...j.parameters?.docs?.source},description:{story:`An edition's recorded changes, most recent first, the one in force marked.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Recorded changes (none)",
  render: () => <div className="max-w-xl">
      <ChangesCard history={{
      ...HISTORY,
      entries: []
    }} defaultOpen />
    </div>
}`,...M.parameters?.docs?.source},description:{story:`An edition nothing has changed through kapi.`,...M.parameters?.docs?.description}}}})))()}P();export{S as FormattedEdit,k as GatePromptAlone,M as HistoryEmpty,j as HistoryList,C as PluralEdit,T as PluralEditTwinCodes,O as SaveAnyway,E as StaleOnSave,D as StalePromptAlone,N as __namedExportsOrder,y as default};