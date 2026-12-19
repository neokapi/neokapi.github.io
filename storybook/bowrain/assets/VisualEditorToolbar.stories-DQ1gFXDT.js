import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./VisualEditorToolbar-CI3NhHpY.js";import{O as o,T as s,b as c,d as l,f as u,g as d,h as f,i as p,k as m,l as h,n as g,o as _,t as v,u as y,w as b}from"./fixtures-D3H89cpR.js";var x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),i(),h(),x=r(),t(),{fn:S}=__STORYBOOK_MODULE_TEST__,C={title:`Editor/Visual/VisualEditorToolbar`,component:a,tags:[`autodocs`],args:{onInsertTag:S()},decorators:[e=>(0,x.jsx)(`div`,{style:{maxWidth:600,padding:16},children:(0,x.jsx)(e,{})})]},w={args:{sourceRuns:[g,v]}},T={args:{sourceRuns:[g,v,l,y]}},E={args:{sourceRuns:c}},D={args:{sourceRuns:[g,v,l,y,m,o,s,b,d,f,_,p,u]}},O={args:{sourceRuns:c,disabled:!0}},k={args:{sourceRuns:[]}},A=[`BoldOnly`,`BoldAndItalic`,`AllTags`,`ExtendedTags`,`Disabled`,`Empty`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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