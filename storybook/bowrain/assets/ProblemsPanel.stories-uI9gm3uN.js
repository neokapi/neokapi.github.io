import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{r as i,t as a}from"./runtime-CajTBCH7.js";import{n as o,t as s}from"./ProblemsPanel-bnZhlHrk.js";import{d as c,m as l,r as u}from"./fixtures-D-RHRfdb.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),i(),o(),u(),d=r(),t(),{fn:f}=__STORYBOOK_MODULE_TEST__,p={title:`Editor/Terminology/ProblemsPanel`,component:s,tags:[`autodocs`],args:{onNavigateToBlock:f(),onClose:f()},parameters:{layout:`fullscreen`},decorators:[e=>(0,d.jsxs)(`div`,{style:{height:`100vh`,position:`relative`},children:[(0,d.jsx)(`div`,{style:{padding:24,color:`var(--foreground)`},children:(0,d.jsx)(`p`,{children:a(`46csadTv7An`,`Document content above the problems panel...`)})}),(0,d.jsx)(e,{})]})]},m={args:{issues:l,blocks:c,targetLocale:`fr-FR`,sourceLocale:`en`}},h={args:m.args,globals:{theme:`light`}},g={args:{issues:l}},_={args:{issues:l.map(e=>({...e,issues:[]}))}},v={args:{issues:[]}},y={args:{issues:void 0}},b={args:{issues:void 0,error:Error(`The check service is unavailable`)}},x={args:{issues:[],loading:!0}},S={args:{issues:[{blockId:`blk-2`,issues:[{type:`missing-tag`,severity:`error`,message:`Missing closing <b> tag in target`}]},{blockId:`blk-6`,issues:[{type:`placeholder`,severity:`error`,message:`Missing placeholder {count} in target`},{type:`punctuation`,severity:`error`,message:`Target ends with "." but source does not`}]}]}},C={args:{issues:[{blockId:`blk-1`,issues:[{type:`terminology`,severity:`warning`,message:`"localization" should be "localisation"`}]},{blockId:`blk-3`,issues:[{type:`whitespace`,severity:`warning`,message:`Trailing whitespace in target`},{type:`capitalization`,severity:`warning`,message:`Target starts with lowercase but source starts with uppercase`}]}]}},w={args:{issues:Array.from({length:10},(e,t)=>({blockId:`blk-${t+1}`,issues:[{type:`tag-mismatch`,severity:t%3==0?`error`:`warning`,message:`Issue in block ${t+1}: tag mismatch detected`},{type:`length`,severity:`warning`,message:`Block ${t+1}: target is 40% longer than source`}]}))}},T=[`WithIssues`,`WithIssuesLight`,`WithoutBlocks`,`NoIssues`,`NothingChecked`,`NotRun`,`CheckFailed`,`Loading`,`ErrorsOnly`,`WarningsOnly`,`ManyIssues`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    issues: sampleFileCheckResults,
    blocks: sampleBlocks,
    targetLocale: "fr-FR",
    sourceLocale: "en",
  },
}`,...m.parameters?.docs?.source},description:{story:`Panel with mixed errors and warnings. Given the file's blocks, each issue is
read in the text it was raised on: the source with the checker's span marked,
and the checked locale's text beneath it.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: WithIssues.args,
  globals: { theme: "light" },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    issues: sampleFileCheckResults,
  },
}`,...g.parameters?.docs?.source},description:{story:`Without the file's blocks, an issue shows only the text the checker quoted.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    issues: sampleFileCheckResults.map((r) => ({ ...r, issues: [] })),
  },
}`,..._.parameters?.docs?.source},description:{story:`The checks read every block and found no issue, and say over how many blocks.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    issues: [],
  },
}`,...v.parameters?.docs?.source},description:{story:`The checks read no block, so there is nothing to report as clean.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    issues: undefined,
  },
}`,...y.parameters?.docs?.source},description:{story:`No check has completed on this file yet.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    issues: undefined,
    error: new Error("The check service is unavailable"),
  },
}`,...b.parameters?.docs?.source},description:{story:`The check request failed, so nothing in the file was checked.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    issues: [],
    loading: true,
  },
}`,...x.parameters?.docs?.source},description:{story:`Loading state while the checks are running`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    issues: [
      {
        blockId: "blk-2",
        issues: [
          { type: "missing-tag", severity: "error", message: "Missing closing <b> tag in target" },
        ],
      },
      {
        blockId: "blk-6",
        issues: [
          {
            type: "placeholder",
            severity: "error",
            message: "Missing placeholder {count} in target",
          },
          {
            type: "punctuation",
            severity: "error",
            message: 'Target ends with "." but source does not',
          },
        ],
      },
    ],
  },
}`,...S.parameters?.docs?.source},description:{story:`Errors only — multiple error-severity issues`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    issues: [
      {
        blockId: "blk-1",
        issues: [
          {
            type: "terminology",
            severity: "warning",
            message: '"localization" should be "localisation"',
          },
        ],
      },
      {
        blockId: "blk-3",
        issues: [
          { type: "whitespace", severity: "warning", message: "Trailing whitespace in target" },
          {
            type: "capitalization",
            severity: "warning",
            message: "Target starts with lowercase but source starts with uppercase",
          },
        ],
      },
    ],
  },
}`,...C.parameters?.docs?.source},description:{story:`Warnings only — no errors`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    issues: Array.from({ length: 10 }, (_, i) => ({
      blockId: \`blk-\${i + 1}\`,
      issues: [
        {
          type: "tag-mismatch",
          severity: (i % 3 === 0 ? "error" : "warning") as "error" | "warning",
          message: \`Issue in block \${i + 1}: tag mismatch detected\`,
        },
        {
          type: "length",
          severity: "warning" as const,
          message: \`Block \${i + 1}: target is 40% longer than source\`,
        },
      ],
    })),
  },
}`,...w.parameters?.docs?.source},description:{story:`Many issues — tests scroll behavior`,...w.parameters?.docs?.description}}}})))()}E();export{b as CheckFailed,S as ErrorsOnly,x as Loading,w as ManyIssues,_ as NoIssues,y as NotRun,v as NothingChecked,C as WarningsOnly,m as WithIssues,h as WithIssuesLight,g as WithoutBlocks,T as __namedExportsOrder,p as default};