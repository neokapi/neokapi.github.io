import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Jn as t,ar as n,br as r,cr as i,or as a,qn as o,sr as s,yr as c}from"./iframe-D8BEfNKE.js";import{n as l,t as u}from"./runtime-BJFAgf8r.js";import{t as d}from"./react-D_lY8FQD.js";import{t as f}from"./jsx-runtime-tLXMZmm6.js";import{t as p}from"./src-DimxGn2p.js";import{r as m,t as h}from"./runtime-CH0o3C3x.js";import{i as g}from"./tooltip-CkUUy_B0.js";function _({place:e,tab:t,projects:r,picked:a,...s}){let[c,l]=v.useState({place:e,tab:t}),[u,d]=v.useState(a),f=c.place&&i(c.place);return y.jsx(o,{workspaces:x,activeWorkspace:x[0],onSelectWorkspace:b(),onCreateWorkspace:b(),place:c.place,tab:c.tab,onOpen:(e,t)=>l({place:e,tab:t??(i(e).tabs[0]?.id||`general`)}),projectName:r.find(e=>e.id===u)?.name,pickerSlot:y.jsx(n,{projects:r,projectId:u,onPick:d}),...s,children:y.jsx(`p`,{className:`p-6 text-sm text-muted-foreground`,children:f?`${f.label}, ${c.tab}`:h(`dX3auYcmdD5`,`The account page`)})})}var v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{u(),m(),v=d(),p(),t(),a(),s(),r(),y=f(),l(),{fn:b}=__STORYBOOK_MODULE_TEST__,x=[{id:`ws-1`,name:`Fernwell`,slug:`fernwell`,description:``,logo_url:``,type:`personal`,role:`owner`},{id:`ws-2`,name:`Acme Corp`,slug:`acme`,description:``,logo_url:``,type:`team`,role:`editor`}],S={title:`Components/AppShell`,component:_,args:{projects:[{id:`p-1`,name:`Marketing website`},{id:`p-2`,name:`Help centre`},{id:`p-3`,name:`Mobile app`}]},decorators:[e=>y.jsx(c,{children:y.jsx(g,{children:y.jsx(`div`,{style:{width:`100vw`,height:`100vh`,overflow:`hidden`},children:y.jsx(e,{})})})})],parameters:{layout:`fullscreen`}},C={args:{place:`home`,tab:`overview`,projects:[]}},w={args:{place:`review`,tab:`queue`,counts:{review:132}}},T={args:{place:`context`,tab:`terms`,picked:`p-2`}},E={args:{place:`content`,tab:`documents`,picked:`p-1`,breadcrumbs:[{label:`Documents`,onClick:b()},{label:`guides/getting-started/installing-the-command-line.md`}]}},D={args:{place:`settings`,tab:`automations`,picked:`p-3`}},O={args:{place:`content`,tab:`documents`,picked:`p-long`,projects:[{id:`p-long`,name:`Customer onboarding emails and in-app messages, all regions`},...Array.from({length:40},(e,t)=>({id:`n-${t}`,name:`Project ${t+1}`}))]}},k=[`NoProjects`,`AllProjects`,`SharedPage`,`Document`,`Settings`,`ManyProjects`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{ args: { place: "home", tab: "overview", projects: [] } }`,...C.parameters?.docs?.source},description:{story:`A new workspace: no project to pick, nothing waiting.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    place: "review",
    tab: "queue",
    counts: { review: 132 },
  },
}`,...w.parameters?.docs?.source},description:{story:`Every project, with items waiting for review. Review is one page, so it has no tabs.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: { place: "context", tab: "terms", picked: "p-2" } }`,...T.parameters?.docs?.source},description:{story:`A page that shows every project's rows while one project is picked.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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