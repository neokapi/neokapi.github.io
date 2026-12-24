import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./react-D_lY8FQD.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{t as a}from"./src-Bd9tIWXt.js";import{r as o,t as s}from"./runtime-DV-aikmF.js";import{t as c}from"./button-DbB3gZmL.js";import{n as l,t as u}from"./WhatIfWizard-XKUJzx4i.js";import{a as d,t as f}from"./voiceHubFixtures-Cw-xg-Bm.js";var p,m,h,g,_,v;function y(){return(y=e((()=>{n(),o(),p=r(),a(),l(),f(),m=i(),t(),{fn:h}=__STORYBOOK_MODULE_TEST__,g={title:`Context/Experiments/WhatIfWizard`,component:u,parameters:{layout:`centered`},decorators:[d]},_={render:()=>{let[e,t]=p.useState(!0);return m.jsxs(`div`,{style:{padding:24},children:[m.jsx(c,{onClick:()=>t(!0),children:s(`i76YehzG3Zl`,`Compose an experiment`)}),m.jsx(u,{open:e,onOpenChange:t,onSubmitted:h()})]})}},v=[`Default`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(true);
    return (
      <div style={{ padding: 24 }}>
        <Button onClick={() => setOpen(true)}>Compose an experiment</Button>
        <WhatIfWizard open={open} onOpenChange={setOpen} onSubmitted={fn()} />
      </div>
    );
  },
}`,..._.parameters?.docs?.source},description:{story:`Open the wizard: name the experiment, then build ops with a live blast radius.`,..._.parameters?.docs?.description}}}})))()}y();export{_ as Default,v as __namedExportsOrder,g as default};