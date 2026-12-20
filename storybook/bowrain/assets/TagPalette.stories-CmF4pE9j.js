import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{t as i}from"./src-IciugILY.js";import{l as a}from"./MemoryGroupedEntry-B1xLArEh.js";import{t as o}from"./src-C3bN-6cA.js";import{t as s}from"./editorText-vZP4wCRE.js";import{b as c,d as l,f as u,g as d,h as f,i as p,n as m,o as h,t as g,u as _}from"./fixtures-C94StJfK.js";import{r as v}from"./fixtures-qQgCLBga.js";var y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),i(),v(),o(),y=r(),t(),{fn:b}=__STORYBOOK_MODULE_TEST__,x={title:`Editor/Tags/TagPalette`,component:a,tags:[`autodocs`],args:{onInsert:b()},decorators:[e=>(0,y.jsx)(`div`,{style:{maxWidth:600,padding:16},children:(0,y.jsx)(e,{})})]},S={args:{sourceSpans:s([m,g])}},C={args:{sourceSpans:s([m,g,l,_,d,f])}},w={args:{sourceSpans:s([h,p,u])}},T={args:{sourceSpans:s(c)}},E={args:{sourceSpans:s([m,g,l,_]),usedSpans:s([m,g])}},D={args:{sourceSpans:s([])}},O=[`BoldPair`,`MultiplePairs`,`WithCodeAndBreak`,`AllTags`,`PartiallyUsed`,`Empty`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans([boldOpen, boldClose]),
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans([boldOpen, boldClose, italicOpen, italicClose, linkOpen, linkClose]),
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans([codeOpen, codeClose, lineBreak]),
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans(richRuns),
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans([boldOpen, boldClose, italicOpen, italicClose]),
    usedSpans: codeSpans([boldOpen, boldClose]),
  },
}`,...E.parameters?.docs?.source},description:{story:`Some tags already used — shown dimmed`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans([]),
  },
}`,...D.parameters?.docs?.source}}}})))()}k();export{T as AllTags,S as BoldPair,D as Empty,C as MultiplePairs,E as PartiallyUsed,w as WithCodeAndBreak,O as __namedExportsOrder,x as default};