import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./react-D_lY8FQD.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{t as a}from"./src-Dx3nMfhz.js";import{r as o,t as s}from"./runtime-DV-aikmF.js";import{a as c,c as l,l as u,n as d,o as f,t as p}from"./AppShell-DwAsQFiF.js";import{i as m}from"./tooltip-CIWS0vz1.js";import{n as h,t as g}from"./ThemeContext-DsXW_tWC.js";function _({place:e,tab:t,projects:n,picked:r,...i}){let[a,o]=v.useState({place:e,tab:t}),[l,d]=v.useState(r),f=a.place&&u(a.place);return y.jsx(p,{workspaces:x,activeWorkspace:x[0],onSelectWorkspace:b(),onCreateWorkspace:b(),place:a.place,tab:a.tab,onOpen:(e,t)=>o({place:e,tab:t??(u(e).tabs[0]?.id||`general`)}),projectName:n.find(e=>e.id===l)?.name,pickerSlot:y.jsx(c,{projects:n,projectId:l,onPick:d}),...i,children:y.jsx(`p`,{className:`p-6 text-sm text-muted-foreground`,children:f?`${f.label}, ${a.tab}`:s(`dX3auYcmdD5`,`The account page`)})})}var v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),o(),v=r(),a(),d(),f(),l(),h(),y=i(),t(),{fn:b}=__STORYBOOK_MODULE_TEST__,x=[{id:`ws-1`,name:`Fernwell`,slug:`fernwell`,description:``,logo_url:``,type:`personal`,role:`owner`},{id:`ws-2`,name:`Acme Corp`,slug:`acme`,description:``,logo_url:``,type:`team`,role:`editor`}],S={title:`Components/AppShell`,component:_,args:{projects:[{id:`p-1`,name:`Marketing website`},{id:`p-2`,name:`Help centre`},{id:`p-3`,name:`Mobile app`}]},decorators:[e=>y.jsx(g,{children:y.jsx(m,{children:y.jsx(`div`,{style:{width:`100vw`,height:`100vh`,overflow:`hidden`},children:y.jsx(e,{})})})})],parameters:{layout:`fullscreen`}},C={args:{place:`home`,tab:`overview`,projects:[]}},w={args:{place:`review`,tab:`translations`,counts:{"review/suggestions":4,"review/changes":128}}},T={args:{place:`context`,tab:`terms`,picked:`p-2`}},E={args:{place:`content`,tab:`documents`,picked:`p-1`,breadcrumbs:[{label:`Documents`,onClick:b()},{label:`guides/getting-started/installing-the-command-line.md`}]}},D={args:{place:`settings`,tab:`automations`,picked:`p-3`}},O={args:{place:`content`,tab:`documents`,picked:`p-long`,projects:[{id:`p-long`,name:`Customer onboarding emails and in-app messages, all regions`},...Array.from({length:40},(e,t)=>({id:`n-${t}`,name:`Project ${t+1}`}))]}},k=[`NoProjects`,`AllProjects`,`SharedPage`,`Document`,`Settings`,`ManyProjects`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { place: "home", tab: "overview", projects: [] } }`,...C.parameters?.docs?.source},description:{story:`A new workspace: no project to pick, nothing waiting.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    place: "review",
    tab: "translations",
    counts: { "review/suggestions": 4, "review/changes": 128 },
  },
}`,...w.parameters?.docs?.source},description:{story:`Every project, with work waiting behind two tabs.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: { place: "context", tab: "terms", picked: "p-2" } }`,...T.parameters?.docs?.source},description:{story:`A page that shows every project's rows while one project is picked.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    place: "content",
    tab: "documents",
    picked: "p-1",
    breadcrumbs: [
      { label: "Documents", onClick: fn() },
      { label: "guides/getting-started/installing-the-command-line.md" },
    ],
  },
}`,...E.parameters?.docs?.source},description:{story:`A document: the trail leads back to the tab it was opened from.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: { place: "settings", tab: "automations", picked: "p-3" },
}`,...D.parameters?.docs?.source},description:{story:`The workspace's settings, and the picked project's under its name.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    place: "content",
    tab: "documents",
    picked: "p-long",
    projects: [
      { id: "p-long", name: "Customer onboarding emails and in-app messages, all regions" },
      ...Array.from({ length: 40 }, (_, i) => ({ id: \`n-\${i}\`, name: \`Project \${i + 1}\` })),
    ],
  },
}`,...O.parameters?.docs?.source},description:{story:`Many projects, one with a name longer than the picker.`,...O.parameters?.docs?.description}}}})))()}A();export{w as AllProjects,E as Document,O as ManyProjects,C as NoProjects,D as Settings,T as SharedPage,k as __namedExportsOrder,S as default};