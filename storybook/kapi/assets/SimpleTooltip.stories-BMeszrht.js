import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Hc as t,Jo as n,Uc as r,Yo as i,du as a,fu as o,ha as s,pa as c,ua as l,uu as u,xd as d}from"./iframe-guf0gIVz.js";var f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{o(),r(),s(),i(),f=d(),p={title:`Foundations/SimpleTooltip`,component:l,tags:[`autodocs`],parameters:{docs:{description:{component:"One-liner tooltip wrapper over the Tooltip primitive — the standard replacement for native `title=` attributes. Uses the app-wide TooltipProvider when present and falls back to a local one otherwise. Falsy `content` renders the trigger unchanged."}}}},m={name:`Icon button (title= replacement)`,render:()=>f.jsx(l,{content:`Delete preset`,children:f.jsx(n,{variant:`ghost`,size:`icon-sm`,"aria-label":u(`fexSKsEPAPT`,`Delete preset`),children:f.jsx(t,{size:14})})})},h={name:`Disabled trigger (span-wrap pattern)`,render:()=>f.jsx(l,{content:`Select a project to author flows`,children:f.jsx(`span`,{className:`inline-flex`,children:f.jsx(n,{disabled:!0,children:u(`cFLHooQgk17`,`New flow`)})})})},g={name:`Falsy content renders trigger alone`,render:()=>f.jsx(l,{content:void 0,children:f.jsx(n,{variant:`outline`,children:u(`dGxiRbPZxXh`,`No tooltip here`)})})},_={name:`Placement`,render:()=>f.jsx(c,{children:f.jsx(`div`,{className:`flex items-center gap-4 p-12`,children:[`top`,`right`,`bottom`,`left`].map(e=>f.jsx(l,{content:`side="${e}"`,side:e,children:f.jsx(n,{variant:`outline`,size:`sm`,children:e})},e))})})},v={name:`Truncated text`,render:()=>f.jsx(l,{content:`src/locales/en-US/very-long-namespace/checkout.json`,children:a(`clSOFEsXmiX`,`{=m0} src/locales/en-US/very-long-namespace/checkout.json {/=m0}`,{"=m0":f.jsx(`span`,{className:`block max-w-40 truncate text-sm`,children:`src/locales/en-US/very-long-namespace/checkout.json`})})})},y=[`IconButton`,`DisabledTrigger`,`ConditionalContent`,`Sides`,`TruncatedText`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Icon button (title= replacement)",
  render: () => (
    <SimpleTooltip content="Delete preset">
      <Button variant="ghost" size="icon-sm" aria-label="Delete preset">
        <Trash2 size={14} />
      </Button>
    </SimpleTooltip>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Disabled trigger (span-wrap pattern)",
  render: () => (
    <SimpleTooltip content="Select a project to author flows">
      <span className="inline-flex">
        <Button disabled>New flow</Button>
      </span>
    </SimpleTooltip>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Falsy content renders trigger alone",
  render: () => (
    <SimpleTooltip content={undefined}>
      <Button variant="outline">No tooltip here</Button>
    </SimpleTooltip>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Placement",
  render: () => (
    <TooltipProvider>
      <div className="flex items-center gap-4 p-12">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <SimpleTooltip key={side} content={\`side="\${side}"\`} side={side}>
            <Button variant="outline" size="sm">
              {side}
            </Button>
          </SimpleTooltip>
        ))}
      </div>
    </TooltipProvider>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: "Truncated text",
  render: () => (
    <SimpleTooltip content="src/locales/en-US/very-long-namespace/checkout.json">
      <span className="block max-w-40 truncate text-sm">
        src/locales/en-US/very-long-namespace/checkout.json
      </span>
    </SimpleTooltip>
  ),
}`,...v.parameters?.docs?.source}}}})))()}b();export{g as ConditionalContent,h as DisabledTrigger,m as IconButton,_ as Sides,v as TruncatedText,y as __namedExportsOrder,p as default};