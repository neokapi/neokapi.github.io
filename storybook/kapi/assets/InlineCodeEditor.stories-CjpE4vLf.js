import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ht as t,Sd as n,Ut as r,nf as i,tf as a}from"./iframe-DAbGGu4_.js";import{a as o,g as s,h as c,l,m as u,p as d,u as f}from"./fixtures-BKAwlfA_.js";var p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{a(),r(),o(),p=n(),i(),{fn:m}=__STORYBOOK_MODULE_TEST__,h={title:`Editor/Core/InlineCodeEditor`,component:t,tags:[`autodocs`],decorators:[e=>p.jsx(`div`,{style:{maxWidth:640,padding:16},children:p.jsx(e,{})})],parameters:{docs:{description:{component:`Lexical-based rich text editor for translatable content with visual inline code chips. Renders formatting (bold, italic, links) as styled tag chips. Enter saves, Escape cancels. Ctrl+1..9 inserts tags from the palette.`}}}},g={args:{initialCodedText:``,initialSpans:[],sourceSpans:s,onSave:m(),onCancel:m()}},_={args:{initialCodedText:c,initialSpans:s,sourceSpans:s,onSave:m(),onCancel:m()}},v={args:{initialCodedText:l,initialSpans:f,sourceSpans:f,onSave:m(),onCancel:m()}},y={args:{initialCodedText:d,initialSpans:u,sourceSpans:u,onSave:m(),onCancel:m()}},b={name:`Compact (no palette/preview)`,args:{initialCodedText:c,initialSpans:s,sourceSpans:s,onSave:m(),onCancel:m(),compact:!0}},x={args:{initialCodedText:`Les hjelpesidene`,initialSpans:[],sourceSpans:u,onSave:m(),onCancel:m(),compact:!0}},S=[`Empty`,`WithBoldText`,`WithLinks`,`RichContent`,`Compact`,`MissingCodes`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: "",
    initialSpans: [],
    sourceSpans: simpleBoldSpans,
    onSave: fn(),
    onCancel: fn(),
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: simpleBoldCodedText,
    initialSpans: simpleBoldSpans,
    sourceSpans: simpleBoldSpans,
    onSave: fn(),
    onCancel: fn(),
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: linkAndItalicCodedText,
    initialSpans: linkAndItalicSpans,
    sourceSpans: linkAndItalicSpans,
    onSave: fn(),
    onCancel: fn(),
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: richCodedText,
    initialSpans: richSpans,
    sourceSpans: richSpans,
    onSave: fn(),
    onCancel: fn(),
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Compact (no palette/preview)",
  args: {
    initialCodedText: simpleBoldCodedText,
    initialSpans: simpleBoldSpans,
    sourceSpans: simpleBoldSpans,
    onSave: fn(),
    onCancel: fn(),
    compact: true,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    initialCodedText: "Les hjelpesidene",
    initialSpans: [],
    sourceSpans: richSpans,
    onSave: fn(),
    onCancel: fn(),
    compact: true,
  },
}`,...x.parameters?.docs?.source},description:{story:`Editing in place: what the original holds and the text does not is a row of buttons.`,...x.parameters?.docs?.description}}}})))()}C();export{b as Compact,g as Empty,x as MissingCodes,y as RichContent,_ as WithBoldText,v as WithLinks,S as __namedExportsOrder,h as default};