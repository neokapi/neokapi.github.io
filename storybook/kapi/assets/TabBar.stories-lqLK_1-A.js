import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gd as t,Kd as n,Ql as r,Xo as i,eu as a,pd as o,qd as s,ra as c,s as l,vc as u,yc as d}from"./iframe-CB6hGZgO.js";function f({tabs:e,activeTabID:t,onSelect:n,onClose:a,onRename:o}){let[s,l]=(0,p.useState)(null),[d,f]=(0,p.useState)(``),h=(0,p.useRef)(null),g=(0,p.useRef)(new Map);(0,p.useEffect)(()=>{s&&h.current&&(h.current.focus(),h.current.select())},[s]);let _=e=>{n(e.id),l(e.id),f(e.name)},v=()=>{s&&d.trim()&&o(s,d.trim()),l(null)},y=e=>{g.current.get(e)?.focus()},b=(t,r,i)=>{if(s===r.id)return;let a=e=>{t.preventDefault(),n(e.id),y(e.id)};switch(t.key){case`Enter`:case` `:t.preventDefault(),n(r.id);break;case`ArrowRight`:case`ArrowDown`:a(e[(i+1)%e.length]);break;case`ArrowLeft`:case`ArrowUp`:a(e[(i-1+e.length)%e.length]);break;case`Home`:a(e[0]);break;case`End`:a(e[e.length-1]);break;case`F2`:t.preventDefault(),_(r)}};if(e.length<2)return null;let x=t??e[0].id;return(0,m.jsx)(`div`,{role:`tablist`,"aria-label":r(`aHzttRKH7C2`,`Open projects`),className:`flex items-end gap-px overflow-x-auto px-1`,children:e.map((e,o)=>{let p=t===e.id;return(0,m.jsxs)(`div`,{ref:t=>{t?g.current.set(e.id,t):g.current.delete(e.id)},role:`tab`,"aria-selected":p,tabIndex:e.id===x?0:-1,onClick:()=>n(e.id),onKeyDown:t=>b(t,e,o),className:`group flex min-w-[160px] max-w-[240px] cursor-pointer items-center justify-between gap-1.5 rounded-t-lg px-3 py-1.5 text-xs transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring ${p?`bg-border text-foreground font-semibold`:`text-muted-foreground hover:bg-accent/40 hover:text-foreground`}`,children:[s===e.id?(0,m.jsx)(`input`,{ref:h,value:d,onChange:e=>f(e.target.value),onBlur:v,onKeyDown:e=>{e.key===`Enter`&&v(),e.key===`Escape`&&l(null)},className:`w-24 rounded bg-transparent px-0.5 text-xs outline-none ring-1 ring-ring`,"aria-label":r(`5JPfSZKDL7s`,`Rename project`)}):(0,m.jsx)(c,{content:e.path?`${e.name} · ${e.path}`:e.name,children:(0,m.jsx)(`span`,{onDoubleClick:()=>_(e),className:`max-w-[140px] truncate`,children:e.name})}),(0,m.jsx)(i,{variant:`ghost`,size:`icon-xs`,onClick:t=>{t.stopPropagation(),a(e.id)},className:`h-4 w-4 opacity-0 group-hover:opacity-100 focus-visible:opacity-100`,"aria-label":r(`4ZU0hGhzp5p`,`Close {name}`,{name:e.name}),children:(0,m.jsx)(u,{size:10})})]},e.id)})})}var p,m;function h(){return(h=e((()=>{a(),p=t(),d(),l(),m=o()})))()}var g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),h(),g=o(),s(),{fn:_}=__STORYBOOK_MODULE_TEST__,v={title:`Components/TabBar`,component:f,tags:[`autodocs`],args:{onSelect:_(),onClose:_()},decorators:[e=>(0,g.jsx)(`div`,{style:{width:800},children:(0,g.jsx)(e,{})})]},y={args:{tabs:[{id:`1`,name:`translation`,path:`/Users/dev/translation/kapi.yaml`}],activeTabID:`1`}},b={args:{tabs:[{id:`1`,name:`translation`,path:`/Users/dev/translation/kapi.yaml`},{id:`2`,name:`check-pipeline`,path:`/Users/dev/check-pipeline/kapi.yaml`},{id:`3`,name:`New Project`,path:``}],activeTabID:`2`}},x={args:{tabs:Array.from({length:8},(e,t)=>({id:String(t+1),name:`project-${t+1}`,path:`/tmp/project-${t+1}/kapi.yaml`})),activeTabID:`3`}},S={args:{tabs:[],activeTabID:null}},C=[`SingleTab`,`MultipleTabs`,`ManyTabs`,`NoTabs`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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