import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{t as n}from"./src-C4OhEXl-.js";import{r,t as i}from"./runtime-COe5etX0.js";import{c as a}from"./HelpButton-Be8K4Pxf.js";import{n as o,t as s}from"./FeedView-CCKcfg4U.js";import{n as c,t as l}from"./decorators-pBVXDHLk.js";import{a as u,i as d,n as f,r as p,t as m}from"./fixtures-Bhjvw5jP.js";function h(e,t=50){return l(void 0,{listFeed:async(n,r)=>{let i=e.filter(e=>(!r?.kinds?.length||r.kinds.includes(e.kind))&&(!r?.actorKind||e.actor.kind===r.actorKind)&&(!r?.locale||(e.locales??[]).includes(r.locale))),a=r?.cursor?Number(r.cursor):0,o=Math.min(i.length,a+Math.min(t,r?.limit??50));return{entries:i.slice(a,o),next_cursor:o<i.length?String(o):void 0}}})}var g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{r(),n(),o(),u(),c(),g=t(),_={title:`Pages/Home/What changed`,component:s,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{workspace:`acme`,heading:g.jsx(a,{children:i(`qI9bRyeRiq`,`What changed`)}),languages:[`nb`,`de`,`fr`],link:(e,t)=>g.jsx(`a`,{href:`#open`,...t})},decorators:[e=>g.jsx(`div`,{style:{padding:16,maxWidth:760},children:g.jsx(e,{})})]},v={decorators:[h(m)],globals:{theme:`light`}},y={decorators:[h(m)],globals:{theme:`dark`}},b={args:{projectId:`p-help`},decorators:[h(m)]},x={decorators:[h(f)],globals:{theme:`light`}},S={decorators:[h(m.slice(0,1))],globals:{theme:`light`}},C={decorators:[h(d,40)],globals:{theme:`light`}},w={decorators:[h(p)],globals:{theme:`light`}},T={decorators:[h(p)],globals:{theme:`dark`}},E={decorators:[h([])],globals:{theme:`light`}},D=[`EveryKind`,`EveryKindDark`,`OneProject`,`FoldedRuns`,`OneEntry`,`ManyEntries`,`LongContent`,`LongContentDark`,`Empty`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedEveryKind)],
  globals: { theme: "light" },
}`,...v.parameters?.docs?.source},description:{story:`One card of each kind: push, run, agent context change, review, milestone, recipe and change set.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedEveryKind)],
  globals: { theme: "dark" },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { projectId: "p-help" },
  decorators: [withFeed(feedEveryKind)],
}`,...b.parameters?.docs?.source},description:{story:`The feed of one project, which names no project on its cards.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedFolded)],
  globals: { theme: "light" },
}`,...x.parameters?.docs?.source},description:{story:`Three runs close together fold into one card; the quiet run is left out.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedEveryKind.slice(0, 1))],
  globals: { theme: "light" },
}`,...S.parameters?.docs?.source},description:{story:`One card.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedMany, 40)],
  globals: { theme: "light" },
}`,...C.parameters?.docs?.source},description:{story:`A busy project read a page at a time, with Show older activity at the foot.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedLong)],
  globals: { theme: "light" },
}`,...w.parameters?.docs?.source},description:{story:`Long names, a long stream and a recipe change with every axis.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedLong)],
  globals: { theme: "dark" },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed([])],
  globals: { theme: "light" },
}`,...E.parameters?.docs?.source}}}})))()}O();export{E as Empty,v as EveryKind,y as EveryKindDark,x as FoldedRuns,w as LongContent,T as LongContentDark,C as ManyEntries,S as OneEntry,b as OneProject,D as __namedExportsOrder,_ as default};