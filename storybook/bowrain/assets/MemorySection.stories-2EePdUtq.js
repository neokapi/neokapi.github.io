import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{b as t,x as n}from"./iframe-DqsY8qpz.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./decorators-D2LinoGx.js";import{i as o,t as s}from"./voiceHubFixtures-u_Jklinq.js";function c(e,t={}){return a(void 0,{...o,listProjects:async()=>t.projects??u,getMemoryCount:async()=>new Set(e.map(e=>e.id)).size,getMemoryEntries:async(t,n,r,i,a,o)=>{let s=n.toLowerCase(),c=e.filter(e=>(!i||e.target_language===i)&&(!s||e.source.toLowerCase().includes(s)||e.target.toLowerCase().includes(s)));return{entries:c.slice(a,a+o),total_count:c.length}}})}var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),s(),i(),l=r(),u=[{id:`p-web`,name:`Marketing Website`,default_source_language:`en-US`,target_languages:[`de-DE`,`fr-FR`,`nb-NO`],created_at:`2026-06-01T00:00:00Z`,modified_at:`2026-06-01T00:00:00Z`},{id:`p-app`,name:`Mobile App`,default_source_language:`en-US`,target_languages:[`de-DE`],created_at:`2026-06-01T00:00:00Z`,modified_at:`2026-06-01T00:00:00Z`}],d=`2026-10-13T09:30:00Z`,f=[[`Proceed to checkout`,{"de-DE":`Weiter zur Kasse`,"fr-FR":`Passer à la caisse`,"nb-NO":`Gå til kassen`},`p-web`],[`Your cart is empty`,{"de-DE":`Ihr Warenkorb ist leer`,"fr-FR":`Votre panier est vide`,"nb-NO":`Handlekurven er tom`}],[`Sign in to see your orders`,{"de-DE":`Melden Sie sich an, um Ihre Bestellungen zu sehen`},`p-app`],[`Free returns within 30 days`,{"de-DE":`Kostenlose Rücksendung innerhalb von 30 Tagen`,"fr-FR":`Retours gratuits sous 30 jours`}]].flatMap(([e,t,n],r)=>Object.entries(t).map(([t,i])=>({id:`e-${r+1}`,source:e,target:i,source_language:`en-US`,target_language:t,project_id:n,stream:r===3?`release-2026-q4`:void 0,updated_at:d}))),p=Array.from({length:320},(e,t)=>({id:`e-many-${t}`,source:`Catalogue line ${t+1}: the product description a shopper reads first`,target:`Katalogzeile ${t+1}: die Produktbeschreibung, die ein Käufer zuerst liest`,source_language:`en-US`,target_language:`de-DE`,project_id:t%3==0?`p-web`:void 0,updated_at:d})),m=[{id:`e-long`,source:`Before a change to the terms of your account takes effect, we write to you at least sixty days ahead with the date it applies, what changes, and how you can close the account without a fee if you do not accept the new terms.`,target:`Bevor eine Änderung der Bedingungen Ihres Kontos wirksam wird, schreiben wir Ihnen mindestens sechzig Tage im Voraus mit dem Datum, ab dem sie gilt, was sich ändert und wie Sie das Konto ohne Gebühr schließen können, wenn Sie die neuen Bedingungen nicht annehmen.`,source_language:`en-US`,target_language:`de-DE`,project_id:`p-web`,stream:`legal-review-2026-with-an-unusually-long-stream-name`,updated_at:d},...f],h={title:`Context/Memory/MemorySection`,component:t,tags:[`autodocs`],parameters:{layout:`fullscreen`},decorators:[e=>l.jsx(`div`,{style:{height:640,padding:16,display:`flex`,flexDirection:`column`},children:l.jsx(e,{})})]},g={decorators:[c(f)],globals:{theme:`light`}},_={args:{defaultSelected:`e-1::de-DE`},decorators:[c(f)],globals:{theme:`light`}},v={args:{defaultSelected:`e-1::de-DE`},decorators:[c(f)],globals:{theme:`dark`}},y={args:{defaultMarked:[`e-1`,`e-2`]},decorators:[c(f)],globals:{theme:`light`}},b={args:{defaultSelected:`e-1::de-DE`},decorators:[c(f.filter(e=>e.id===`e-1`&&e.target_language===`de-DE`),{projects:[u[1]]})],globals:{theme:`light`}},x={decorators:[c(p)],globals:{theme:`light`}},S={args:{defaultSelected:`e-long::de-DE`},decorators:[c(m)],globals:{theme:`light`}},C={decorators:[c([])],globals:{theme:`light`}},w=[`Pairs`,`PairSelected`,`PairSelectedDark`,`Marked`,`OneEntry`,`ManyEntries`,`LongContent`,`Empty`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  decorators: [withMemory(sample)],
  globals: { theme: "light" },
}`,...g.parameters?.docs?.source},description:{story:`The pairs into German, the language most of the workspace translates into.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: "e-1::de-DE" },
  decorators: [withMemory(sample)],
  globals: { theme: "light" },
}`,..._.parameters?.docs?.source},description:{story:`One pair selected: both sides in full, and the project it is held for.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: "e-1::de-DE" },
  decorators: [withMemory(sample)],
  globals: { theme: "dark" },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { defaultMarked: ["e-1", "e-2"] },
  decorators: [withMemory(sample)],
  globals: { theme: "light" },
}`,...y.parameters?.docs?.source},description:{story:`Two entries marked: the pane holds what can be done to both.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: "e-1::de-DE" },
  decorators: [
    withMemory(
      sample.filter((e) => e.id === "e-1" && e.target_language === "de-DE"),
      {
        projects: [projects[1]],
      },
    ),
  ],
  globals: { theme: "light" },
}`,...b.parameters?.docs?.source},description:{story:`A workspace that translates into one language, so the picker is not offered.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  decorators: [withMemory(many)],
  globals: { theme: "light" },
}`,...x.parameters?.docs?.source},description:{story:`Hundreds of pairs, read a page at a time with Show more at the foot of the list.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: "e-long::de-DE" },
  decorators: [withMemory(long)],
  globals: { theme: "light" },
}`,...S.parameters?.docs?.source},description:{story:`A long sentence on both sides and a long stream name.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  decorators: [withMemory([])],
  globals: { theme: "light" },
}`,...C.parameters?.docs?.source},description:{story:`Nothing approved into the language yet: the empty state offers Add entry.`,...C.parameters?.docs?.description}}}})))()}T();export{C as Empty,S as LongContent,x as ManyEntries,y as Marked,b as OneEntry,_ as PairSelected,v as PairSelectedDark,g as Pairs,w as __namedExportsOrder,h as default};