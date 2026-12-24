import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{t as n}from"./src-D2Ie7u7M.js";import{n as r,r as i,t as a}from"./runtime-DV-aikmF.js";import{n as o,t as s}from"./plus-DR32i3fQ.js";import{t as c}from"./button-DbB3gZmL.js";import{n as l,t as u}from"./ContextHub-B2CIz1w8.js";import{i as d,n as f,r as p,s as m,t as h}from"./atoms-_FDjUWfS.js";var g,_,v,y,b,x;function S(){return(S=e((()=>{i(),n(),o(),l(),m(),g=t(),_={title:`Context/Shell/ContextHub`,component:u,tags:[`autodocs`],decorators:[e=>g.jsx(`div`,{style:{padding:24},children:g.jsx(e,{})})]},v={args:{title:`Concepts`,description:`The language-neutral ideas your content names, each with its terms, status by locale, and direct relations.`,actions:g.jsx(c,{size:`sm`,children:r(`ivRuqc8JDR1`,`{=m0} New concept`,{"=m0":g.jsx(s,{})})}),children:g.jsx(`div`,{className:`rounded-lg border p-6 text-sm text-muted-foreground`,children:a(`fncSoOgqjoW`,`Section content.`)})}},y={args:{title:`Atoms`,description:`The shared status and relation vocabulary used across the hub.`,children:g.jsxs(`div`,{className:`flex flex-wrap gap-2`,children:[g.jsx(d,{status:`preferred`}),g.jsx(d,{status:`forbidden`}),g.jsx(d,{status:`proposed`}),g.jsx(h,{status:`in_review`}),g.jsx(h,{status:`merged`}),g.jsx(p,{type:`REPLACED_BY`}),g.jsx(p,{type:`COMPETITOR`})]})}},b={args:{title:`Changes`,children:g.jsx(f,{title:a(`evlgbbS5xB5`,`No changes yet`),description:a(`3LTX602ZV1s`,`A governed edit waits here for a decision.`)})}},x=[`Default`,`WithAtoms`,`Empty`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Concepts",
    description:
      "The language-neutral ideas your content names, each with its terms, status by locale, and direct relations.",
    actions: (
      <Button size="sm">
        <Plus />
        New concept
      </Button>
    ),
    children: (
      <div className="rounded-lg border p-6 text-sm text-muted-foreground">Section content.</div>
    ),
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Atoms",
    description: "The shared status and relation vocabulary used across the hub.",
    children: (
      <div className="flex flex-wrap gap-2">
        <TermStatusBadge status="preferred" />
        <TermStatusBadge status="forbidden" />
        <TermStatusBadge status="proposed" />
        <ChangeSetStatusBadge status="in_review" />
        <ChangeSetStatusBadge status="merged" />
        <RelationBadge type="REPLACED_BY" />
        <RelationBadge type="COMPETITOR" />
      </div>
    ),
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Changes",
    children: (
      <EmptyState title="No changes yet" description="A governed edit waits here for a decision." />
    ),
  },
}`,...b.parameters?.docs?.source}}}})))()}S();export{v as Default,b as Empty,y as WithAtoms,x as __namedExportsOrder,_ as default};