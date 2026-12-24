import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{t as n}from"./src-BPunR-3E.js";import{n as r,r as i,t as a}from"./runtime-DV-aikmF.js";import{n as o,t as s}from"./plus-DR32i3fQ.js";import{t as c}from"./button-DbB3gZmL.js";import{i as l,n as u,r as d,s as f,t as p}from"./atoms-Cc8QzE9t.js";import{n as m,t as h}from"./ContextHub-CIqR1moK.js";var g,_,v,y,b,x;function S(){return(S=e((()=>{i(),n(),o(),m(),f(),g=t(),_={title:`Context/Shell/ContextHub`,component:h,tags:[`autodocs`],decorators:[e=>g.jsx(`div`,{style:{padding:24},children:g.jsx(e,{})})]},v={args:{title:`Concepts`,description:`The language-neutral ideas your content names, each with its terms, status by locale, and direct relations.`,actions:g.jsx(c,{size:`sm`,children:r(`ivRuqc8JDR1`,`{=m0} New concept`,{"=m0":g.jsx(s,{})})}),children:g.jsx(`div`,{className:`rounded-lg border p-6 text-sm text-muted-foreground`,children:a(`fncSoOgqjoW`,`Section content.`)})}},y={args:{title:`Atoms`,description:`The shared status and relation vocabulary used across the hub.`,children:g.jsxs(`div`,{className:`flex flex-wrap gap-2`,children:[g.jsx(l,{status:`preferred`}),g.jsx(l,{status:`forbidden`}),g.jsx(l,{status:`proposed`}),g.jsx(p,{status:`in_review`}),g.jsx(p,{status:`merged`}),g.jsx(d,{type:`REPLACED_BY`}),g.jsx(d,{type:`COMPETITOR`})]})}},b={args:{title:`Changes`,children:g.jsx(u,{title:a(`evlgbbS5xB5`,`No changes yet`),description:a(`3LTX602ZV1s`,`A governed edit waits here for a decision.`)})}},x=[`Default`,`WithAtoms`,`Empty`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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