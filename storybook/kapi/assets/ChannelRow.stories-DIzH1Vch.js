import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Kd as t,pd as n,qd as r}from"./iframe-KKFZf4T2.js";import{n as i,r as a}from"./ChannelMap-oBZ-tiBs.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{t(),a(),o=n(),r(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Channels/ChannelRow`,component:i,tags:[`autodocs`],render:e=>(0,o.jsx)(`ul`,{className:`max-w-2xl divide-y`,children:(0,o.jsx)(i,{...e})})},l={ref:`campaign/promo`,profile:`campaign`,channel:`promo`,declared:!0,voice:`Northsea`,collections:[`Promo`],item_count:142},u={name:`Declared (renameable)`,args:{channel:l,onRename:s()}},d={name:`No voice profile`,args:{channel:{...l,voice:void 0,item_count:0},onRename:s()}},f={name:`Derived (read-only)`,args:{channel:{ref:`blog/news`,profile:`blog`,channel:`news`,declared:!1,collections:[`News`],item_count:3}}},p=[`Declared`,`NoVoiceProfile`,`Derived`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Declared (renameable)",
  args: { channel: declared, onRename: fn() },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "No voice profile",
  args: { channel: { ...declared, voice: undefined, item_count: 0 }, onRename: fn() },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Derived (read-only)",
  args: {
    channel: {
      ref: "blog/news",
      profile: "blog",
      channel: "news",
      declared: false,
      collections: ["News"],
      item_count: 3,
    },
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{u as Declared,f as Derived,d as NoVoiceProfile,p as __namedExportsOrder,c as default};