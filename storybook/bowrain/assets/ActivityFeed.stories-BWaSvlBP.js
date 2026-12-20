import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./ActivityFeed-BScm2KIs.js";var o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i(),o=r(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=new Date,l=e=>new Date(c.getTime()-e*6e4).toISOString(),u=[{id:`act-1`,workspace_id:`ws-1`,project_id:`proj-1`,actor_id:`user-1`,actor_name:`Alice Chen`,type:`block.translated`,entity_type:`block`,entity_id:`blk-001`,summary:`updated block greeting.title`,data:{name:`Marketing Website`},created_at:l(2)},{id:`act-2`,workspace_id:`ws-1`,project_id:`proj-1`,actor_id:`user-2`,actor_name:`Bob Martinez`,type:`stream.created`,entity_type:`stream`,entity_id:`feature/translations`,summary:`created stream feature/translations`,created_at:l(15)},{id:`act-3`,workspace_id:`ws-1`,project_id:`proj-1`,actor_id:`system`,actor_name:`System`,type:`flow.completed`,entity_type:`flow`,summary:`flow completed`,created_at:l(30)},{id:`act-4`,workspace_id:`ws-1`,project_id:`proj-2`,actor_id:`user-1`,actor_name:`Alice Chen`,type:`project.created`,entity_type:`project`,entity_id:`proj-2`,summary:`created project Mobile App`,data:{name:`Mobile App`},created_at:l(120)},{id:`act-5`,workspace_id:`ws-1`,project_id:`proj-1`,actor_id:`system`,actor_name:`System`,type:`gate.failed`,entity_type:`gate`,summary:`quality gate failed`,created_at:l(180)},{id:`act-6`,workspace_id:`ws-1`,project_id:`proj-1`,actor_id:`system`,actor_name:`System`,type:`voice.drift`,entity_type:`brand`,summary:`voice drift detected`,created_at:l(300)},{id:`act-7`,workspace_id:`ws-1`,project_id:`proj-1`,actor_id:`user-3`,actor_name:`Carol Wang`,type:`item.pushed`,entity_type:`item`,summary:`pushed locales/en.json, locales/fr.json`,created_at:l(500)},{id:`act-8`,workspace_id:`ws-1`,project_id:`proj-1`,actor_id:`system`,actor_name:`System`,type:`extraction.done`,entity_type:`extraction`,summary:`extraction completed`,created_at:l(1440)},{id:`act-9`,workspace_id:`ws-1`,project_id:`proj-1`,actor_id:`user-2`,actor_name:`Bob Martinez`,type:`stream.merged`,entity_type:`stream`,entity_id:`feature/translations`,summary:`merged stream feature/translations`,created_at:l(2880)}],d={title:`Pages/Activity/ActivityFeed`,component:a,tags:[`autodocs`],decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:480,padding:24},children:(0,o.jsx)(e,{})})]},f={args:{activities:u,hasMore:!0,onLoadMore:s(),onActivityClick:s()}},p={args:{activities:[],hasMore:!1}},m={args:{activities:[],loading:!0}},h={args:{activities:u.slice(0,3),hasMore:!1,onActivityClick:s()}},g={args:{activities:u.filter(e=>e.type.includes(`failed`)||e.type.includes(`drift`)),hasMore:!1,onActivityClick:s()}},_=[`Default`,`Empty`,`Loading`,`NoMore`,`FailureEvents`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    activities: sampleActivities,
    hasMore: true,
    onLoadMore: fn(),
    onActivityClick: fn(),
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    activities: [],
    hasMore: false,
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    activities: [],
    loading: true,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    activities: sampleActivities.slice(0, 3),
    hasMore: false,
    onActivityClick: fn(),
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    activities: sampleActivities.filter(
      (a) => a.type.includes("failed") || a.type.includes("drift"),
    ),
    hasMore: false,
    onActivityClick: fn(),
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{f as Default,p as Empty,g as FailureEvents,m as Loading,h as NoMore,_ as __namedExportsOrder,d as default};