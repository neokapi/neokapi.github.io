import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{n as i,t as a}from"./ContextScanReview-ikPL0Stp.js";import{n as o,r as s}from"./mock-adapter-CkwOofnt.js";import{n as c,r as l}from"./decorators-BwHJpvlZ.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),c(),o(),u=r(),t(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Context Scan/ContextScanReview`,component:a,tags:[`autodocs`],decorators:[l,e=>(0,u.jsx)(`div`,{style:{maxWidth:1100,padding:24},children:(0,u.jsx)(e,{})})]},p={args:{draft:s,onApproved:d(),onRegenerate:d()}},m={args:{draft:{...s,truncated:!0},onApproved:d(),onRegenerate:d()}},h={args:{draft:{...s,artefacts:[]},onApproved:d(),onRegenerate:d()}},g={args:{draft:{...s,axes:[{axis:`product_line`,values:[`cloud`,`desktop`],evidence:[`Cloud plans start at…`,`Download the desktop app`],confidence:.84},{axis:`market`,values:[`emea`,`japan`],evidence:[`Prices shown in EUR for EMEA customers`],confidence:.61}]},onApproved:d(),onRegenerate:d()}},_=[`CompletedDraft`,`TruncatedCorpus`,`NoVoiceProposed`,`AxesDiscovered`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    draft: sampleContextScanDraft,
    onApproved: fn(),
    onRegenerate: fn(),
  },
}`,...p.parameters?.docs?.source},description:{story:`A completed draft with confidence, attribution, terms, and the live tester.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    draft: { ...sampleContextScanDraft, truncated: true },
    onApproved: fn(),
    onRegenerate: fn(),
  },
}`,...m.parameters?.docs?.source},description:{story:`A truncated corpus notes that the draft rests on a sample.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    draft: { ...sampleContextScanDraft, artefacts: [] },
    onApproved: fn(),
    onRegenerate: fn(),
  },
}`,...h.parameters?.docs?.source},description:{story:`A scan can finish having proposed nothing — an empty or unreadable corpus is
the usual cause. The surface says so rather than rendering an editor full of
blank fields that looks like a loaded draft.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    draft: {
      ...sampleContextScanDraft,
      axes: [
        {
          axis: "product_line",
          values: ["cloud", "desktop"],
          evidence: ["Cloud plans start at…", "Download the desktop app"],
          confidence: 0.84,
        },
        {
          axis: "market",
          values: ["emea", "japan"],
          evidence: ["Prices shown in EUR for EMEA customers"],
          confidence: 0.61,
        },
      ],
    },
    onApproved: fn(),
    onRegenerate: fn(),
  },
}`,...g.parameters?.docs?.source},description:{story:`A corpus that varies. The axes card names the dimensions the scan found and
what it would propose for the recipe; the voice below is what governs at the
point they describe.`,...g.parameters?.docs?.description}}}})))()}v();export{g as AxesDiscovered,p as CompletedDraft,h as NoVoiceProposed,m as TruncatedCorpus,_ as __namedExportsOrder,f as default};