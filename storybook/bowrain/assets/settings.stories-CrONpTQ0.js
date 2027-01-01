import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n,t as r}from"./AppPage-Dzhi-9Vy.js";import{a as i,f as a,r as o}from"./billingFixtures-CLFazmhc.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{o(),n(),s={title:`Pages/Settings`,component:r,render:t,parameters:{layout:`fullscreen`}},c={args:{path:`/acme/settings`}},l={args:{path:`/acme/settings?project=help`}},u={args:{path:`/acme/settings/archived`}},d={args:{path:`/acme/settings/people`}},f={args:{path:`/acme/settings/people/roles`}},p={args:{path:`/acme/settings/people/governance`}},m={args:{path:`/acme/settings/people/audit-log`}},h={args:{path:`/acme/settings/connections`}},g={args:{path:`/acme/settings/connections/assistant`}},_={args:{path:`/acme/settings/billing`}},v={args:{path:`/acme/settings/billing/pay?plan=team`,api:{billingGetOverview:async()=>i(),billingPreviewPlan:async(e,t)=>a(t)}}},y={args:{path:`/acme/settings/billing/pay`}},b={args:{path:`/acme/settings/automations?project=help`}},x={args:{path:`/acme/user-settings`}},S={args:{path:`/acme/user-settings`,api:{getEmailChange:async()=>({available:!0,pending:{new_email:`dana@new.example`,proof:`code`,expires_at:`2027-01-04T10:00:00Z`}})}}},C={args:{path:`/acme/settings/people`,api:{getWorkspacePermissions:async()=>({permissions:[],languages:[],suggests_voices:!1,plan_notice:{trial_ends_at:new Date(Date.now()+7344e5).toISOString()}})}}},w=[`Workspace`,`Project`,`Archived`,`People`,`Roles`,`Governance`,`AuditLog`,`Connections`,`Assistant`,`Billing`,`StartTrial`,`BuyCredits`,`Automations`,`Account`,`AccountEmailCode`,`InATrial`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings" } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings?project=help" } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings/archived" } }`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings/people" } }`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings/people/roles" } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings/people/governance" } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings/people/audit-log" } }`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings/connections" } }`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings/connections/assistant" } }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings/billing" } }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/acme/settings/billing/pay?plan=team",
    api: {
      billingGetOverview: async () => offered(),
      billingPreviewPlan: async (_ws, plan) => trialPreview(plan),
    },
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings/billing/pay" } }`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/settings/automations?project=help" } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { path: "/acme/user-settings" } }`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/acme/user-settings",
    api: {
      getEmailChange: async () => ({
        available: true,
        pending: {
          new_email: "dana@new.example",
          proof: "code",
          expires_at: "2027-01-04T10:00:00Z",
        },
      }),
    },
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/acme/settings/people",
    api: {
      getWorkspacePermissions: async () => ({
        permissions: [],
        languages: [],
        suggests_voices: false,
        plan_notice: { trial_ends_at: new Date(Date.now() + 8.5 * 86_400_000).toISOString() },
      }),
    },
  },
}`,...C.parameters?.docs?.source},description:{story:`The owner sees the days left of the trial in the top bar.`,...C.parameters?.docs?.description}}}})))()}T();export{x as Account,S as AccountEmailCode,u as Archived,g as Assistant,m as AuditLog,b as Automations,_ as Billing,y as BuyCredits,h as Connections,p as Governance,C as InATrial,d as People,l as Project,f as Roles,v as StartTrial,c as Workspace,w as __namedExportsOrder,s as default};