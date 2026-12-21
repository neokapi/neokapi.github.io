import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-DuX8jhpC.js";import{n as r,t as i}from"./CreditLedger-BuAiz3TD.js";var a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),r(),t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Billing/CreditLedger`,component:i,tags:[`autodocs`]},s=Date.now(),c=36e5,l=[{id:`1`,amount:5e5,balanceAfter:5e5,operation:`plan_reset`,createdAt:new Date(s-48*c).toISOString()},{id:`2`,amount:-12400,balanceAfter:487600,operation:`ai_translation`,referenceId:`job-abc12345`,createdAt:new Date(s-36*c).toISOString()},{id:`3`,amount:-3200,balanceAfter:484400,operation:`bravo_message`,referenceId:`conv-def67890`,createdAt:new Date(s-24*c).toISOString()},{id:`4`,amount:-800,balanceAfter:483600,operation:`bravo_container`,referenceId:`conv-def67890`,createdAt:new Date(s-23*c).toISOString()},{id:`5`,amount:-5100,balanceAfter:478500,operation:`ai_quality_check`,referenceId:`chk-ghi11223`,createdAt:new Date(s-12*c).toISOString()},{id:`6`,amount:2e5,balanceAfter:678500,operation:`purchase`,referenceId:`pi-jkl44556`,createdAt:new Date(s-6*c).toISOString()},{id:`7`,amount:5e4,balanceAfter:728500,operation:`grant`,createdAt:new Date(s-2*c).toISOString()},{id:`8`,amount:-18300,balanceAfter:710200,operation:`ai_translation`,referenceId:`job-mno77889`,createdAt:new Date(s-+c).toISOString()},{id:`9`,amount:-9600,balanceAfter:700600,operation:`ai_flow_run`,referenceId:`proj-a1:run-pqr99001`,createdAt:new Date(s-18e5).toISOString()},{id:`10`,amount:-4200,balanceAfter:696400,operation:`ai_extraction`,referenceId:`proj-a1:extract-stu11223`,createdAt:new Date(s-12e5).toISOString()}],u=[`plan_reset`,`ai_translation`,`bravo_message`,`bravo_container`,`ai_quality_check`,`ai_flow_run`,`ai_extraction`,`purchase`,`grant`],d={args:{entries:l,operations:u,operation:`all`,onOperationChange:a(),total:l.length}},f={args:{entries:[],operations:[],total:0}},p={args:{entries:l.filter(e=>e.operation===`ai_translation`),operations:u,operation:`ai_translation`,onOperationChange:a(),total:2}},m={args:{entries:l.slice(0,4),operations:u,operation:`all`,onOperationChange:a(),total:128,limit:4,offset:4,onOffsetChange:a()}},h=[`Default`,`Empty`,`FilteredToOneOperation`,`Paged`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    entries: sampleEntries,
    operations: windowOperations,
    operation: "all",
    onOperationChange: fn(),
    total: sampleEntries.length,
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    entries: [],
    operations: [],
    total: 0,
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    entries: sampleEntries.filter((e) => e.operation === "ai_translation"),
    operations: windowOperations,
    operation: "ai_translation",
    onOperationChange: fn(),
    total: 2,
  },
}`,...p.parameters?.docs?.source},description:{story:`One operation chosen: the server returns its rows, and the window's chips stay.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    entries: sampleEntries.slice(0, 4),
    operations: windowOperations,
    operation: "all",
    onOperationChange: fn(),
    total: 128,
    limit: 4,
    offset: 4,
    onOffsetChange: fn(),
  },
}`,...m.parameters?.docs?.source},description:{story:`A window larger than one page — the pager counts the server's total.`,...m.parameters?.docs?.description}}}})))()}g();export{d as Default,f as Empty,p as FilteredToOneOperation,m as Paged,h as __namedExportsOrder,o as default};