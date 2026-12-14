import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{hu as t,mu as n,pu as r}from"./iframe-q9oMx0bv.js";import{t as i}from"./react-DhWBMtWe.js";import{t as a}from"./jsx-runtime-IuMkZvhw.js";import{t as o}from"./FormatPreview-XwM1HGv7.js";import{t as s}from"./preview-CWbcUkII.js";import{a as c,c as l,i as u,l as d,o as f,r as p,s as m,u as h}from"./previewFixtures-Bc9D9eHF.js";function g({effect:e}){let[t,i]=(0,_.useState)(`source`);return(0,v.jsxs)(`div`,{className:`flex max-w-md flex-col gap-3`,children:[(0,v.jsx)(`button`,{type:`button`,className:`self-start rounded-md border px-3 py-1 text-sm`,onClick:()=>i(e=>e===`source`?`fr-FR`:`source`),children:n(`eirSCFbOIpZ`,`Show {value}`,{},{value:t===`source`?r(`f8KNprzOrVu`,`target (fr-FR)`):r(`5x9rKtROkbT`,`source`)})}),(0,v.jsx)(o,{tree:p,side:t,transition:e})]})}var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{t(),_=i(),s(),c(),v=a(),y={title:`Lab/PreviewKit/FormatPreview`,component:o,parameters:{layout:`padded`}},b={render:()=>(0,v.jsx)(o,{tree:d,className:`max-w-md`})},x={render:()=>(0,v.jsx)(o,{tree:h,className:`max-w-lg`})},S={name:`Doc (docx)`,render:()=>(0,v.jsx)(o,{tree:p,className:`max-w-lg`})},C={render:()=>(0,v.jsx)(o,{tree:m,className:`max-w-lg`})},w={name:`Keyed table (json)`,render:()=>(0,v.jsx)(o,{tree:f,className:`max-w-lg`})},T={name:`Entry list (json, keyed off)`,render:()=>(0,v.jsx)(o,{tree:f,keyed:!1,className:`max-w-lg`})},E={name:`Paged (pdf)`,render:()=>(0,v.jsx)(o,{tree:l,className:`max-w-lg`})},D={name:`Generic fallback (sections)`,render:()=>(0,v.jsx)(o,{tree:u,className:`max-w-lg`})},O={name:`Annotations (overlays)`,render:()=>(0,v.jsxs)(`div`,{className:`flex flex-wrap gap-6`,children:[(0,v.jsxs)(`div`,{className:`max-w-sm flex-1`,children:[(0,v.jsx)(`p`,{className:`mb-2 text-sm font-semibold text-muted-foreground`,children:r(`9km8MPShEmY`,`Annotations on`)}),(0,v.jsx)(o,{tree:m,annotations:!0})]}),(0,v.jsxs)(`div`,{className:`max-w-sm flex-1`,children:[(0,v.jsx)(`p`,{className:`mb-2 text-sm font-semibold text-muted-foreground`,children:r(`luHs2JNRQJc`,`Annotations off`)}),(0,v.jsx)(o,{tree:m,annotations:!1})]})]})},k={name:`Source vs target (EN → FR)`,render:()=>(0,v.jsxs)(`div`,{className:`flex flex-wrap gap-6`,children:[(0,v.jsxs)(`div`,{className:`max-w-md flex-1`,children:[(0,v.jsx)(`p`,{className:`mb-2 text-sm font-semibold text-muted-foreground`,children:r(`aRCOSqSyow2`,`Source`)}),(0,v.jsx)(o,{tree:d,side:`source`})]}),(0,v.jsxs)(`div`,{className:`max-w-md flex-1`,children:[(0,v.jsx)(`p`,{className:`mb-2 text-sm font-semibold text-muted-foreground`,children:r(`8iFrIdX3mrE`,`Target · fr-FR`)}),(0,v.jsx)(o,{tree:d,side:`fr-FR`})]})]})},A={name:`Transition · typewriter`,render:()=>(0,v.jsx)(g,{effect:`typewriter`})},j={name:`Transition · crossfade`,render:()=>(0,v.jsx)(g,{effect:`crossfade`})},M=[`Slides`,`Sheet`,`DocxPage`,`Markdown`,`JsonKeys`,`JsonList`,`PdfPages`,`GenericSections`,`Annotations`,`SourceVsTarget`,`Typewriter`,`Crossfade`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <FormatPreview tree={pptxTree} className="max-w-md" />
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <FormatPreview tree={xlsxTree} className="max-w-lg" />
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Doc (docx)",
  render: () => <FormatPreview tree={docxTree} className="max-w-lg" />
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <FormatPreview tree={mdTree} className="max-w-lg" />
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Keyed table (json)",
  render: () => <FormatPreview tree={jsonTree} className="max-w-lg" />
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Entry list (json, keyed off)",
  render: () => <FormatPreview tree={jsonTree} keyed={false} className="max-w-lg" />
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Paged (pdf)",
  render: () => <FormatPreview tree={pdfTree} className="max-w-lg" />
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Generic fallback (sections)",
  render: () => <FormatPreview tree={genericTree} className="max-w-lg" />
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Annotations (overlays)",
  render: () => <div className="flex flex-wrap gap-6">
      <div className="max-w-sm flex-1">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">Annotations on</p>
        <FormatPreview tree={mdTree} annotations />
      </div>
      <div className="max-w-sm flex-1">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">Annotations off</p>
        <FormatPreview tree={mdTree} annotations={false} />
      </div>
    </div>
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Source vs target (EN → FR)",
  render: () => <div className="flex flex-wrap gap-6">
      <div className="max-w-md flex-1">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">Source</p>
        <FormatPreview tree={pptxTree} side="source" />
      </div>
      <div className="max-w-md flex-1">
        <p className="mb-2 text-sm font-semibold text-muted-foreground">Target · fr-FR</p>
        <FormatPreview tree={pptxTree} side="fr-FR" />
      </div>
    </div>
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Transition · typewriter",
  render: () => <TransitionDemo effect="typewriter" />
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Transition · crossfade",
  render: () => <TransitionDemo effect="crossfade" />
}`,...j.parameters?.docs?.source}}}})))()}N();export{O as Annotations,j as Crossfade,S as DocxPage,D as GenericSections,w as JsonKeys,T as JsonList,C as Markdown,E as PdfPages,x as Sheet,b as Slides,k as SourceVsTarget,A as Typewriter,M as __namedExportsOrder,y as default};