import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n,Qd as r,bd as i}from"./iframe-BCGLjDCC.js";function a({name:e,schema:n,initial:r}){let[i,a]=o.useState(r);return s.jsxs(`div`,{className:`w-80 rounded-lg border p-4`,children:[s.jsx(t,{name:e,schema:n,value:i,onChange:a}),s.jsx(`pre`,{className:`mt-4 rounded bg-muted p-2 text-xs text-muted-foreground`,children:JSON.stringify(i??n.default??null)})]})}var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{o=r(),n(),s=i(),c={title:`Formats & Tools/Schema/ParameterField`,component:t,parameters:{layout:`centered`}},l={render:()=>s.jsx(a,{name:`prefix`,schema:{type:`string`,description:`Prefix added to translations`,default:`[`}})},u={render:()=>s.jsx(a,{name:`expansion_percent`,schema:{type:`integer`,description:`Expand text length %`,default:30,minimum:0,maximum:200}})},d={render:()=>s.jsx(a,{name:`applyAccents`,schema:{type:`boolean`,description:`Apply diacritics to characters`},initial:!0})},f={render:()=>s.jsx(a,{name:`tone`,schema:{type:`string`,description:`Rewrite tone`,enum:[`formal`,`neutral`,`casual`],default:`neutral`}})},p=[`TextField`,`NumberField`,`BooleanField`,`EnumField`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FieldHarness
      name="prefix"
      schema={{ type: "string", description: "Prefix added to translations", default: "[" }}
    />
  ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FieldHarness
      name="expansion_percent"
      schema={{
        type: "integer",
        description: "Expand text length %",
        default: 30,
        minimum: 0,
        maximum: 200,
      }}
    />
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FieldHarness
      name="applyAccents"
      schema={{ type: "boolean", description: "Apply diacritics to characters" }}
      initial={true}
    />
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FieldHarness
      name="tone"
      schema={{
        type: "string",
        description: "Rewrite tone",
        enum: ["formal", "neutral", "casual"],
        default: "neutral",
      }}
    />
  ),
}`,...f.parameters?.docs?.source}}}})))()}m();export{d as BooleanField,f as EnumField,u as NumberField,l as TextField,p as __namedExportsOrder,c as default};