import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bt as t,Ht as n,Ut as r,Vt as i}from"./iframe-PErLX6Mi.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,r as s}from"./decorators-pRt1F0NZ.js";import{i as c,p as l,r as u,t as d,y as f}from"./fixtures-D5Ae_WjP.js";var p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{r(),i(),o(),u(),p=a(),m={title:`Pages/Translation/TranslationDashboard`,component:n,tags:[`autodocs`],decorators:[s,e=>p.jsx(`div`,{style:{maxWidth:1100,padding:24},children:p.jsx(e,{})})]},h={args:{stats:null,projectName:`New Project`}},g={args:{stats:l,projectName:`Demo App`}},_={args:{stats:c,projectName:`Marketing Platform`}},v={args:{stats:f,projectName:`Demo App`}},y={args:{stats:d,projectName:`Demo App`}},b={args:{stats:f,projectName:`Demo App`,delivery:p.jsx(t,{localeStats:f.locale_stats,connectors:[{id:`conn-wp`,name:`Marketing WordPress`,lastSync:`2026-07-17T09:12:00Z`},{id:`conn-git`,name:`docs-repo`,lastSync:`2026-07-16T18:40:00Z`,lastError:`push failed: remote rejected ref (protected branch)`}],onOpenConnectors:()=>{},onOpenReview:()=>{}})}},x={args:{stats:l}},S={args:{stats:{...l,locale_stats:l.locale_stats.map(e=>({...e,translated_blocks:e.total_blocks,translated_words:e.total_words,percentage:100}))},projectName:`Completed Project`}},C={args:{stats:{...l,locale_stats:[l.locale_stats[0]],item_stats:l.item_stats.map(e=>({...e,locales:[e.locales[0]]})),collection_stats:l.collection_stats.map(e=>({...e,locales:[e.locales[0]]}))},projectName:`French Only`}},w=[`Empty`,`Default`,`LargeProject`,`WithShipStates`,`WithComplianceRates`,`WithDelivery`,`NoProjectName`,`FullyTranslated`,`SingleLocale`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    stats: null,
    projectName: "New Project",
  },
}`,...h.parameters?.docs?.source},description:{story:`No data yet — shows the empty onboarding state.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    stats: sampleDashboardStats,
    projectName: "Demo App",
  },
}`,...g.parameters?.docs?.source},description:{story:`Typical project with 3 locales, 3 files, and 2 collections.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    stats: largeDashboardStats,
    projectName: "Marketing Platform",
  },
}`,..._.parameters?.docs?.source},description:{story:`Large project with 6 locales and 4 files across 2 collections.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    stats: shipStateDashboardStats,
    projectName: "Demo App",
  },
}`,...v.parameters?.docs?.source},description:{story:`Server-derived ship states: the ship-readiness band lists each locale's
state (established / translated / pending) and the collection heatmap carries
the compact rollup indicators.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    stats: complianceDashboardStats,
    projectName: "Demo App",
  },
}`,...y.parameters?.docs?.source},description:{story:`Server-derived compliance rates beside each ship-state badge: fr-FR is
voice-informed (worker draft scoring has run), the others are checks-only —
the tooltip states the basis so the number is never over-read.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    stats: shipStateDashboardStats,
    projectName: "Demo App",
    delivery: (
      <DeliveryPanel
        localeStats={shipStateDashboardStats.locale_stats}
        connectors={[
          { id: "conn-wp", name: "Marketing WordPress", lastSync: "2026-07-17T09:12:00Z" },
          {
            id: "conn-git",
            name: "docs-repo",
            lastSync: "2026-07-16T18:40:00Z",
            lastError: "push failed: remote rejected ref (protected branch)",
          },
        ]}
        onOpenConnectors={() => {}}
        onOpenReview={() => {}}
      />
    ),
  },
}`,...b.parameters?.docs?.source},description:{story:`Ship readiness beside the read-only delivery panel, as the route composes it.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    stats: sampleDashboardStats,
  },
}`,...x.parameters?.docs?.source},description:{story:`Dashboard without a project name in the header.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    stats: {
      ...sampleDashboardStats,
      locale_stats: sampleDashboardStats.locale_stats.map((l) => ({
        ...l,
        translated_blocks: l.total_blocks,
        translated_words: l.total_words,
        percentage: 100,
      })),
    },
    projectName: "Completed Project",
  },
}`,...S.parameters?.docs?.source},description:{story:`Fully translated project — all locales at 100%.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    stats: {
      ...sampleDashboardStats,
      locale_stats: [sampleDashboardStats.locale_stats[0]],
      item_stats: sampleDashboardStats.item_stats.map((item) => ({
        ...item,
        locales: [item.locales[0]],
      })),
      collection_stats: sampleDashboardStats.collection_stats.map((coll) => ({
        ...coll,
        locales: [coll.locales[0]],
      })),
    },
    projectName: "French Only",
  },
}`,...C.parameters?.docs?.source},description:{story:`Single locale — minimal chart layout.`,...C.parameters?.docs?.description}}}})))()}T();export{g as Default,h as Empty,S as FullyTranslated,_ as LargeProject,x as NoProjectName,C as SingleLocale,y as WithComplianceRates,b as WithDelivery,v as WithShipStates,w as __namedExportsOrder,m as default};