import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./licenses-dialog-CEqP9bup.js";function r(e){let t=window.fetch;return window.fetch=(n,r)=>{let i=String(n);if(!i.startsWith(`/licenses/`))return t(n,r);let a=e[i];return Promise.resolve(new Response(a??``,{status:a?200:404}))},()=>{window.fetch=t}}var i,a,o,s;function c(){return(c=e((()=>{t(),i={title:`Foundations/LicensesDialog`,component:n,args:{open:!0,onOpenChange:()=>{}}},a={beforeEach:()=>r({"/licenses/libraries.txt":`Kapi

  Apache License
  Version 2.0, January 2004`,"/licenses/packages.md":`## react

MIT License`})},o={beforeEach:()=>r({})},s=[`Texts`,`BuildWithoutTheTexts`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  beforeEach: () =>
    answerWith({
      "/licenses/libraries.txt": "Kapi\\n\\n  Apache License\\n  Version 2.0, January 2004",
      "/licenses/packages.md": "## react\\n\\nMIT License",
    }),
}`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ beforeEach: () => answerWith({}) }`,...o.parameters?.docs?.source}}}})))()}c();export{o as BuildWithoutTheTexts,a as Texts,s as __namedExportsOrder,i as default};