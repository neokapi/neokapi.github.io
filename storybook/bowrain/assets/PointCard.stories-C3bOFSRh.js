import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{f as n,t as r}from"./review-CqKA99yq.js";var i,a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{r(),i=t(),a={ref:`retail/web`,default:!1,path:`content/checkout/en.json`,collection:`Product UI`,coordinates:{product:`kapimart`,channel:`web`,brand:`northsea`},voice:{name:`Kapimart retail`,source:`pack:retail`,guide:`Voice profile (personality: precise, plain; formality: neutral; use active voice). Tone guidance: say what the product does for the reader, in their words. Never use these terms (use the replacement): "cart" → "basket"; "sign in" → "log in".`},term_rules:[{term:`cart`,replacement:`basket`,severity:`major`,note:`The store's own word.`},{term:`sign in`,replacement:`log in`,severity:`minor`},{term:`checkout`,replacement:`pay`},{term:`Kapimart`,do_not_translate:!0}],terms_total:40,profiles:[{name:`retail`,state:`active`,valid_from:`2026-01-01`}],notes:[`The channel was derived from the collection's channel.`]},o={termHits:[{term:`password`,renderings:[`mot de passe`],domain:`account`}],voiceScore:62,voiceBar:90},s={title:`Review/PointCard`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`Where the unit's file sits and what governs it there. The summary is the address as coordinate chips; behind it the voice in force with its guidance and the unit's score against the bar, the term rules bearing on the wording, the terms the source matches, the validity windows and the resolution's notes. Kapi desktop and the platform draw this one card.`}}},render:e=>i.jsx(`div`,{className:`w-[28rem]`,children:i.jsx(n,{...e})})},c={name:`Governed point, score below the bar (platform)`,args:{point:a,...o}},l={name:`While the reader writes: a term's translation and a name can be inserted`,args:{point:a,...o,termHits:[...o.termHits,{term:`Kapi Mart`,keep:!0}],onInsertTerm:()=>{}}},u={name:`Governed point as the desktop draws it: no score, no term hits`,args:{point:a}},d={name:`The project's default point, no voice bound`,args:{point:{default:!0,terms_total:12}}},f={name:`Nothing resolved (platform, no term hits)`,args:{point:{default:!1,terms_total:0},termHits:[]}},p={args:{loading:!0}},m={globals:{theme:`dark`},args:{point:a,...o}},h=[`Governed`,`WhileWriting`,`GovernedOnTheDesktop`,`DefaultPoint`,`Ungoverned`,`Loading`,`Dark`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Governed point, score below the bar (platform)",
  args: { point: governed, ...platformRows },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "While the reader writes: a term's translation and a name can be inserted",
  args: {
    point: governed,
    ...platformRows,
    termHits: [...platformRows.termHits, { term: "Kapi Mart", keep: true }],
    onInsertTerm: () => {},
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Governed point as the desktop draws it: no score, no term hits",
  args: { point: governed },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "The project's default point, no voice bound",
  args: { point: { default: true, terms_total: 12 } },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "Nothing resolved (platform, no term hits)",
  args: { point: { default: false, terms_total: 0 }, termHits: [] },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { loading: true },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  globals: { theme: "dark" },
  args: { point: governed, ...platformRows },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as Dark,d as DefaultPoint,c as Governed,u as GovernedOnTheDesktop,p as Loading,f as Ungoverned,l as WhileWriting,h as __namedExportsOrder,s as default};