import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Jl as t,Ld as n,Rd as r,Xl as i,ad as a,hc as o,mc as s,s as c,ta as l,zd as u,zo as d}from"./iframe-ZtG_Rlss.js";function f({tabs:e,activeTabID:n,onSelect:r,onClose:i,onRename:a}){let[o,c]=p.useState(null),[u,f]=p.useState(``),h=p.useRef(null),g=p.useRef(new Map);p.useEffect(()=>{o&&h.current&&(h.current.focus(),h.current.select())},[o]);let _=e=>{r(e.id),c(e.id),f(e.name)},v=()=>{o&&u.trim()&&a(o,u.trim()),c(null)},y=e=>{g.current.get(e)?.focus()},b=(t,n,i)=>{if(o===n.id)return;let a=e=>{t.preventDefault(),r(e.id),y(e.id)};switch(t.key){case`Enter`:case` `:t.preventDefault(),r(n.id);break;case`ArrowRight`:case`ArrowDown`:a(e[(i+1)%e.length]);break;case`ArrowLeft`:case`ArrowUp`:a(e[(i-1+e.length)%e.length]);break;case`Home`:a(e[0]);break;case`End`:a(e[e.length-1]);break;case`F2`:t.preventDefault(),_(n)}};if(e.length<2)return null;let x=n??e[0].id;return m.jsx(`div`,{role:`tablist`,"aria-label":t(`aHzttRKH7C2`,`Open projects`),className:`flex items-end gap-px overflow-x-auto px-1`,children:e.map((e,a)=>{let p=n===e.id;return m.jsxs(`div`,{ref:t=>{t?g.current.set(e.id,t):g.current.delete(e.id)},role:`tab`,"aria-selected":p,tabIndex:e.id===x?0:-1,onClick:()=>r(e.id),onKeyDown:t=>b(t,e,a),className:`group flex min-w-[160px] max-w-[240px] cursor-pointer items-center justify-between gap-1.5 rounded-t-lg px-3 py-1.5 text-xs transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring ${p?`bg-border text-foreground font-semibold`:`text-muted-foreground hover:bg-accent/40 hover:text-foreground`}`,children:[o===e.id?m.jsx(`input`,{ref:h,value:u,onChange:e=>f(e.target.value),onBlur:v,onKeyDown:e=>{e.key===`Enter`&&v(),e.key===`Escape`&&c(null)},className:`w-24 rounded bg-transparent px-0.5 text-xs outline-none ring-1 ring-ring`,"aria-label":t(`5JPfSZKDL7s`,`Rename project`)}):m.jsx(l,{content:e.path?`${e.name} · ${e.path}`:e.name,children:m.jsx(`span`,{onDoubleClick:()=>_(e),className:`max-w-[140px] truncate`,children:e.name})}),m.jsx(d,{variant:`ghost`,size:`icon-xs`,onClick:t=>{t.stopPropagation(),i(e.id)},className:`h-4 w-4 opacity-0 group-hover:opacity-100 focus-visible:opacity-100`,"aria-label":t(`4ZU0hGhzp5p`,`Close {name}`,{name:e.name}),children:m.jsx(s,{size:10})})]},e.id)})})}var p,m;function h(){return(h=e((()=>{i(),p=n(),o(),c(),m=a()})))()}var g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{r(),h(),g=a(),u(),{fn:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components/TabBar`,component:f,tags:[`autodocs`],args:{onSelect:_(),onClose:_()},decorators:[e=>g.jsx(`div`,{style:{width:800},children:g.jsx(e,{})})]},y={args:{tabs:[{id:`1`,name:`translation`,path:`/Users/dev/translation/kapi.yaml`}],activeTabID:`1`}},b={args:{tabs:[{id:`1`,name:`translation`,path:`/Users/dev/translation/kapi.yaml`},{id:`2`,name:`check-pipeline`,path:`/Users/dev/check-pipeline/kapi.yaml`},{id:`3`,name:`New Project`,path:``}],activeTabID:`2`}},x={args:{tabs:Array.from({length:8},(e,t)=>({id:String(t+1),name:`project-${t+1}`,path:`/tmp/project-${t+1}/kapi.yaml`})),activeTabID:`3`}},S={args:{tabs:[],activeTabID:null}},C=[`SingleTab`,`MultipleTabs`,`ManyTabs`,`NoTabs`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{ id: "1", name: "translation", path: "/Users/dev/translation/kapi.yaml" }],
    activeTabID: "1",
  },
}`,...y.parameters?.docs?.source},description:{story:`One open project draws no strip: it appears once a second project opens.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [
      { id: "1", name: "translation", path: "/Users/dev/translation/kapi.yaml" },
      { id: "2", name: "check-pipeline", path: "/Users/dev/check-pipeline/kapi.yaml" },
      { id: "3", name: "New Project", path: "" },
    ],
    activeTabID: "2",
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: Array.from({ length: 8 }, (_, i) => ({
      id: String(i + 1),
      name: \`project-\${i + 1}\`,
      path: \`/tmp/project-\${i + 1}/kapi.yaml\`,
    })),
    activeTabID: "3",
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [],
    activeTabID: null,
  },
}`,...S.parameters?.docs?.source}}}})))()}w();export{x as ManyTabs,b as MultipleTabs,S as NoTabs,y as SingleTab,C as __namedExportsOrder,v as default};