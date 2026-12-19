import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{pd as t}from"./iframe-CB6hGZgO.js";import{a as n,n as r,t as i}from"./schema-story-Bhu9-lL4.js";var a,o,s,c,l,u;function d(){return(d=e((()=>{n(),a=t(),o={title:`Formats & Tools/Formats/Plain Text/Plain Text Format`,parameters:{layout:`padded`}},s={name:`Native Configuration`,render:()=>(0,a.jsx)(r,{schemaName:`plaintext`,source:`builtIn`})},c={name:`Okapi Configuration`,render:()=>(0,a.jsx)(r,{schemaName:`okf_plaintext`,source:`bridge`})},l={name:`Side by Side`,render:()=>(0,a.jsx)(i,{nativeName:`plaintext`,okapiName:`okf_plaintext`})},u=[`NativeConfig`,`OkapiConfig`,`Compare`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: "Native Configuration",
  render: () => <FormatConfig schemaName="plaintext" source="builtIn" />,
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Okapi Configuration",
  render: () => <FormatConfig schemaName="okf_plaintext" source="bridge" />,
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Side by Side",
  render: () => <FormatCompare nativeName="plaintext" okapiName="okf_plaintext" />,
}`,...l.parameters?.docs?.source}}}})))()}d();export{l as Compare,s as NativeConfig,c as OkapiConfig,u as __namedExportsOrder,o as default};