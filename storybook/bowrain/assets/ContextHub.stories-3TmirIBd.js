import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{t as n}from"./src-CHkQ2FH9.js";import{n as r,r as i,t as a}from"./runtime-COe5etX0.js";import{n as o,t as s}from"./plus-CF2zX13W.js";import{t as c}from"./button-DbB3gZmL.js";import{n as l,o as u,r as d,t as f}from"./atoms-VO30TJjw.js";import{n as p,t as m}from"./ContextHub-DhvOxBf7.js";var h,g,_,v,y,b;function x(){return(x=e((()=>{i(),n(),o(),p(),u(),h=t(),g={title:`Context/Shell/ContextHub`,component:m,tags:[`autodocs`],decorators:[e=>h.jsx(`div`,{style:{padding:24},children:h.jsx(e,{})})]},_={args:{title:`Concepts`,description:`The language-neutral ideas your content names, each with its terms, status by locale, and direct relations.`,actions:h.jsx(c,{size:`sm`,children:r(`ivRuqc8JDR1`,`{=m0} New concept`,{"=m0":h.jsx(s,{})})}),children:h.jsx(`div`,{className:`rounded-lg border p-6 text-sm text-muted-foreground`,children:a(`fncSoOgqjoW`,`Section content.`)})}},v={args:{title:`Atoms`,description:`The shared status and relation vocabulary used across the hub.`,children:h.jsxs(`div`,{className:`flex flex-wrap gap-2`,children:[h.jsx(d,{status:`preferred`}),h.jsx(d,{status:`forbidden`}),h.jsx(d,{status:`proposed`}),h.jsx(l,{type:`REPLACED_BY`}),h.jsx(l,{type:`COMPETITOR`})]})}},y={args:{title:`Changes`,children:h.jsx(f,{title:a(`evlgbbS5xB5`,`No changes yet`),description:a(`3LTX602ZV1s`,`A governed edit waits here for a decision.`)})}},b=[`Default`,`WithAtoms`,`Empty`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Atoms",
    description: "The shared status and relation vocabulary used across the hub.",
    children: (
      <div className="flex flex-wrap gap-2">
        <TermStatusBadge status="preferred" />
        <TermStatusBadge status="forbidden" />
        <TermStatusBadge status="proposed" />
        <RelationBadge type="REPLACED_BY" />
        <RelationBadge type="COMPETITOR" />
      </div>
    ),
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Changes",
    children: (
      <EmptyState title="No changes yet" description="A governed edit waits here for a decision." />
    ),
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{_ as Default,y as Empty,v as WithAtoms,b as __namedExportsOrder,g as default};