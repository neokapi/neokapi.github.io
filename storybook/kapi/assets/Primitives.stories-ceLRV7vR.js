import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bl as t,Do as n,Eo as r,Lo as i,Rl as a,So as o,Yu as s,as as c,mo as l,s as u,wo as d,zo as f,zr as p}from"./iframe-nOepMvOg.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{t(),u(),m=s(),h={title:`Foundations/UI Primitives`,tags:[`autodocs`]},g={render:()=>m.jsxs(`div`,{className:`flex flex-wrap gap-3 p-4`,children:[m.jsx(i,{children:a(`fCUespUnxZB`,`Primary`)}),m.jsx(i,{variant:`secondary`,children:a(`5dELixDSWwT`,`Secondary`)}),m.jsx(i,{variant:`destructive`,children:a(`kyrNawZb8o1`,`Destructive`)}),m.jsx(i,{variant:`ghost`,children:a(`jHKqcC5xbDo`,`Ghost`)}),m.jsx(i,{disabled:!0,children:a(`bGTQ3KSZUqv`,`Disabled`)})]})},_={render:()=>m.jsxs(`div`,{className:`grid grid-cols-2 gap-4 p-4`,style:{maxWidth:600},children:[m.jsx(o,{children:m.jsxs(r,{children:[m.jsx(n,{children:a(`1zJQee8XOy6`,`Card Title`)}),m.jsx(d,{children:a(`3Frvqy4FhpO`,`Card description with some content.`)})]})}),m.jsx(o,{className:`bg-accent/30`,children:m.jsxs(r,{children:[m.jsx(n,{children:a(`8E5AI3MnzIY`,`Accent Card`)}),m.jsx(d,{children:a(`lmGEgs1ic3l`,`With background accent.`)})]})})]})},v={render:()=>m.jsxs(`div`,{className:`max-w-sm space-y-3 p-4`,children:[m.jsxs(`div`,{children:[m.jsx(c,{children:a(`3zw0IKd7qhU`,`Text Input`)}),m.jsx(l,{type:`text`,placeholder:a(`eIklT8G4Qhf`,`Enter text...`)})]}),m.jsxs(`div`,{children:[m.jsx(c,{children:a(`665sRHz44nx`,`Disabled`)}),m.jsx(l,{type:`text`,value:`Read-only value`,disabled:!0})]})]})},y={render:()=>m.jsxs(`div`,{className:`flex flex-wrap gap-2 p-4`,children:[m.jsx(f,{children:a(`5ckrIDKGJHl`,`Primary`)}),m.jsx(f,{variant:`secondary`,children:a(`lgeTq8VaDLv`,`Accent`)}),m.jsx(f,{variant:`destructive`,children:a(`dDSBmr7qhM5`,`Destructive`)}),m.jsx(f,{variant:`outline`,children:a(`1O49QEZLM2O`,`Success`)})]})},b={render:()=>m.jsxs(`div`,{className:`space-y-3 p-4`,children:[m.jsx(`h1`,{className:`text-3xl font-bold tracking-tight`,children:a(`2Pu6H22cz0b`,`Heading 1`)}),m.jsx(`h2`,{className:`text-xl font-semibold`,children:a(`ghGOKFDoPL5`,`Heading 2`)}),m.jsx(`h3`,{className:`text-sm font-medium`,children:a(`95BY8zPHxcX`,`Heading 3`)}),m.jsx(`p`,{className:`text-sm text-foreground`,children:a(`5SCjOWrOlWf`,`Body text in foreground color.`)}),m.jsx(`p`,{className:`text-sm text-muted-foreground`,children:a(`lm6LGCHjVdJ`,`Muted text for secondary content.`)}),m.jsx(`p`,{className:`text-xs text-muted-foreground`,children:a(`ixs0ijd0kx`,`Small caption text.`)})]})},x={render:()=>m.jsxs(`div`,{className:`space-y-4 p-4`,children:[m.jsx(`h3`,{className:`text-sm font-medium`,children:a(`llEp4Cja8WJ`,`Theme Colors`)}),m.jsx(`div`,{className:`grid grid-cols-4 gap-2`,children:[{name:`Background`,cls:`bg-background border border-border`},{name:`Foreground`,cls:`bg-foreground`},{name:`Primary`,cls:`bg-primary`},{name:`Secondary`,cls:`bg-secondary`},{name:`Accent`,cls:`bg-accent`},{name:`Muted`,cls:`bg-muted`},{name:`Destructive`,cls:`bg-destructive`},{name:`Border`,cls:`bg-border`}].map(({name:e,cls:t})=>m.jsxs(`div`,{className:`text-center`,children:[m.jsx(`div`,{className:`h-10 rounded ${t}`}),m.jsx(`span`,{className:`mt-1 text-xs text-muted-foreground`,children:e})]},e))}),m.jsx(p,{})]})},S=[`Buttons`,`Cards`,`Inputs`,`Badges`,`Typography`,`Colors`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap gap-3 p-4">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="ghost">Ghost</Button>
      <Button disabled>Disabled</Button>
    </div>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="grid grid-cols-2 gap-4 p-4" style={{ maxWidth: 600 }}>
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card description with some content.</CardDescription>
        </CardHeader>
      </Card>
      <Card className="bg-accent/30">
        <CardHeader>
          <CardTitle>Accent Card</CardTitle>
          <CardDescription>With background accent.</CardDescription>
        </CardHeader>
      </Card>
    </div>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-sm space-y-3 p-4">
      <div>
        <Label>Text Input</Label>
        <Input type="text" placeholder="Enter text..." />
      </div>
      <div>
        <Label>Disabled</Label>
        <Input type="text" value="Read-only value" disabled />
      </div>
    </div>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap gap-2 p-4">
      <Badge>Primary</Badge>
      <Badge variant="secondary">Accent</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Success</Badge>
    </div>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="space-y-3 p-4">
      <h1 className="text-3xl font-bold tracking-tight">Heading 1</h1>
      <h2 className="text-xl font-semibold">Heading 2</h2>
      <h3 className="text-sm font-medium">Heading 3</h3>
      <p className="text-sm text-foreground">Body text in foreground color.</p>
      <p className="text-sm text-muted-foreground">Muted text for secondary content.</p>
      <p className="text-xs text-muted-foreground">Small caption text.</p>
    </div>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="space-y-4 p-4">
      <h3 className="text-sm font-medium">Theme Colors</h3>
      <div className="grid grid-cols-4 gap-2">
        {[
          { name: "Background", cls: "bg-background border border-border" },
          { name: "Foreground", cls: "bg-foreground" },
          { name: "Primary", cls: "bg-primary" },
          { name: "Secondary", cls: "bg-secondary" },
          { name: "Accent", cls: "bg-accent" },
          { name: "Muted", cls: "bg-muted" },
          { name: "Destructive", cls: "bg-destructive" },
          { name: "Border", cls: "bg-border" },
        ].map(({ name, cls }) => (
          <div key={name} className="text-center">
            <div className={\`h-10 rounded \${cls}\`} />
            <span className="mt-1 text-xs text-muted-foreground">{name}</span>
          </div>
        ))}
      </div>
      <Separator />
    </div>
  ),
}`,...x.parameters?.docs?.source}}}})))()}C();export{y as Badges,g as Buttons,_ as Cards,x as Colors,v as Inputs,b as Typography,S as __namedExportsOrder,h as default};