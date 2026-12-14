import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{Qo as t,Uc as n,Wc as r,Zo as i,au as a,hu as o,mu as s,ou as c,pu as l}from"./iframe-BOsKRsOt.js";import{t as u}from"./jsx-runtime-IuMkZvhw.js";import{n as d,t as f}from"./rotate-ccw-DRlx10f_.js";function p({dark:e,children:t}){return(0,h.jsx)(`div`,{className:e?`dark`:void 0,children:(0,h.jsxs)(`div`,{className:`rounded-lg border bg-background p-4 text-foreground`,children:[(0,h.jsx)(`p`,{className:`mb-3 text-xs font-medium text-muted-foreground`,children:e?l(`eoZVGebDkJB`,`Dark`):l(`6S0F3QN0sn4`,`Light`)}),t]})})}function m(){return(0,h.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,h.jsx)(i,{variant:`default`,children:l(`i1BYhSgDdnW`,`Run`)}),(0,h.jsx)(i,{variant:`success`,children:s(`aYjscxqJ8bK`,`{=m0} Approve`,{"=m0":(0,h.jsx)(a,{"data-icon":`inline-start`})})}),(0,h.jsx)(i,{variant:`warning`,children:s(`4UihJ8rVlPW`,`{=m0} Send back`,{"=m0":(0,h.jsx)(f,{"data-icon":`inline-start`})})}),(0,h.jsx)(i,{variant:`destructive`,children:s(`a6ZjTyP76S8`,`{=m0} Reject`,{"=m0":(0,h.jsx)(n,{"data-icon":`inline-start`})})}),(0,h.jsx)(i,{variant:`secondary`,children:l(`hVp3F6mmOo9`,`Cancel`)}),(0,h.jsx)(i,{variant:`ghost`,children:l(`9jdCdOP272o`,`Skip`)})]})}var h,g,_,v,y;function b(){return(b=e((()=>{o(),c(),d(),r(),t(),h=u(),g={title:`Foundations/Semantic Buttons`,component:i,parameters:{layout:`padded`,docs:{description:{component:`The judgement a button carries is its colour, and the colour means the same
thing on every surface. See packages/ui/docs/judgement-colours.md.`}}}},_={render:()=>(0,h.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,h.jsx)(p,{children:(0,h.jsx)(m,{})}),(0,h.jsx)(p,{dark:!0,children:(0,h.jsx)(m,{})})]})},v={render:()=>(0,h.jsx)(`div`,{className:`flex flex-col gap-4`,children:[`xs`,`sm`,`default`,`lg`].map(e=>(0,h.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,h.jsx)(`span`,{className:`w-16 text-xs text-muted-foreground`,children:e}),(0,h.jsx)(i,{variant:`success`,size:e,children:l(`j5r1SaN7xKo`,`Approve`)}),(0,h.jsx)(i,{variant:`warning`,size:e,children:l(`h0V4lJFWpKO`,`Needs attention`)}),(0,h.jsx)(i,{variant:`success`,size:e,disabled:!0,children:l(`j5r1SaN7xKo`,`Approve`)})]},e))})},y=[`Judgements`,`Sizes`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4">
      <Panel>
        <Row />
      </Panel>
      <Panel dark>
        <Row />
      </Panel>
    </div>
}`,..._.parameters?.docs?.source},description:{story:`Every judgement variant beside the primary and the quiet ones.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <div className="flex flex-col gap-4">
      {(["xs", "sm", "default", "lg"] as const).map(size => <div key={size} className="flex items-center gap-2">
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
        </div>)}
    </div>
}`,...v.parameters?.docs?.source},description:{story:`The new variants across the size scale, so a toolbar and a form agree.`,...v.parameters?.docs?.description}}}})))()}b();export{_ as Judgements,v as Sizes,y as __namedExportsOrder,g as default};