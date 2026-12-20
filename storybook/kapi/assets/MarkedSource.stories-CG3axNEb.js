import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{pd as t}from"./iframe-D1XPoy0q.js";import{n,t as r}from"./MarkedSource-Cw2JmhEj.js";import{c as i,o as a,v as o}from"./fixtures-DdyaT18U.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),s=t(),c=`localization is key in content memory work and each term matters`,l={title:`Editor/Core/MarkedSource`,component:r,tags:[`autodocs`],decorators:[e=>(0,s.jsx)(`div`,{style:{maxWidth:600,padding:16,fontSize:14,lineHeight:1.6},children:(0,s.jsx)(e,{})})]},u={args:{text:c,termMatches:o}},d={args:{text:`The localization process requires careful attention.`,termMatches:[{source_term:`localization`,target_terms:[`localisation`],domain:`i18n`,status:`preferred`,start:4,end:16}]}},f={args:{text:`This sentence has no terminology matches.`,termMatches:[]}},p={args:{text:`internationalization is a complex process.`,termMatches:[a]}},m={args:{text:`Use localization and translation tools.`,termMatches:[{source_term:`localization`,target_terms:[`localisation`],domain:`i18n`,status:`preferred`,start:4,end:16},{source_term:`translation`,target_terms:[`traduction`],domain:`i18n`,status:`approved`,start:21,end:32}]}},h=[`MultipleMatches`,`SingleMatch`,`NoMatches`,`DeprecatedTerm`,`AdjacentMatches`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    text: sampleText,
    termMatches: sampleTermMatches,
  },
}`,...u.parameters?.docs?.source},description:{story:`Multiple term matches highlighted in source text`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    text: "The localization process requires careful attention.",
    termMatches: [
      {
        source_term: "localization",
        target_terms: ["localisation"],
        domain: "i18n",
        status: "preferred",
        start: 4,
        end: 16,
      },
    ],
  },
}`,...d.parameters?.docs?.source},description:{story:`Single term match`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    text: "This sentence has no terminology matches.",
    termMatches: [],
  },
}`,...f.parameters?.docs?.source},description:{story:`No matches — renders plain text`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    text: "internationalization is a complex process.",
    termMatches: [deprecatedTermMatch],
  },
}`,...p.parameters?.docs?.source},description:{story:`Deprecated term highlighted`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    text: "Use localization and translation tools.",
    termMatches: [
      {
        source_term: "localization",
        target_terms: ["localisation"],
        domain: "i18n",
        status: "preferred",
        start: 4,
        end: 16,
      },
      {
        source_term: "translation",
        target_terms: ["traduction"],
        domain: "i18n",
        status: "approved",
        start: 21,
        end: 32,
      },
    ],
  },
}`,...m.parameters?.docs?.source},description:{story:`Adjacent matches close together`,...m.parameters?.docs?.description}}}})))()}g();export{m as AdjacentMatches,p as DeprecatedTerm,u as MultipleMatches,f as NoMatches,d as SingleMatch,h as __namedExportsOrder,l as default};