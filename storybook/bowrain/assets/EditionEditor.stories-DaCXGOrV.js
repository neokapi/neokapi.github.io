import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./react-CmFeEs_D.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{n as a,t as o}from"./EditionEditor-DLy0-Y2y.js";function s(e,t={}){return{ref:{doc:`app.kbf`,block:`b1`,edition:e},rev:`r1`,text:``,codes:m,structures:[],...t}}function c(e){let[t,n]=(0,l.useState)([]);return(0,u.jsxs)(`div`,{className:`max-w-xl space-y-3`,children:[(0,u.jsx)(o,{...e,onChange:n}),(0,u.jsx)(`pre`,{className:`text-[11px] text-muted-foreground`,"data-testid":`edits`,children:JSON.stringify(t,null,1)})]})}var l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),l=r(),a(),u=i(),t(),{expect:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={"1/":{kind:`placeholder`,type:`code:variable`,equiv:`count`},2:{kind:`paired`,type:`fmt:bold`}},h={text:`<x id="1/"/> <x id="2"/>files<x id="/2"/>`,codes:m,structures:[{path:[0],kind:`plural`,pivot:`count`,branches:{one:`One file`,other:`<x id="1/"/> <x id="2"/>files<x id="/2"/>`}}]},g={text:`You have <x id="1/"/> files`,codes:m},_={title:`Editor/Edit/EditionEditor`,parameters:{layout:`padded`}},v={render:()=>(0,u.jsx)(c,{content:s(`pl`,{rev:`absent`}),locale:`pl`,reference:h}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`[data-slot="edition-editor-plural-form"]`);await d([...t].map(e=>e.getAttribute(`data-form`))).toEqual([`one`,`few`,`many`,`other`])}},y={render:()=>(0,u.jsx)(c,{content:s(`ja`,{rev:`absent`}),locale:`ja`,reference:h})},b={render:()=>(0,u.jsx)(c,{content:s(`nb`,{text:`Du har <x id="1/"/> filer`}),locale:`nb`,reference:g}),play:async({canvasElement:e})=>{let t=p(e);await f.click(t.getByTestId(`upgrade-to-plural`)),await d(await t.findByTestId(`edits`)).toHaveTextContent(`"pivot": "count"`),await f.click(t.getByTestId(`flatten-plural`)),await d(t.getByTestId(`edits`)).toHaveTextContent(`[]`)}},x={render:()=>(0,u.jsx)(c,{content:s(`nb`,{text:`<x id="1/"/> <x id="2"/>filer<x id="/2"/>`,structures:[{path:[0],kind:`plural`,pivot:`count`,branches:{one:`Én fil`,other:`<x id="1/"/> <x id="2"/>filer<x id="/2"/>`}}]}),locale:`nb`,reference:h})},S=[`FirstTranslationPolish`,`FirstTranslationJapanese`,`MakePlural`,`PluralBranches`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <WithEdits content={edition("pl", { rev: "absent" })} locale="pl" reference={pluralSource} />
  ),
  play: async ({ canvasElement }) => {
    const forms = canvasElement.querySelectorAll('[data-slot="edition-editor-plural-form"]');
    await expect([...forms].map((f) => f.getAttribute("data-form"))).toEqual([
      "one",
      "few",
      "many",
      "other",
    ]);
  },
}`,...v.parameters?.docs?.source},description:{story:`The first Polish translation of a plural message: one, few, many and other.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <WithEdits content={edition("ja", { rev: "absent" })} locale="ja" reference={pluralSource} />
  ),
}`,...y.parameters?.docs?.source},description:{story:`Japanese has one plural form.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <WithEdits
      content={edition("nb", { text: 'Du har <x id="1/"/> filer' })}
      locale="nb"
      reference={flatSource}
    />
  ),
  play: async ({ canvasElement }) => {
    const body = within(canvasElement);
    await userEvent.click(body.getByTestId("upgrade-to-plural"));
    await expect(await body.findByTestId("edits")).toHaveTextContent('"pivot": "count"');
    await userEvent.click(body.getByTestId("flatten-plural"));
    await expect(body.getByTestId("edits")).toHaveTextContent("[]");
  },
}`,...b.parameters?.docs?.source},description:{story:"A Norwegian translation of a flat message, made plural on `count` and flattened back.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <WithEdits
      content={edition("nb", {
        text: '<x id="1/"/> <x id="2"/>filer<x id="/2"/>',
        structures: [
          {
            path: [0],
            kind: "plural",
            pivot: "count",
            branches: { one: "Én fil", other: '<x id="1/"/> <x id="2"/>filer<x id="/2"/>' },
          },
        ],
      })}
      locale="nb"
      reference={pluralSource}
    />
  ),
}`,...x.parameters?.docs?.source},description:{story:`A plural translation the store holds: each form is edited on its own.`,...x.parameters?.docs?.description}}}})))()}C();export{y as FirstTranslationJapanese,v as FirstTranslationPolish,b as MakePlural,x as PluralBranches,S as __namedExportsOrder,_ as default};