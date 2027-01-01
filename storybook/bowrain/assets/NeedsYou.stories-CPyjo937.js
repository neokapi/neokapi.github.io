import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{t as n}from"./src-CKMezfxH.js";import{a as r,n as i}from"./runtime-B1YQ1-U7.js";import{t as a}from"./button-cVaZ6pfC.js";import{n as o,r as s}from"./NeedsYou-D9hrLybC.js";var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),n(),s(),c=t(),l={title:`Project screens/Needs you`,component:o,parameters:{layout:`padded`},args:{link:(e,t)=>c.jsx(`a`,{href:`#review`,...t})}},u={args:{counts:{kinds:[{kind:`change`,waiting:1},{kind:`suggestion`,waiting:5},{kind:`conflict`,waiting:0},{kind:`source`,waiting:2},{kind:`translation`,waiting:40}],languages:[{locale:`fr`,waiting:14},{locale:`ja`,waiting:14},{locale:`de`,waiting:12}]}}},d={args:{...u.args,paused:[{id:`needs_ai_key`,title:`AI drafting is paused`,detail:`Push test · the AI provider refused the key`,action:c.jsx(a,{size:`sm`,variant:`outline`,children:i(`2fhnYwjAafA`,`AI settings`)})}]}},f={args:{counts:{kinds:[],languages:[]},looking:!0}},p={args:{counts:{kinds:[{kind:`translation`,waiting:1}],languages:[{locale:`nb`,waiting:1}]}}},m={args:{counts:{kinds:[{kind:`suggestion`,waiting:1204},{kind:`translation`,waiting:175122}],languages:[`de`,`fr`,`ja`,`es-419`,`pt-BR`,`zh-Hant`,`nb`].map((e,t)=>({locale:e,waiting:35054-t*4e3}))}}},h={args:{counts:{kinds:[{kind:`translation`,waiting:0}],languages:[]}}},g={args:{error:Error(`The server did not answer`)}},_=[`Several`,`Paused`,`Looking`,`One`,`Many`,`Nothing`,`CouldNotBeRead`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    counts: {
      kinds: [
        { kind: "change", waiting: 1 },
        { kind: "suggestion", waiting: 5 },
        { kind: "conflict", waiting: 0 },
        { kind: "source", waiting: 2 },
        { kind: "translation", waiting: 40 },
      ],
      languages: [
        { locale: "fr", waiting: 14 },
        { locale: "ja", waiting: 14 },
        { locale: "de", waiting: 12 },
      ],
    },
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Several.args,
    paused: [
      {
        id: "needs_ai_key",
        title: "AI drafting is paused",
        detail: "Push test · the AI provider refused the key",
        action: (
          <Button size="sm" variant="outline">
            AI settings
          </Button>
        ),
      },
    ],
  },
}`,...d.parameters?.docs?.source},description:{story:`Work that is paused until the reader does something, which has no number.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { counts: { kinds: [], languages: [] }, looking: true },
}`,...f.parameters?.docs?.source},description:{story:`The first look at a project runs, and nothing it files is here yet.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    counts: {
      kinds: [{ kind: "translation", waiting: 1 }],
      languages: [{ locale: "nb", waiting: 1 }],
    },
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    counts: {
      kinds: [
        { kind: "suggestion", waiting: 1204 },
        { kind: "translation", waiting: 175_122 },
      ],
      languages: ["de", "fr", "ja", "es-419", "pt-BR", "zh-Hant", "nb"].map((locale, i) => ({
        locale,
        waiting: 35_054 - i * 4_000,
      })),
    },
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { counts: { kinds: [{ kind: "translation", waiting: 0 }], languages: [] } },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { error: new Error("The server did not answer") },
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as CouldNotBeRead,f as Looking,m as Many,h as Nothing,p as One,d as Paused,u as Several,_ as __namedExportsOrder,l as default};