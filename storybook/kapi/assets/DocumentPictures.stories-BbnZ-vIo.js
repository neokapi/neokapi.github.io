import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{fd as t}from"./iframe-BvxEQBxo.js";import{n,t as r}from"./DocumentViewer-BALKZ5Fl.js";import{n as i,t as a}from"./FormatPreview-DXX1RsRr.js";var o,s,c,l,u,d;function f(){return(f=e((()=>{o=`https://example.com/seen.png`,s=`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="48"><rect width="120" height="48" rx="6" fill="#0f766e"/></svg>`)}`,c=(e,t,n)=>({ph:{id:e,type:`media:image`,equiv:`img`,attrs:{src:t,alt:n}}}),l={layers:0,groups:0,blocks:2,data:0,media:0,runs:0},u={format:`html`,stats:l,root:[{kind:`block`,id:`p1`,name:`p1`,type:`paragraph`,translatable:!0,source:[{text:`The harbour opens at six. `},c(`1`,o,`Harbour at noon`)]}],render:{role:`document`,children:[{role:`paragraph`,runs:[{text:`The harbour opens at six. `},c(`1`,o,`Harbour at noon`)]},{role:`paragraph`,runs:[c(`2`,s,`Harbour flag`)]}]}},d=(e,t=`https://example.com/seen`)=>({format:e.split(`/`)[0],stats:{...l,media:1},root:[{kind:`media`,id:`m1`,name:`m1`,media:{mimeType:e,uri:t}}]})})))()}var p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),i(),f(),p=t(),m={title:`Preview/Pictures in a document`,parameters:{docs:{description:{component:`A preview requests nothing a document names. A picture on the web shows its text, and one that holds its own bytes is drawn.`}}}},h={render:()=>p.jsx(a,{tree:u,className:`max-w-xl p-4`})},g={render:()=>p.jsx(a,{tree:u,className:`max-w-xl p-4`,resolveImage:()=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="48"><rect width="120" height="48" fill="#b45309"/></svg>`)}`})},_={render:()=>p.jsx(r,{filename:`harbour`,tree:d(`image/png`),defaultTab:`media`,className:`max-w-xl`})},v={render:()=>p.jsx(r,{filename:`harbour`,tree:d(`video/mp4`),defaultTab:`media`,className:`max-w-xl`})},y=[`OnTheWebAndItsOwn`,`ResolvedByTheHost`,`PictureFileOnTheWeb`,`FilmOnTheWeb`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <FormatPreview tree={ofTheWeb} className="max-w-xl p-4" />,
}`,...h.parameters?.docs?.source},description:{story:`One picture on the web, and one that holds its own bytes.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormatPreview
      tree={ofTheWeb}
      className="max-w-xl p-4"
      resolveImage={() =>
        \`data:image/svg+xml,\${encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="48"><rect width="120" height="48" fill="#b45309"/></svg>',
        )}\`
      }
    />
  ),
}`,...g.parameters?.docs?.source},description:{story:`The host answers for the address, and the picture is drawn.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DocumentViewer
      filename="harbour"
      tree={withMedia("image/png")}
      defaultTab="media"
      className="max-w-xl"
    />
  ),
}`,..._.parameters?.docs?.source},description:{story:`A picture file whose own address is on the web.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DocumentViewer
      filename="harbour"
      tree={withMedia("video/mp4")}
      defaultTab="media"
      className="max-w-xl"
    />
  ),
}`,...v.parameters?.docs?.source},description:{story:`A film whose own address is on the web.`,...v.parameters?.docs?.description}}}})))()}b();export{v as FilmOnTheWeb,h as OnTheWebAndItsOwn,_ as PictureFileOnTheWeb,g as ResolvedByTheHost,y as __namedExportsOrder,m as default};