import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$l as t,Do as n,Ho as r,Hr as i,Mo as a,Wo as o,Zl as s,cd as c,jo as l,ko as u,s as d,us as f,yo as p}from"./iframe-B22hKKw7.js";var m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{t(),d(),m=c(),h={title:`Foundations/UI Primitives`,tags:[`autodocs`]},g={render:()=>m.jsxs(`div`,{className:`flex flex-wrap gap-3 p-4`,children:[m.jsx(r,{children:s(`fCUespUnxZB`,`Primary`)}),m.jsx(r,{variant:`secondary`,children:s(`5dELixDSWwT`,`Secondary`)}),m.jsx(r,{variant:`destructive`,children:s(`kyrNawZb8o1`,`Destructive`)}),m.jsx(r,{variant:`ghost`,children:s(`jHKqcC5xbDo`,`Ghost`)}),m.jsx(r,{disabled:!0,children:s(`bGTQ3KSZUqv`,`Disabled`)})]})},_={render:()=>m.jsxs(`div`,{className:`grid grid-cols-2 gap-4 p-4`,style:{maxWidth:600},children:[m.jsx(n,{children:m.jsxs(l,{children:[m.jsx(a,{children:s(`1zJQee8XOy6`,`Card Title`)}),m.jsx(u,{children:s(`3Frvqy4FhpO`,`Card description with some content.`)})]})}),m.jsx(n,{className:`bg-accent/30`,children:m.jsxs(l,{children:[m.jsx(a,{children:s(`8E5AI3MnzIY`,`Accent Card`)}),m.jsx(u,{children:s(`lmGEgs1ic3l`,`With background accent.`)})]})})]})},v={render:()=>m.jsxs(`div`,{className:`max-w-sm space-y-3 p-4`,children:[m.jsxs(`div`,{children:[m.jsx(f,{children:s(`3zw0IKd7qhU`,`Text Input`)}),m.jsx(p,{type:`text`,placeholder:s(`eIklT8G4Qhf`,`Enter text...`)})]}),m.jsxs(`div`,{children:[m.jsx(f,{children:s(`665sRHz44nx`,`Disabled`)}),m.jsx(p,{type:`text`,value:`Read-only value`,disabled:!0})]})]})},y={render:()=>m.jsxs(`div`,{className:`flex flex-wrap gap-2 p-4`,children:[m.jsx(o,{children:s(`5ckrIDKGJHl`,`Primary`)}),m.jsx(o,{variant:`secondary`,children:s(`lgeTq8VaDLv`,`Accent`)}),m.jsx(o,{variant:`destructive`,children:s(`dDSBmr7qhM5`,`Destructive`)}),m.jsx(o,{variant:`outline`,children:s(`1O49QEZLM2O`,`Success`)})]})},b={render:()=>m.jsxs(`div`,{className:`space-y-3 p-4`,children:[m.jsx(`h1`,{className:`text-3xl font-bold tracking-tight`,children:s(`2Pu6H22cz0b`,`Heading 1`)}),m.jsx(`h2`,{className:`text-xl font-semibold`,children:s(`ghGOKFDoPL5`,`Heading 2`)}),m.jsx(`h3`,{className:`text-sm font-medium`,children:s(`95BY8zPHxcX`,`Heading 3`)}),m.jsx(`p`,{className:`text-sm text-foreground`,children:s(`5SCjOWrOlWf`,`Body text in foreground color.`)}),m.jsx(`p`,{className:`text-sm text-muted-foreground`,children:s(`lm6LGCHjVdJ`,`Muted text for secondary content.`)}),m.jsx(`p`,{className:`text-xs text-muted-foreground`,children:s(`ixs0ijd0kx`,`Small caption text.`)})]})},x={render:()=>m.jsxs(`div`,{className:`space-y-4 p-4`,children:[m.jsx(`h3`,{className:`text-sm font-medium`,children:s(`llEp4Cja8WJ`,`Theme Colors`)}),m.jsx(`div`,{className:`grid grid-cols-4 gap-2`,children:[{name:`Background`,cls:`bg-background border border-border`},{name:`Foreground`,cls:`bg-foreground`},{name:`Primary`,cls:`bg-primary`},{name:`Secondary`,cls:`bg-secondary`},{name:`Accent`,cls:`bg-accent`},{name:`Muted`,cls:`bg-muted`},{name:`Destructive`,cls:`bg-destructive`},{name:`Border`,cls:`bg-border`}].map(({name:e,cls:t})=>m.jsxs(`div`,{className:`text-center`,children:[m.jsx(`div`,{className:`h-10 rounded ${t}`}),m.jsx(`span`,{className:`mt-1 text-xs text-muted-foreground`,children:e})]},e))}),m.jsx(i,{})]})},S=[`Buttons`,`Cards`,`Inputs`,`Badges`,`Typography`,`Colors`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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