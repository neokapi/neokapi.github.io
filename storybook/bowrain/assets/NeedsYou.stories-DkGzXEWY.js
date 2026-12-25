import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{t as n}from"./src-BRHnugKS.js";import{r,t as i}from"./runtime-COe5etX0.js";import{t as a}from"./button-DbB3gZmL.js";import{n as o,t as s}from"./NeedsYou-BbJDk9qt.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{r(),n(),o(),c=t(),l={title:`Project screens/Needs you`,component:s,parameters:{layout:`padded`},args:{link:(e,t)=>c.jsx(`a`,{href:`#review`,...t})}},u={args:{counts:{kinds:[{kind:`change`,waiting:1},{kind:`suggestion`,waiting:5},{kind:`conflict`,waiting:0},{kind:`source`,waiting:2},{kind:`translation`,waiting:40}],languages:[{locale:`fr`,waiting:14},{locale:`ja`,waiting:14},{locale:`de`,waiting:12}]}}},d={args:{...u.args,paused:[{id:`needs_ai_key`,title:`AI drafting is paused`,detail:`Push test · the AI provider refused the key`,action:c.jsx(a,{size:`sm`,variant:`outline`,children:i(`2fhnYwjAafA`,`AI settings`)})}]}},f={args:{counts:{kinds:[{kind:`translation`,waiting:1}],languages:[{locale:`nb`,waiting:1}]}}},p={args:{counts:{kinds:[{kind:`suggestion`,waiting:1204},{kind:`translation`,waiting:175122}],languages:[`de`,`fr`,`ja`,`es-419`,`pt-BR`,`zh-Hant`,`nb`].map((e,t)=>({locale:e,waiting:35054-t*4e3}))}}},m={args:{counts:{kinds:[{kind:`translation`,waiting:0}],languages:[]}}},h={args:{error:Error(`The server did not answer`)}},g=[`Several`,`Paused`,`One`,`Many`,`Nothing`,`CouldNotBeRead`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
  args: {
    counts: {
      kinds: [{ kind: "translation", waiting: 1 }],
      languages: [{ locale: "nb", waiting: 1 }],
    },
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { counts: { kinds: [{ kind: "translation", waiting: 0 }], languages: [] } },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { error: new Error("The server did not answer") },
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as CouldNotBeRead,p as Many,m as Nothing,f as One,d as Paused,u as Several,g as __namedExportsOrder,l as default};