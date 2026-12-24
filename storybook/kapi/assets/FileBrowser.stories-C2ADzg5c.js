import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{bd as t}from"./iframe-Csv0B7Ym.js";import{i as n,t as r}from"./preview-w_g5aG3h.js";import{o as i,t as a}from"./previewFixtures-Ds42HbJU.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{r(),i(),o=t(),s={title:`Lab/PreviewKit/FileBrowser`,component:n,parameters:{layout:`padded`}},c=e=>new Uint8Array(e),l=a.map((e,t)=>({...e,bytes:c(900+t*1300)})),u={render:()=>o.jsx(n,{files:l,defaultView:`grid`})},d={name:`List`,render:()=>o.jsx(n,{files:l,defaultView:`list`})},f={name:`onOpen callback (no inline viewer)`,render:()=>o.jsx(n,{files:l,onOpen:e=>window.alert(`Open ${e.filename}`)})},p=[`Grid`,`ListView`,`Callback`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => <FileBrowser files={files} defaultView="grid" />,
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "List",
  render: () => <FileBrowser files={files} defaultView="list" />,
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "onOpen callback (no inline viewer)",
  render: () => <FileBrowser files={files} onOpen={(f) => window.alert(\`Open \${f.filename}\`)} />,
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as Callback,u as Grid,d as ListView,p as __namedExportsOrder,s as default};