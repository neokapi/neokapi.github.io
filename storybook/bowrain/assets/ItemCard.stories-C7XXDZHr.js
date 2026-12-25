import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,r,t as i}from"./runtime-COe5etX0.js";import{n as a,t as o}from"./file-text-PZPcyUrn.js";import{n as s,t as c}from"./workflow-B-tgCDj-.js";import{n as l,t as u}from"./badge-ByJHevvI.js";import{n as d,t as f}from"./item-card-DwPRrVrG.js";import{n as p,t as m}from"./confirm-delete-button-D5OJEdPE.js";var h,g,_,v,y,b;function x(){return(x=e((()=>{r(),d(),p(),l(),a(),s(),h=t(),g={title:`Foundations/ItemCard`,component:f,tags:[`autodocs`],parameters:{docs:{description:{component:`Universal card for list items. Consistent padding, hover, selection, and group behavior. Built on shadcn Card.`}}}},_={render:()=>h.jsxs(`div`,{className:`max-w-md space-y-2`,children:[h.jsxs(f,{children:[h.jsxs(`div`,{className:`flex items-center justify-between`,children:[h.jsx(`div`,{className:`flex items-center gap-2`,children:n(`foWYkNYwdZp`,`{=m0} {=m1}src/i18n/en/*.json{/=m1}`,{"=m0":h.jsx(o,{size:14,className:`text-primary`}),"=m1":h.jsx(`span`,{className:`text-sm font-medium`,children:`src/i18n/en/*.json`})})}),h.jsx(m,{onDelete:()=>{},mode:`icon`})]}),h.jsx(`p`,{className:`mt-1 text-xs text-muted-foreground`,children:i(`gAuDFnDCdHv`,`Target: src/i18n/{lang}/*.json`)})]}),h.jsx(f,{children:h.jsxs(`div`,{className:`flex items-center justify-between`,children:[h.jsx(`div`,{className:`flex items-center gap-2`,children:n(`ftLmfAFAmre`,`{=m0} {=m1}translate-and-qa{/=m1}`,{"=m0":h.jsx(c,{size:14,className:`text-primary`}),"=m1":h.jsx(`span`,{className:`text-sm font-medium`,children:`translate-and-qa`})})}),h.jsx(u,{variant:`secondary`,className:`text-[10px]`,children:i(`kVyNcyfpeS0`,`2 steps`)})]})})]})},v={render:()=>h.jsx(`div`,{className:`max-w-md`,children:h.jsxs(f,{clickable:!0,onClick:()=>alert(`Clicked!`),children:[h.jsx(`span`,{className:`text-sm font-medium`,children:i(`aVgL8A3sFdX`,`Click me`)}),h.jsx(`p`,{className:`text-xs text-muted-foreground`,children:i(`lLFEgUBFtGm`,`This card has a pointer cursor and hover border.`)})]})})},y={render:()=>h.jsx(`div`,{className:`max-w-md`,children:h.jsxs(f,{selected:!0,children:[h.jsx(`span`,{className:`text-sm font-medium`,children:i(`jxPRcZaEWQs`,`Selected card`)}),h.jsx(`p`,{className:`text-xs text-muted-foreground`,children:i(`gqzFIFS3YBB`,`Primary border and subtle background.`)})]})})},b=[`Default`,`Clickable`,`Selected`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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