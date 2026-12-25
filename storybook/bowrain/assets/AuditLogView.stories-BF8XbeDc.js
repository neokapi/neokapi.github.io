import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./AuditLogView-RiOoMCi6.js";import{n as o,r as s}from"./decorators-PUioPWAG.js";var c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),o(),c=r(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u=new Date,d=e=>new Date(u.getTime()-e*6e4).toISOString(),f=[{id:`proj-1`,name:`Marketing Website`,default_source_language:`en-US`,target_languages:[`fr-FR`,`de-DE`],created_at:d(1e4),modified_at:d(5)},{id:`proj-2`,name:`Mobile App`,default_source_language:`en`,target_languages:[`ja`,`ko`],created_at:d(2e4),modified_at:d(120)}],p=[{id:1,chain_key:`ws-1`,workspace_id:`ws-1`,project_id:`proj-1`,event_type:`project.created`,actor:`alice@example.com`,source:`web`,data:JSON.stringify({name:`Marketing Website`}),created_at:d(5)},{id:2,chain_key:`ws-1`,workspace_id:`ws-1`,project_id:`proj-1`,event_type:`item.created`,actor:`alice@example.com`,source:`web`,data:JSON.stringify({item_name:`locales/en.json`,stream:`main`,format:`json`}),at:{stream:`main`,doc:`locales/en.json`},created_at:d(4)},{id:3,chain_key:`ws-1`,workspace_id:`ws-1`,project_id:`proj-1`,event_type:`block.updated`,actor:`bob@example.com`,source:`editor`,data:JSON.stringify({block_id:`abc12345-def6-7890`,locale:`nb`}),at:{stream:`main`,doc:`locales/en.json`,block:`greeting`,edition:`nb`},created_at:d(3)},{id:6,chain_key:`ws-1`,workspace_id:`ws-1`,project_id:`proj-1`,event_type:`block.updated`,actor:`alice@example.com`,source:`store`,data:JSON.stringify({block_ids:`a,b,c`,block_count:`3`,item_name:`locales/en.json`}),created_at:d(3)},{id:4,chain_key:`ws-1`,workspace_id:`ws-1`,project_id:`proj-1`,event_type:`stream.created`,actor:`alice@example.com`,source:`web`,data:JSON.stringify({stream:`feature/translations`,parent:`main`}),created_at:d(2)},{id:5,chain_key:`ws-1`,workspace_id:`ws-1`,project_id:`proj-2`,event_type:`connector.push.completed`,actor:`ci-bot`,source:`sync`,data:JSON.stringify({items:`src/i18n/en.json,src/i18n/common.json`,push_id:`push-001`}),created_at:d(90)}],m={title:`Pages/Audit/AuditLogView`,component:a,args:{title:`Northsea · Audit log`,link:({doc:e,block:t},n,r)=>c.jsx(`a`,{href:`#${e}:${t??``}`,...r})},tags:[`autodocs`],decorators:[s,e=>c.jsx(`div`,{style:{maxWidth:960,padding:24},children:c.jsx(e,{})})]},h={args:{entries:p,projects:f,hasMore:!0,onLoadMore:l(),onFiltersChange:l(),onSearchChange:l(),activeFilters:[],activeSearch:``}},g={args:{entries:[],projects:f,hasMore:!1,onFiltersChange:l(),onSearchChange:l()}},_={args:{entries:p.filter(e=>e.event_type.startsWith(`project`)),projects:f,hasMore:!1,activeFilters:[{key:`type`,value:`project`}],activeSearch:``,onFiltersChange:l(),onSearchChange:l()}},v=[`Default`,`Empty`,`WithFilters`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    entries: sampleEntries,
    projects: sampleProjects,
    hasMore: true,
    onLoadMore: fn(),
    onFiltersChange: fn(),
    onSearchChange: fn(),
    activeFilters: [],
    activeSearch: "",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    entries: [],
    projects: sampleProjects,
    hasMore: false,
    onFiltersChange: fn(),
    onSearchChange: fn(),
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    entries: sampleEntries.filter((e) => e.event_type.startsWith("project")),
    projects: sampleProjects,
    hasMore: false,
    activeFilters: [{ key: "type", value: "project" }],
    activeSearch: "",
    onFiltersChange: fn(),
    onSearchChange: fn(),
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as Default,g as Empty,_ as WithFilters,v as __namedExportsOrder,m as default};