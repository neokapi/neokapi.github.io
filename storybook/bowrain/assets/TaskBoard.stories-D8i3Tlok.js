import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./TaskBoard-BPQ9zuoX.js";var o,s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),o=r(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=new Date,l=e=>new Date(c.getTime()-e*6e4).toISOString(),u=e=>new Date(c.getTime()+e*6e4).toISOString(),d=[{id:`task-1`,workspace_id:`ws-1`,project_id:`proj-1`,type:`translate`,status:`open`,priority:`high`,title:`Translate marketing page to French`,description:`The homepage and about page need French translations before the Q2 launch.`,assignee_id:`user-2`,created_by:`user-1`,due_at:u(1440),created_at:l(120),updated_at:l(60)},{id:`task-2`,workspace_id:`ws-1`,project_id:`proj-1`,type:`review`,status:`in_progress`,priority:`normal`,title:`Review German translations`,assignee_id:`user-3`,created_by:`user-1`,due_at:u(2880),created_at:l(240),updated_at:l(30)},{id:`task-3`,workspace_id:`ws-1`,project_id:`proj-1`,type:`fix_quality`,status:`open`,priority:`urgent`,title:`Fix findings in Japanese build`,description:`3 critical findings in the latest Japanese translation batch.`,created_by:`user-1`,due_at:l(60),created_at:l(480),updated_at:l(480)},{id:`task-4`,workspace_id:`ws-1`,project_id:`proj-2`,type:`fix_brand_voice`,status:`open`,priority:`normal`,title:`Align mobile content with voice`,assignee_id:`user-2`,created_by:`user-1`,created_at:l(600),updated_at:l(600)},{id:`task-5`,workspace_id:`ws-1`,project_id:`proj-1`,type:`translate`,status:`completed`,priority:`normal`,title:`Translate onboarding flow to Spanish`,assignee_id:`user-2`,created_by:`user-1`,completed_by:`user-2`,created_at:l(10080),updated_at:l(2880),completed_at:l(2880)},{id:`task-6`,workspace_id:`ws-1`,project_id:`proj-1`,type:`review_terms`,status:`cancelled`,priority:`low`,title:`Review deprecated terms in glossary`,created_by:`user-1`,created_at:l(20160),updated_at:l(14400)},{id:`task-7`,workspace_id:`ws-1`,project_id:`proj-1`,type:`connector_setup`,status:`in_progress`,priority:`high`,title:`Configure GitHub connector for docs repo`,description:`Set up bidirectional sync with the documentation repository.`,assignee_id:`user-1`,created_by:`user-1`,created_at:l(1440),updated_at:l(60)},{id:`task-8`,workspace_id:`ws-1`,project_id:`proj-1`,type:`source_review`,status:`open`,priority:`normal`,title:`Review source content before translation`,description:`Check placeholders, terminology, and DNT tags before fan-out to target languages.`,assignee_id:`user-1`,created_by:`system`,data:{push_id:`push-abc`,items:`en.json`},created_at:l(30),updated_at:l(30)}],f={title:`Pages/Tasks/TaskBoard`,component:a,tags:[`autodocs`],decorators:[e=>(0,o.jsx)(`div`,{style:{maxWidth:960,padding:24},children:(0,o.jsx)(e,{})})]},p={args:{tasks:d,currentUserId:`user-1`,onCompleteTask:s(),onCancelTask:s(),onTaskClick:s()}},m={args:{tasks:[]}},h={args:{tasks:[],loading:!0}},g={args:{tasks:d.filter(e=>e.status===`open`),onCompleteTask:s(),onCancelTask:s(),onTaskClick:s()}},_={args:{tasks:d.filter(e=>e.status===`open`||e.status===`in_progress`),onCompleteTask:s(),onCancelTask:s(),onTaskClick:s()}},v=[`Default`,`Empty`,`Loading`,`OpenOnly`,`WithOverdue`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    tasks: sampleTasks,
    currentUserId: "user-1",
    onCompleteTask: fn(),
    onCancelTask: fn(),
    onTaskClick: fn(),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    tasks: [],
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    tasks: [],
    loading: true,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    tasks: sampleTasks.filter((t) => t.status === "open"),
    onCompleteTask: fn(),
    onCancelTask: fn(),
    onTaskClick: fn(),
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    tasks: sampleTasks.filter((t) => t.status === "open" || t.status === "in_progress"),
    onCompleteTask: fn(),
    onCancelTask: fn(),
    onTaskClick: fn(),
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{p as Default,m as Empty,h as Loading,g as OpenOnly,_ as WithOverdue,v as __namedExportsOrder,f as default};