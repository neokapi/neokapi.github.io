import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gd as t,Kd as n,Ko as r,Sc as i,Wd as a,ca as o,fd as s,ru as c,s as l,tu as u,xc as d}from"./iframe-JM8DrF7X.js";function f({tabs:e,activeTabID:t,onSelect:n,onSelectAll:i,onClose:a,onRename:s}){let[c,l]=p.useState(null),[f,g]=p.useState(``),_=p.useRef(null),v=p.useRef(new Map);p.useEffect(()=>{c&&_.current&&(_.current.focus(),_.current.select())},[c]);let y=e=>{n(e.id),l(e.id),g(e.name)},b=()=>{c&&f.trim()&&s(c,f.trim()),l(null)},x=e=>{v.current.get(e)?.focus()},S=[h,...e.map(e=>e.id)],C=e=>e===h?i():n(e),w=(t,n)=>{if(n!==h&&c===n)return;let r=S.indexOf(n),i=e=>{t.preventDefault(),C(e),x(e)};switch(t.key){case`Enter`:case` `:t.preventDefault(),C(n);break;case`ArrowRight`:case`ArrowDown`:i(S[(r+1)%S.length]);break;case`ArrowLeft`:case`ArrowUp`:i(S[(r-1+S.length)%S.length]);break;case`Home`:i(S[0]);break;case`End`:i(S[S.length-1]);break;case`F2`:{let r=e.find(e=>e.id===n);if(!r)break;t.preventDefault(),y(r)}}},T=t??h,E=e=>({ref:t=>{t?v.current.set(e,t):v.current.delete(e)},role:`tab`,"aria-selected":e===T,tabIndex:e===T?0:-1,onClick:()=>C(e),onKeyDown:t=>w(t,e)}),D=e=>e===T?`bg-border text-foreground font-semibold`:`text-muted-foreground hover:bg-accent/40 hover:text-foreground`;return m.jsxs(`div`,{role:`tablist`,"aria-label":u(`jOlOkCQp8Fy`,`Projects`),className:`flex items-end gap-px overflow-x-auto px-1`,children:[m.jsx(`div`,{...E(h),"data-slot":`all-projects`,className:`flex shrink-0 cursor-pointer items-center rounded-t-lg px-3 py-1.5 text-xs transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring ${D(h)}`,children:u(`6Vs5UXYg5Rx`,`All projects`)}),e.map(e=>m.jsxs(`div`,{...E(e.id),className:`group flex min-w-[160px] max-w-[240px] cursor-pointer items-center justify-between gap-1.5 rounded-t-lg px-3 py-1.5 text-xs transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring ${D(e.id)}`,children:[c===e.id?m.jsx(`input`,{ref:_,value:f,onChange:e=>g(e.target.value),onBlur:b,onKeyDown:e=>{e.key===`Enter`&&b(),e.key===`Escape`&&l(null)},className:`w-24 rounded bg-transparent px-0.5 text-xs outline-none ring-1 ring-ring`,"aria-label":u(`5JPfSZKDL7s`,`Rename project`)}):m.jsx(o,{content:e.path?`${e.name} · ${e.path}`:e.name,children:m.jsx(`span`,{onDoubleClick:()=>y(e),className:`max-w-[140px] truncate`,children:e.name})}),m.jsx(r,{variant:`ghost`,size:`icon-xs`,onClick:t=>{t.stopPropagation(),a(e.id)},className:`h-4 w-4 opacity-0 group-hover:opacity-100 focus-visible:opacity-100`,"aria-label":u(`4ZU0hGhzp5p`,`Close {name}`,{name:e.name}),children:m.jsx(d,{size:10})})]},e.id))]})}var p,m,h;function g(){return(g=e((()=>{c(),p=a(),i(),l(),m=s(),h=``})))()}var _,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{t(),g(),_=s(),n(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/TabBar`,component:f,tags:[`autodocs`],args:{onSelect:v(),onSelectAll:v(),onClose:v()},decorators:[e=>_.jsx(`div`,{style:{width:800},children:_.jsx(e,{})})]},b={args:{tabs:[{id:`1`,name:`translation`,path:`/Users/dev/translation/kapi.yaml`}],activeTabID:`1`}},x={args:{tabs:[{id:`1`,name:`translation`,path:`/Users/dev/translation/kapi.yaml`},{id:`2`,name:`check-pipeline`,path:`/Users/dev/check-pipeline/kapi.yaml`},{id:`3`,name:`New Project`,path:``}],activeTabID:`2`}},S={args:{tabs:Array.from({length:8},(e,t)=>({id:String(t+1),name:`project-${t+1}`,path:`/tmp/project-${t+1}/kapi.yaml`})),activeTabID:`3`}},C={args:{tabs:x.args?.tabs,activeTabID:null}},w={args:{tabs:[],activeTabID:null}},T=[`SingleTab`,`MultipleTabs`,`ManyTabs`,`AllProjects`,`NoTabs`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{ id: "1", name: "translation", path: "/Users/dev/translation/kapi.yaml" }],
    activeTabID: "1",
  },
}`,...b.parameters?.docs?.source},description:{story:`One open project, picked.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [
      { id: "1", name: "translation", path: "/Users/dev/translation/kapi.yaml" },
      { id: "2", name: "check-pipeline", path: "/Users/dev/check-pipeline/kapi.yaml" },
      { id: "3", name: "New Project", path: "" },
    ],
    activeTabID: "2",
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: Array.from({ length: 8 }, (_, i) => ({
      id: String(i + 1),
      name: \`project-\${i + 1}\`,
      path: \`/tmp/project-\${i + 1}/kapi.yaml\`,
    })),
    activeTabID: "3",
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { tabs: MultipleTabs.args?.tabs, activeTabID: null },
}`,...C.parameters?.docs?.source},description:{story:`"All projects" picked over the open ones.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [],
    activeTabID: null,
  },
}`,...w.parameters?.docs?.source},description:{story:`No project open: "All projects" is the only tab.`,...w.parameters?.docs?.description}}}})))()}E();export{C as AllProjects,S as ManyTabs,x as MultipleTabs,w as NoTabs,b as SingleTab,T as __namedExportsOrder,y as default};