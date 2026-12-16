import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{t}from"./react-DhWBMtWe.js";import{t as n}from"./jsx-runtime-IuMkZvhw.js";import{n as r,t as i}from"./EditionEditor-NUqGPIbs.js";function a(e,t={}){return{ref:{doc:`app.kbf`,block:`b1`,edition:e},rev:`r1`,text:``,codes:f,structures:[],...t}}function o(e){let[t,n]=(0,s.useState)([]);return(0,c.jsxs)(`div`,{className:`max-w-xl space-y-3`,children:[(0,c.jsx)(i,{...e,onChange:n}),(0,c.jsx)(`pre`,{className:`text-[11px] text-muted-foreground`,"data-testid":`edits`,children:JSON.stringify(t,null,1)})]})}var s,c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{s=t(),r(),c=n(),{expect:l,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__,f={"1/":{kind:`placeholder`,type:`code:variable`,equiv:`count`},2:{kind:`paired`,type:`fmt:bold`}},p={text:`<x id="1/"/> <x id="2"/>files<x id="/2"/>`,codes:f,structures:[{path:[0],kind:`plural`,pivot:`count`,branches:{one:`One file`,other:`<x id="1/"/> <x id="2"/>files<x id="/2"/>`}}]},m={text:`You have <x id="1/"/> files`,codes:f},h={title:`Editor/Edit/EditionEditor`,parameters:{layout:`padded`}},g={render:()=>(0,c.jsx)(o,{content:a(`pl`,{rev:`absent`}),locale:`pl`,reference:p}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-slot="edition-editor-plural-form"]`);await l([...t].map(e=>e.getAttribute(`data-form`))).toEqual([`one`,`few`,`many`,`other`])}},_={render:()=>(0,c.jsx)(o,{content:a(`ja`,{rev:`absent`}),locale:`ja`,reference:p})},v={render:()=>(0,c.jsx)(o,{content:a(`nb`,{text:`Du har <x id="1/"/> filer`}),locale:`nb`,reference:m}),play:async({canvasElement:e})=>{let t=d(e);await u.click(t.getByTestId(`upgrade-to-plural`)),await l(await t.findByTestId(`edits`)).toHaveTextContent(`"pivot": "count"`),await u.click(t.getByTestId(`flatten-plural`)),await l(t.getByTestId(`edits`)).toHaveTextContent(`[]`)}},y={render:()=>(0,c.jsx)(o,{content:a(`nb`,{text:`<x id="1/"/> <x id="2"/>filer<x id="/2"/>`,structures:[{path:[0],kind:`plural`,pivot:`count`,branches:{one:`Én fil`,other:`<x id="1/"/> <x id="2"/>filer<x id="/2"/>`}}]}),locale:`nb`,reference:p})},b=[`FirstTranslationPolish`,`FirstTranslationJapanese`,`MakePlural`,`PluralBranches`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => <WithEdits content={edition("pl", {
    rev: "absent"
  })} locale="pl" reference={pluralSource} />,
  play: async ({
    canvasElement
  }) => {
    const forms = canvasElement.querySelectorAll('[data-slot="edition-editor-plural-form"]');
    await expect([...forms].map(f => f.getAttribute("data-form"))).toEqual(["one", "few", "many", "other"]);
  }
}`,...g.parameters?.docs?.source},description:{story:`The first Polish translation of a plural message: one, few, many and other.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <WithEdits content={edition("ja", {
    rev: "absent"
  })} locale="ja" reference={pluralSource} />
}`,..._.parameters?.docs?.source},description:{story:`Japanese has one plural form.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <WithEdits content={edition("nb", {
    text: 'Du har <x id="1/"/> filer'
  })} locale="nb" reference={flatSource} />,
  play: async ({
    canvasElement
  }) => {
    const body = within(canvasElement);
    await userEvent.click(body.getByTestId("upgrade-to-plural"));
    await expect(await body.findByTestId("edits")).toHaveTextContent('"pivot": "count"');
    await userEvent.click(body.getByTestId("flatten-plural"));
    await expect(body.getByTestId("edits")).toHaveTextContent("[]");
  }
}`,...v.parameters?.docs?.source},description:{story:"A Norwegian translation of a flat message, made plural on `count` and flattened back.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <WithEdits content={edition("nb", {
    text: '<x id="1/"/> <x id="2"/>filer<x id="/2"/>',
    structures: [{
      path: [0],
      kind: "plural",
      pivot: "count",
      branches: {
        one: "Én fil",
        other: '<x id="1/"/> <x id="2"/>filer<x id="/2"/>'
      }
    }]
  })} locale="nb" reference={pluralSource} />
}`,...y.parameters?.docs?.source},description:{story:`A plural translation the store holds: each form is edited on its own.`,...y.parameters?.docs?.description}}}})))()}x();export{_ as FirstTranslationJapanese,g as FirstTranslationPolish,v as MakePlural,y as PluralBranches,b as __namedExportsOrder,h as default};