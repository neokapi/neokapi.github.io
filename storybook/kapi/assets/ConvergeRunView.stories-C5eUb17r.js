import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{xd as t}from"./iframe-DFwQdu3E.js";import{n,t as r}from"./ConvergenceRunView-BkIg95PD.js";function i(e){return{locale:e,units:0,done:0,viaMemory:0,viaAI:0,viaDraft:0,state:`queued`}}function a(e){return e.units>0&&e.done>=e.units?`done`:e.done>0||e.units>0?`running`:`queued`}function o(e,t){let n=e.rows.find(e=>e.locale===t);return n||(n=i(t),e.rows.push(n)),n}function s(e,t){let n=()=>{if(t.pass!=null){let n=e.passes.find(e=>e.pass===t.pass);if(n)return n}return e.passes.length>0?e.passes[e.passes.length-1]:null};switch(t.type){case`pass_start`:e.passes.push({pass:t.pass??e.passes.length+1,maxPasses:t.max_passes??0,rows:(t.pending??[]).map(i)}),(t.extracted_files||t.extracted_blocks)&&e.logs?.push(`Extracted ${t.extracted_blocks??0} blocks from ${t.extracted_files??0} files`);break;case`locale_start`:{let e=n();if(e&&t.locale){let n=o(e,t.locale);t.units!=null&&(n.units=t.units),n.state=a(n)}break}case`unit_progress`:{let e=n();if(e&&t.locale){let n=o(e,t.locale);n.done=t.done??0,n.viaMemory=t.via_memory??0,n.viaAI=t.via_ai??0,n.viaDraft=t.via_drafts??0,n.state=a(n)}break}case`locale_done`:{let e=n();if(e&&t.locale){let n=o(e,t.locale);t.units!=null&&(n.units=t.units),n.done=t.done??n.done,n.viaMemory=t.via_memory??n.viaMemory,n.viaAI=t.via_ai??n.viaAI,n.viaDraft=t.via_drafts??n.viaDraft,n.state=`done`}break}case`pass_done`:{let e=n();e&&(e.failingChecks=t.failing_checks??0,e.failing=t.failing_by_locale??{});break}case`materialized`:e.materializedFiles=t.files;break;case`log`:t.message&&e.logs?.push(t.message);break;case`done`:e.done=!0}return e}function c(e){let t={passes:[],logs:[],done:!1};for(let n of e)s(t,n);return t}function l(){return(l=e((()=>{n()})))()}function u(){return(u=e((()=>{l()})))()}function d({events:e,running:t,canceled:n,onOpenReview:i,onOpenChecks:a}){let o=function(e){return c(e.filter(e=>e.type===`converge_event`&&e.converge_event).map(e=>e.converge_event))}(e),s=e.find(e=>e.type===`complete`&&e.converge_result)?.converge_result;return f.jsx(r,{model:o,running:t,canceled:n,onOpenReview:i,link:a&&((e,t)=>f.jsx(`button`,{type:`button`,onClick:a,...t})),result:s?{converged:s.converged,passes:s.passes,locales:s.locales?.map(e=>({locale:e.locale,ship_state:e.ship_state,gated:e.gated})),parked_scopes:s.parked_scopes,materialized_files:s.materialized_files,blocked_on_source:s.blocked_on_source,translate_after:s.translate_after,stall_reason:s.stall_reason,run:s.run,watch:s.watch,unwritten:s.unwritten,pull_skipped:s.pull_skipped}:void 0})}var f;function p(){return(p=e((()=>{l(),u(),f=t()})))()}function m(e){return{type:`converge_event`,flow_id:`up`,converge_event:e}}var h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{p(),h={title:`Project/ConvergeRunView`,component:d,parameters:{layout:`padded`}},g=[{type:`state`,flow_id:`up`,message:`running`},m({type:`pass_start`,pass:1,max_passes:6,pending:[`de-DE`,`ja-JP`,`nb-NO`]}),m({type:`locale_start`,pass:1,locale:`de-DE`,units:42}),m({type:`locale_done`,pass:1,locale:`de-DE`,units:42,done:42,via_memory:30,via_ai:12}),m({type:`locale_start`,pass:1,locale:`ja-JP`,units:42}),m({type:`unit_progress`,pass:1,locale:`ja-JP`,done:18,via_memory:6,via_ai:12})],_=[{type:`state`,flow_id:`up`,message:`running`},m({type:`pass_start`,pass:1,max_passes:6,pending:[`de-DE`,`ja-JP`]}),m({type:`locale_done`,pass:1,locale:`de-DE`,units:42,done:42,via_memory:30,via_ai:12}),m({type:`locale_done`,pass:1,locale:`ja-JP`,units:42,done:40,via_memory:8,via_ai:32}),m({type:`pass_done`,pass:1,produced:178,produced_delta:178,failing_checks:2,failing_by_locale:{"ja-JP":2},pending:[`ja-JP`]}),m({type:`pass_start`,pass:2,max_passes:6,pending:[`ja-JP`]}),m({type:`locale_start`,pass:2,locale:`ja-JP`,units:42}),m({type:`unit_progress`,pass:2,locale:`ja-JP`,done:27,via_memory:4,via_ai:1,via_drafts:22})],v={args:{events:g,running:!0}},y={args:{events:_,running:!0}},b={args:{events:[..._,m({type:`locale_done`,pass:2,locale:`ja-JP`,units:42,done:42,via_memory:8,via_ai:4,via_drafts:30}),m({type:`pass_done`,pass:2,produced:205,produced_delta:27,failing_checks:0,pending:[]}),m({type:`materialized`,files:18}),m({type:`done`,state:`converged`}),{type:`complete`,flow_id:`up`,converge_result:{flow:`up`,passes:2,converged:!0,locales:[{locale:`nb-NO`,shippable:!0},{locale:`de-DE`,shippable:!0},{locale:`ja-JP`,shippable:!0}],materialized_files:18}}]}},x={args:{events:[..._,m({type:`locale_done`,pass:2,locale:`ja-JP`,units:42,done:40,via_memory:8,via_ai:2,via_drafts:30}),m({type:`pass_done`,pass:2,produced:200,produced_delta:22,failing_checks:2,failing_by_locale:{"ja-JP":2},pending:[`ja-JP`]}),m({type:`done`,state:`parked`}),{type:`complete`,flow_id:`up`,converge_result:{flow:`up`,passes:5,converged:!1,locales:[{locale:`nb-NO`,shippable:!0},{locale:`ja-JP`,shippable:!1,parked:!0,failing_checks:2}],parked_scopes:[{locale:`ja-JP`,collection:`docs`},{locale:`ja-JP`,collection:`ui-strings`}]}}],onOpenReview:()=>{},onOpenChecks:()=>{}}},S=[`Running`,`RunningSecondPass`,`Converged`,`WaitingForReview`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { events: RUNNING_PASS, running: true },
}`,...v.parameters?.docs?.source},description:{story:`Mid-run: a live pass with per-locale progress bars streaming in.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { events: TWO_PASSES, running: true },
}`,...y.parameters?.docs?.source},description:{story:`Mid-run, second pass: the first pass settled, the loop converges the rest.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    events: [
      ...TWO_PASSES,
      ce({
        type: "locale_done",
        pass: 2,
        locale: "ja-JP",
        units: 42,
        done: 42,
        via_memory: 8,
        via_ai: 4,
        via_drafts: 30,
      }),
      ce({
        type: "pass_done",
        pass: 2,
        produced: 205,
        produced_delta: 27,
        failing_checks: 0,
        pending: [],
      }),
      ce({ type: "materialized", files: 18 }),
      ce({ type: "done", state: "converged" }),
      {
        type: "complete",
        flow_id: "up",
        converge_result: {
          flow: "up",
          passes: 2,
          converged: true,
          locales: [
            { locale: "nb-NO", shippable: true },
            { locale: "de-DE", shippable: true },
            { locale: "ja-JP", shippable: true },
          ],
          materialized_files: 18,
        },
      },
    ],
  },
}`,...b.parameters?.docs?.source},description:{story:`Converged: every gated scope shipped; files materialized from the store.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    events: [
      ...TWO_PASSES,
      ce({
        type: "locale_done",
        pass: 2,
        locale: "ja-JP",
        units: 42,
        done: 40,
        via_memory: 8,
        via_ai: 2,
        via_drafts: 30,
      }),
      ce({
        type: "pass_done",
        pass: 2,
        produced: 200,
        produced_delta: 22,
        failing_checks: 2,
        failing_by_locale: { "ja-JP": 2 },
        pending: ["ja-JP"],
      }),
      ce({ type: "done", state: "parked" }),
      {
        type: "complete",
        flow_id: "up",
        converge_result: {
          flow: "up",
          passes: 5,
          converged: false,
          locales: [
            { locale: "nb-NO", shippable: true },
            { locale: "ja-JP", shippable: false, parked: true, failing_checks: 2 },
          ],
          parked_scopes: [
            { locale: "ja-JP", collection: "docs" },
            { locale: "ja-JP", collection: "ui-strings" },
          ],
        },
      },
    ],
    onOpenReview: () => {},
    onOpenChecks: () => {},
  },
}`,...x.parameters?.docs?.source},description:{story:`Waiting for review: the loop stalled short of the gate, and each
 (collection, locale) scope waiting for review deep-links into the Review page.`,...x.parameters?.docs?.description}}}})))()}C();export{b as Converged,v as Running,y as RunningSecondPass,x as WaitingForReview,S as __namedExportsOrder,h as default};