import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";import{n,r,t as i}from"./runtime-CajTBCH7.js";import{n as a,t as o}from"./file-text-Di7cB9zr.js";import{n as s,t as c}from"./workflow-DhCUUM5z.js";import{n as l,t as u}from"./badge-CCH2x579.js";import{n as d,t as f}from"./item-card-DqmRs4Jd.js";import{n as p,t as m}from"./confirm-delete-button-C9Pe4zUE.js";var h,g,_,v,y,b;function x(){return(x=e((()=>{r(),d(),p(),l(),a(),s(),h=t(),g={title:`Foundations/ItemCard`,component:f,tags:[`autodocs`],parameters:{docs:{description:{component:`Universal card for list items. Consistent padding, hover, selection, and group behavior. Built on shadcn Card.`}}}},_={render:()=>(0,h.jsxs)(`div`,{className:`max-w-md space-y-2`,children:[(0,h.jsxs)(f,{children:[(0,h.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,h.jsx)(`div`,{className:`flex items-center gap-2`,children:n(`foWYkNYwdZp`,`{=m0} {=m1}src/i18n/en/*.json{/=m1}`,{"=m0":(0,h.jsx)(o,{size:14,className:`text-primary`}),"=m1":(0,h.jsx)(`span`,{className:`text-sm font-medium`,children:`src/i18n/en/*.json`})})}),(0,h.jsx)(m,{onDelete:()=>{},mode:`icon`})]}),(0,h.jsx)(`p`,{className:`mt-1 text-xs text-muted-foreground`,children:i(`gAuDFnDCdHv`,`Target: src/i18n/{lang}/*.json`)})]}),(0,h.jsx)(f,{children:(0,h.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,h.jsx)(`div`,{className:`flex items-center gap-2`,children:n(`ftLmfAFAmre`,`{=m0} {=m1}translate-and-qa{/=m1}`,{"=m0":(0,h.jsx)(c,{size:14,className:`text-primary`}),"=m1":(0,h.jsx)(`span`,{className:`text-sm font-medium`,children:`translate-and-qa`})})}),(0,h.jsx)(u,{variant:`secondary`,className:`text-[10px]`,children:i(`kVyNcyfpeS0`,`2 steps`)})]})})]})},v={render:()=>(0,h.jsx)(`div`,{className:`max-w-md`,children:(0,h.jsxs)(f,{clickable:!0,onClick:()=>alert(`Clicked!`),children:[(0,h.jsx)(`span`,{className:`text-sm font-medium`,children:i(`aVgL8A3sFdX`,`Click me`)}),(0,h.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:i(`lLFEgUBFtGm`,`This card has a pointer cursor and hover border.`)})]})})},y={render:()=>(0,h.jsx)(`div`,{className:`max-w-md`,children:(0,h.jsxs)(f,{selected:!0,children:[(0,h.jsx)(`span`,{className:`text-sm font-medium`,children:i(`jxPRcZaEWQs`,`Selected card`)}),(0,h.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:i(`gqzFIFS3YBB`,`Primary border and subtle background.`)})]})})},b=[`Default`,`Clickable`,`Selected`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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