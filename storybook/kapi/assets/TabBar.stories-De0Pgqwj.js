import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{Nc as t,Pc as n,Zo as r,_u as i,hu as a,ia as o,s}from"./iframe-CMhKmvGU.js";import{t as c}from"./react-DhWBMtWe.js";import{t as l}from"./jsx-runtime-IuMkZvhw.js";function u({tabs:e,activeTabID:n,onSelect:i,onClose:s,onRename:c}){let[l,u]=(0,d.useState)(null),[p,m]=(0,d.useState)(``),h=(0,d.useRef)(null),g=(0,d.useRef)(new Map);(0,d.useEffect)(()=>{l&&h.current&&(h.current.focus(),h.current.select())},[l]);let _=e=>{i(e.id),u(e.id),m(e.name)},v=()=>{l&&p.trim()&&c(l,p.trim()),u(null)},y=e=>{g.current.get(e)?.focus()},b=(t,n,r)=>{if(l===n.id)return;let a=e=>{t.preventDefault(),i(e.id),y(e.id)};switch(t.key){case`Enter`:case` `:t.preventDefault(),i(n.id);break;case`ArrowRight`:case`ArrowDown`:a(e[(r+1)%e.length]);break;case`ArrowLeft`:case`ArrowUp`:a(e[(r-1+e.length)%e.length]);break;case`Home`:a(e[0]);break;case`End`:a(e[e.length-1]);break;case`F2`:t.preventDefault(),_(n)}};if(e.length<2)return null;let x=n??e[0].id;return(0,f.jsx)(`div`,{role:`tablist`,"aria-label":a(`aHzttRKH7C2`,`Open projects`),className:`flex items-end gap-px overflow-x-auto px-1`,children:e.map((e,c)=>{let d=n===e.id;return(0,f.jsxs)(`div`,{ref:t=>{t?g.current.set(e.id,t):g.current.delete(e.id)},role:`tab`,"aria-selected":d,tabIndex:e.id===x?0:-1,onClick:()=>i(e.id),onKeyDown:t=>b(t,e,c),className:`group flex min-w-[160px] max-w-[240px] cursor-pointer items-center justify-between gap-1.5 rounded-t-lg px-3 py-1.5 text-xs transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring ${d?`bg-border text-foreground font-semibold`:`text-muted-foreground hover:bg-accent/40 hover:text-foreground`}`,children:[l===e.id?(0,f.jsx)(`input`,{ref:h,value:p,onChange:e=>m(e.target.value),onBlur:v,onKeyDown:e=>{e.key===`Enter`&&v(),e.key===`Escape`&&u(null)},className:`w-24 rounded bg-transparent px-0.5 text-xs outline-none ring-1 ring-ring`,"aria-label":a(`5JPfSZKDL7s`,`Rename project`)}):(0,f.jsx)(o,{content:e.path?`${e.name} · ${e.path}`:e.name,children:(0,f.jsx)(`span`,{onDoubleClick:()=>_(e),className:`max-w-[140px] truncate`,children:e.name})}),(0,f.jsx)(r,{variant:`ghost`,size:`icon-xs`,onClick:t=>{t.stopPropagation(),s(e.id)},className:`h-4 w-4 opacity-0 group-hover:opacity-100 focus-visible:opacity-100`,"aria-label":a(`4ZU0hGhzp5p`,`Close {name}`,{name:e.name}),children:(0,f.jsx)(t,{size:10})})]},e.id)})})}var d,f;function p(){return(p=e((()=>{i(),d=c(),n(),s(),f=l(),u.__docgenInfo={description:``,methods:[],displayName:`TabBar`,props:{tabs:{required:!0,tsType:{name:`Array`,elements:[{name:`TabInfo`}],raw:`TabInfo[]`},description:``},activeTabID:{required:!0,tsType:{name:`union`,raw:`string | null`,elements:[{name:`string`},{name:`null`}]},description:``},onSelect:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(tabID: string) => void`,signature:{arguments:[{type:{name:`string`},name:`tabID`}],return:{name:`void`}}},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(tabID: string) => void`,signature:{arguments:[{type:{name:`string`},name:`tabID`}],return:{name:`void`}}},description:``},onRename:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(tabID: string, name: string) => void`,signature:{arguments:[{type:{name:`string`},name:`tabID`},{type:{name:`string`},name:`name`}],return:{name:`void`}}},description:``}}}})))()}var m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{p(),m=l(),{fn:h}=__STORYBOOK_MODULE_TEST__,g={title:`Components/TabBar`,component:u,tags:[`autodocs`],args:{onSelect:h(),onClose:h()},decorators:[e=>(0,m.jsx)(`div`,{style:{width:800},children:(0,m.jsx)(e,{})})]},_={args:{tabs:[{id:`1`,name:`translation`,path:`/Users/dev/translation/kapi.yaml`}],activeTabID:`1`}},v={args:{tabs:[{id:`1`,name:`translation`,path:`/Users/dev/translation/kapi.yaml`},{id:`2`,name:`check-pipeline`,path:`/Users/dev/check-pipeline/kapi.yaml`},{id:`3`,name:`New Project`,path:``}],activeTabID:`2`}},y={args:{tabs:Array.from({length:8},(e,t)=>({id:String(t+1),name:`project-${t+1}`,path:`/tmp/project-${t+1}/kapi.yaml`})),activeTabID:`3`}},b={args:{tabs:[],activeTabID:null}},x=[`SingleTab`,`MultipleTabs`,`ManyTabs`,`NoTabs`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      id: "1",
      name: "translation",
      path: "/Users/dev/translation/kapi.yaml"
    }],
    activeTabID: "1"
  }
}`,..._.parameters?.docs?.source},description:{story:`One open project draws no strip: it appears once a second project opens.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [{
      id: "1",
      name: "translation",
      path: "/Users/dev/translation/kapi.yaml"
    }, {
      id: "2",
      name: "check-pipeline",
      path: "/Users/dev/check-pipeline/kapi.yaml"
    }, {
      id: "3",
      name: "New Project",
      path: ""
    }],
    activeTabID: "2"
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: Array.from({
      length: 8
    }, (_, i) => ({
      id: String(i + 1),
      name: \`project-\${i + 1}\`,
      path: \`/tmp/project-\${i + 1}/kapi.yaml\`
    })),
    activeTabID: "3"
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    tabs: [],
    activeTabID: null
  }
}`,...b.parameters?.docs?.source}}}})))()}S();export{y as ManyTabs,v as MultipleTabs,b as NoTabs,_ as SingleTab,x as __namedExportsOrder,g as default};