import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./ComplianceView-GOqJODFp.js";import{n as o,t as s}from"./decorators-DsZDRa-m.js";import{r as c,t as l}from"./voiceHubFixtures-Cu2i2GzP.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),i(),l(),o(),u=r(),t(),{fn:d}=__STORYBOOK_MODULE_TEST__,f=[{id:`p-web`,name:`Marketing Website`},{id:`p-app`,name:`Mobile App`}],p=[{dimension:`tone`,score:88,penalty:4,issues:1},{dimension:`style`,score:79,penalty:9,issues:3},{dimension:`vocabulary`,score:72,penalty:14,issues:5},{dimension:`clarity`,score:84,penalty:6,issues:2},{dimension:`compliance`,score:81,penalty:8,issues:2}],m={stream:`main`,overall:82,texts:1240,waiting:0,dimensions:p,languages:[{locale:`de`,profile_id:`vp-1`,overall:84,texts:700,waiting:0,issues:41},{locale:`nb`,profile_id:`vp-1`,overall:80,texts:540,waiting:0,issues:58}]},h=[1,2,3,6,7,8,9,13].map((e,t)=>({date:`2026-06-${String(e).padStart(2,`0`)}`,avg_score:74+Math.round(Math.sin(t/1.6)*6)+t,count:1100+20*t,waiting:0})),g=[{id:`vp-1`,name:`Core voice`},{id:`vp-2`,name:`Support voice`}],_={projects:[{project_id:`p-web`,project_name:`Marketing Website`,profile_id:`vp-1`,profile_name:`Core voice`,overall:78,dimensions:p,trend:`down`,drift:{drifted:!0,recent_avg:76.4,baseline_avg:83.1,drop:6.7,recent_days:7,recent_count:14,reason:`vocabulary slips on the new landing pages`},scored_blocks:14,last_scored_at:`2026-06-13T10:00:00Z`},{project_id:`p-app`,project_name:`Mobile App`,profile_id:`vp-2`,profile_name:`Support voice`,overall:91,dimensions:p,trend:`up`,scored_blocks:6,last_scored_at:`2026-06-12T09:00:00Z`},{project_id:`p-docs`,project_name:`Docs Portal`,overall:null,trend:``,scored_blocks:0,last_scored_at:null}],total:3,limit:50,offset:0},v={listProjects:async()=>f,getVoiceSummary:async()=>m,getVoiceTrends:async()=>h,getVoiceDrift:async()=>({drifted:!0,recent_avg:76.4,baseline_avg:83.1,drop:6.7,recent_days:7,recent_count:14,reason:`vocabulary slips on the new landing pages`}),getVoiceRollup:async()=>_,listVoiceProfiles:async()=>g},y=s(void 0,{...c,...v}),b={...c,listProjects:async()=>[],listVoiceProfiles:async()=>[]},x=s(void 0,b),S={title:`Context/Compliance`,component:a,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{onOpenProject:d()},decorators:[e=>u.jsx(`div`,{style:{padding:24},children:u.jsx(e,{})})]},C={decorators:[y],globals:{theme:`light`}},w={decorators:[y],globals:{theme:`dark`}},T={decorators:[s(void 0,{...c,...v,getVoiceRollup:async()=>({..._,projects:_.projects.map(e=>({...e,project_name:`${e.project_name} for the northern European storefronts and their help centre`,profile_name:e.profile_name&&`${e.profile_name} for customer support and sales`}))}),listVoiceProfiles:async()=>g.map(e=>({...e,name:`${e.name} for every customer-facing channel`}))})],globals:{theme:`light`}},E={decorators:[s(void 0,{...c,...v,getVoiceSummary:async()=>({...m,overall:79,texts:310,waiting:930}),getVoiceTrends:async()=>[...h,{date:`2026-06-14`,avg_score:41,count:310,waiting:930}]})],globals:{theme:`light`}},D={decorators:[s(void 0,{...c,...v,getVoiceSummary:async()=>m,getVoiceTrends:async()=>h.slice(-1),getVoiceDrift:async()=>({drifted:!1,recent_avg:82,baseline_avg:82,drop:0,recent_days:7,recent_count:1240})})],globals:{theme:`light`}},O={decorators:[s(void 0,{...c,...v,getVoiceSummary:async()=>({stream:`main`,overall:null,texts:0,waiting:0,languages:[]}),getVoiceTrends:async()=>[]})],globals:{theme:`light`}},k={decorators:[x],globals:{theme:`light`}},A=[`Default`,`DefaultDark`,`LongContent`,`ScoresUnderWay`,`FirstDay`,`NoScores`,`Empty`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  decorators: [populated],
  globals: { theme: "light" },
}`,...C.parameters?.docs?.source},description:{story:`The projects with their latest score, then one project's score over time.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  decorators: [populated],
  globals: { theme: "dark" },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      ...voiceHubOverrides,
      ...complianceOverrides,
      getVoiceRollup: async () =>
        ({
          ...rollup,
          projects: rollup.projects.map((p) => ({
            ...p,
            project_name: \`\${p.project_name} for the northern European storefronts and their help centre\`,
            profile_name: p.profile_name && \`\${p.profile_name} for customer support and sales\`,
          })),
        }) as never,
      listVoiceProfiles: async () =>
        profiles.map((p) => ({
          ...p,
          name: \`\${p.name} for every customer-facing channel\`,
        })) as never,
    }),
  ],
  globals: { theme: "light" },
}`,...T.parameters?.docs?.source},description:{story:`Long names of projects and voices truncate on their rows.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      ...voiceHubOverrides,
      ...complianceOverrides,
      getVoiceSummary: async () => ({ ...summary, overall: 79, texts: 310, waiting: 930 }),
      getVoiceTrends: async () => [
        ...trends,
        { date: "2026-06-14", avg_score: 41, count: 310, waiting: 930 },
      ],
    }),
  ],
  globals: { theme: "light" },
}`,...E.parameters?.docs?.source},description:{story:`A pass is under way: part of the translations wait for a score, and the day it runs on has no point.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      ...voiceHubOverrides,
      ...complianceOverrides,
      getVoiceSummary: async () => summary,
      getVoiceTrends: async () => trends.slice(-1),
      getVoiceDrift: async () => ({
        drifted: false,
        recent_avg: 82,
        baseline_avg: 82,
        drop: 0,
        recent_days: 7,
        recent_count: 1240,
      }),
    }),
  ],
  globals: { theme: "light" },
}`,...D.parameters?.docs?.source},description:{story:`The first day of a trend is one dot.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      ...voiceHubOverrides,
      ...complianceOverrides,
      getVoiceSummary: async () => ({
        stream: "main",
        overall: null,
        texts: 0,
        waiting: 0,
        languages: [],
      }),
      getVoiceTrends: async () => [],
    }),
  ],
  globals: { theme: "light" },
}`,...O.parameters?.docs?.source},description:{story:`No voice applies to the project: no score, and nothing drawn as 0.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  decorators: [empty],
  globals: { theme: "light" },
}`,...k.parameters?.docs?.source},description:{story:`A workspace with nothing in it yet.`,...k.parameters?.docs?.description}}}})))()}j();export{C as Default,w as DefaultDark,k as Empty,D as FirstDay,T as LongContent,O as NoScores,E as ScoresUnderWay,A as __namedExportsOrder,S as default};