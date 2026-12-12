import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./react-CmFeEs_D.js";import{t as n}from"./jsx-runtime-CGQs7z0l.js";import{t as r}from"./src-DaA__F_Z.js";import{r as i,t as a}from"./runtime-plRwq_zN.js";import{t as o}from"./button-DXPk1ny3.js";import{n as s,t as c}from"./WhatIfWizard-DNv6kG--.js";import{a as l,t as u}from"./voiceHubFixtures-D7Xx62lo.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{i(),d=t(),r(),s(),u(),f=n(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Context/Experiments/WhatIfWizard`,component:c,parameters:{layout:`centered`},decorators:[l]},h={render:()=>{let[e,t]=(0,d.useState)(!0);return(0,f.jsxs)(`div`,{style:{padding:24},children:[(0,f.jsx)(o,{onClick:()=>t(!0),children:a(`i76YehzG3Zl`,`Compose an experiment`)}),(0,f.jsx)(c,{open:e,onOpenChange:t,onSubmitted:p()})]})}},g=[`Default`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [open, setOpen] = useState(true);
    return <div style={{
      padding: 24
    }}>
        <Button onClick={() => setOpen(true)}>Compose an experiment</Button>
        <WhatIfWizard open={open} onOpenChange={setOpen} onSubmitted={fn()} />
      </div>;
  }
}`,...h.parameters?.docs?.source},description:{story:`Open the wizard: name the experiment, then build ops with a live blast radius.`,...h.parameters?.docs?.description}}}})))()}_();export{h as Default,g as __namedExportsOrder,m as default};