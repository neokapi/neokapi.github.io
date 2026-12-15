import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-CGQs7z0l.js";import{t as n}from"./src-j2eCi7xL.js";import{t as r}from"./src-CduAEZOZ.js";import{r as i}from"./MemoryGroupedEntry-DIW08s46.js";import{r as a,t as o}from"./editorText-IKyiEVk4.js";import{C as s,b as c,m as l}from"./fixtures-BxbnaRSf.js";import{r as u}from"./fixtures-DWkGAxu7.js";var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),u(),r(),d=t(),{fn:f}=__STORYBOOK_MODULE_TEST__,p={title:`Editor/Core/TargetCellEditor`,component:i,tags:[`autodocs`],decorators:[e=>(0,d.jsx)(`div`,{style:{maxWidth:640,padding:16},children:(0,d.jsx)(e,{})})]},m={args:{initialCodedText:``,initialSpans:[],sourceSpans:o(s),onSave:f(),onCancel:f()}},h={args:{initialCodedText:a(s).codedText,initialSpans:a(s).spans,sourceSpans:o(s),onSave:f(),onCancel:f()}},g={args:{initialCodedText:a(l).codedText,initialSpans:a(l).spans,sourceSpans:o(l),onSave:f(),onCancel:f()}},_={args:{initialCodedText:a(c).codedText,initialSpans:a(c).spans,sourceSpans:o(c),onSave:f(),onCancel:f()}},v=[`Empty`,`WithBoldText`,`WithLinks`,`RichContent`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: "",
    initialSpans: [],
    sourceSpans: codeSpans(simpleBoldRuns),
    onSave: fn(),
    onCancel: fn()
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: toEditorText(simpleBoldRuns).codedText,
    initialSpans: toEditorText(simpleBoldRuns).spans,
    sourceSpans: codeSpans(simpleBoldRuns),
    onSave: fn(),
    onCancel: fn()
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: toEditorText(linkAndItalicRuns).codedText,
    initialSpans: toEditorText(linkAndItalicRuns).spans,
    sourceSpans: codeSpans(linkAndItalicRuns),
    onSave: fn(),
    onCancel: fn()
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: toEditorText(richRuns).codedText,
    initialSpans: toEditorText(richRuns).spans,
    sourceSpans: codeSpans(richRuns),
    onSave: fn(),
    onCancel: fn()
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{m as Empty,_ as RichContent,h as WithBoldText,g as WithLinks,v as __namedExportsOrder,p as default};