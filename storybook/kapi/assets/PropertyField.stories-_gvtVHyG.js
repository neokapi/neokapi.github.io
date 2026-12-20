import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gd as t,dt as n,ft as r,pd as i}from"./iframe-CHrvSLO2.js";function a({name:e,schema:t,initial:r}){let[i,a]=(0,o.useState)(r);return(0,s.jsxs)(`div`,{className:`w-80 rounded-lg border p-4`,children:[(0,s.jsx)(n,{name:e,schema:t,value:i,onChange:a}),(0,s.jsx)(`pre`,{className:`mt-4 rounded bg-muted p-2 text-xs text-muted-foreground`,children:JSON.stringify(i??t.default??null)})]})}var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{o=t(),r(),s=i(),c={title:`Formats & Tools/Schema/PropertyField`,component:n,parameters:{layout:`centered`}},l={render:()=>(0,s.jsx)(a,{name:`prefix`,schema:{type:`string`,title:`Prefix`,description:`Prefix added to translations`},initial:`[`})},u={render:()=>(0,s.jsx)(a,{name:`expansion_percent`,schema:{type:`integer`,title:`Expansion Percent`,description:`Expand text length %`,default:30,minimum:0,maximum:200}})},d={render:()=>(0,s.jsx)(a,{name:`applyAccents`,schema:{type:`boolean`,title:`Apply Accents`,default:!0}})},f={render:()=>(0,s.jsx)(a,{name:`tone`,schema:{type:`string`,title:`Tone`,description:`Rewrite tone`,enum:[`formal`,`neutral`,`casual`],default:`neutral`}})},p={render:()=>(0,s.jsx)(`div`,{className:`w-80 rounded-lg border p-4`,children:(0,s.jsx)(n,{name:`api_key`,schema:{type:`string`,title:`API Key`,description:`Provider credential`},value:``,onChange:()=>{},error:`API key is required`})})},m=[`Text`,`Number`,`Boolean`,`EnumSelect`,`WithError`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FieldHarness
      name="prefix"
      schema={{ type: "string", title: "Prefix", description: "Prefix added to translations" }}
      initial="["
    />
  ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FieldHarness
      name="expansion_percent"
      schema={{
        type: "integer",
        title: "Expansion Percent",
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
      schema={{ type: "boolean", title: "Apply Accents", default: true }}
    />
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FieldHarness
      name="tone"
      schema={{
        type: "string",
        title: "Tone",
        description: "Rewrite tone",
        enum: ["formal", "neutral", "casual"],
        default: "neutral",
      }}
    />
  ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="w-80 rounded-lg border p-4">
      <PropertyField
        name="api_key"
        schema={{ type: "string", title: "API Key", description: "Provider credential" }}
        value=""
        onChange={() => {}}
        error="API key is required"
      />
    </div>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{d as Boolean,f as EnumSelect,u as Number,l as Text,p as WithError,m as __namedExportsOrder,c as default};