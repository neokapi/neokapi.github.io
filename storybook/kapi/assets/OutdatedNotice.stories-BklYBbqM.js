import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{fu as t,uu as n,xd as r}from"./iframe-BjR5qF8J.js";import{n as i,t as a}from"./storyEnv-BopFXf0g.js";function o({kind:e,note:t,textId:n}){let{label:r,body:i}=c[e];return s.jsxs(`div`,{className:`outdated-notice`,role:`note`,"aria-label":r,children:[s.jsx(`span`,{className:`outdated-notice__label`,children:r}),s.jsxs(`p`,{className:`outdated-notice__body`,id:n,children:[i,t?` ${t}`:null]})]})}var s,c;function l(){return(l=e((()=>{s=r(),c={interface:{label:`Outdated recording`,body:`The interface has changed since this was recorded. The workflow it demonstrates still applies, but some screens and labels differ from the current release.`},wording:{label:`Outdated wording`,body:`The narration uses terminology that has since been retired. The interface and the behaviour shown are unchanged.`}}})))()}function u({label:e}){return f.jsx(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`center`,aspectRatio:`16 / 9`,borderRadius:8,border:`1px solid color-mix(in srgb, currentColor 22%, transparent)`,background:`color-mix(in srgb, currentColor 8%, transparent)`,opacity:.75,fontSize:13},children:e})}function d({kind:e,note:t,caption:n}){return f.jsxs(`div`,{style:{maxWidth:800,marginBottom:40},children:[f.jsx(`div`,{style:{marginBottom:`0.7rem`},children:f.jsx(o,{kind:e,note:t})}),f.jsx(u,{label:n})]})}var f,p,m,h,g,_,v;function y(){return(y=e((()=>{t(),l(),a(),f=r(),p={title:`Docs/Outdated recording banner`,component:o,decorators:[i],parameters:{layout:`fullscreen`}},m={name:`Interface changed`,render:()=>f.jsx(d,{kind:`interface`,caption:n(`7PvIqKBk80l`,`walkthrough player (kapi-desktop-projects)`)})},h={name:`Wording only`,render:()=>f.jsx(d,{kind:`wording`,caption:n(`g9PkMDEwgIk`,`walkthrough player (bowrain-web-governance)`)})},g={name:`Interface changed, with a specific note`,render:()=>f.jsx(d,{kind:`interface`,note:`The Termbases section is now Terms.`,caption:n(`7PvIqKBk80l`,`walkthrough player (kapi-desktop-projects)`)})},_={name:`Both kinds, for comparison`,render:()=>f.jsxs(f.Fragment,{children:[f.jsx(d,{kind:`interface`,caption:n(`gYa2ntKXtux`,`interface changed`)}),f.jsx(d,{kind:`wording`,caption:n(`4h1rFbm16Zo`,`wording only`)})]})},v=[`InterfaceChanged`,`WordingOnly`,`WithNote`,`BothKinds`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Interface changed",
  render: () => <Embed kind="interface" caption="walkthrough player (kapi-desktop-projects)" />,
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Wording only",
  render: () => <Embed kind="wording" caption="walkthrough player (bowrain-web-governance)" />,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Interface changed, with a specific note",
  render: () => (
    <Embed
      kind="interface"
      note="The Termbases section is now Terms."
      caption="walkthrough player (kapi-desktop-projects)"
    />
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Both kinds, for comparison",
  render: () => (
    <>
      <Embed kind="interface" caption="interface changed" />
      <Embed kind="wording" caption="wording only" />
    </>
  ),
}`,..._.parameters?.docs?.source}}}})))()}y();export{_ as BothKinds,m as InterfaceChanged,g as WithNote,h as WordingOnly,v as __namedExportsOrder,p as default};