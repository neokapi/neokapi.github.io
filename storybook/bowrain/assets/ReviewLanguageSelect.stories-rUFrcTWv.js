import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./react-CmFeEs_D.js";import{t as i}from"./jsx-runtime-CGQs7z0l.js";import{g as a,t as o}from"./review-eXmKufN8.js";function s(e){let[t,n]=(0,c.useState)(e.value??`*`);return(0,l.jsx)(a,{lanes:p,allPending:44,...e,value:t,onChange:n})}var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),c=r(),o(),l=i(),t(),{expect:u,userEvent:d,within:f}=__STORYBOOK_MODULE_TEST__,p=[{language:`en-US`,source:!0,pending:3},{language:`fr-FR`,pending:24},{language:`de-DE`,pending:11},{language:`ja-JP`,pending:0},{language:`pt-BR`,pending:6}],m=[{language:`en-US`,source:!0,pending:12},...[`fr-FR`,`fr-CA`,`de-DE`,`es-ES`,`es-MX`,`it-IT`,`ja-JP`,`ko-KR`,`nb-NO`,`nl-NL`,`pl-PL`,`pt-BR`,`sv-SE`,`zh-Hans`,`zh-Hant`].map((e,t)=>({language:e,pending:t*7%19}))],h={title:`Review/ReviewLanguageSelect`,component:a,parameters:{layout:`centered`,docs:{description:{component:`The one control a review surface offers for choosing what it reads. One list holds every language the project has review work in, the source among them, so picking the source opens the author's own wording the same way picking French opens the French review. Both kapi desktop and the platform draw this one control.`}}}},g={render:()=>(0,l.jsx)(s,{value:`*`,allowAll:!0})},_={render:()=>(0,l.jsx)(s,{value:`fr-FR`,allowAll:!0})},v={render:()=>(0,l.jsx)(s,{value:`en-US`,allowAll:!0})},y={render:()=>(0,l.jsx)(s,{value:`fr-FR`,lanes:[{language:`en-US`,source:!0},{language:`fr-FR`},{language:`de-DE`}]})},b={render:()=>(0,l.jsx)(s,{value:`*`,allowAll:!0,allPending:0,lanes:[{language:`en-US`,source:!0,pending:0},{language:`fr-FR`,pending:0},{language:`de-DE`,pending:0}]})},x={render:()=>(0,l.jsx)(s,{value:`fr-FR`,allowAll:!0}),play:async({canvasElement:e})=>{let t=f(e);await d.click(t.getByRole(`combobox`));let n=f(document.body);await u(await n.findByText(/American English/)).toBeInTheDocument()}},S={render:()=>(0,l.jsx)(s,{value:`*`,allowAll:!0,allPending:137,lanes:m}),play:async({canvasElement:e})=>{let t=f(e);await d.click(t.getByRole(`combobox`));let n=f(document.body);await d.type(await n.findByPlaceholderText(`Search languages`),`Chinese`),await u(document.querySelectorAll(`[data-slot='review-language-option']`).length).toBeLessThan(m.length)}},C={globals:{theme:`dark`},render:()=>(0,l.jsx)(s,{value:`en-US`,allowAll:!0})},w={globals:{theme:`dark`},render:()=>(0,l.jsx)(s,{value:`*`,allowAll:!0,allPending:137,lanes:m}),play:async({canvasElement:e})=>{let t=f(e);await d.click(t.getByRole(`combobox`));let n=f(document.body);await u(await n.findByText(/American English/)).toBeInTheDocument()}},T=[`AllLanguages`,`ATargetLanguage`,`TheSourceLanguage`,`WithoutCounts`,`NothingPending`,`OpenList`,`ManyLanguages`,`Dark`,`DarkOpenList`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <Controlled value={ALL_LANGUAGES} allowAll />,
}`,...g.parameters?.docs?.source},description:{story:`Every language at once, with the total the queue is waiting on. A surface
that mixes languages in one list starts here.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Controlled value="fr-FR" allowAll />,
}`,..._.parameters?.docs?.source},description:{story:`One target language chosen, named rather than shown as a tag in capitals.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <Controlled value="en-US" allowAll />,
}`,...v.parameters?.docs?.source},description:{story:`The source language chosen from the same list. Picking it puts the reviewer
in front of the author's own wording, so they move between judging a
translation and judging the text it was made from without a second control.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Controlled
      value="fr-FR"
      lanes={[{ language: "en-US", source: true }, { language: "fr-FR" }, { language: "de-DE" }]}
    />
  ),
}`,...y.parameters?.docs?.source},description:{story:`A surface that offers the languages of one file rather than a queue counts
nothing, so no entry carries a number and none reads as zero.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Controlled
      value={ALL_LANGUAGES}
      allowAll
      allPending={0}
      lanes={[
        { language: "en-US", source: true, pending: 0 },
        { language: "fr-FR", pending: 0 },
        { language: "de-DE", pending: 0 },
      ]}
    />
  ),
}`,...b.parameters?.docs?.source},description:{story:`A queue with nothing waiting anywhere. The source lane stays selectable, the
one lane a reviewer can always open.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Controlled value="fr-FR" allowAll />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox"));
    // The popover renders in a portal, so the list is found on the document body.
    const list = within(document.body);
    await expect(await list.findByText(/American English/)).toBeInTheDocument();
  },
}`,...x.parameters?.docs?.source},description:{story:`The list open: language names in the reader's own UI language, the tag beside
each, the source marked, and the pending count per language so the choice is
made on the counts.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <Controlled value={ALL_LANGUAGES} allowAll allPending={137} lanes={manyLanes} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox"));
    const list = within(document.body);
    await userEvent.type(await list.findByPlaceholderText("Search languages"), "Chinese");
    await expect(
      document.querySelectorAll("[data-slot='review-language-option']").length,
    ).toBeLessThan(manyLanes.length);
  },
}`,...S.parameters?.docs?.source},description:{story:`A workspace with sixteen languages. Typing narrows the list by name or by
tag, so a long list stays one control rather than a scroll.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  globals: { theme: "dark" },
  render: () => <Controlled value="en-US" allowAll />,
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  globals: { theme: "dark" },
  render: () => <Controlled value={ALL_LANGUAGES} allowAll allPending={137} lanes={manyLanes} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("combobox"));
    const list = within(document.body);
    await expect(await list.findByText(/American English/)).toBeInTheDocument();
  },
}`,...w.parameters?.docs?.source},description:{story:`The long list in the dark theme, open on its counts.`,...w.parameters?.docs?.description}}}})))()}E();export{_ as ATargetLanguage,g as AllLanguages,C as Dark,w as DarkOpenList,S as ManyLanguages,b as NothingPending,x as OpenList,v as TheSourceLanguage,y as WithoutCounts,T as __namedExportsOrder,h as default};