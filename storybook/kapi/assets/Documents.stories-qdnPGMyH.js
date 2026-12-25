import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$d as t,Jo as n,fu as r,s as i,uu as a,xd as o}from"./iframe-lcumkZB-.js";import{n as s,t as c}from"./DocumentsView-BU4GlnGk.js";function l(e){let[t,r]=u.useState(e.filter??{});return d.jsx(c,{documents:m,total:m.length,base:`content/`,languages:f,columns:f.map(e=>e.locale),counts:{all:184,untranslated:0,waiting:41,rejected:3,failing:6},onShowAll:()=>r({}),link:(e,t)=>d.jsx(`a`,{href:`#document`,...t}),onUpload:()=>{},rowActions:()=>d.jsx(n,{variant:`ghost`,size:`icon-sm`,"aria-label":a(`302K15vNeqY`,`Actions`),children:a(`52cBAvZDF1T`,`…`)}),...e,filter:t,onFilter:r})}var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{r(),u=t(),i(),s(),d=o(),f=[{locale:`nb`,waiting:41},{locale:`de`,waiting:12},{locale:`fr`,waiting:0},{locale:`ja`,waiting:0}],p=(e,t,n={})=>({name:e,texts:t,words:t*11,languages:{nb:{untranslated:0,waiting:Math.round(t/3),rejected:1},de:{untranslated:Math.round(t/2),waiting:Math.round(t/8),rejected:0},fr:{untranslated:0,waiting:0,rejected:0},ja:{untranslated:t,waiting:0,rejected:0}},...n}),m=[p(`content/app/checkout.json`,48,{collection:`App`}),p(`content/app/search.json`,26,{collection:`App`}),p(`content/emails/booking-confirmed.html`,18,{collection:`Emails`}),p(`content/legal/terms.md`,92,{languages:void 0})],h={title:`Project screens/Documents`,component:c,parameters:{layout:`fullscreen`},render:e=>d.jsx(l,{...e})},g={},_={args:{filter:{locale:`nb`,standing:`waiting`}}},v={args:{documents:m.slice(0,1),total:1}},y={args:{documents:Array.from({length:50},(e,t)=>p(`content/guide/chapter-${String(t+1).padStart(3,`0`)}.md`,140)),total:252,base:`content/guide/`,onMore:()=>{}}},b={args:{documents:[p(`content/customer-stories/2026/how-a-regional-ferry-operator-publishes-its-timetables-in-nine-languages.md`,1240,{collection:`Marketing pages for the spring launch in every region`}),...m],total:5}},x={args:{documents:[],total:0,filter:{text:`invoice`}}},S={args:{documents:[],total:0,base:``,counts:void 0}},C={args:{documents:void 0}},w={args:{documents:void 0,error:Error(`offline`)}},T=[`Default`,`InOneLanguage`,`OneDocument`,`Many`,`LongNames`,`NothingFound`,`Empty`,`Reading`,`Failed`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { filter: { locale: "nb", standing: "waiting" } } }`,..._.parameters?.docs?.source},description:{story:`With a language picked, the texts are counted by where they stand in it.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { documents: DOCUMENTS.slice(0, 1), total: 1 } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    documents: Array.from({ length: 50 }, (_, i) =>
      document(\`content/guide/chapter-\${String(i + 1).padStart(3, "0")}.md\`, 140),
    ),
    total: 252,
    base: "content/guide/",
    onMore: () => {},
  },
}`,...y.parameters?.docs?.source},description:{story:`The first page of a long list.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    documents: [
      document(
        "content/customer-stories/2026/how-a-regional-ferry-operator-publishes-its-timetables-in-nine-languages.md",
        1240,
        { collection: "Marketing pages for the spring launch in every region" },
      ),
      ...DOCUMENTS,
    ],
    total: 5,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { documents: [], total: 0, filter: { text: "invoice" } },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: { documents: [], total: 0, base: "", counts: undefined } }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { documents: undefined } }`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { documents: undefined, error: new Error("offline") } }`,...w.parameters?.docs?.source}}}})))()}E();export{g as Default,S as Empty,w as Failed,_ as InOneLanguage,b as LongNames,y as Many,x as NothingFound,v as OneDocument,C as Reading,T as __namedExportsOrder,h as default};