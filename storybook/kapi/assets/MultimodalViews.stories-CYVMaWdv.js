import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gd as t,Ql as n,eu as r,pd as i}from"./iframe-D1XPoy0q.js";import{f as a,m as o,r as s}from"./FilePreview-CxjcSgYZ.js";import{t as c}from"./preview-DkLBOaIa.js";function l(e,t){return{format:e,root:t,stats:{layers:0,groups:0,blocks:0,data:0,media:0,runs:0}}}function u(e,t,n,r,i){return{kind:`block`,id:e,type:`subtitle`,source:[{text:r}],targets:i?{"fr-FR":[{text:i}]}:void 0,timing:{startMs:t,endMs:n}}}function d(e,t,n,r,i,a,o){return{kind:`block`,id:e,type:`line`,source:[{text:a}],geometry:{x:t,y:n,w:r,h:i,resolution:100},structure:{role:o}}}var f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{r(),f=t(),c(),p=i(),m={title:`Lab/PreviewKit/Multimodal`,parameters:{layout:`padded`}},h=l(`vtt`,[{kind:`layer`,id:`doc`,name:`talk.vtt`,children:[u(`c1`,0,2500,`Welcome to the show.`,`Bienvenue à l'émission.`),u(`c2`,2500,5e3,`Today we explore localization.`,`Aujourd'hui, nous explorons la localisation.`),u(`c3`,5e3,8e3,`Let's begin.`,`Commençons.`)]}]),g=`data:image/svg+xml;base64,`+btoa(`<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='400' height='300' fill='#0f172a'/><text x='20' y='64' fill='#f8fafc' font-family='sans-serif' font-size='30'>Invoice</text><text x='20' y='150' fill='#cbd5e1' font-family='sans-serif' font-size='20'>Total: $42.00</text></svg>`),_=l(`image`,[{kind:`media`,id:`m1`,media:{mimeType:`image/svg+xml`,filename:`invoice.svg`,uri:g}},d(`o1`,5,14,22,12,`Invoice`,`heading`),d(`o2`,5,42,36,9,`Total: $42.00`,`paragraph`)]),v={name:`Subtitle timeline`,render:()=>(0,p.jsx)(a,{tree:h,currentTimeMs:3e3,className:`max-w-2xl`})},y=()=>{let[e,t]=(0,f.useState)(null);return(0,p.jsx)(o,{src:g,tree:_,selectedBlockId:e,onSelectBlock:t,alt:n(`jOCRJoX4CjL`,`Invoice`),className:`max-w-md`})},b={name:`Image OCR overlay`,render:()=>(0,p.jsx)(y,{})},x={name:`Image in DocumentViewer`,render:()=>(0,p.jsx)(s,{tree:_,filename:`invoice.svg`,resolveMediaUrl:e=>e.media?.uri,className:`max-w-2xl`})},S={name:`Subtitles in DocumentViewer`,render:()=>(0,p.jsx)(s,{tree:h,filename:`talk.vtt`,className:`max-w-2xl`})},C=[`Subtitles`,`ImageOCR`,`ImageInViewer`,`SubtitlesInViewer`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Subtitle timeline",
  render: () => <SubtitleTimeline tree={subtitleTree} currentTimeMs={3000} className="max-w-2xl" />,
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Image OCR overlay",
  render: () => <MediaCanvasDemo />,
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Image in DocumentViewer",
  render: () => (
    <DocumentViewer
      tree={imageTree}
      filename="invoice.svg"
      resolveMediaUrl={(n) => n.media?.uri}
      className="max-w-2xl"
    />
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Subtitles in DocumentViewer",
  render: () => <DocumentViewer tree={subtitleTree} filename="talk.vtt" className="max-w-2xl" />,
}`,...S.parameters?.docs?.source}}}})))()}w();export{x as ImageInViewer,b as ImageOCR,v as Subtitles,S as SubtitlesInViewer,C as __namedExportsOrder,m as default};