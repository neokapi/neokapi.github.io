import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-D_lY8FQD.js";import{t as n}from"./jsx-runtime-tLXMZmm6.js";import{a as r,n as i}from"./runtime-B1YQ1-U7.js";import{n as a,t as o}from"./step-list-Dodyadl3.js";import{r as s,t as c}from"./button-cVaZ6pfC.js";var l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),l=t(),s(),a(),u=n(),d={title:`Patterns/StepList`,component:o,parameters:{docs:{description:{component:`A task of a few steps, one line each, with one step open at a time. A line has
a name and at most one short fact. The next step is open, and its button is
the one main button.`}},layout:`padded`},decorators:[e=>u.jsx(`div`,{className:`max-w-md`,children:u.jsx(e,{})})]},f=[{id:`files`,name:`Choose the files`,state:`done`,fact:`144 files`},{id:`terms`,name:`Terms and rules`,state:`next`,fact:`14 to decide`,children:u.jsx(c,{size:`sm`,children:i(`glxV3BjlUbw`,`Review terms and rules`)})},{id:`checks`,name:`Failed checks`,state:`open`,fact:`28 to fix`,children:u.jsx(c,{size:`sm`,variant:`outline`,children:i(`9Fhn61WFXM`,`Open the failed checks`)})},{id:`rest`,name:`Approve the rest`,state:`waiting`,fact:`1,220 after step 2`}],p={args:{steps:f,progress:!0}},m={args:{steps:[{...f[0],state:`attention`,fact:`3 new files`},...f.slice(1)],progress:!0}},h={args:{steps:f.map(e=>({...e,state:`done`,fact:void 0})),progress:!0}},g={args:{steps:f.map(e=>({...e,name:`${e.name} in every product, channel and language of the workspace`}))}},_={render:function(){let[e,t]=l.useState(0);return u.jsx(o,{progress:!0,steps:[`Connect a repository`,`Choose the languages`,`Invite your team`].map((n,r)=>({id:n,name:n,state:r<e?`done`:r===e?`next`:`open`,children:u.jsx(c,{size:`sm`,onClick:()=>t(r+1),children:i(`7nDtHk3P6wf`,`Done`)})}))})}},v=[`Default`,`AStepChanged`,`AllDone`,`LongTitles`,`Moving`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { steps: STEPS, progress: true } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    steps: [{ ...STEPS[0], state: "attention", fact: "3 new files" }, ...STEPS.slice(1)],
    progress: true,
  },
}`,...m.parameters?.docs?.source},description:{story:`A step that was done and has changed since.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { steps: STEPS.map((s) => ({ ...s, state: "done", fact: undefined })), progress: true },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    steps: STEPS.map((s) => ({
      ...s,
      name: \`\${s.name} in every product, channel and language of the workspace\`,
    })),
  },
}`,...g.parameters?.docs?.source},description:{story:`Long names are cut off, and the facts stay whole.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: function Moving() {
    const [done, setDone] = useState(0);
    const names = ["Connect a repository", "Choose the languages", "Invite your team"];
    return (
      <StepList
        progress
        steps={names.map((name, i) => ({
          id: name,
          name,
          state: i < done ? "done" : i === done ? "next" : "open",
          children: (
            <Button size="sm" onClick={() => setDone(i + 1)}>
              Done
            </Button>
          ),
        }))}
      />
    );
  },
}`,..._.parameters?.docs?.source},description:{story:`When a step is done, the next one opens by itself.`,..._.parameters?.docs?.description}}}})))()}y();export{m as AStepChanged,h as AllDone,p as Default,g as LongTitles,_ as Moving,v as __namedExportsOrder,d as default};