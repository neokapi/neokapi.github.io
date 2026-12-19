import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./ActivityFeed-CmSB5QXJ.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o=r(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Pages/Activity/ActivityFeedAgent`,component:a,tags:[`autodocs`],decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:480,padding:16},children:(0,o.jsx)(e,{})})]},l=Date.now(),u=[{id:`1`,workspace_id:`ws-1`,actor_id:`u1`,actor_name:`Alice`,type:`agent.conversation.created`,summary:``,data:{title:`Translate French files`},created_at:new Date(l-6e4).toISOString()},{id:`2`,workspace_id:`ws-1`,actor_id:`u1`,actor_name:`Alice`,type:`agent.message.sent`,summary:``,data:{blocks_count:`45`},created_at:new Date(l-12e4).toISOString()},{id:`3`,workspace_id:`ws-1`,actor_id:`bravo`,actor_name:`@bravo`,type:`agent.tool.executed`,summary:``,data:{tool:`run_flow`,duration:`2.3s`},created_at:new Date(l-18e4).toISOString()},{id:`4`,workspace_id:`ws-1`,actor_id:`u1`,actor_name:`Alice`,type:`agent.tool.approved`,summary:``,data:{tool:`connector_push`},created_at:new Date(l-24e4).toISOString()},{id:`5`,workspace_id:`ws-1`,actor_id:`u1`,actor_name:`Bob`,type:`agent.tool.denied`,summary:``,data:{tool:`execute_script`},created_at:new Date(l-3e5).toISOString()},{id:`6`,workspace_id:`ws-1`,actor_id:`bravo`,actor_name:`@bravo`,type:`agent.code.executed`,summary:``,data:{language:`python`,exit_code:`0`},created_at:new Date(l-36e4).toISOString()},{id:`7`,workspace_id:`ws-1`,actor_id:`bravo`,actor_name:`@bravo`,type:`agent.code.executed`,summary:``,data:{language:`bash`,exit_code:`1`},created_at:new Date(l-42e4).toISOString()}],d=[{id:`m1`,workspace_id:`ws-1`,actor_id:`u1`,actor_name:`Alice`,type:`project.created`,summary:`created project Mobile App`,data:{name:`Mobile App`},project_id:`p1`,created_at:new Date(l-6e4).toISOString()},...u.slice(0,3),{id:`m2`,workspace_id:`ws-1`,actor_id:`u2`,actor_name:`Bob`,type:`flow.completed`,summary:`completed pseudo-translate flow`,created_at:new Date(l-5e5).toISOString()}],f={args:{activities:u,onActivityClick:s()}},p={args:{activities:d,hasMore:!0,onLoadMore:s(),onActivityClick:s()}},m={args:{activities:[]}},h=[`AgentEventsOnly`,`MixedWithAgentEvents`,`Empty`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    activities: agentActivities,
    onActivityClick: fn(),
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    activities: mixedActivities,
    hasMore: true,
    onLoadMore: fn(),
    onActivityClick: fn(),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    activities: [],
  },
}`,...m.parameters?.docs?.source}}}})))()}g();export{f as AgentEventsOnly,m as Empty,p as MixedWithAgentEvents,h as __namedExportsOrder,c as default};