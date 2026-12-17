import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{t as i,u as a}from"./review-eXmKufN8.js";var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),o=r(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Review/HistoryCard`,component:a,tags:[`autodocs`],parameters:{docs:{description:{component:`What this unit said before, and the wording the content memory already holds for it. Both halves carry their text; a prior approval whose governing context has moved is marked in muted ink, because the mark describes the context and the findings belong to the Checks card. A surface with a write offers the match's wording.`}}},args:{sourceLocale:`en-US`,locale:`fr-FR`},render:e=>(0,o.jsx)(`div`,{className:`w-[28rem]`,children:(0,o.jsx)(a,{...e})})},l={name:`Approved before, under the current context`,args:{history:{prior:{source:`Hello {name}`,target:`Bonjour {name}`,governed:!0},match:{score:100,source:`Hello {name}`,target:`Bonjour {name}`,kind:`exact`}}}},u={name:`Approved before, under a context that has moved`,args:{history:{prior:{source:`Hi {name}`,target:`Salut {name}`,governed:!1},match:{score:88,source:`Hello {name}!`,target:`Bonjour {name} !`,kind:`fuzzy`}}}},d={name:`Match only, on a surface that can take it (platform)`,args:{history:{match:{score:92,source:`Reset your password`,target:`Réinitialisez votre mot de passe`,kind:`fuzzy`}},onUseMatch:s()}},f={name:`The content memory has not been read into this copy`,args:{history:{unread:!0}}},p={name:`Nothing approved, no close match`,args:{history:{},emptyText:`Nothing has been approved for this unit yet, and the content memory holds no close match.`}},m={args:{loading:!0}},h={globals:{theme:`dark`},args:{history:{prior:{source:`Hi {name}`,target:`Salut {name}`,governed:!1},match:{score:88,source:`Hello {name}!`,target:`Bonjour {name} !`,kind:`fuzzy`}},onUseMatch:s()}},g=[`ContextUnchanged`,`ContextMoved`,`MatchWithWrite`,`Unread`,`Empty`,`Loading`,`Dark`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Approved before, under the current context",
  args: {
    history: {
      prior: { source: "Hello {name}", target: "Bonjour {name}", governed: true },
      match: { score: 100, source: "Hello {name}", target: "Bonjour {name}", kind: "exact" },
    },
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Approved before, under a context that has moved",
  args: {
    history: {
      prior: { source: "Hi {name}", target: "Salut {name}", governed: false },
      match: { score: 88, source: "Hello {name}!", target: "Bonjour {name} !", kind: "fuzzy" },
    },
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Match only, on a surface that can take it (platform)",
  args: {
    history: {
      match: {
        score: 92,
        source: "Reset your password",
        target: "Réinitialisez votre mot de passe",
        kind: "fuzzy",
      },
    },
    onUseMatch: fn(),
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "The content memory has not been read into this copy",
  args: { history: { unread: true } },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Nothing approved, no close match",
  args: {
    history: {},
    emptyText:
      "Nothing has been approved for this unit yet, and the content memory holds no close match.",
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { loading: true },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  globals: { theme: "dark" },
  args: {
    history: {
      prior: { source: "Hi {name}", target: "Salut {name}", governed: false },
      match: { score: 88, source: "Hello {name}!", target: "Bonjour {name} !", kind: "fuzzy" },
    },
    onUseMatch: fn(),
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{u as ContextMoved,l as ContextUnchanged,h as Dark,p as Empty,m as Loading,d as MatchWithWrite,f as Unread,g as __namedExportsOrder,c as default};