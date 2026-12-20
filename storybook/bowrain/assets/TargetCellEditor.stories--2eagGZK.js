import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./src-Dv-wdcGQ.js";import{r as a}from"./MemoryGroupedEntry-BByUNENv.js";import{t as o}from"./src-x7B1N6pE.js";import{r as s,t as c}from"./editorText-Ct7VvYSu.js";import{C as l,b as u,m as d}from"./fixtures-D3H89cpR.js";import{r as f}from"./fixtures-D-RHRfdb.js";var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),f(),o(),p=r(),t(),{fn:m}=__STORYBOOK_MODULE_TEST__,h={title:`Editor/Core/TargetCellEditor`,component:a,tags:[`autodocs`],decorators:[e=>(0,p.jsx)(`div`,{style:{maxWidth:640,padding:16},children:(0,p.jsx)(e,{})})]},g={args:{initialCodedText:``,initialSpans:[],sourceSpans:c(l),onSave:m(),onCancel:m()}},_={args:{initialCodedText:s(l).codedText,initialSpans:s(l).spans,sourceSpans:c(l),onSave:m(),onCancel:m()}},v={args:{initialCodedText:s(d).codedText,initialSpans:s(d).spans,sourceSpans:c(d),onSave:m(),onCancel:m()}},y={args:{initialCodedText:s(u).codedText,initialSpans:s(u).spans,sourceSpans:c(u),onSave:m(),onCancel:m()}},b=[`Empty`,`WithBoldText`,`WithLinks`,`RichContent`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: "",
    initialSpans: [],
    sourceSpans: codeSpans(simpleBoldRuns),
    onSave: fn(),
    onCancel: fn(),
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: toEditorText(simpleBoldRuns).codedText,
    initialSpans: toEditorText(simpleBoldRuns).spans,
    sourceSpans: codeSpans(simpleBoldRuns),
    onSave: fn(),
    onCancel: fn(),
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: toEditorText(linkAndItalicRuns).codedText,
    initialSpans: toEditorText(linkAndItalicRuns).spans,
    sourceSpans: codeSpans(linkAndItalicRuns),
    onSave: fn(),
    onCancel: fn(),
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: toEditorText(richRuns).codedText,
    initialSpans: toEditorText(richRuns).spans,
    sourceSpans: codeSpans(richRuns),
    onSave: fn(),
    onCancel: fn(),
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{g as Empty,y as RichContent,_ as WithBoldText,v as WithLinks,b as __namedExportsOrder,h as default};