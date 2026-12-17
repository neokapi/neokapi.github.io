import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{a as i,n as a}from"./candidateRows-BoAaFHFS.js";import{n as o,t as s}from"./CandidateReview-k0UBnh82.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),o(),i(),c=r(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={"u-maria":`Maria Lund`,"u-tomas":`Tomás Ferreira`},d=e=>e?u[e]??e:``,f=[{term:`utilize`,replacement:`use`,correction_count:7,dimension:`vocabulary`,status:`pending`,concept_id:`c-use`},{term:`synergy`,replacement:`teamwork`,correction_count:4,dimension:`vocabulary`,status:`pending`},{term:`Dear valued customer`,replacement:`Hello`,correction_count:3,dimension:`tone`,status:`pending`}],p=[{term:`log in`,replacement:`sign in`,correction_count:5,dimension:`vocabulary`,status:`pending`},{term:`log in`,replacement:`log on`,correction_count:3,dimension:`vocabulary`,status:`pending`}],m=[{term:`Globex`,replacement:``,correction_count:5,dimension:`vocabulary`,status:`approved`,decided_by:`u-tomas`,decided_at:`2026-10-14T09:12:00Z`},{term:`leverage`,replacement:`use`,correction_count:9,dimension:`vocabulary`,status:`promoted`,promoted_version:4,auto:!0,decided_at:`2026-10-12T16:40:00Z`},{term:`check-out`,replacement:`checkout`,correction_count:6,dimension:`vocabulary`,status:`promoted`,promoted_version:3,decided_by:`u-maria`,decided_at:`2026-10-09T11:05:00Z`},{term:`disrupt`,replacement:`improve`,correction_count:3,dimension:`vocabulary`,status:`rejected`,decided_by:`u-tomas`,decided_at:`2026-10-08T08:30:00Z`}],h=[...p,...f,...m],g=(e,t)=>a(e).find(e=>e.candidate.term===t)?.key,_={title:`Context/Review/CandidateReview`,component:s,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{candidates:h,onPromote:l(),onReject:l(),onEvaluate:l(),onOpenConcept:l(),nameOf:d,currentUserId:`u-maria`,keyboard:!1},decorators:[e=>(0,c.jsx)(`div`,{style:{height:520,padding:24},children:(0,c.jsx)(e,{})})]},v={args:{keyboard:!0},globals:{theme:`light`}},y={args:{keyboard:!0},globals:{theme:`dark`}},b={args:{defaultSelected:g(h,`utilize`)},globals:{theme:`light`}},x={args:{defaultSelected:g(h,`utilize`),onEvaluate:void 0},globals:{theme:`light`}},S={args:{defaultSelected:g(h,`check-out`)},globals:{theme:`light`}},C={args:{defaultSelected:g(h,`leverage`)},globals:{theme:`dark`}},w={args:{defaultSelected:g(h,`Globex`)},globals:{theme:`light`}},T={args:{candidates:[f[0]]},globals:{theme:`light`}},E={args:{candidates:m.filter(e=>e.status!==`approved`)},globals:{theme:`light`}},D={args:{candidates:Array.from({length:40},(e,t)=>({term:`phrasing ${t+1}`,replacement:`form ${t+1}`,correction_count:40-t,dimension:t%3==0?`style`:`vocabulary`,status:`pending`}))},globals:{theme:`light`}},O={args:{candidates:[{term:`we are pleased to inform you that your subscription has been successfully renewed`,replacement:`your subscription is renewed`,correction_count:4,dimension:`clarity`,status:`pending`},...f]},globals:{theme:`light`}},k={args:{defaultSelected:g(h,`utilize`),busyTerm:`utilize`},globals:{theme:`light`}},A={args:{failed:{term:`utilize`,error:Error(`forbidden: manage_voice permission required`)}},globals:{theme:`light`}},j={args:{candidates:[]},globals:{theme:`light`}},M={args:{candidates:null,loading:!0},globals:{theme:`light`}},N=[`Sample`,`SampleDark`,`SuggestionSelected`,`NoProjectChosen`,`EstablishedSelected`,`AutoPromotedDark`,`ApprovedSelected`,`OneSuggestion`,`NothingWaits`,`ManySuggestions`,`LongContent`,`Busy`,`Failed`,`Empty`,`Loading`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { keyboard: true },
  globals: { theme: "light" },
}`,...v.parameters?.docs?.source},description:{story:`A disagreement, three suggestions, an approved rule and the decided history.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { keyboard: true },
  globals: { theme: "dark" },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: keyOf(sample, "utilize") },
  globals: { theme: "light" },
}`,...b.parameters?.docs?.source},description:{story:`A suggestion selected: Promote, Change, Reject and Preview impact in the toolbar.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: keyOf(sample, "utilize"), onEvaluate: undefined },
  globals: { theme: "light" },
}`,...x.parameters?.docs?.source},description:{story:`The same, without a project chosen to evaluate against: no Preview impact.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: keyOf(sample, "check-out") },
  globals: { theme: "light" },
}`,...S.parameters?.docs?.source},description:{story:`A rule promoted by a member, opened from the Established group.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: keyOf(sample, "leverage") },
  globals: { theme: "dark" },
}`,...C.parameters?.docs?.source},description:{story:`Promoted at the profile's threshold rather than by a person.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: keyOf(sample, "Globex") },
  globals: { theme: "light" },
}`,...w.parameters?.docs?.source},description:{story:`Accepted by a reviewer and not yet promoted: the platform's own state.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: { candidates: [suggested[0]] },
  globals: { theme: "light" },
}`,...T.parameters?.docs?.source},description:{story:`One suggestion and nothing else.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: { candidates: decided.filter((c) => c.status !== "approved") },
  globals: { theme: "light" },
}`,...E.parameters?.docs?.source},description:{story:`Every suggestion decided: the detail pane says nothing needs you.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    candidates: Array.from({ length: 40 }, (_, i) => ({
      term: \`phrasing \${i + 1}\`,
      replacement: \`form \${i + 1}\`,
      correction_count: 40 - i,
      dimension: i % 3 === 0 ? ("style" as const) : ("vocabulary" as const),
      status: "pending" as const,
    })),
  },
  globals: { theme: "light" },
}`,...D.parameters?.docs?.source},description:{story:`Many suggestions: the list scrolls under its group headers.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    candidates: [
      {
        term: "we are pleased to inform you that your subscription has been successfully renewed",
        replacement: "your subscription is renewed",
        correction_count: 4,
        dimension: "clarity",
        status: "pending",
      },
      ...suggested,
    ],
  },
  globals: { theme: "light" },
}`,...O.parameters?.docs?.source},description:{story:`Long phrasings truncate on their row and wrap in the detail pane.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: keyOf(sample, "utilize"), busyTerm: "utilize" },
  globals: { theme: "light" },
}`,...k.parameters?.docs?.source},description:{story:`A decision in flight: its acts are disabled until the server answers.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    failed: { term: "utilize", error: new Error("forbidden: manage_voice permission required") },
  },
  globals: { theme: "light" },
}`,...A.parameters?.docs?.source},description:{story:`A decision the server refused, put back with the reason.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: { candidates: [] },
  globals: { theme: "light" },
}`,...j.parameters?.docs?.source},description:{story:`Nothing suggested yet.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: { candidates: null, loading: true },
  globals: { theme: "light" },
}`,...M.parameters?.docs?.source}}}})))()}P();export{w as ApprovedSelected,C as AutoPromotedDark,k as Busy,j as Empty,S as EstablishedSelected,A as Failed,M as Loading,O as LongContent,D as ManySuggestions,x as NoProjectChosen,E as NothingWaits,T as OneSuggestion,v as Sample,y as SampleDark,b as SuggestionSelected,N as __namedExportsOrder,_ as default};