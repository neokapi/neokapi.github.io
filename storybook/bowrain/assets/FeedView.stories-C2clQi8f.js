import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{t as n}from"./src-CKMezfxH.js";import{a as r,n as i}from"./runtime-B1YQ1-U7.js";import{r as a,t as o}from"./FeedView-CJpfvjmS.js";import{c as s}from"./HelpButton-rx8q7juw.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./fixtures-DAKteofV.js";import{n as m,t as h}from"./decorators-WSaCF705.js";function g(e,t=50){return h(void 0,{listFeed:async(n,r)=>{let i=e.filter(e=>(!r?.kinds?.length||r.kinds.includes(e.kind))&&(!r?.actorKind||e.actor.kind===r.actorKind)&&(!r?.locale||(e.locales??[]).includes(r.locale))),a=r?.cursor?Number(r.cursor):0,o=Math.min(i.length,a+Math.min(t,r?.limit??50));return{entries:i.slice(a,o),next_cursor:o<i.length?String(o):void 0}}})}var _,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{r(),n(),a(),d(),m(),_=t(),v={title:`Pages/Home/What changed`,component:o,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{workspace:`acme`,heading:_.jsx(s,{children:i(`qI9bRyeRiq`,`What changed`)}),languages:[`nb`,`de`,`fr`],link:(e,t)=>_.jsx(`a`,{href:`#open`,...t})},decorators:[e=>_.jsx(`div`,{style:{padding:16,maxWidth:760},children:_.jsx(e,{})})]},y={decorators:[g(p)],globals:{theme:`light`}},b={decorators:[g(p)],globals:{theme:`dark`}},x={args:{projectId:`p-help`},decorators:[g(p)]},S={decorators:[g(u)],globals:{theme:`light`}},C={decorators:[g(c)],globals:{theme:`light`}},w={decorators:[g(p.slice(0,1))],globals:{theme:`light`}},T={decorators:[g(l,40)],globals:{theme:`light`}},E={decorators:[g(f)],globals:{theme:`light`}},D={decorators:[g(f)],globals:{theme:`dark`}},O={decorators:[g([])],globals:{theme:`light`}},k=[`EveryKind`,`EveryKindDark`,`OneProject`,`FoldedRuns`,`PushesOfADay`,`OneEntry`,`ManyEntries`,`LongContent`,`LongContentDark`,`Empty`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedEveryKind)],
  globals: { theme: "light" },
}`,...y.parameters?.docs?.source},description:{story:`One card of each kind: push, run, agent context change, review, milestone, recipe and change set.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedEveryKind)],
  globals: { theme: "dark" },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { projectId: "p-help" },
  decorators: [withFeed(feedEveryKind)],
}`,...x.parameters?.docs?.source},description:{story:`The feed of one project, which names no project on its cards.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedFolded)],
  globals: { theme: "light" },
}`,...S.parameters?.docs?.source},description:{story:`Three runs close together fold into one card; the quiet run is left out.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedPushes)],
  globals: { theme: "light" },
}`,...C.parameters?.docs?.source},description:{story:`The pushes of a day are one card, which adds up their texts and opens to each push.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedEveryKind.slice(0, 1))],
  globals: { theme: "light" },
}`,...w.parameters?.docs?.source},description:{story:`One card.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedMany, 40)],
  globals: { theme: "light" },
}`,...T.parameters?.docs?.source},description:{story:`A busy project read a page at a time, with Show older activity at the foot.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedLong)],
  globals: { theme: "light" },
}`,...E.parameters?.docs?.source},description:{story:`Long names, a long stream and a recipe change with every axis.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed(feedLong)],
  globals: { theme: "dark" },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  decorators: [withFeed([])],
  globals: { theme: "light" },
}`,...O.parameters?.docs?.source}}}})))()}A();export{O as Empty,y as EveryKind,b as EveryKindDark,S as FoldedRuns,E as LongContent,D as LongContentDark,T as ManyEntries,w as OneEntry,x as OneProject,C as PushesOfADay,k as __namedExportsOrder,v as default};