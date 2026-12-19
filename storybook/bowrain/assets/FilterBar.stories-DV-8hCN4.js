import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./react-CmFeEs_D.js";import{t as n}from"./jsx-runtime-mpJRzLmx.js";import{n as r,r as i}from"./runtime-CajTBCH7.js";import{t as a}from"./filter-bar-D-lGeqek.js";import{t as o}from"./FilterBar-D3fsUkzN.js";import{n as s,r as c}from"./decorators-BBoWB0Gm.js";function l({fields:e,presets:t,initialFilters:n=[],initialSearch:i=``,placeholder:o}){let[s,c]=(0,u.useState)(n),[l,f]=(0,u.useState)(i);return(0,d.jsxs)(`div`,{className:`space-y-4`,children:[(0,d.jsx)(a,{filters:s,onFiltersChange:c,search:l,onSearchChange:f,fields:e,presets:t,placeholder:o}),(0,d.jsxs)(`div`,{className:`text-xs text-muted-foreground font-mono p-3 rounded-md bg-muted/30 border border-border/30`,children:[(0,d.jsx)(`div`,{children:r(`5A4HoFih9XQ`,`filters: {JSON.stringify}`,{},{"JSON.stringify":JSON.stringify(s)})}),(0,d.jsx)(`div`,{children:r(`28LYgI3n5EJ`,`search: {JSON.stringify}`,{},{"JSON.stringify":JSON.stringify(l)})})]})]})}var u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{i(),u=t(),o(),s(),d=n(),f=[{key:`project`,label:`Project`,hint:`filter by project`,values:[{value:`marketing-website`,label:`Marketing Website`},{value:`mobile-app`,label:`Mobile App`},{value:`docs`,label:`Documentation`}]},{key:`type`,label:`Event type`,hint:`filter by event category`,values:[{value:`project`,label:`Project`},{value:`block`,label:`Block`},{value:`stream`,label:`Stream`},{value:`collection`,label:`Collection`},{value:`item`,label:`Item`},{value:`connector`,label:`Connector`}]},{key:`actor`,label:`Actor`,hint:`filter by who performed the action`,values:[{value:`alice@example.com`,label:`Alice`},{value:`bob@example.com`,label:`Bob`},{value:`ci-bot`,label:`CI Bot`}]},{key:`locale`,label:`Locale`,hint:`filter by language`,values:[{value:`en-US`,label:`English (US)`},{value:`fr-FR`,label:`French (France)`},{value:`de-DE`,label:`German (Germany)`},{value:`ja`,label:`Japanese`}]},{key:`stream`,label:`Stream`,hint:`filter by content stream`,values:[{value:`main`,label:`main`},{value:`feature/translations`,label:`feature/translations`}]}],p=[{label:`Content changes`,filters:[{key:`type`,value:`block`}]},{label:`Project activity`,filters:[{key:`type`,value:`project`}]},{label:`Stream operations`,filters:[{key:`type`,value:`stream`}]},{label:`Push & sync events`,filters:[{key:`type`,value:`connector`}]}],m={title:`Pages/Translation/FilterBar`,component:a,tags:[`autodocs`],decorators:[c,e=>(0,d.jsx)(`div`,{style:{maxWidth:640,padding:24},children:(0,d.jsx)(e,{})})]},h={render:()=>(0,d.jsx)(l,{fields:f,presets:p})},g={render:()=>(0,d.jsx)(l,{fields:f,presets:p,initialFilters:[{key:`project`,value:`marketing-website`},{key:`type`,value:`block`}]})},_={render:()=>(0,d.jsx)(l,{fields:f,presets:p,initialSearch:`translation error`})},v={render:()=>(0,d.jsx)(l,{fields:f})},y=[`Default`,`WithActiveFilters`,`WithSearch`,`NoPresets`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <FilterBarWrapper fields={sampleFields} presets={samplePresets} />,
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FilterBarWrapper
      fields={sampleFields}
      presets={samplePresets}
      initialFilters={[
        { key: "project", value: "marketing-website" },
        { key: "type", value: "block" },
      ]}
    />
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FilterBarWrapper
      fields={sampleFields}
      presets={samplePresets}
      initialSearch="translation error"
    />
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <FilterBarWrapper fields={sampleFields} />,
}`,...v.parameters?.docs?.source}}}})))()}b();export{h as Default,v as NoPresets,g as WithActiveFilters,_ as WithSearch,y as __namedExportsOrder,m as default};