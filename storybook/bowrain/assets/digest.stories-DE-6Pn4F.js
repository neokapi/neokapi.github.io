import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-D_lY8FQD.js";import{t as n}from"./jsx-runtime-tLXMZmm6.js";import{n as r,r as i,t as a}from"./runtime-CH0o3C3x.js";import{A as o,C as s,D as c,E as l,M as u,N as d,O as f,P as ee,S as te,T as ne,_ as re,b as p,c as m,d as h,f as g,h as _,j as v,k as y,l as b,m as x,n as S,r as C,t as w,u as T,w as E,x as D,y as O}from"./storybook-decorator-BReFDJp8.js";import{i as k,n as ie,r as ae,t as oe}from"./dist-CVbRPBrq.js";var A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{i(),ee(),k(),u(),o(),f(),ie(),l(),E(),te(),p(),t(),g(),A=n(),j=({frequency:e,totalUpdates:t,groups:n,settingsURL:i,dashboardURL:o})=>{let l=e===`weekly`?`Weekly Summary`:`Daily Digest`;return A.jsxs(ne,{lang:`en`,dir:`ltr`,children:[A.jsx(y,{}),A.jsx(s,{children:r(`ifwSWyxaFCW`,`{title} · {totalUpdates} updates`,{},{title:l,totalUpdates:t})}),A.jsx(d,{style:_,children:A.jsxs(v,{style:M,children:[A.jsxs(D,{style:T,children:[A.jsx(O,{style:x,children:a(`iNTJXFZObfa`,`Bowrain`)}),A.jsx(O,{style:re,children:a(`KX3CdMhGcq`,`Your content, in context.`)})]}),A.jsxs(D,{style:N,children:[A.jsx(c,{as:`h1`,style:P,children:l}),A.jsx(O,{style:F,children:r(`gCuoU3epOe8`,`{totalUpdates} new updates`,{},{totalUpdates:t})})]}),A.jsxs(D,{style:I,children:[n.map(e=>A.jsxs(D,{style:L,children:[A.jsx(O,{style:R,children:r(`kjYDnq15N75`,`{group.label} ({group.items.length})`,{},{"group.label":e.label,"group.items.length":e.items.length})}),e.items.map((e,t)=>A.jsxs(D,{style:e.priority===`high`?{...z,...B}:z,children:[A.jsx(O,{style:V,children:e.title}),A.jsx(O,{style:H,children:e.body})]},t))]},e.category)),A.jsx(oe,{style:h}),A.jsx(D,{style:U,children:A.jsx(ae,{href:o,style:C,children:a(`2n24S8XNmDH`,`Open Bowrain`)})})]}),A.jsxs(D,{style:m,children:[A.jsx(O,{style:b,children:r(`7JPXO2Vl2lu`,`You can change your digest frequency in {=m0} notification settings {/=m0} .`,{"=m0":A.jsx(`a`,{href:i,style:W,children:`notification settings`})})}),A.jsx(O,{style:b,children:a(`8GcVKMXn3T`,`© Bowrain. All rights reserved.`)})]})]})})]})},M={maxWidth:`600px`,margin:`40px auto`,padding:`0`},N={backgroundColor:`#1e293b`,padding:`20px 32px`},P={color:`#f8fafc`,fontSize:`20px`,fontWeight:`600`,margin:`0`},F={color:`#94a3b8`,fontSize:`14px`,margin:`4px 0 0`},I={backgroundColor:`#ffffff`,padding:`24px 32px 32px`},L={marginBottom:`20px`},R={fontSize:`13px`,fontWeight:`600`,color:`#64748b`,textTransform:`uppercase`,letterSpacing:`0.05em`,margin:`0 0 12px`,paddingBottom:`8px`,borderBottom:`1px solid #f1f5f9`},z={marginBottom:`12px`},B={borderLeft:`3px solid #ef4444`,paddingLeft:`12px`},V={margin:`0`,fontSize:`14px`,fontWeight:`500`,color:`#0f172a`},H={margin:`2px 0 0`,fontSize:`13px`,color:`#64748b`},U={textAlign:`center`,margin:`0`},W={color:`#2563eb`,textDecoration:`underline`}})))()}var K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{G(),S(),K=n(),q={title:`Emails/Digest`,component:j,tags:[`autodocs`],parameters:{layout:`padded`},decorators:[(e,{args:t})=>K.jsx(w,{children:K.jsx(j,{...t})})]},J={args:{frequency:`daily`,totalUpdates:`7`,dashboardURL:`https://app.bowrain.com/ws/acme/notifications`,settingsURL:`https://app.bowrain.com/ws/acme/settings/notifications`,groups:[{category:`task`,label:`Tasks`,items:[{title:`New task assigned: Review French translations`,body:`Alice assigned you to review 24 blocks in fr-FR for the Mobile App project.`},{title:`Task completed: Translate homepage`,body:`Bob completed translating homepage content to de-DE.`}]},{category:`quality`,label:`Quality`,items:[{title:`Quality gate failed: Terminology check`,body:`3 terminology violations found in fr-FR for the Website project.`,priority:`high`}]},{category:`project`,label:`Project`,items:[{title:`Stream merged: feature/onboarding`,body:`The feature/onboarding stream was merged into main.`},{title:`New content available`,body:`12 new blocks pushed to the Mobile App project for translation.`}]},{category:`mention`,label:`Mentions`,items:[{title:`Alice mentioned you`,body:`"@charlie can you review the updated glossary terms?"`}]},{category:`automation`,label:`Automation`,items:[{title:`Flow failed: Draft translations (ja-JP)`,body:`The drafts for ja-JP in the Website project failed.`,priority:`high`}]}]}},Y={args:{frequency:`weekly`,totalUpdates:`23`,dashboardURL:`https://app.bowrain.com/ws/acme/notifications`,settingsURL:`https://app.bowrain.com/ws/acme/settings/notifications`,groups:[{category:`project`,label:`Project`,items:[{title:`Version v2.1 ready`,body:`All locales passed quality gates. Version v2.1 is ready for release.`},{title:`Stream merged: feature/payments`,body:`The feature/payments stream was merged into main.`},{title:`Progress milestone: fr-FR reached 100%`,body:`French translations are now complete for the Mobile App project.`},{title:`Progress milestone: ja-JP reached 75%`,body:`Japanese translations reached 75% completion for the Website project.`},{title:`New content available`,body:`48 new blocks pushed across 3 projects this week.`}]},{category:`task`,label:`Tasks`,items:[{title:`Review the German translations`,body:`8 blocks of the settings page wait for a review.`,priority:`high`},{title:`5 tasks completed this week`,body:`Translation and review tasks completed across Mobile App and Website.`},{title:`2 new tasks assigned`,body:`Review Korean translations, Translate checkout flow to pt-BR.`}]},{category:`quality`,label:`Quality`,items:[{title:`Quality gate resolved: Terminology check (fr-FR)`,body:`All terminology violations have been fixed.`},{title:`Quality gate failed: Length check (de-DE)`,body:`12 blocks exceed maximum length in de-DE for the Mobile App project.`,priority:`high`}]},{category:`mention`,label:`Mentions`,items:[{title:`Alice mentioned you (3 times)`,body:`Latest: "@charlie the Korean reviewer feedback is in"`},{title:`Bob mentioned you`,body:`"@charlie can you check the German plurals?"`}]},{category:`automation`,label:`Automation`,items:[{title:`6 automation runs completed`,body:`The drafts and the quality checks are done.`},{title:`Flow failed: Quality check (ko-KR)`,body:`The quality check flow timed out for ko-KR. Manual retry needed.`,priority:`high`}]},{category:`system`,label:`System`,items:[{title:`New team member joined`,body:`Diana joined the workspace as a Translator.`}]}]}},X={args:{frequency:`daily`,totalUpdates:`1`,dashboardURL:`https://app.bowrain.com/ws/startup/notifications`,settingsURL:`https://app.bowrain.com/ws/startup/settings/notifications`,groups:[{category:`task`,label:`Tasks`,items:[{title:`New content available for translation`,body:`3 new blocks added to the Landing Page project.`}]}]}},Z={args:{frequency:`daily`,totalUpdates:`3`,dashboardURL:`https://app.bowrain.com/ws/acme/notifications`,settingsURL:`https://app.bowrain.com/ws/acme/settings/notifications`,groups:[{category:`quality`,label:`Quality`,items:[{title:`Quality gate failed: Spelling check (es-ES)`,body:`18 spelling errors detected in the latest push.`,priority:`high`}]},{category:`task`,label:`Tasks`,items:[{title:`Review the Japanese translations`,body:`42 blocks of the mobile app wait for a review.`,priority:`high`}]},{category:`automation`,label:`Automation`,items:[{title:`Flow failed: Sync connector (GitHub)`,body:`GitHub connector sync failed. Authentication token may have expired.`,priority:`high`}]}]}},Q=[`DailyDigest`,`WeeklySummary`,`MinimalDaily`,`HighPriorityOnly`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    frequency: "daily",
    totalUpdates: "7",
    dashboardURL: "https://app.bowrain.com/ws/acme/notifications",
    settingsURL: "https://app.bowrain.com/ws/acme/settings/notifications",
    groups: [
      {
        category: "task",
        label: "Tasks",
        items: [
          {
            title: "New task assigned: Review French translations",
            body: "Alice assigned you to review 24 blocks in fr-FR for the Mobile App project.",
          },
          {
            title: "Task completed: Translate homepage",
            body: "Bob completed translating homepage content to de-DE.",
          },
        ],
      },
      {
        category: "quality",
        label: "Quality",
        items: [
          {
            title: "Quality gate failed: Terminology check",
            body: "3 terminology violations found in fr-FR for the Website project.",
            priority: "high",
          },
        ],
      },
      {
        category: "project",
        label: "Project",
        items: [
          {
            title: "Stream merged: feature/onboarding",
            body: "The feature/onboarding stream was merged into main.",
          },
          {
            title: "New content available",
            body: "12 new blocks pushed to the Mobile App project for translation.",
          },
        ],
      },
      {
        category: "mention",
        label: "Mentions",
        items: [
          {
            title: "Alice mentioned you",
            body: '"@charlie can you review the updated glossary terms?"',
          },
        ],
      },
      {
        category: "automation",
        label: "Automation",
        items: [
          {
            title: "Flow failed: Draft translations (ja-JP)",
            body: "The drafts for ja-JP in the Website project failed.",
            priority: "high",
          },
        ],
      },
    ],
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    frequency: "weekly",
    totalUpdates: "23",
    dashboardURL: "https://app.bowrain.com/ws/acme/notifications",
    settingsURL: "https://app.bowrain.com/ws/acme/settings/notifications",
    groups: [
      {
        category: "project",
        label: "Project",
        items: [
          {
            title: "Version v2.1 ready",
            body: "All locales passed quality gates. Version v2.1 is ready for release.",
          },
          {
            title: "Stream merged: feature/payments",
            body: "The feature/payments stream was merged into main.",
          },
          {
            title: "Progress milestone: fr-FR reached 100%",
            body: "French translations are now complete for the Mobile App project.",
          },
          {
            title: "Progress milestone: ja-JP reached 75%",
            body: "Japanese translations reached 75% completion for the Website project.",
          },
          {
            title: "New content available",
            body: "48 new blocks pushed across 3 projects this week.",
          },
        ],
      },
      {
        category: "task",
        label: "Tasks",
        items: [
          {
            title: "Review the German translations",
            body: "8 blocks of the settings page wait for a review.",
            priority: "high",
          },
          {
            title: "5 tasks completed this week",
            body: "Translation and review tasks completed across Mobile App and Website.",
          },
          {
            title: "2 new tasks assigned",
            body: "Review Korean translations, Translate checkout flow to pt-BR.",
          },
        ],
      },
      {
        category: "quality",
        label: "Quality",
        items: [
          {
            title: "Quality gate resolved: Terminology check (fr-FR)",
            body: "All terminology violations have been fixed.",
          },
          {
            title: "Quality gate failed: Length check (de-DE)",
            body: "12 blocks exceed maximum length in de-DE for the Mobile App project.",
            priority: "high",
          },
        ],
      },
      {
        category: "mention",
        label: "Mentions",
        items: [
          {
            title: "Alice mentioned you (3 times)",
            body: 'Latest: "@charlie the Korean reviewer feedback is in"',
          },
          {
            title: "Bob mentioned you",
            body: '"@charlie can you check the German plurals?"',
          },
        ],
      },
      {
        category: "automation",
        label: "Automation",
        items: [
          {
            title: "6 automation runs completed",
            body: "The drafts and the quality checks are done.",
          },
          {
            title: "Flow failed: Quality check (ko-KR)",
            body: "The quality check flow timed out for ko-KR. Manual retry needed.",
            priority: "high",
          },
        ],
      },
      {
        category: "system",
        label: "System",
        items: [
          {
            title: "New team member joined",
            body: "Diana joined the workspace as a Translator.",
          },
        ],
      },
    ],
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    frequency: "daily",
    totalUpdates: "1",
    dashboardURL: "https://app.bowrain.com/ws/startup/notifications",
    settingsURL: "https://app.bowrain.com/ws/startup/settings/notifications",
    groups: [
      {
        category: "task",
        label: "Tasks",
        items: [
          {
            title: "New content available for translation",
            body: "3 new blocks added to the Landing Page project.",
          },
        ],
      },
    ],
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    frequency: "daily",
    totalUpdates: "3",
    dashboardURL: "https://app.bowrain.com/ws/acme/notifications",
    settingsURL: "https://app.bowrain.com/ws/acme/settings/notifications",
    groups: [
      {
        category: "quality",
        label: "Quality",
        items: [
          {
            title: "Quality gate failed: Spelling check (es-ES)",
            body: "18 spelling errors detected in the latest push.",
            priority: "high",
          },
        ],
      },
      {
        category: "task",
        label: "Tasks",
        items: [
          {
            title: "Review the Japanese translations",
            body: "42 blocks of the mobile app wait for a review.",
            priority: "high",
          },
        ],
      },
      {
        category: "automation",
        label: "Automation",
        items: [
          {
            title: "Flow failed: Sync connector (GitHub)",
            body: "GitHub connector sync failed. Authentication token may have expired.",
            priority: "high",
          },
        ],
      },
    ],
  },
}`,...Z.parameters?.docs?.source}}}})))()}$();export{J as DailyDigest,Z as HighPriorityOnly,X as MinimalDaily,Y as WeeklySummary,Q as __namedExportsOrder,q as default};