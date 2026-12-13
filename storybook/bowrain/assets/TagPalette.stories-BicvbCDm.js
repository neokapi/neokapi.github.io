import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-CGQs7z0l.js";import{t as n}from"./src-Hm2Erer2.js";import{l as r}from"./MemoryGroupedEntry-DBFhSaWW.js";import{t as i}from"./src-CHeIwZNe.js";import{t as a}from"./editorText-Bx2W6hfb.js";import{b as o,d as s,f as c,g as l,h as u,i as d,n as f,o as p,t as m,u as h}from"./fixtures-DaV6D7dk.js";import{r as g}from"./fixtures-BsqtRvZd.js";var _,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),g(),i(),_=t(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={title:`Editor/Tags/TagPalette`,component:r,tags:[`autodocs`],args:{onInsert:v()},decorators:[e=>(0,_.jsx)(`div`,{style:{maxWidth:600,padding:16},children:(0,_.jsx)(e,{})})]},b={args:{sourceSpans:a([f,m])}},x={args:{sourceSpans:a([f,m,s,h,l,u])}},S={args:{sourceSpans:a([p,d,c])}},C={args:{sourceSpans:a(o)}},w={args:{sourceSpans:a([f,m,s,h]),usedSpans:a([f,m])}},T={args:{sourceSpans:a([])}},E=[`BoldPair`,`MultiplePairs`,`WithCodeAndBreak`,`AllTags`,`PartiallyUsed`,`Empty`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans([boldOpen, boldClose])
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans([boldOpen, boldClose, italicOpen, italicClose, linkOpen, linkClose])
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans([codeOpen, codeClose, lineBreak])
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans(richRuns)
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans([boldOpen, boldClose, italicOpen, italicClose]),
    usedSpans: codeSpans([boldOpen, boldClose])
  }
}`,...w.parameters?.docs?.source},description:{story:`Some tags already used — shown dimmed`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    sourceSpans: codeSpans([])
  }
}`,...T.parameters?.docs?.source}}}})))()}D();export{C as AllTags,b as BoldPair,T as Empty,x as MultiplePairs,w as PartiallyUsed,S as WithCodeAndBreak,E as __namedExportsOrder,y as default};