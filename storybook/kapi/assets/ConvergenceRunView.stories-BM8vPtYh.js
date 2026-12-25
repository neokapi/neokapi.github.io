import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Sd as t}from"./iframe-BXZsawZb.js";import{n,t as r}from"./ConvergenceRunView-B3ZSt5vX.js";var i,a,o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i=t(),a={title:`Status/ConvergenceRunView`,component:r,parameters:{layout:`padded`},decorators:[e=>i.jsx(`div`,{style:{maxWidth:720},children:i.jsx(e,{})})]},o=(e,t,[n,r,i,a,o])=>({locale:e,state:t,units:n,done:r,viaAI:i,viaMemory:a,viaDraft:o}),s={passes:[{pass:1,maxPasses:6,rows:[o(`de-DE`,`done`,[42,42,12,30,0]),o(`ja-JP`,`running`,[42,18,12,6,0]),o(`nb-NO`,`queued`,[0,0,0,0,0])]}]},c={passes:[{pass:1,maxPasses:6,failing:{"ja-JP":5},rows:[o(`de-DE`,`done`,[42,42,7,30,5]),o(`ja-JP`,`done`,[42,38,30,8,0])]},{pass:2,maxPasses:6,failing:{"ja-JP":2},rows:[o(`ja-JP`,`done`,[42,42,4,0,38])]}]},l={args:{model:s,running:!0}},u={args:{model:c,result:{converged:!1,passes:2,parked_scopes:[{locale:`ja-JP`,collection:`docs`},{locale:`ja-JP`,collection:`marketing`}]},onOpenReview:e=>console.log(`open review`,e)}},d={args:{model:c,result:{converged:!0,passes:2,materialized_files:6}}},f={args:{model:c,result:{converged:!0,passes:2,run:{id:`run-8f2a1c0e`,state:`converged`,passes:2},watch:{complete:!0,reason:`done`},unwritten:[{file:`site/locales/fr.json`,block:`footer.legal`,language:`fr-FR`,reason:`unsupported: site/locales/en.json marks block footer.legal as content an edit does not change, such as code`},{file:`docs/ja/guide.md`,block:`intro`,language:`ja-JP`,reason:`writing docs/ja/guide.md in the markdown format leaves it as it was`}]}}},p={args:{model:c,result:{converged:!1,passes:0,run:{id:`run-8f2a1c0e`,state:`running`,passes:0,stage:`settle_source`},watch:{complete:!1,reason:`timeout`,stage:`settle_source`}}}},m={args:{model:{...c,done:!0,materializedFiles:3,logs:[`Extracted 128 blocks from 4 files`,`Transport: streamed 2 passes`]},link:({locale:e},t)=>i.jsx(`a`,{href:`#failing-${e}`,...t})}},h=[`Running`,`WaitingForReview`,`Converged`,`UnwrittenTranslations`,`WatchEndedEarly`,`WithLogs`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { model: runningModel, running: true },
}`,...l.parameters?.docs?.source},description:{story:`A run that is still working.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    model: settledModel,
    result: {
      converged: false,
      passes: 2,
      parked_scopes: [
        { locale: "ja-JP", collection: "docs" },
        { locale: "ja-JP", collection: "marketing" },
      ],
    },
    onOpenReview: (scope) => console.log("open review", scope),
  },
}`,...u.parameters?.docs?.source},description:{story:`An outcome waiting for review, with deep-link chips (kapi-desktop's structured result).`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    model: settledModel,
    result: { converged: true, passes: 2, materialized_files: 6 },
  },
}`,...d.parameters?.docs?.source},description:{story:`A converged outcome with materialized-file count.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    model: settledModel,
    result: {
      converged: true,
      passes: 2,
      run: { id: "run-8f2a1c0e", state: "converged", passes: 2 },
      watch: { complete: true, reason: "done" },
      unwritten: [
        {
          file: "site/locales/fr.json",
          block: "footer.legal",
          language: "fr-FR",
          reason:
            "unsupported: site/locales/en.json marks block footer.legal as content an edit does not change, such as code",
        },
        {
          file: "docs/ja/guide.md",
          block: "intro",
          language: "ja-JP",
          reason: "writing docs/ja/guide.md in the markdown format leaves it as it was",
        },
      ],
    },
  },
}`,...f.parameters?.docs?.source},description:{story:`A server run whose pull could not write two translations. Every other one was written.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    model: settledModel,
    result: {
      converged: false,
      passes: 0,
      run: { id: "run-8f2a1c0e", state: "running", passes: 0, stage: "settle_source" },
      watch: { complete: false, reason: "timeout", stage: "settle_source" },
    },
  },
}`,...p.parameters?.docs?.source},description:{story:`A server run that was still settling its source when the watch on it ended.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    model: {
      ...settledModel,
      done: true,
      materializedFiles: 3,
      logs: ["Extracted 128 blocks from 4 files", "Transport: streamed 2 passes"],
    },
    link: ({ locale }, props) => <a href={\`#failing-\${locale}\`} {...props} />,
  },
}`,...m.parameters?.docs?.source},description:{story:`A run on the server, with a link to the texts that fail a check, and a log.`,...m.parameters?.docs?.description}}}})))()}g();export{d as Converged,l as Running,f as UnwrittenTranslations,u as WaitingForReview,p as WatchEndedEarly,m as WithLogs,h as __namedExportsOrder,a as default};