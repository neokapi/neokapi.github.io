import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$l as t,eu as n,pd as r}from"./iframe-BXrXMOkD.js";import{a as i,i as a,n as o,o as s,r as c,t as l}from"./ProjectExplorer-Dcp9nN-q.js";import{i as u,n as d}from"./samples-C5l-eUgE.js";function f({sampleId:e}){let n=u(e);return(0,p.jsxs)(`div`,{style:{maxWidth:640},children:[(0,p.jsx)(`p`,{style:{fontSize:`0.85rem`,opacity:.8},children:t(`bLPh2ZIvHMk`,`{sample.label} ({sample.kind}), targets {TARGETS.join}, flows {value}`,{},{"sample.label":n.label,"sample.kind":n.kind,"TARGETS.join":c.join(`, `),value:l.map(e=>e.id).join(`, `)})}),(0,p.jsx)(`pre`,{style:{background:`var(--ifm-background-surface-color, #f6f7f9)`,padding:`0.8rem`,borderRadius:8,fontSize:`0.8rem`,overflow:`auto`},children:i(n)})]})}var p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),a(),s(),p=r(),m={title:`Lab/Project Explorer`,component:o,parameters:{layout:`padded`}},h={args:{assets:null,defaultSampleId:`json`}},g={name:`Recipe: JSON catalog`,render:()=>(0,p.jsx)(f,{sampleId:`json`})},_={name:`Recipe: Word document`,render:()=>(0,p.jsx)(f,{sampleId:`docx`})},v={name:`Recipe: every sample`,render:()=>(0,p.jsx)(`div`,{style:{display:`grid`,gap:`1rem`},children:d.map(e=>(0,p.jsx)(f,{sampleId:e.id},e.id))})},y=[`Idle`,`RecipeJson`,`RecipeDocx`,`RecipeAll`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { assets: null, defaultSampleId: "json" },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Recipe: JSON catalog",
  render: () => <RecipePreview sampleId="json" />,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Recipe: Word document",
  render: () => <RecipePreview sampleId="docx" />,
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Recipe: every sample",
  render: () => (
    <div style={{ display: "grid", gap: "1rem" }}>
      {WORKSPACE_SAMPLES.map((w) => (
        <RecipePreview key={w.id} sampleId={w.id} />
      ))}
    </div>
  ),
}`,...v.parameters?.docs?.source}}}})))()}b();export{h as Idle,v as RecipeAll,_ as RecipeDocx,g as RecipeJson,y as __namedExportsOrder,m as default};