import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{a as n,c as r,d as i,i as a,l as o,n as s,o as c,p as l,r as u,s as d,t as f}from"./LoadingShapes-C1fvCdVP.js";function p({name:e,children:t}){return m.jsxs(`div`,{className:`space-y-2`,children:[m.jsx(`p`,{className:`text-xs text-muted-foreground`,children:e}),t]})}var m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{l(),m=t(),h={title:`Patterns/Loading`,component:c,parameters:{docs:{description:{component:"What a first load shows: grey shapes in the place of the content. The rule is\nin `packages/ui/docs/page-patterns.md`, section Loading."}},layout:`fullscreen`},decorators:[e=>m.jsx(`div`,{className:`min-h-screen bg-background p-6 text-foreground`,children:m.jsx(e,{})})]},g={render:()=>m.jsxs(`div`,{className:`grid gap-8 lg:grid-cols-2`,children:[m.jsx(p,{name:`plain`,children:m.jsx(r,{mark:`icon`,second:!0})}),m.jsx(p,{name:`card`,children:m.jsx(r,{look:`card`,mark:`avatar`,second:!0,trail:!0})}),m.jsx(p,{name:`cards`,children:m.jsx(r,{look:`cards`,rows:4,mark:`icon`,second:!0,trail:!0})}),m.jsx(p,{name:`list`,children:m.jsx(r,{look:`list`,mark:`icon`,trail:!0})})]})},_={render:()=>m.jsxs(`div`,{className:`space-y-8`,children:[m.jsx(i,{}),m.jsx(`div`,{className:`rounded-xl border bg-card p-4`,children:m.jsx(i,{padded:!0,rows:3})})]})},v={render:()=>m.jsx(`div`,{className:`h-[520px] overflow-hidden rounded-lg border border-border`,children:m.jsx(n,{listWidth:320,above:m.jsx(o,{})})})},y={render:()=>m.jsx(f,{})},b={render:()=>m.jsx(s,{className:`max-w-3xl`})},x={render:()=>m.jsxs(`div`,{className:`max-w-3xl space-y-8`,children:[m.jsx(u,{}),m.jsx(a,{})]})},S={render:()=>m.jsxs(c,{className:`mx-auto max-w-5xl`,children:[m.jsx(d,{subtitle:!0,actions:2}),m.jsx(i,{})]})},C=[`Rows`,`Tables`,`ListWithDetail`,`Detail`,`Document`,`Fields`,`Page`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="grid gap-8 lg:grid-cols-2">
      <Named name="plain">
        <RowsShape mark="icon" second />
      </Named>
      <Named name="card">
        <RowsShape look="card" mark="avatar" second trail />
      </Named>
      <Named name="cards">
        <RowsShape look="cards" rows={4} mark="icon" second trail />
      </Named>
      <Named name="list">
        <RowsShape look="list" mark="icon" trail />
      </Named>
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:`Rows: on the page, in a card, and as the list of a list with a detail pane.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="space-y-8">
      <TableShape />
      <div className="rounded-xl border bg-card p-4">
        <TableShape padded rows={3} />
      </div>
    </div>
  ),
}`,..._.parameters?.docs?.source},description:{story:`A table on the page, and one in a card.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="h-[520px] overflow-hidden rounded-lg border border-border">
      <ListDetailShape listWidth={320} above={<SearchShape />} />
    </div>
  ),
}`,...v.parameters?.docs?.source},description:{story:`A list with its search, and the selected item beside it.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ render: () => <DetailShape /> }`,...y.parameters?.docs?.source},description:{story:`The selected item of a list alone.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ render: () => <DocumentShape className="max-w-3xl" /> }`,...b.parameters?.docs?.source},description:{story:`A document.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-3xl space-y-8">
      <FieldsShape />
      <LinesShape />
    </div>
  ),
}`,...x.parameters?.docs?.source},description:{story:`Settings, and a few lines of text.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <LoadingFrame className="mx-auto max-w-5xl">
      <PageHeaderShape subtitle actions={2} />
      <TableShape />
    </LoadingFrame>
  ),
}`,...S.parameters?.docs?.source},description:{story:`A page: one frame around the title and the content, which a screen reader reads as one.`,...S.parameters?.docs?.description}}}})))()}w();export{y as Detail,b as Document,x as Fields,v as ListWithDetail,S as Page,g as Rows,_ as Tables,C as __namedExportsOrder,h as default};