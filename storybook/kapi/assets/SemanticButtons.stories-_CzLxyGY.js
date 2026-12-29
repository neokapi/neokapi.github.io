import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Au as t,Bu as n,Ru as r,Yd as i,_l as a,bs as o,gl as s,ju as c,vs as l,zu as u}from"./iframe-Bp1xvQvj.js";import{n as d,t as f}from"./rotate-ccw-TfPAVC3G.js";function p({dark:e,children:t}){return h.jsx(`div`,{className:e?`dark`:void 0,children:h.jsxs(`div`,{className:`rounded-lg border bg-background p-4 text-foreground`,children:[h.jsx(`p`,{className:`mb-3 text-xs font-medium text-muted-foreground`,children:e?r(`eoZVGebDkJB`,`Dark`):r(`6S0F3QN0sn4`,`Light`)}),t]})})}function m(){return h.jsxs(`div`,{className:`flex flex-wrap items-center gap-2`,children:[h.jsx(l,{variant:`default`,children:r(`i1BYhSgDdnW`,`Run`)}),h.jsx(l,{variant:`success`,children:u(`aYjscxqJ8bK`,`{=m0} Approve`,{"=m0":h.jsx(t,{"data-icon":`inline-start`})})}),h.jsx(l,{variant:`warning`,children:u(`4UihJ8rVlPW`,`{=m0} Send back`,{"=m0":h.jsx(f,{"data-icon":`inline-start`})})}),h.jsx(l,{variant:`destructive`,children:u(`a6ZjTyP76S8`,`{=m0} Reject`,{"=m0":h.jsx(s,{"data-icon":`inline-start`})})}),h.jsx(l,{variant:`secondary`,children:r(`hVp3F6mmOo9`,`Cancel`)}),h.jsx(l,{variant:`ghost`,children:r(`9jdCdOP272o`,`Skip`)})]})}var h,g,_,v,y;function b(){return(b=e((()=>{n(),c(),d(),a(),o(),h=i(),g={title:`Foundations/Semantic Buttons`,component:l,parameters:{docs:{description:{component:`The judgement a button carries is its colour, and the colour means the same
thing on every surface. See packages/ui/docs/judgement-colours.md.`}},layout:`padded`}},_={render:()=>h.jsxs(`div`,{className:`flex flex-col gap-4`,children:[h.jsx(p,{children:h.jsx(m,{})}),h.jsx(p,{dark:!0,children:h.jsx(m,{})})]})},v={render:()=>h.jsx(`div`,{className:`flex flex-col gap-4`,children:[`xs`,`sm`,`default`,`lg`].map(e=>h.jsxs(`div`,{className:`flex items-center gap-2`,children:[h.jsx(`span`,{className:`w-16 text-xs text-muted-foreground`,children:e}),h.jsx(l,{variant:`success`,size:e,children:r(`j5r1SaN7xKo`,`Approve`)}),h.jsx(l,{variant:`warning`,size:e,children:r(`h0V4lJFWpKO`,`Needs attention`)}),h.jsx(l,{variant:`success`,size:e,disabled:!0,children:r(`j5r1SaN7xKo`,`Approve`)})]},e))})},y=[`Judgements`,`Sizes`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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