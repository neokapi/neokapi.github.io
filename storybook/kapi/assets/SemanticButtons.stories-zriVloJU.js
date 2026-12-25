import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Jo as t,Sd as n,Uc as r,Wc as i,Xo as a,du as o,fu as s,iu as c,pu as l,ru as u}from"./iframe-CVicZIk_.js";import{n as d,t as f}from"./rotate-ccw-CaptqjFb.js";function p({dark:e,children:t}){return h.jsx(`div`,{className:e?`dark`:void 0,children:h.jsxs(`div`,{className:`rounded-lg border bg-background p-4 text-foreground`,children:[h.jsx(`p`,{className:`mb-3 text-xs font-medium text-muted-foreground`,children:e?o(`eoZVGebDkJB`,`Dark`):o(`6S0F3QN0sn4`,`Light`)}),t]})})}function m(){return h.jsxs(`div`,{className:`flex flex-wrap items-center gap-2`,children:[h.jsx(t,{variant:`default`,children:o(`i1BYhSgDdnW`,`Run`)}),h.jsx(t,{variant:`success`,children:s(`aYjscxqJ8bK`,`{=m0} Approve`,{"=m0":h.jsx(u,{"data-icon":`inline-start`})})}),h.jsx(t,{variant:`warning`,children:s(`4UihJ8rVlPW`,`{=m0} Send back`,{"=m0":h.jsx(f,{"data-icon":`inline-start`})})}),h.jsx(t,{variant:`destructive`,children:s(`a6ZjTyP76S8`,`{=m0} Reject`,{"=m0":h.jsx(r,{"data-icon":`inline-start`})})}),h.jsx(t,{variant:`secondary`,children:o(`hVp3F6mmOo9`,`Cancel`)}),h.jsx(t,{variant:`ghost`,children:o(`9jdCdOP272o`,`Skip`)})]})}var h,g,_,v,y;function b(){return(b=e((()=>{l(),c(),d(),i(),a(),h=n(),g={title:`Foundations/Semantic Buttons`,component:t,parameters:{docs:{description:{component:`The judgement a button carries is its colour, and the colour means the same
thing on every surface. See packages/ui/docs/judgement-colours.md.`}},layout:`padded`}},_={render:()=>h.jsxs(`div`,{className:`flex flex-col gap-4`,children:[h.jsx(p,{children:h.jsx(m,{})}),h.jsx(p,{dark:!0,children:h.jsx(m,{})})]})},v={render:()=>h.jsx(`div`,{className:`flex flex-col gap-4`,children:[`xs`,`sm`,`default`,`lg`].map(e=>h.jsxs(`div`,{className:`flex items-center gap-2`,children:[h.jsx(`span`,{className:`w-16 text-xs text-muted-foreground`,children:e}),h.jsx(t,{variant:`success`,size:e,children:o(`j5r1SaN7xKo`,`Approve`)}),h.jsx(t,{variant:`warning`,size:e,children:o(`h0V4lJFWpKO`,`Needs attention`)}),h.jsx(t,{variant:`success`,size:e,disabled:!0,children:o(`j5r1SaN7xKo`,`Approve`)})]},e))})},y=[`Judgements`,`Sizes`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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