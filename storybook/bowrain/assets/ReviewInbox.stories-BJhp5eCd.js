import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-DuX8jhpC.js";import{n as r,t as i}from"./ReviewInbox-C-a2z57S.js";var a,o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),r(),t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Review/ReviewInbox`,component:i,args:{onOpenReview:a()}},s={args:{projects:[{projectId:`p1`,projectName:`Marketing Website`,stream:`main`,pending:12,established:3,translated:5},{projectId:`p2`,projectName:`Mobile App`,stream:`main`,pending:4,established:8,translated:2},{projectId:`p3`,projectName:`Help Center`,stream:`main`,pending:1,established:10,translated:0}]}},c={args:{projects:[{projectId:`p1`,projectName:`Marketing Website`,stream:`main`,pending:0,established:9,translated:3}]}},l={args:{projects:[],loading:!0}},u={args:{onOpenRules:a(),rules:[{projectId:`p1`,projectName:`Marketing Website`,stream:`main`,waiting:3,assigned:1},{projectId:`p2`,projectName:`Mobile App`,stream:`main`,waiting:2,assigned:0}],projects:[{projectId:`p1`,projectName:`Marketing Website`,stream:`main`,pending:12,established:3,translated:5}]}},d={args:{onOpenSourceApprovals:a(),sourceApprovals:[{projectId:`p1`,projectName:`Marketing Website`,stream:`main`,locale:`en`,proposals:4},{projectId:`p2`,projectName:`Mobile App`,stream:`main`,locale:`en-US`,proposals:1}],projects:[]}},f=[`Default`,`Empty`,`Loading`,`RulesWaiting`,`SourceApprovalsWaiting`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    projects: [
      {
        projectId: "p1",
        projectName: "Marketing Website",
        stream: "main",
        pending: 12,
        established: 3,
        translated: 5,
      },
      {
        projectId: "p2",
        projectName: "Mobile App",
        stream: "main",
        pending: 4,
        established: 8,
        translated: 2,
      },
      {
        projectId: "p3",
        projectName: "Help Center",
        stream: "main",
        pending: 1,
        established: 10,
        translated: 0,
      },
    ],
  },
}`,...s.parameters?.docs?.source},description:{story:`Several projects awaiting review, most-pending first.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    projects: [
      {
        projectId: "p1",
        projectName: "Marketing Website",
        stream: "main",
        pending: 0,
        established: 9,
        translated: 3,
      },
    ],
  },
}`,...c.parameters?.docs?.source},description:{story:`Nothing awaiting review across the workspace.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { projects: [], loading: true },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    onOpenRules: fn(),
    rules: [
      {
        projectId: "p1",
        projectName: "Marketing Website",
        stream: "main",
        waiting: 3,
        assigned: 1,
      },
      { projectId: "p2", projectName: "Mobile App", stream: "main", waiting: 2, assigned: 0 },
    ],
    projects: [
      {
        projectId: "p1",
        projectName: "Marketing Website",
        stream: "main",
        pending: 12,
        established: 3,
        translated: 5,
      },
    ],
  },
}`,...u.parameters?.docs?.source},description:{story:`Questions about suggestions waiting in two projects, beside the review standing.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    onOpenSourceApprovals: fn(),
    sourceApprovals: [
      {
        projectId: "p1",
        projectName: "Marketing Website",
        stream: "main",
        locale: "en",
        proposals: 4,
      },
      { projectId: "p2", projectName: "Mobile App", stream: "main", locale: "en-US", proposals: 1 },
    ],
    projects: [],
  },
}`,...d.parameters?.docs?.source},description:{story:`Source approvals a push sent for review in two projects.`,...d.parameters?.docs?.description}}}})))()}p();export{s as Default,c as Empty,l as Loading,u as RulesWaiting,d as SourceApprovalsWaiting,f as __namedExportsOrder,o as default};