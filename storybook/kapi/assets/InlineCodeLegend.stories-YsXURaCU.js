import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bt as t,Sd as n,du as r,ef as i,pu as a,zt as o}from"./iframe-CVicZIk_.js";import{_ as s,a as c,g as l,m as u,u as d}from"./fixtures-BKAwlfA_.js";function f({spans:e}){let[t,n]=p.useState(!0);return t?m.jsx(o,{spans:e,onClose:()=>n(!1)}):m.jsx(`button`,{onClick:()=>n(!0),children:r(`jGflaGpZYvV`,`Show legend`)})}var p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{a(),p=i(),t(),c(),m=n(),h={title:`Editor/Tags/InlineCodeLegend`,component:o,tags:[`autodocs`],decorators:[e=>m.jsx(`div`,{style:{maxWidth:320,padding:16},children:m.jsx(e,{})})]},g={render:()=>m.jsx(f,{spans:u})},_={render:()=>m.jsx(f,{spans:l})},v={render:()=>m.jsx(f,{spans:d})},y={render:()=>m.jsx(f,{spans:s})},b={args:{spans:[],onClose:()=>{}}},x=[`AllTagTypes`,`BoldOnly`,`LinksAndItalic`,`UnknownType`,`Empty`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <LegendWrapper spans={richSpans} />,
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <LegendWrapper spans={simpleBoldSpans} />,
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <LegendWrapper spans={linkAndItalicSpans} />,
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <LegendWrapper spans={unknownTypeSpans} />,
}`,...y.parameters?.docs?.source},description:{story:`A span type no vocabulary pack defines. The chip reads "widget>", derived
from the type name — the bowrain kit's story of the same name renders it
identically, because both kits resolve through one registry.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { spans: [], onClose: () => {} },
}`,...b.parameters?.docs?.source}}}})))()}S();export{g as AllTagTypes,_ as BoldOnly,b as Empty,v as LinksAndItalic,y as UnknownType,x as __namedExportsOrder,h as default};