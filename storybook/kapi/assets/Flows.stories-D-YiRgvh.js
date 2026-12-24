import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bl as t,Hc as n,Ic as r,Lc as i,Lo as a,Ml as ee,Nl as o,Ol as s,Rc as c,Rl as l,Tc as u,Uc as d,Yu as f,_c as p,al as m,cc as h,fl as g,gc as _,il as v,kl as y,lc as b,oc as x,pl as S,s as C,sc as te,wc as ne,zc as re,zl as w,zo as T}from"./iframe-BnuNWS3_.js";import{n as E,t as D}from"./book-open-CsToXH5E.js";import{n as O,t as k}from"./folder-kanban-RXJWWR6e.js";import{a as A,n as j,o as M,t as N}from"./sliders-horizontal-CMBpL8ec.js";import{c as P,l as F,r as I}from"./_shared-BoI4-pIC.js";function L({kind:e}){return e===`localization`?W.jsx(T,{variant:`secondary`,className:`gap-1 text-[10px]`,children:w(`gLM1KQyZfv8`,`{=m0} Localization`,{"=m0":W.jsx(v,{size:10})})}):W.jsx(T,{variant:`outline`,className:`gap-1 text-[10px] text-muted-foreground`,children:w(`dEehaUafoqw`,`{=m0} Content`,{"=m0":W.jsx(g,{size:10})})})}function R({children:e}){return W.jsx(`span`,{className:`rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground`,children:e})}function z({flow:e,compact:t}){return W.jsx(`div`,{className:`rounded-xl border border-border bg-card p-3.5`,children:W.jsxs(`div`,{className:`flex items-start justify-between gap-3`,children:[W.jsxs(`div`,{className:`min-w-0 flex-1`,children:[W.jsxs(`div`,{className:`flex items-center gap-2`,children:[W.jsx(h,{size:14,className:`shrink-0 text-muted-foreground`}),W.jsx(`span`,{className:`truncate text-sm font-medium`,children:e.name}),W.jsx(L,{kind:e.kind})]}),!t&&W.jsx(`p`,{className:`mt-1 text-xs leading-relaxed text-muted-foreground`,children:e.description}),W.jsx(`div`,{className:`mt-2 flex flex-wrap items-center gap-1`,children:e.steps.map((e,t)=>W.jsxs(`span`,{className:`flex items-center gap-1`,children:[t>0&&W.jsx(ee,{size:11,className:`text-muted-foreground/50`}),W.jsx(R,{children:e})]},e))})]}),W.jsxs(`div`,{className:`flex shrink-0 items-center gap-1`,children:[W.jsx(a,{size:`xs`,variant:`outline`,children:w(`ihPMBVEFpe0`,`{=m0} Run`,{"=m0":W.jsx(c,{size:12})})}),!t&&W.jsxs(W.Fragment,{children:[W.jsx(a,{size:`icon-sm`,variant:`ghost`,"aria-label":l(`lXycv4Wcjjh`,`Edit flow`),children:W.jsx(n,{size:14})}),W.jsx(a,{size:`icon-sm`,variant:`ghost`,"aria-label":l(`k8eB6fyYwnM`,`Delete flow`),children:W.jsx(_,{size:14})})]})]})]})})}function B({compact:e}){return W.jsx(`div`,{className:`space-y-2`,children:P.map(t=>W.jsx(z,{flow:t,compact:e},t.name))})}function V({active:e}){return W.jsxs(`aside`,{className:`flex w-44 shrink-0 flex-col border-r border-border bg-muted/20 p-2`,children:[W.jsx(`nav`,{className:`flex flex-1 flex-col gap-0.5`,children:K.map(({view:t,label:n,icon:r})=>W.jsxs(`div`,{className:`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm ${e===t?`bg-primary text-primary-foreground`:`text-muted-foreground`}`,children:[W.jsx(r,{size:17,strokeWidth:1.5}),W.jsx(`span`,{children:n})]},t))}),W.jsx(`div`,{className:`flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground`,children:w(`2A1s0LYeGor`,`{=m0} {=m1}Project Settings{/=m1}`,{"=m0":W.jsx(N,{size:17,strokeWidth:1.5}),"=m1":W.jsx(`span`,{children:`Project Settings`})})})]})}function H({title:e,blurb:t,active:n,children:r}){return W.jsx(`div`,{className:`min-h-screen bg-background p-8 text-foreground`,children:W.jsxs(`div`,{className:`mx-auto max-w-5xl`,children:[W.jsx(`h1`,{className:`text-xl font-semibold`,children:e}),W.jsx(`p`,{className:`mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground`,children:t}),W.jsx(`div`,{className:`mt-5`,children:W.jsx(I,{title:l(`eS8pLZoWa7`,`Acme Marketing Site`),children:W.jsxs(`div`,{className:`flex h-[560px]`,children:[W.jsx(V,{active:n}),r]})})})]})})}function U({children:e}){return W.jsx(`div`,{className:`mb-2 mt-5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70 first:mt-0`,children:e})}var W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{t(),o(),E(),y(),S(),O(),M(),m(),d(),re(),i(),u(),j(),p(),b(),te(),C(),F(),W=f(),G={title:`Prototype v2/Flows`,parameters:{docs:{description:{component:`Prototype v2 (source-first): where do FLOWS live?

Flows are no longer a sidebar pillar (no rail icon). Everyone has them, as a
shared library you create / edit / delete and run — from a project or ad-hoc.
The open question is the conceptual HOME of that library. These three
concepts put the same flows in three different places so we can compare:

  A — In the Project  (flows are project config, in the recipe)
  B — In the Toolbox  (a flow is a saved pipeline of tools)
  C — Contextual      (flows aren't a place — a "Run a flow" action opens them)

The flow data and the flow-library cards are shared; only the container and
the entry point change.`}},layout:`fullscreen`}},K=[{view:`home`,label:`Home`,icon:A},{view:`project`,label:`Project`,icon:k},{view:`content`,label:`Content`,icon:g},{view:`checks`,label:`Checks`,icon:ne},{view:`toolbox`,label:`Toolbox`,icon:x},{view:`termbases`,label:`Terms`,icon:D}],q={name:`✓ Decided — Toolbox library`,render:()=>W.jsx(H,{title:l(`dxqdTBpJLDJ`,`Decided — Flows live in the Toolbox`),blurb:`One flows library, beside the single tools. It splits into the project's own flows (in the recipe, shared with the team) and saved flows reusable across every project. Create / edit / delete here; editing opens the full flow-editor canvas.`,active:`toolbox`,children:W.jsxs(`div`,{className:`flex-1 overflow-y-auto bg-background p-6`,children:[W.jsx(`h2`,{className:`text-lg font-semibold`,children:l(`9VoRQg1EOKs`,`Toolbox`)}),W.jsx(`p`,{className:`mt-0.5 text-sm text-muted-foreground`,children:l(`bJ2Kl0B5ggt`,`Single tools and saved flows.`)}),W.jsxs(`div`,{className:`mt-4 flex gap-1 border-b border-border`,children:[W.jsx(`div`,{className:`border-b-2 border-transparent px-3 py-1.5 text-sm text-muted-foreground`,children:l(`9dVkGFK2zc1`,`Tools`)}),W.jsx(`div`,{className:`-mb-px border-b-2 border-primary px-3 py-1.5 text-sm font-medium text-foreground`,children:l(`87QUyMYIT7p`,`Flows`)})]}),W.jsxs(`div`,{className:`mt-4 flex items-center justify-between`,children:[W.jsx(`p`,{className:`text-xs text-muted-foreground`,children:l(`4ksCjFDyIZY`,`Run against the open project, or any file.`)}),W.jsx(a,{size:`xs`,variant:`outline`,children:w(`h3BcvheqVop`,`{=m0} New flow`,{"=m0":W.jsx(r,{size:13})})})]}),W.jsx(U,{children:l(`88NWLahDFMJ`,`This project`)}),W.jsx(`div`,{className:`space-y-2`,children:P.slice(0,2).map(e=>W.jsx(z,{flow:e},e.name))}),W.jsx(U,{children:l(`iGLyqCyUum3`,`Saved · all projects`)}),W.jsx(`div`,{className:`space-y-2`,children:P.slice(2).map(e=>W.jsx(z,{flow:e},e.name))}),W.jsx(`p`,{className:`mt-2 text-xs text-muted-foreground/70`,children:l(`3wOD6kAONZ7`,`Saved flows are available in every project — run one here, or add it to this project.`)})]})})},J={name:`✓ Decided — Run in context`,render:()=>W.jsx(H,{title:l(`mEqrZOesFA`,`Decided — Run a flow where you work`),blurb:`The library lives in the Toolbox, but you don't have to go there to run one. A 'Run a flow' control in Content (and Checks) opens the same flows to run on what you're looking at; 'Manage flows' jumps to the Toolbox.`,active:`content`,children:W.jsxs(`div`,{className:`flex-1 overflow-y-auto bg-background p-6`,children:[W.jsxs(`div`,{className:`flex items-center justify-between`,children:[W.jsx(`h2`,{className:`text-lg font-semibold`,children:l(`imwV7w14xnc`,`Content`)}),W.jsxs(`div`,{className:`relative`,children:[W.jsx(a,{size:`xs`,className:`gap-1`,children:w(`5xxAozpxedC`,`{=m0} Run a flow {=m1}`,{"=m0":W.jsx(h,{size:12}),"=m1":W.jsx(s,{size:12})})}),W.jsxs(`div`,{className:`absolute right-0 top-full z-10 mt-1 w-64 rounded-lg border border-border bg-popover p-1.5 shadow-lg`,children:[W.jsx(`div`,{className:`px-2 pb-1 pt-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70`,children:l(`f8cPRnH15VA`,`Run on selection`)}),P.map(e=>W.jsxs(`button`,{type:`button`,className:`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent`,children:[W.jsx(h,{size:14,className:`shrink-0 text-muted-foreground`}),W.jsx(`span`,{className:`flex-1 truncate text-left`,children:e.name}),W.jsx(L,{kind:e.kind})]},e.name)),W.jsx(`div`,{className:`my-1 h-px bg-border`}),W.jsx(`button`,{type:`button`,className:`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent`,children:w(`fOuZKGylPU3`,`{=m0} Manage flows…`,{"=m0":W.jsx(x,{size:14})})})]})]})]}),W.jsx(`div`,{className:`mt-4 space-y-1.5`,children:[`home.en-US.json`,`about.en-US.json`,`pricing.en-US.json`,`faq.en-US.json`].map(e=>W.jsxs(`div`,{className:`flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm`,children:[W.jsx(g,{size:14,className:`text-muted-foreground`}),W.jsx(`span`,{className:`font-mono text-xs`,children:e})]},e))})]})})},Y={name:`A — In the Project`,render:()=>W.jsx(H,{title:l(`kvjLZE68O0Y`,`Concept A — Flows live in the Project`),blurb:`Flows are project configuration — they live in the project's recipe. You create, edit, and run them from the project; the toolbox can still run a saved flow ad-hoc. Reached via Project — no Flows rail icon.`,active:`project`,children:W.jsxs(`div`,{className:`flex-1 overflow-y-auto bg-background p-6`,children:[W.jsx(`h2`,{className:`text-lg font-semibold`,children:l(`zzYSj6o0Ky`,`Project`)}),W.jsx(`p`,{className:`mt-0.5 text-sm text-muted-foreground`,children:l(`aoUnM9XbAQW`,`en-US → fr-FR, de-DE · 248 blocks`)}),W.jsxs(`div`,{className:`mt-6 flex items-center justify-between`,children:[W.jsx(`h3`,{className:`text-sm font-semibold`,children:l(`ljlxvkOEYVT`,`Flows`)}),W.jsx(a,{size:`xs`,variant:`outline`,children:w(`h3BcvheqVop`,`{=m0} New flow`,{"=m0":W.jsx(r,{size:13})})})]}),W.jsx(`p`,{className:`mb-3 mt-0.5 text-xs text-muted-foreground`,children:l(`21EWpyNcsSD`,`Saved pipelines for this project. Run here, from Content, or ad-hoc in the Toolbox.`)}),W.jsx(B,{})]})})},X={name:`B — In the Toolbox`,render:()=>W.jsx(H,{title:l(`2OiPrATnWet`,`Concept B — Flows live in the Toolbox`),blurb:`A flow is a saved pipeline of tools, so it lives beside the single tools. Create / edit / delete here; run ad-hoc on a file or against the open project. Reached via Toolbox — no Flows rail icon.`,active:`toolbox`,children:W.jsxs(`div`,{className:`flex-1 overflow-y-auto bg-background p-6`,children:[W.jsx(`h2`,{className:`text-lg font-semibold`,children:l(`9VoRQg1EOKs`,`Toolbox`)}),W.jsx(`p`,{className:`mt-0.5 text-sm text-muted-foreground`,children:l(`bJ2Kl0B5ggt`,`Single tools and saved flows.`)}),W.jsxs(`div`,{className:`mt-4 flex gap-1 border-b border-border`,children:[W.jsx(`div`,{className:`border-b-2 border-transparent px-3 py-1.5 text-sm text-muted-foreground`,children:l(`9dVkGFK2zc1`,`Tools`)}),W.jsx(`div`,{className:`-mb-px border-b-2 border-primary px-3 py-1.5 text-sm font-medium text-foreground`,children:l(`87QUyMYIT7p`,`Flows`)})]}),W.jsxs(`div`,{className:`mt-4 flex items-center justify-between`,children:[W.jsx(`p`,{className:`text-xs text-muted-foreground`,children:l(`6rnpJsfEtBG`,`A flow chains tools into one saved step.`)}),W.jsx(a,{size:`xs`,variant:`outline`,children:w(`h3BcvheqVop`,`{=m0} New flow`,{"=m0":W.jsx(r,{size:13})})})]}),W.jsx(`div`,{className:`mt-3`,children:W.jsx(B,{})})]})})},Z={name:`C — Contextual action`,render:()=>W.jsx(H,{title:l(`czh09CuC9Fp`,`Concept C — Flows are an action, not a place`),blurb:`There is no Flows destination at all. A 'Run a flow' control wherever you work opens the flow library — to run on what you're looking at, or to create and edit. Shown here as a panel opened from Content.`,active:`content`,children:W.jsxs(`div`,{className:`flex flex-1`,children:[W.jsxs(`div`,{className:`flex-1 overflow-y-auto bg-background p-6`,children:[W.jsxs(`div`,{className:`flex items-center justify-between`,children:[W.jsx(`h2`,{className:`text-lg font-semibold`,children:l(`imwV7w14xnc`,`Content`)}),W.jsx(a,{size:`xs`,className:`gap-1`,children:w(`5xxAozpxedC`,`{=m0} Run a flow {=m1}`,{"=m0":W.jsx(h,{size:12}),"=m1":W.jsx(s,{size:12})})})]}),W.jsx(`div`,{className:`mt-4 space-y-1.5`,children:[`home.en-US.json`,`about.en-US.json`,`pricing.en-US.json`,`faq.en-US.json`].map(e=>W.jsxs(`div`,{className:`flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm`,children:[W.jsx(g,{size:14,className:`text-muted-foreground`}),W.jsx(`span`,{className:`font-mono text-xs`,children:e})]},e))})]}),W.jsxs(`aside`,{className:`w-72 shrink-0 border-l border-border bg-muted/10 p-4`,children:[W.jsxs(`div`,{className:`flex items-center justify-between`,children:[W.jsx(`h3`,{className:`flex items-center gap-1.5 text-sm font-semibold`,children:w(`86srnva9jWZ`,`{=m0} Flows`,{"=m0":W.jsx(h,{size:14})})}),W.jsx(a,{size:`xs`,variant:`ghost`,children:w(`fkijizG4eqj`,`{=m0} New`,{"=m0":W.jsx(r,{size:13})})})]}),W.jsx(`p`,{className:`mt-0.5 text-xs text-muted-foreground`,children:l(`gv27VwFaG0z`,`Run on the current content, or edit.`)}),W.jsx(`div`,{className:`mt-3`,children:W.jsx(B,{compact:!0})}),W.jsx(`button`,{type:`button`,className:`mt-3 text-xs font-medium text-primary hover:underline`,children:l(`cvONjrAMlvp`,`Manage flows…`)})]})]})})},Q=[`Decided_ToolboxLibrary`,`Decided_RunInContext`,`A_InProject`,`B_InToolbox`,`C_Contextual`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: "✓ Decided — Toolbox library",
  render: () => (
    <ConceptShell
      title="Decided — Flows live in the Toolbox"
      blurb="One flows library, beside the single tools. It splits into the project's own flows (in the recipe, shared with the team) and saved flows reusable across every project. Create / edit / delete here; editing opens the full flow-editor canvas."
      active="toolbox"
    >
      <div className="flex-1 overflow-y-auto bg-background p-6">
        <h2 className="text-lg font-semibold">Toolbox</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">Single tools and saved flows.</p>

        <div className="mt-4 flex gap-1 border-b border-border">
          <div className="border-b-2 border-transparent px-3 py-1.5 text-sm text-muted-foreground">
            Tools
          </div>
          <div className="-mb-px border-b-2 border-primary px-3 py-1.5 text-sm font-medium text-foreground">
            Flows
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            Run against the open project, or any file.
          </p>
          <Button size="xs" variant="outline">
            <Plus size={13} /> New flow
          </Button>
        </div>

        <SectionLabel>This project</SectionLabel>
        <div className="space-y-2">
          {configuredFlows.slice(0, 2).map((f) => (
            <FlowCard key={f.name} flow={f} />
          ))}
        </div>

        <SectionLabel>Saved · all projects</SectionLabel>
        <div className="space-y-2">
          {configuredFlows.slice(2).map((f) => (
            <FlowCard key={f.name} flow={f} />
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground/70">
          Saved flows are available in every project — run one here, or add it to this project.
        </p>
      </div>
    </ConceptShell>
  ),
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: "✓ Decided — Run in context",
  render: () => (
    <ConceptShell
      title="Decided — Run a flow where you work"
      blurb="The library lives in the Toolbox, but you don't have to go there to run one. A 'Run a flow' control in Content (and Checks) opens the same flows to run on what you're looking at; 'Manage flows' jumps to the Toolbox."
      active="content"
    >
      <div className="flex-1 overflow-y-auto bg-background p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Content</h2>
          <div className="relative">
            <Button size="xs" className="gap-1">
              <Workflow size={12} /> Run a flow
              <ChevronDown size={12} />
            </Button>
            {/* Open picker popover. */}
            <div className="absolute right-0 top-full z-10 mt-1 w-64 rounded-lg border border-border bg-popover p-1.5 shadow-lg">
              <div className="px-2 pb-1 pt-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                Run on selection
              </div>
              {configuredFlows.map((f) => (
                <button
                  key={f.name}
                  type="button"
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm hover:bg-accent"
                >
                  <Workflow size={14} className="shrink-0 text-muted-foreground" />
                  <span className="flex-1 truncate text-left">{f.name}</span>
                  <FlowKindBadge kind={f.kind} />
                </button>
              ))}
              <div className="my-1 h-px bg-border" />
              <button
                type="button"
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent"
              >
                <Wrench size={14} /> Manage flows…
              </button>
            </div>
          </div>
        </div>
        <div className="mt-4 space-y-1.5">
          {["home.en-US.json", "about.en-US.json", "pricing.en-US.json", "faq.en-US.json"].map(
            (f) => (
              <div
                key={f}
                className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm"
              >
                <FileText size={14} className="text-muted-foreground" />
                <span className="font-mono text-xs">{f}</span>
              </div>
            ),
          )}
        </div>
      </div>
    </ConceptShell>
  ),
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: "A — In the Project",
  render: () => (
    <ConceptShell
      title="Concept A — Flows live in the Project"
      blurb="Flows are project configuration — they live in the project's recipe. You create, edit, and run them from the project; the toolbox can still run a saved flow ad-hoc. Reached via Project — no Flows rail icon."
      active="project"
    >
      <div className="flex-1 overflow-y-auto bg-background p-6">
        <h2 className="text-lg font-semibold">Project</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">en-US → fr-FR, de-DE · 248 blocks</p>

        <div className="mt-6 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Flows</h3>
          <Button size="xs" variant="outline">
            <Plus size={13} /> New flow
          </Button>
        </div>
        <p className="mb-3 mt-0.5 text-xs text-muted-foreground">
          Saved pipelines for this project. Run here, from Content, or ad-hoc in the Toolbox.
        </p>
        <FlowList />
      </div>
    </ConceptShell>
  ),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: "B — In the Toolbox",
  render: () => (
    <ConceptShell
      title="Concept B — Flows live in the Toolbox"
      blurb="A flow is a saved pipeline of tools, so it lives beside the single tools. Create / edit / delete here; run ad-hoc on a file or against the open project. Reached via Toolbox — no Flows rail icon."
      active="toolbox"
    >
      <div className="flex-1 overflow-y-auto bg-background p-6">
        <h2 className="text-lg font-semibold">Toolbox</h2>
        <p className="mt-0.5 text-sm text-muted-foreground">Single tools and saved flows.</p>

        <div className="mt-4 flex gap-1 border-b border-border">
          <div className="border-b-2 border-transparent px-3 py-1.5 text-sm text-muted-foreground">
            Tools
          </div>
          <div className="-mb-px border-b-2 border-primary px-3 py-1.5 text-sm font-medium text-foreground">
            Flows
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">A flow chains tools into one saved step.</p>
          <Button size="xs" variant="outline">
            <Plus size={13} /> New flow
          </Button>
        </div>
        <div className="mt-3">
          <FlowList />
        </div>
      </div>
    </ConceptShell>
  ),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: "C — Contextual action",
  render: () => (
    <ConceptShell
      title="Concept C — Flows are an action, not a place"
      blurb="There is no Flows destination at all. A 'Run a flow' control wherever you work opens the flow library — to run on what you're looking at, or to create and edit. Shown here as a panel opened from Content."
      active="content"
    >
      <div className="flex flex-1">
        <div className="flex-1 overflow-y-auto bg-background p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Content</h2>
            <Button size="xs" className="gap-1">
              <Workflow size={12} /> Run a flow
              <ChevronDown size={12} />
            </Button>
          </div>
          <div className="mt-4 space-y-1.5">
            {["home.en-US.json", "about.en-US.json", "pricing.en-US.json", "faq.en-US.json"].map(
              (f) => (
                <div
                  key={f}
                  className="flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-sm"
                >
                  <FileText size={14} className="text-muted-foreground" />
                  <span className="font-mono text-xs">{f}</span>
                </div>
              ),
            )}
          </div>
        </div>

        {/* Flows library, opened as a panel from the "Run a flow" control. */}
        <aside className="w-72 shrink-0 border-l border-border bg-muted/10 p-4">
          <div className="flex items-center justify-between">
            <h3 className="flex items-center gap-1.5 text-sm font-semibold">
              <Workflow size={14} /> Flows
            </h3>
            <Button size="xs" variant="ghost">
              <Plus size={13} /> New
            </Button>
          </div>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Run on the current content, or edit.
          </p>
          <div className="mt-3">
            <FlowList compact />
          </div>
          <button type="button" className="mt-3 text-xs font-medium text-primary hover:underline">
            Manage flows…
          </button>
        </aside>
      </div>
    </ConceptShell>
  ),
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as A_InProject,X as B_InToolbox,Z as C_Contextual,J as Decided_RunInContext,q as Decided_ToolboxLibrary,Q as __namedExportsOrder,G as default};