import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{a as n,n as r,r as i}from"./runtime-B1YQ1-U7.js";import{i as a,n as o,t as s}from"./coordinate-chip-DTkHipla.js";function c({dark:e,children:t}){return l.jsx(`div`,{className:e?`dark`:void 0,children:l.jsxs(`div`,{className:`rounded-lg border bg-background p-4 text-foreground`,children:[l.jsx(`p`,{className:`mb-3 text-xs font-medium text-muted-foreground`,children:e?r(`eoZVGebDkJB`,`Dark`):r(`6S0F3QN0sn4`,`Light`)}),t]})})}var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),a(),l=t(),u={title:`Foundations/CoordinateChip`,component:o,parameters:{docs:{description:{component:`A coordinate is an address: product, channel, brand, language. Each axis gets
a hue and an icon, and its name is spelt out in the tooltip and the
accessible name so nobody has to learn the colours.`}},layout:`padded`},args:{axis:`channel`,value:`reference`}},d=[{axis:`product`,value:`kapi`},{axis:`channel`,value:`reference`},{axis:`brand`,value:`Bowrain`},{axis:`language`,value:`fr-FR`},{axis:`region`,value:`EMEA`}],f={render:()=>l.jsx(`div`,{className:`flex flex-col gap-4`,children:[!1,!0].map(e=>l.jsx(c,{dark:e,children:l.jsx(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:d.map(e=>l.jsx(o,{axis:e.axis,value:e.value},e.axis))})},String(e)))})},p={name:`A point`,render:()=>l.jsx(`div`,{className:`flex items-center gap-2 rounded-lg border p-3`,children:i(`eY42hWzDOQN`,`{=m0}docs/reference{/=m0} {=m1} {=m2} {/=m1}`,{"=m0":l.jsx(`span`,{className:`text-sm font-medium`,children:`docs/reference`}),"=m2":s.map(e=>l.jsx(o,{axis:e,value:{product:`kapi`,channel:`reference`,brand:`Bowrain`,language:`nb-NO`}[e]},e)),"=m1":l.jsx(`span`,{className:`flex flex-wrap gap-1.5`,children:s.map(e=>l.jsx(o,{axis:e,value:{product:`kapi`,channel:`reference`,brand:`Bowrain`,language:`nb-NO`}[e]},e))})})})},m={render:()=>l.jsxs(`div`,{className:`flex flex-col gap-4`,children:[l.jsx(`div`,{className:`flex items-center gap-2`,children:i(`6NyGkve5nna`,`{=m0}sm{/=m0} {=m1} {=m2}`,{"=m0":l.jsx(`span`,{className:`w-16 text-xs text-muted-foreground`,children:`sm`}),"=m1":l.jsx(o,{axis:`channel`,value:`reference`}),"=m2":l.jsx(o,{axis:`brand`,value:`Bowrain`})})}),l.jsx(`div`,{className:`flex items-center gap-2`,children:i(`6L88D6fN535`,`{=m0}md{/=m0} {=m1} {=m2}`,{"=m0":l.jsx(`span`,{className:`w-16 text-xs text-muted-foreground`,children:`md`}),"=m1":l.jsx(o,{axis:`channel`,value:`reference`,size:`md`}),"=m2":l.jsx(o,{axis:`brand`,value:`Bowrain`,size:`md`})})}),l.jsx(`div`,{className:`flex items-center gap-2`,children:i(`4u4wvv5k4Vq`,`{=m0}remove{/=m0} {=m1} {=m2}`,{"=m0":l.jsx(`span`,{className:`w-16 text-xs text-muted-foreground`,children:`remove`}),"=m1":l.jsx(o,{axis:`product`,value:`kapi`,onRemove:()=>{}}),"=m2":l.jsx(o,{axis:`language`,value:`pt-BR`,size:`md`,onRemove:()=>{}})})})]})},h={render:()=>l.jsxs(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[l.jsx(o,{axis:`brand`,value:`Bowrain`}),l.jsx(o,{axis:`brand`,value:`bowrain-hq`}),l.jsx(o,{axis:`language`,value:`zh-Hant`}),l.jsx(o,{axis:`language`,value:`sr-Latn-RS`})]})},g=[`Axes`,`APoint`,`SizesAndRemoval`,`CasingIsKept`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-4">
      {[false, true].map((dark) => (
        <Panel key={String(dark)} dark={dark}>
          <div className="flex flex-wrap items-center gap-1.5">
            {SAMPLE.map((c) => (
              <CoordinateChip key={c.axis} axis={c.axis} value={c.value} />
            ))}
          </div>
        </Panel>
      ))}
    </div>
  ),
}`,...f.parameters?.docs?.source},description:{story:`Every axis, plus one a recipe invented, in both themes.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "A point",
  render: () => (
    <div className="flex items-center gap-2 rounded-lg border p-3">
      <span className="text-sm font-medium">docs/reference</span>
      <span className="flex flex-wrap gap-1.5">
        {AXIS_IDS.map((axis) => (
          <CoordinateChip
            key={axis}
            axis={axis}
            value={
              { product: "kapi", channel: "reference", brand: "Bowrain", language: "nb-NO" }[axis]
            }
          />
        ))}
      </span>
    </div>
  ),
}`,...p.parameters?.docs?.source},description:{story:`A whole point, the way a collection row shows where its content sits.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="w-16 text-xs text-muted-foreground">sm</span>
        <CoordinateChip axis="channel" value="reference" />
        <CoordinateChip axis="brand" value="Bowrain" />
      </div>
      <div className="flex items-center gap-2">
        <span className="w-16 text-xs text-muted-foreground">md</span>
        <CoordinateChip axis="channel" value="reference" size="md" />
        <CoordinateChip axis="brand" value="Bowrain" size="md" />
      </div>
      <div className="flex items-center gap-2">
        <span className="w-16 text-xs text-muted-foreground">remove</span>
        <CoordinateChip axis="product" value="kapi" onRemove={() => {}} />
        <CoordinateChip axis="language" value="pt-BR" size="md" onRemove={() => {}} />
      </div>
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:`The larger size, and the removable form a filter bar uses.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap items-center gap-1.5">
      <CoordinateChip axis="brand" value="Bowrain" />
      <CoordinateChip axis="brand" value="bowrain-hq" />
      <CoordinateChip axis="language" value="zh-Hant" />
      <CoordinateChip axis="language" value="sr-Latn-RS" />
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`Casing survives: a value is an identifier, not a sentence.`,...h.parameters?.docs?.description}}}})))()}_();export{p as APoint,f as Axes,h as CasingIsKept,m as SizesAndRemoval,g as __namedExportsOrder,u as default};