import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Fc as t,Ic as n,Jo as r,Xl as i,Yl as a,Yo as o,au as s,iu as c,md as l,ru as u}from"./iframe-UgzfbQMv.js";import{n as d,t as f}from"./rotate-ccw-CFWeNnPP.js";function p({dark:e,children:t}){return h.jsx(`div`,{className:e?`dark`:void 0,children:h.jsxs(`div`,{className:`rounded-lg border bg-background p-4 text-foreground`,children:[h.jsx(`p`,{className:`mb-3 text-xs font-medium text-muted-foreground`,children:e?u(`eoZVGebDkJB`,`Dark`):u(`6S0F3QN0sn4`,`Light`)}),t]})})}function m(){return h.jsxs(`div`,{className:`flex flex-wrap items-center gap-2`,children:[h.jsx(r,{variant:`default`,children:u(`i1BYhSgDdnW`,`Run`)}),h.jsx(r,{variant:`success`,children:c(`aYjscxqJ8bK`,`{=m0} Approve`,{"=m0":h.jsx(a,{"data-icon":`inline-start`})})}),h.jsx(r,{variant:`warning`,children:c(`4UihJ8rVlPW`,`{=m0} Send back`,{"=m0":h.jsx(f,{"data-icon":`inline-start`})})}),h.jsx(r,{variant:`destructive`,children:c(`a6ZjTyP76S8`,`{=m0} Reject`,{"=m0":h.jsx(t,{"data-icon":`inline-start`})})}),h.jsx(r,{variant:`secondary`,children:u(`hVp3F6mmOo9`,`Cancel`)}),h.jsx(r,{variant:`ghost`,children:u(`9jdCdOP272o`,`Skip`)})]})}var h,g,_,v,y;function b(){return(b=e((()=>{s(),i(),d(),n(),o(),h=l(),g={title:`Foundations/Semantic Buttons`,component:r,parameters:{docs:{description:{component:`The judgement a button carries is its colour, and the colour means the same
thing on every surface. See packages/ui/docs/judgement-colours.md.`}},layout:`padded`}},_={render:()=>h.jsxs(`div`,{className:`flex flex-col gap-4`,children:[h.jsx(p,{children:h.jsx(m,{})}),h.jsx(p,{dark:!0,children:h.jsx(m,{})})]})},v={render:()=>h.jsx(`div`,{className:`flex flex-col gap-4`,children:[`xs`,`sm`,`default`,`lg`].map(e=>h.jsxs(`div`,{className:`flex items-center gap-2`,children:[h.jsx(`span`,{className:`w-16 text-xs text-muted-foreground`,children:e}),h.jsx(r,{variant:`success`,size:e,children:u(`j5r1SaN7xKo`,`Approve`)}),h.jsx(r,{variant:`warning`,size:e,children:u(`h0V4lJFWpKO`,`Needs attention`)}),h.jsx(r,{variant:`success`,size:e,disabled:!0,children:u(`j5r1SaN7xKo`,`Approve`)})]},e))})},y=[`Judgements`,`Sizes`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-4">
      <Panel>
        <Row />
      </Panel>
      <Panel dark>
        <Row />
      </Panel>
    </div>
  ),
}`,..._.parameters?.docs?.source},description:{story:`Every judgement variant beside the primary and the quiet ones.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-4">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="flex items-center gap-2">
          <span className="w-16 text-xs text-muted-foreground">{size}</span>
          <Button variant="success" size={size}>
            Approve
          </Button>
          <Button variant="warning" size={size}>
            Needs attention
          </Button>
          <Button variant="success" size={size} disabled>
            Approve
          </Button>
        </div>
      ))}
    </div>
  ),
}`,...v.parameters?.docs?.source},description:{story:`The new variants across the size scale, so a toolbar and a form agree.`,...v.parameters?.docs?.description}}}})))()}b();export{_ as Judgements,v as Sizes,y as __namedExportsOrder,g as default};