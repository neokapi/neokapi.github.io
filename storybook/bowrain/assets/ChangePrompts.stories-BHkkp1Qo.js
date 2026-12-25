import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{i,n as a,r as o,t as s}from"./GatePrompt-C8OdnKBh.js";var c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),a(),i(),c=r(),t(),{expect:l,fn:u,within:d}=__STORYBOOK_MODULE_TEST__,f={title:`Editor/Changes/ChangePrompts`,parameters:{layout:`padded`}},p={render:()=>c.jsx(o,{current:{rev:`r:3f2a9c0d41b7e5a8`,text:`Consultez le <x id="1"/>guide<x id="/1"/> avant de commencer.`},locale:`fr-FR`,translation:{action:`save`,language:`French`,mine:`Lisez le <x id="1"/>guide<x id="/1"/> avant de commencer.`},onReapply:u(),onDiscard:u()}),play:async({canvasElement:e})=>{let t=d(e);await l(await t.findByTestId(`stale-current`)).toHaveTextContent(`Consultez le`),await l(t.getByTestId(`stale-mine`)).toHaveTextContent(`Lisez le`),await l(t.getByTestId(`stale-reapply`)).toHaveTextContent(`Save my version`)}},m={render:()=>c.jsx(o,{current:{rev:`r:91c04be2a7d36f10`,text:`Willkommen bei Neokapi!`},locale:`de-DE`,translation:{action:`establish`,language:`German`},onReapply:u(),onDiscard:u()}),play:async({canvasElement:e})=>{let t=d(e);await l(await t.findByTestId(`stale-reapply`)).toHaveTextContent(`Approve this version`),await l(t.queryByTestId(`stale-mine`)).toBeNull()}},h={render:()=>c.jsx(o,{current:{rev:`absent`},locale:`de-DE`,translation:{action:`reject`,language:`German`},onReapply:u(),onDiscard:u()}),play:async({canvasElement:e})=>{let t=d(e);await l(t.queryByTestId(`stale-reapply`)).toBeNull(),await l(t.getByTestId(`stale-keep`)).toHaveTextContent(`Close`)}},g={render:()=>c.jsx(o,{original:!0,current:{rev:`r:5d0b7e4418aa2c93`,text:`Welcome to Fernwell`},locale:`de-DE`,translation:{action:`establish`,language:`German`},onReapply:u(),onDiscard:u()}),play:async({canvasElement:e})=>{let t=d(e);await l(await t.findByText(/Nothing was decided/)).toBeVisible(),await l(t.getAllByRole(`button`)).toHaveLength(1),await l(t.getByRole(`button`)).toHaveTextContent(`Close`)}},_={render:()=>c.jsx(s,{findings:[{rule:`terms.vocabulary`,message:`Use "réglages", not "paramètres"`,fails:!0}],locale:`fr-FR`,translation:{language:`French`,mine:`Ouvrez les paramètres pour changer de langue.`},onOverride:u(),onDismiss:u()}),play:async({canvasElement:e})=>{let t=d(e);await l(await t.findByTestId(`check-finding`)).toHaveTextContent(`réglages`),await l(t.getByTestId(`check-findings-mine`)).toHaveTextContent(`paramètres`),await l(t.getByTestId(`findings-override`)).toHaveTextContent(`Save anyway`)}},v={render:()=>c.jsx(s,{findings:[{rule:`placeholders.integrity`,message:`Non-deletable Placeholder span "code:variable" is missing from target (1 missing)`,fails:!0},{rule:`placeholders.integrity`,message:`Non-cloneable Opening span "link:hyperlink" was duplicated in target (1 extra)`,fails:!0}],locale:`de-DE`,translation:{language:`German`,mine:`Lesen Sie den <x id="1"/>Leitfaden<x id="/1"/> und den <x id="1"/>Leitfaden<x id="/1"/>.`},onOverride:u(),onDismiss:u()}),play:async({canvasElement:e})=>{let t=d(e);await l(await t.findAllByTestId(`check-finding`)).toHaveLength(2)}},y=[`SaveOverAChangedTranslation`,`ApproveAChangedTranslation`,`DecideOnARemovedTranslation`,`ApproveBesideAChangedOriginal`,`SaveUsesARuledOutTerm`,`SaveBreaksInlineCodes`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StalePrompt
      current={{
        rev: "r:3f2a9c0d41b7e5a8",
        text: 'Consultez le <x id="1"/>guide<x id="/1"/> avant de commencer.',
      }}
      locale="fr-FR"
      translation={{
        action: "save",
        language: "French",
        mine: 'Lisez le <x id="1"/>guide<x id="/1"/> avant de commencer.',
      }}
      onReapply={fn()}
      onDiscard={fn()}
    />
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement);
    await expect(await body.findByTestId("stale-current")).toHaveTextContent("Consultez le");
    await expect(body.getByTestId("stale-mine")).toHaveTextContent("Lisez le");
    await expect(body.getByTestId("stale-reapply")).toHaveTextContent("Save my version");
  },
}`,...p.parameters?.docs?.source},description:{story:`A save over a translation someone else saved, with a link in both versions.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StalePrompt
      current={{ rev: "r:91c04be2a7d36f10", text: "Willkommen bei Neokapi!" }}
      locale="de-DE"
      translation={{ action: "establish", language: "German" }}
      onReapply={fn()}
      onDiscard={fn()}
    />
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement);
    await expect(await body.findByTestId("stale-reapply")).toHaveTextContent(
      "Approve this version",
    );
    await expect(body.queryByTestId("stale-mine")).toBeNull();
  },
}`,...m.parameters?.docs?.source},description:{story:`An approval of wording that changed after the reviewer read it.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StalePrompt
      current={{ rev: "absent" }}
      locale="de-DE"
      translation={{ action: "reject", language: "German" }}
      onReapply={fn()}
      onDiscard={fn()}
    />
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement);
    await expect(body.queryByTestId("stale-reapply")).toBeNull();
    await expect(body.getByTestId("stale-keep")).toHaveTextContent("Close");
  },
}`,...h.parameters?.docs?.source},description:{story:`A decision on a translation someone removed: there is nothing to decide on.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StalePrompt
      original
      current={{ rev: "r:5d0b7e4418aa2c93", text: "Welcome to Fernwell" }}
      locale="de-DE"
      translation={{ action: "establish", language: "German" }}
      onReapply={fn()}
      onDiscard={fn()}
    />
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement);
    await expect(await body.findByText(/Nothing was decided/)).toBeVisible();
    await expect(body.getAllByRole("button")).toHaveLength(1);
    await expect(body.getByRole("button")).toHaveTextContent("Close");
  },
}`,...g.parameters?.docs?.source},description:{story:`An approval of a translation whose original changed after the reviewer read it.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <GatePrompt
      findings={[
        { rule: "terms.vocabulary", message: 'Use "réglages", not "paramètres"', fails: true },
      ]}
      locale="fr-FR"
      translation={{ language: "French", mine: "Ouvrez les paramètres pour changer de langue." }}
      onOverride={fn()}
      onDismiss={fn()}
    />
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement);
    await expect(await body.findByTestId("check-finding")).toHaveTextContent("réglages");
    await expect(body.getByTestId("check-findings-mine")).toHaveTextContent("paramètres");
    await expect(body.getByTestId("findings-override")).toHaveTextContent("Save anyway");
  },
}`,..._.parameters?.docs?.source},description:{story:`A save that uses a word the terms rule out.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <GatePrompt
      findings={[
        {
          rule: "placeholders.integrity",
          message:
            'Non-deletable Placeholder span "code:variable" is missing from target (1 missing)',
          fails: true,
        },
        {
          rule: "placeholders.integrity",
          message: 'Non-cloneable Opening span "link:hyperlink" was duplicated in target (1 extra)',
          fails: true,
        },
      ]}
      locale="de-DE"
      translation={{
        language: "German",
        mine: 'Lesen Sie den <x id="1"/>Leitfaden<x id="/1"/> und den <x id="1"/>Leitfaden<x id="/1"/>.',
      }}
      onOverride={fn()}
      onDismiss={fn()}
    />
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement);
    await expect(await body.findAllByTestId("check-finding")).toHaveLength(2);
  },
}`,...v.parameters?.docs?.source},description:{story:`A save that drops a variable and repeats a link: two findings, codes as chips.`,...v.parameters?.docs?.description}}}})))()}b();export{m as ApproveAChangedTranslation,g as ApproveBesideAChangedOriginal,h as DecideOnARemovedTranslation,v as SaveBreaksInlineCodes,p as SaveOverAChangedTranslation,_ as SaveUsesARuledOutTerm,y as __namedExportsOrder,f as default};