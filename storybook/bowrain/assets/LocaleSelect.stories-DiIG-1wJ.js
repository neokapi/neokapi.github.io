import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./react-CmFeEs_D.js";import{t as n}from"./jsx-runtime-mpJRzLmx.js";import{n as r,r as i,t as a}from"./LocaleSelect-Dx9EYlqj.js";import{n as o,r as s}from"./decorators-CdD1BAtr.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{c=t(),i(),o(),l=n(),u={title:`Components/LocaleSelect`,component:a,tags:[`autodocs`],decorators:[s,e=>(0,l.jsx)(`div`,{style:{maxWidth:320,padding:16},children:(0,l.jsx)(e,{})})]},d={args:{value:`en-US`,onChange:()=>{}}},f={args:{value:``,onChange:()=>{},placeholder:`Choose a locale...`}},p={render:()=>{let[e,t]=(0,c.useState)([`fr-FR`,`de-DE`]);return(0,l.jsx)(r,{value:e,onChange:t})}},m=[`Default`,`WithPlaceholder`,`MultiSelect`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    value: "en-US",
    onChange: () => {},
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    value: "",
    onChange: () => {},
    placeholder: "Choose a locale...",
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [value, setValue] = useState(["fr-FR", "de-DE"]);
    return <MultiLocaleSelect value={value} onChange={setValue} />;
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{d as Default,p as MultiSelect,f as WithPlaceholder,m as __namedExportsOrder,u as default};