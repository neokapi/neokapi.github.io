import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{bd as t}from"./iframe-BCGLjDCC.js";import{_ as n,h as r}from"./DocumentViewer-DXL-ZVj6.js";import{t as i}from"./preview-BnA0mwy3.js";import{n as a,o}from"./previewFixtures-Ds42HbJU.js";var s,c,l,u,d,f;function p(){return(p=e((()=>{i(),o(),s=t(),c={title:`Lab/PreviewKit/StructureLayout`,parameters:{layout:`padded`}},l={render:()=>s.jsx(`div`,{className:`max-w-xl rounded-lg border p-3`,children:s.jsx(n,{tree:a})})},u={name:`Structure (French target)`,render:()=>s.jsx(`div`,{className:`max-w-xl rounded-lg border p-3`,children:s.jsx(n,{tree:a,side:`fr-FR`})})},d={render:()=>s.jsx(`div`,{className:`rounded-lg border p-3`,children:s.jsx(r,{tree:a})})},f=[`Structure`,`StructureTargetSide`,`Layout`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-xl rounded-lg border p-3">
      <StructureView tree={doclangTree} />
    </div>
  ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Structure (French target)",
  render: () => (
    <div className="max-w-xl rounded-lg border p-3">
      <StructureView tree={doclangTree} side="fr-FR" />
    </div>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="rounded-lg border p-3">
      <LayoutView tree={doclangTree} />
    </div>
  ),
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Layout,l as Structure,u as StructureTargetSide,f as __namedExportsOrder,c as default};