import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{a as t,i as n,n as r,r as i,t as a}from"./AppPage-20KPcGn1.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{i(),t(),o={title:`Pages/Review`,component:a,render:r,parameters:{layout:`fullscreen`}},s={args:{path:`/acme/review?project=help`}},c={args:{path:`/acme/review`}},l={args:{path:`/acme/review?project=help`,press:`Review plan`}},u={args:{path:`/acme/review?project=help`,press:`Review plan`,api:{getReviewPlan:async()=>({...n,next:`coordinates`,held:void 0,coordinates:{...n.coordinates,confirmed:!1},context:{waiting:0,concepts:0},exceptions:{},languages:[],policy:{settle:`first_pass`},steps:n.steps?.map(e=>({...e,state:e.level===`coordinates`?`open`:`not_started`,done:!1,count:0,mine:0,progress:0}))})}}},d={args:{path:`/acme/review?project=help`,press:`Review plan`,api:{getReviewPlan:async()=>({...n,next:``,held:void 0,context:{waiting:0,concepts:75},exceptions:{source_findings:0},languages:[],policy:{settle:`policy`},steps:void 0})}}},f=[`OneProject`,`EveryProject`,`Plan`,`PlanAtTheStart`,`PlanDone`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/review?project=help" } }`,...s.parameters?.docs?.source},description:{story:`Everything that waits in one project.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/review" } }`,...c.parameters?.docs?.source},description:{story:`What waits in every project.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { path: "/acme/review?project=help", press: "Review plan" },
}`,...l.parameters?.docs?.source},description:{story:`The review plan beside the queue, with the terms as the next step.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/acme/review?project=help",
    press: "Review plan",
    api: {
      getReviewPlan: async () => ({
        ...SAMPLE_PLAN,
        next: "coordinates",
        held: undefined,
        coordinates: { ...SAMPLE_PLAN.coordinates, confirmed: false },
        context: { waiting: 0, concepts: 0 },
        exceptions: {},
        languages: [],
        policy: { settle: "first_pass" },
        steps: SAMPLE_PLAN.steps?.map((s) => ({
          ...s,
          state: s.level === "coordinates" ? "open" : "not_started",
          done: false,
          count: 0,
          mine: 0,
          progress: 0,
        })),
      }),
    },
  },
}`,...u.parameters?.docs?.source},description:{story:`The plan of a project that was just connected.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/acme/review?project=help",
    press: "Review plan",
    api: {
      getReviewPlan: async () => ({
        ...SAMPLE_PLAN,
        next: "",
        held: undefined,
        context: { waiting: 0, concepts: 75 },
        exceptions: { source_findings: 0 },
        languages: [],
        policy: { settle: "policy" },
        steps: undefined,
      }),
    },
  },
}`,...d.parameters?.docs?.source},description:{story:`A plan with nothing left to do.`,...d.parameters?.docs?.description}}}})))()}p();export{c as EveryProject,s as OneProject,l as Plan,u as PlanAtTheStart,d as PlanDone,f as __namedExportsOrder,o as default};