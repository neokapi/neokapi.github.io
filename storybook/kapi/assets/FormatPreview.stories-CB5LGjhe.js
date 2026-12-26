import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ed as t,_u as n,gu as r,hu as i,if as a}from"./iframe-DE5UTKc7.js";import{t as o}from"./FormatPreview-BQiD6CUy.js";import{t as s}from"./preview-vfv9GU9F.js";import{a as c,c as l,i as u,l as d,n as f,o as p,r as m,s as h,u as g}from"./previewFixtures-DPVgJr8x.js";function _({effect:e}){let[t,n]=v.useState(`source`);return y.jsxs(`div`,{className:`flex max-w-md flex-col gap-3`,children:[y.jsx(`button`,{type:`button`,className:`self-start rounded-md border px-3 py-1 text-sm`,onClick:()=>n(e=>e===`source`?`fr-FR`:`source`),children:r(`eirSCFbOIpZ`,`Show {value}`,{},{value:t===`source`?i(`f8KNprzOrVu`,`target (fr-FR)`):i(`5x9rKtROkbT`,`source`)})}),y.jsx(o,{tree:f,side:t,transition:e})]})}var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),v=a(),s(),c(),y=t(),b={title:`Lab/PreviewKit/FormatPreview`,component:o,parameters:{layout:`padded`}},x={render:()=>y.jsx(o,{tree:d,className:`max-w-md`})},S={render:()=>y.jsx(o,{tree:g,className:`max-w-lg`})},C={render:()=>y.jsx(o,{tree:m,className:`max-w-2xl`})},w={name:`Doc (docx)`,render:()=>y.jsx(o,{tree:f,className:`max-w-lg`})},T={render:()=>y.jsx(o,{tree:h,className:`max-w-lg`})},E={name:`Keyed table (json)`,render:()=>y.jsx(o,{tree:p,className:`max-w-lg`})},D={name:`Entry list (json, keyed off)`,render:()=>y.jsx(o,{tree:p,keyed:!1,className:`max-w-lg`})},O={name:`Paged (pdf)`,render:()=>y.jsx(o,{tree:l,className:`max-w-lg`})},k={name:`Generic fallback (sections)`,render:()=>y.jsx(o,{tree:u,className:`max-w-lg`})},A={name:`Annotations (overlays)`,render:()=>y.jsxs(`div`,{className:`flex flex-wrap gap-6`,children:[y.jsxs(`div`,{className:`max-w-sm flex-1`,children:[y.jsx(`p`,{className:`mb-2 text-sm font-semibold text-muted-foreground`,children:i(`9km8MPShEmY`,`Annotations on`)}),y.jsx(o,{tree:h,annotations:!0})]}),y.jsxs(`div`,{className:`max-w-sm flex-1`,children:[y.jsx(`p`,{className:`mb-2 text-sm font-semibold text-muted-foreground`,children:i(`luHs2JNRQJc`,`Annotations off`)}),y.jsx(o,{tree:h,annotations:!1})]})]})},j={name:`Source vs target (EN → FR)`,render:()=>y.jsxs(`div`,{className:`flex flex-wrap gap-6`,children:[y.jsxs(`div`,{className:`max-w-md flex-1`,children:[y.jsx(`p`,{className:`mb-2 text-sm font-semibold text-muted-foreground`,children:i(`aRCOSqSyow2`,`Source`)}),y.jsx(o,{tree:d,side:`source`})]}),y.jsxs(`div`,{className:`max-w-md flex-1`,children:[y.jsx(`p`,{className:`mb-2 text-sm font-semibold text-muted-foreground`,children:i(`8iFrIdX3mrE`,`Target · fr-FR`)}),y.jsx(o,{tree:d,side:`fr-FR`})]})]})},M={name:`Transition · typewriter`,render:()=>y.jsx(_,{effect:`typewriter`})},N={name:`Transition · crossfade`,render:()=>y.jsx(_,{effect:`crossfade`})},P=[`Slides`,`Sheet`,`SheetWithAFarCell`,`DocxPage`,`Markdown`,`JsonKeys`,`JsonList`,`PdfPages`,`GenericSections`,`Annotations`,`SourceVsTarget`,`Typewriter`,`Crossfade`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <FormatPreview tree={pptxTree} className="max-w-md" />,
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <FormatPreview tree={xlsxTree} className="max-w-lg" />,
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <FormatPreview tree={farCellTree} className="max-w-2xl" />,
}`,...C.parameters?.docs?.source},description:{story:`Blank stretches are drawn as one row or column when a cell stands far away.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Doc (docx)",
  render: () => <FormatPreview tree={docxTree} className="max-w-lg" />,
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <FormatPreview tree={mdTree} className="max-w-lg" />,
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Keyed table (json)",
  render: () => <FormatPreview tree={jsonTree} className="max-w-lg" />,
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Entry list (json, keyed off)",
  render: () => <FormatPreview tree={jsonTree} keyed={false} className="max-w-lg" />,
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Paged (pdf)",
  render: () => <FormatPreview tree={pdfTree} className="max-w-lg" />,
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Generic fallback (sections)",
  render: () => <FormatPreview tree={genericTree} className="max-w-lg" />,
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Annotations (overlays)",
  render: () => (
    <div className="flex flex-wrap gap-6">
      <div className="max-w-sm flex-1">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">Annotations on</p>
        <FormatPreview tree={mdTree} annotations />
      </div>
      <div className="max-w-sm flex-1">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">Annotations off</p>
        <FormatPreview tree={mdTree} annotations={false} />
      </div>
    </div>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Source vs target (EN → FR)",
  render: () => (
    <div className="flex flex-wrap gap-6">
      <div className="max-w-md flex-1">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">Source</p>
        <FormatPreview tree={pptxTree} side="source" />
      </div>
      <div className="max-w-md flex-1">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">Target · fr-FR</p>
        <FormatPreview tree={pptxTree} side="fr-FR" />
      </div>
    </div>
  ),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "Transition · typewriter",
  render: () => <TransitionDemo effect="typewriter" />,
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Transition · crossfade",
  render: () => <TransitionDemo effect="crossfade" />,
}`,...N.parameters?.docs?.source}}}})))()}F();export{A as Annotations,N as Crossfade,w as DocxPage,k as GenericSections,E as JsonKeys,D as JsonList,T as Markdown,O as PdfPages,S as Sheet,C as SheetWithAFarCell,x as Slides,j as SourceVsTarget,M as Typewriter,P as __namedExportsOrder,b as default};