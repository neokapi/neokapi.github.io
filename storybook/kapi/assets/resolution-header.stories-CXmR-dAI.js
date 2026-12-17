import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{pd as t}from"./iframe-B6ToLtzQ.js";import{n,t as r}from"./resolution-header-Dj_Obs7m.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{n(),i=t(),a={title:`Voice/Resolution header`,tags:[`autodocs`]},o={label:`project default`,point:{default:!0,ref:`defaults.voice`},coordinates:{brand:`northsea`},collections:[`App`,`Promo`],field:`defaults.voice`,source:`store:northsea`,binding:{kind:`profile`,value:`northsea`},termstore:`northsea-terms`,edit:{writable:!0,exists:!0,inherited:!1},profile:{name:`Northsea`}},s={label:`campaign`,point:{profile:`campaign`,default:!1,ref:`defaults.voice`},coordinates:{brand:`northsea`,product:`campaign`},channels:[`promo`],collections:[],field:`defaults.voice`,source:`store:northsea`,binding:{kind:`profile`,value:`northsea`},validity:{to:`2026-08-29T00:00:00Z`,state:`expired`},fallback:{profile:`campaign`,expired:!0,boundary:`2026-08-29T00:00:00Z`,governing:``,message:`profile "campaign" expired 2026-08-29; governing with the project default`},edit:{writable:!0,exists:!1,inherited:!0},profile:{name:`Northsea`}},c={name:`Clean binding`,render:()=>(0,i.jsx)(`div`,{className:`max-w-2xl`,children:(0,i.jsx)(r,{point:o})})},l={name:`Fell through (window closed)`,render:()=>(0,i.jsx)(`div`,{className:`max-w-2xl`,children:(0,i.jsx)(r,{point:s})})},u=[`CleanBinding`,`FellThrough`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Clean binding",
  render: () => (
    <div className="max-w-2xl">
      <ResolutionHeader point={clean} />
    </div>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Fell through (window closed)",
  render: () => (
    <div className="max-w-2xl">
      <ResolutionHeader point={fellThrough} />
    </div>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as CleanBinding,l as FellThrough,u as __namedExportsOrder,a as default};