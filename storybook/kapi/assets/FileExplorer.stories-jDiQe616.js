import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ed as t,_u as n,hu as r,if as i}from"./iframe-DE5UTKc7.js";import{a,i as o,n as s,r as c,s as l,t as u}from"./FileSelectorField-CZP58gLJ.js";function d({multiple:e,initial:t}){let n=l({}),[r,i]=p.useState(t);return m.jsxs(`div`,{className:`max-w-3xl`,children:[m.jsx(c,{library:n,selection:r,onSelectionChange:i,multiple:e}),m.jsx(`pre`,{className:`mt-3 rounded-md bg-muted p-2 text-xs`,children:JSON.stringify(r,null,2)})]})}function f({multiple:e}){let t=l({}),[n,i]=p.useState(e?{mode:`glob`,paths:[],pattern:`**/*.json`}:{mode:`single`,paths:[`messages.json`]});return m.jsx(`div`,{className:`max-w-xl`,children:m.jsx(u,{label:e?r(`jVUojo7nit7`,`Inputs`):r(`lfGlO1Tc7Hn`,`File`),library:t,selection:n,onSelectionChange:i,multiple:e})})}var p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),p=i(),o(),s(),a(),m=t(),h={title:`Lab/File Explorer`,parameters:{layout:`padded`}},g={render:()=>m.jsx(d,{multiple:!1,initial:{mode:`single`,paths:[`messages.json`]}})},_={render:()=>m.jsx(d,{multiple:!0,initial:{mode:`multi`,paths:[`messages.json`,`app.xliff`]}})},v={render:()=>m.jsx(d,{multiple:!0,initial:{mode:`glob`,paths:[],pattern:`*.json`}})},y={name:`Compact field: single`,render:()=>m.jsx(f,{})},b={name:`Compact field: glob`,render:()=>m.jsx(f,{multiple:!0})},x=[`SingleSelect`,`MultiSelect`,`GlobSelect`,`CompactFieldSingle`,`CompactFieldGlob`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ExplorerDemo multiple={false} initial={{ mode: "single", paths: ["messages.json"] }} />
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ExplorerDemo multiple initial={{ mode: "multi", paths: ["messages.json", "app.xliff"] }} />
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <ExplorerDemo multiple initial={{ mode: "glob", paths: [], pattern: "*.json" }} />,
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: "Compact field: single",
  render: () => <FieldDemo />,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Compact field: glob",
  render: () => <FieldDemo multiple />,
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as CompactFieldGlob,y as CompactFieldSingle,v as GlobSelect,_ as MultiSelect,g as SingleSelect,x as __namedExportsOrder,h as default};