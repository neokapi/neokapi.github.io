import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{t}from"./jsx-runtime-IuMkZvhw.js";import{i as n,n as r,r as i,t as a}from"./GatePrompt-Cz0y8QpN.js";var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),n(),o=t(),{expect:s,fn:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Editor/Changes/ChangePrompts`,parameters:{layout:`padded`}},d={render:()=>(0,o.jsx)(i,{current:{rev:`r:3f2a9c0d41b7e5a8`,text:`Consultez le <x id="1"/>guide<x id="/1"/> avant de commencer.`},locale:`fr-FR`,translation:{action:`save`,language:`French`,mine:`Lisez le <x id="1"/>guide<x id="/1"/> avant de commencer.`},onReapply:c(),onDiscard:c()}),play:async({canvasElement:e})=>{let t=l(e);await s(await t.findByTestId(`stale-current`)).toHaveTextContent(`Consultez le`),await s(t.getByTestId(`stale-mine`)).toHaveTextContent(`Lisez le`),await s(t.getByTestId(`stale-reapply`)).toHaveTextContent(`Save my version`)}},f={render:()=>(0,o.jsx)(i,{current:{rev:`r:91c04be2a7d36f10`,text:`Willkommen bei Neokapi!`},locale:`de-DE`,translation:{action:`establish`,language:`German`},onReapply:c(),onDiscard:c()}),play:async({canvasElement:e})=>{let t=l(e);await s(await t.findByTestId(`stale-reapply`)).toHaveTextContent(`Approve this version`),await s(t.queryByTestId(`stale-mine`)).toBeNull()}},p={render:()=>(0,o.jsx)(i,{current:{rev:`absent`},locale:`de-DE`,translation:{action:`reject`,language:`German`},onReapply:c(),onDiscard:c()}),play:async({canvasElement:e})=>{let t=l(e);await s(t.queryByTestId(`stale-reapply`)).toBeNull(),await s(t.getByTestId(`stale-keep`)).toHaveTextContent(`Close`)}},m={render:()=>(0,o.jsx)(a,{findings:[{rule:`terms.vocabulary`,message:`Use "réglages", not "paramètres"`,fails:!0}],locale:`fr-FR`,translation:{language:`French`,mine:`Ouvrez les paramètres pour changer de langue.`},onOverride:c(),onDismiss:c()}),play:async({canvasElement:e})=>{let t=l(e);await s(await t.findByTestId(`check-finding`)).toHaveTextContent(`réglages`),await s(t.getByTestId(`check-findings-mine`)).toHaveTextContent(`paramètres`),await s(t.getByTestId(`findings-override`)).toHaveTextContent(`Save anyway`)}},h={render:()=>(0,o.jsx)(a,{findings:[{rule:`placeholders.integrity`,message:`Non-deletable Placeholder span "code:variable" is missing from target (1 missing)`,fails:!0},{rule:`placeholders.integrity`,message:`Non-cloneable Opening span "link:hyperlink" was duplicated in target (1 extra)`,fails:!0}],locale:`de-DE`,translation:{language:`German`,mine:`Lesen Sie den <x id="1"/>Leitfaden<x id="/1"/> und den <x id="1"/>Leitfaden<x id="/1"/>.`},onOverride:c(),onDismiss:c()}),play:async({canvasElement:e})=>{let t=l(e);await s(await t.findAllByTestId(`check-finding`)).toHaveLength(2)}},g=[`SaveOverAChangedTranslation`,`ApproveAChangedTranslation`,`DecideOnARemovedTranslation`,`SaveUsesARuledOutTerm`,`SaveBreaksInlineCodes`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <StalePrompt current={{
    rev: "r:3f2a9c0d41b7e5a8",
    text: 'Consultez le <x id="1"/>guide<x id="/1"/> avant de commencer.'
  }} locale="fr-FR" translation={{
    action: "save",
    language: "French",
    mine: 'Lisez le <x id="1"/>guide<x id="/1"/> avant de commencer.'
  }} onReapply={fn()} onDiscard={fn()} />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement);
    await expect(await body.findByTestId("stale-current")).toHaveTextContent("Consultez le");
    await expect(body.getByTestId("stale-mine")).toHaveTextContent("Lisez le");
    await expect(body.getByTestId("stale-reapply")).toHaveTextContent("Save my version");
  }
}`,...d.parameters?.docs?.source},description:{story:`A save over a translation someone else saved, with a link in both versions.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <StalePrompt current={{
    rev: "r:91c04be2a7d36f10",
    text: "Willkommen bei Neokapi!"
  }} locale="de-DE" translation={{
    action: "establish",
    language: "German"
  }} onReapply={fn()} onDiscard={fn()} />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement);
    await expect(await body.findByTestId("stale-reapply")).toHaveTextContent("Approve this version");
    await expect(body.queryByTestId("stale-mine")).toBeNull();
  }
}`,...f.parameters?.docs?.source},description:{story:`An approval of wording that changed after the reviewer read it.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <StalePrompt current={{
    rev: "absent"
  }} locale="de-DE" translation={{
    action: "reject",
    language: "German"
  }} onReapply={fn()} onDiscard={fn()} />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement);
    await expect(body.queryByTestId("stale-reapply")).toBeNull();
    await expect(body.getByTestId("stale-keep")).toHaveTextContent("Close");
  }
}`,...p.parameters?.docs?.source},description:{story:`A decision on a translation someone removed: there is nothing to decide on.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <GatePrompt findings={[{
    rule: "terms.vocabulary",
    message: 'Use "réglages", not "paramètres"',
    fails: true
  }]} locale="fr-FR" translation={{
    language: "French",
    mine: "Ouvrez les paramètres pour changer de langue."
  }} onOverride={fn()} onDismiss={fn()} />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement);
    await expect(await body.findByTestId("check-finding")).toHaveTextContent("réglages");
    await expect(body.getByTestId("check-findings-mine")).toHaveTextContent("paramètres");
    await expect(body.getByTestId("findings-override")).toHaveTextContent("Save anyway");
  }
}`,...m.parameters?.docs?.source},description:{story:`A save that uses a word the terms rule out.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <GatePrompt findings={[{
    rule: "placeholders.integrity",
    message: 'Non-deletable Placeholder span "code:variable" is missing from target (1 missing)',
    fails: true
  }, {
    rule: "placeholders.integrity",
    message: 'Non-cloneable Opening span "link:hyperlink" was duplicated in target (1 extra)',
    fails: true
  }]} locale="de-DE" translation={{
    language: "German",
    mine: 'Lesen Sie den <x id="1"/>Leitfaden<x id="/1"/> und den <x id="1"/>Leitfaden<x id="/1"/>.'
  }} onOverride={fn()} onDismiss={fn()} />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement);
    await expect(await body.findAllByTestId("check-finding")).toHaveLength(2);
  }
}`,...h.parameters?.docs?.source},description:{story:`A save that drops a variable and repeats a link: two findings, codes as chips.`,...h.parameters?.docs?.description}}}})))()}_();export{f as ApproveAChangedTranslation,p as DecideOnARemovedTranslation,h as SaveBreaksInlineCodes,d as SaveOverAChangedTranslation,m as SaveUsesARuledOutTerm,g as __namedExportsOrder,u as default};