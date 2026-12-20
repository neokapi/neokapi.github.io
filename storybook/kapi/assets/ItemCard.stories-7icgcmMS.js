import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$l as t,$n as n,$o as r,Cc as i,Ol as a,Ql as o,Qn as s,Qo as c,Sc as l,Xn as u,Zn as d,eu as f,kl as p,pd as m}from"./iframe-BXrXMOkD.js";var h,g,_,v,y,b;function x(){return(x=e((()=>{f(),n(),d(),r(),p(),i(),h=m(),g={title:`Foundations/ItemCard`,component:s,tags:[`autodocs`],parameters:{docs:{description:{component:`Universal card for list items. Consistent padding, hover, selection, and group behavior. Built on shadcn Card.`}}}},_={render:()=>(0,h.jsxs)(`div`,{className:`max-w-md space-y-2`,children:[(0,h.jsxs)(s,{children:[(0,h.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,h.jsx)(`div`,{className:`flex items-center gap-2`,children:t(`foWYkNYwdZp`,`{=m0} {=m1}src/i18n/en/*.json{/=m1}`,{"=m0":(0,h.jsx)(a,{size:14,className:`text-primary`}),"=m1":(0,h.jsx)(`span`,{className:`text-sm font-medium`,children:`src/i18n/en/*.json`})})}),(0,h.jsx)(u,{onDelete:()=>{},mode:`icon`})]}),(0,h.jsx)(`p`,{className:`mt-1 text-xs text-muted-foreground`,children:o(`gAuDFnDCdHv`,`Target: src/i18n/{lang}/*.json`)})]}),(0,h.jsx)(s,{children:(0,h.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,h.jsx)(`div`,{className:`flex items-center gap-2`,children:t(`ftLmfAFAmre`,`{=m0} {=m1}translate-and-qa{/=m1}`,{"=m0":(0,h.jsx)(l,{size:14,className:`text-primary`}),"=m1":(0,h.jsx)(`span`,{className:`text-sm font-medium`,children:`translate-and-qa`})})}),(0,h.jsx)(c,{variant:`secondary`,className:`text-[10px]`,children:o(`kVyNcyfpeS0`,`2 steps`)})]})})]})},v={render:()=>(0,h.jsx)(`div`,{className:`max-w-md`,children:(0,h.jsxs)(s,{clickable:!0,onClick:()=>alert(`Clicked!`),children:[(0,h.jsx)(`span`,{className:`text-sm font-medium`,children:o(`aVgL8A3sFdX`,`Click me`)}),(0,h.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:o(`lLFEgUBFtGm`,`This card has a pointer cursor and hover border.`)})]})})},y={render:()=>(0,h.jsx)(`div`,{className:`max-w-md`,children:(0,h.jsxs)(s,{selected:!0,children:[(0,h.jsx)(`span`,{className:`text-sm font-medium`,children:o(`jxPRcZaEWQs`,`Selected card`)}),(0,h.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:o(`gqzFIFS3YBB`,`Primary border and subtle background.`)})]})})},b=[`Default`,`Clickable`,`Selected`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-md space-y-2">
      <ItemCard>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText size={14} className="text-primary" />
            <span className="text-sm font-medium">src/i18n/en/*.json</span>
          </div>
          <ConfirmDeleteButton onDelete={() => {}} mode="icon" />
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Target: src/i18n/&#123;lang&#125;/*.json
        </p>
      </ItemCard>
      <ItemCard>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Workflow size={14} className="text-primary" />
            <span className="text-sm font-medium">translate-and-qa</span>
          </div>
          <Badge variant="secondary" className="text-[10px]">
            2 steps
          </Badge>
        </div>
      </ItemCard>
    </div>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-md">
      <ItemCard clickable onClick={() => alert("Clicked!")}>
        <span className="text-sm font-medium">Click me</span>
        <p className="text-xs text-muted-foreground">
          This card has a pointer cursor and hover border.
        </p>
      </ItemCard>
    </div>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-md">
      <ItemCard selected>
        <span className="text-sm font-medium">Selected card</span>
        <p className="text-xs text-muted-foreground">Primary border and subtle background.</p>
      </ItemCard>
    </div>
  ),
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as Clickable,_ as Default,y as Selected,b as __namedExportsOrder,g as default};