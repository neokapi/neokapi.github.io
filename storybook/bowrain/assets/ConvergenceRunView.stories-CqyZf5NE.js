import{n as e}from"./rolldown-runtime-2s6bX4vc.js";import{t}from"./jsx-runtime-BxfXuubT.js";import{n,t as r}from"./ConvergenceRunView-BbR5ek1H.js";var i,a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i=t(),a={title:`Status/ConvergenceRunView`,component:r,parameters:{layout:`padded`},decorators:[e=>(0,i.jsx)(`div`,{style:{maxWidth:720},children:(0,i.jsx)(e,{})})]},o={live:!0,passes:[{pass:1,maxPasses:6,settled:!1,rows:[{locale:`de-DE`,units:42,done:42,viaMemory:30,viaAI:12,state:`done`},{locale:`ja-JP`,units:42,done:18,viaMemory:6,viaAI:12,state:`running`},{locale:`nb-NO`,units:0,done:0,viaMemory:0,viaAI:0,state:`queued`}]}]},s={live:!0,passes:[{pass:1,maxPasses:6,settled:!0,produced:178,producedDelta:178,failingChecks:2,pending:[`ja-JP`],rows:[{locale:`de-DE`,units:42,done:42,viaMemory:30,viaAI:12,state:`done`},{locale:`ja-JP`,units:42,done:40,viaMemory:8,viaAI:32,state:`done`}]}]},c={args:{model:o,running:!0}},l={args:{model:s,result:{converged:!1,passes:2,parked_scopes:[{locale:`ja-JP`,collection:`docs`},{locale:`ja-JP`,collection:`marketing`}]},onOpenReview:e=>console.log(`open review`,e)}},u={args:{model:s,result:{converged:!0,passes:2,materialized_files:6}}},d={args:{model:s,result:{converged:!0,passes:2,run:{id:`run-8f2a1c0e`,state:`converged`,passes:2},watch:{complete:!0,reason:`done`},unwritten:[{file:`site/locales/fr.json`,block:`footer.legal`,language:`fr-FR`,reason:`unsupported: site/locales/en.json marks block footer.legal as content an edit does not change, such as code`},{file:`docs/ja/guide.md`,block:`intro`,language:`ja-JP`,reason:`writing docs/ja/guide.md in the markdown format leaves it as it was`}]}}},f={args:{model:s,result:{converged:!1,passes:0,run:{id:`run-8f2a1c0e`,state:`running`,passes:0,stage:`settle_source`},watch:{complete:!1,reason:`timeout`,stage:`settle_source`}}}},p={args:{run:{id:`run-8f2a1c0e`,trigger:`manual`,created_at:new Date().toISOString()},model:{...s,done:!0,finalState:`parked`,materializedFiles:3,logs:[`Extracted 128 blocks from 4 files`,`Transport: streamed 2 passes`],passes:s.passes.map(e=>({...e,rows:e.rows.map(e=>({...e,localeState:e.locale===`ja-JP`?`parked`:`shippable`}))}))}}},m=[`Running`,`WaitingForReview`,`Converged`,`UnwrittenTranslations`,`WatchEndedEarly`,`WithHeaderAndLogs`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    model: runningModel,
    running: true
  }
}`,...c.parameters?.docs?.source},description:{story:`kapi-desktop's Runner surface: live passes, no header.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    model: settledModel,
    result: {
      converged: false,
      passes: 2,
      parked_scopes: [{
        locale: "ja-JP",
        collection: "docs"
      }, {
        locale: "ja-JP",
        collection: "marketing"
      }]
    },
    onOpenReview: scope => console.log("open review", scope)
  }
}`,...l.parameters?.docs?.source},description:{story:`An outcome waiting for review, with deep-link chips (kapi-desktop's structured result).`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    model: settledModel,
    result: {
      converged: true,
      passes: 2,
      materialized_files: 6
    }
  }
}`,...u.parameters?.docs?.source},description:{story:`A converged outcome with materialized-file count.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    model: settledModel,
    result: {
      converged: true,
      passes: 2,
      run: {
        id: "run-8f2a1c0e",
        state: "converged",
        passes: 2
      },
      watch: {
        complete: true,
        reason: "done"
      },
      unwritten: [{
        file: "site/locales/fr.json",
        block: "footer.legal",
        language: "fr-FR",
        reason: "unsupported: site/locales/en.json marks block footer.legal as content an edit does not change, such as code"
      }, {
        file: "docs/ja/guide.md",
        block: "intro",
        language: "ja-JP",
        reason: "writing docs/ja/guide.md in the markdown format leaves it as it was"
      }]
    }
  }
}`,...d.parameters?.docs?.source},description:{story:`A server run whose pull could not write two translations. Every other one was written.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    model: settledModel,
    result: {
      converged: false,
      passes: 0,
      run: {
        id: "run-8f2a1c0e",
        state: "running",
        passes: 0,
        stage: "settle_source"
      },
      watch: {
        complete: false,
        reason: "timeout",
        stage: "settle_source"
      }
    }
  }
}`,...f.parameters?.docs?.source},description:{story:`A server run that was still settling its source when the watch on it ended.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    run: {
      id: "run-8f2a1c0e",
      trigger: "manual",
      created_at: new Date().toISOString()
    },
    model: {
      ...settledModel,
      done: true,
      finalState: "parked",
      materializedFiles: 3,
      logs: ["Extracted 128 blocks from 4 files", "Transport: streamed 2 passes"],
      passes: settledModel.passes.map(p => ({
        ...p,
        rows: p.rows.map(r => ({
          ...r,
          localeState: r.locale === "ja-JP" ? "parked" : "shippable"
        }))
      }))
    }
  }
}`,...p.parameters?.docs?.source},description:{story:`bowrain's Runs surface: a run header, ship badges, logs, and done footer.`,...p.parameters?.docs?.description}}}})))()}h();export{u as Converged,c as Running,d as UnwrittenTranslations,l as WaitingForReview,f as WatchEndedEarly,p as WithHeaderAndLogs,m as __namedExportsOrder,a as default};