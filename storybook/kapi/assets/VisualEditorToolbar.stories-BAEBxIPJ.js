import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gd as t,Kd as n,fd as r}from"./iframe-oek9168f.js";import{n as i,t as a}from"./VisualEditorToolbar-LaQtYpuZ.js";import{C as o,S as s,_ as c,a as l,b as u,c as d,d as f,h as p,l as m,m as h,n as g,r as _,t as v,u as y,x as b}from"./fixtures-Dg-oAp9O.js";var x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{t(),i(),d(),x=r(),n(),{fn:S}=__STORYBOOK_MODULE_TEST__,C={title:`Editor/Visual/VisualEditorToolbar`,component:a,tags:[`autodocs`],args:{onInsertTag:S()},decorators:[e=>x.jsx(`div`,{style:{maxWidth:600,padding:16},children:x.jsx(e,{})})]},w={args:{sourceRuns:[g,v]}},T={args:{sourceRuns:[g,v,y,m]}},E={args:{sourceRuns:c}},D={args:{sourceRuns:[g,v,y,m,o,s,b,u,p,h,l,_,f]}},O={args:{sourceRuns:c,disabled:!0}},k={args:{sourceRuns:[]}},A=[`BoldOnly`,`BoldAndItalic`,`AllTags`,`ExtendedTags`,`Disabled`,`Empty`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    sourceRuns: [boldOpen, boldClose],
  },
}`,...w.parameters?.docs?.source},description:{story:`Bold only`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    sourceRuns: [boldOpen, boldClose, italicOpen, italicClose],
  },
}`,...T.parameters?.docs?.source},description:{story:`Bold + italic`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    sourceRuns: richRuns,
  },
}`,...E.parameters?.docs?.source},description:{story:`All tag types from rich spans`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    sourceRuns: [
      boldOpen,
      boldClose,
      italicOpen,
      italicClose,
      underlineOpen,
      underlineClose,
      strikeOpen,
      strikeClose,
      linkOpen,
      linkClose,
      codeOpen,
      codeClose,
      lineBreak,
    ],
  },
}`,...D.parameters?.docs?.source},description:{story:`Extended set including underline, strikethrough`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    sourceRuns: richRuns,
    disabled: true,
  },
}`,...O.parameters?.docs?.source},description:{story:`Disabled state (not editing)`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    sourceRuns: [],
  },
}`,...k.parameters?.docs?.source},description:{story:`No spans — renders nothing`,...k.parameters?.docs?.description}}}})))()}j();export{E as AllTags,T as BoldAndItalic,w as BoldOnly,O as Disabled,k as Empty,D as ExtendedTags,A as __namedExportsOrder,C as default};