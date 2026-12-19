import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./react-CmFeEs_D.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{r as a,t as o}from"./runtime-CajTBCH7.js";import{n as s,t as c}from"./FlowEditor-DFf9ythr.js";import{n as l,t as u}from"./tools-metadata-BF3B8l7A.js";import{i as d,n as f,t as p}from"./fixtures-BoRJq9wg.js";function m(e){return b[e]||null}function h(e){return x[e]||null}var g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{n(),a(),g=r(),s(),u(),p(),_=i(),t(),{fn:v}=__STORYBOOK_MODULE_TEST__,y=l,b={"pseudo-translate":{title:`Pseudo Translate`,type:`object`,toolMeta:{id:`pseudo-translate`,category:`transform`},"ui:groups":[{id:`output`,label:`Output Format`,fields:[`prefix`,`suffix`,`expansion_percent`]}],properties:{prefix:{type:`string`,default:`[`,description:`Prefix added to translations`},suffix:{type:`string`,default:`]`,description:`Suffix added to translations`},expansion_percent:{type:`integer`,default:30,minimum:0,maximum:200,description:`Expand text length %`},applyAccents:{type:`boolean`,default:!0,description:`Apply diacritical marks to characters`},padWithX:{type:`boolean`,default:!1,description:`Pad expansion with 'x' characters`}}},qa:{title:`Quality Check`,type:`object`,toolMeta:{id:`qa`,category:`validate`},"ui:groups":[{id:`checks`,label:`Enabled Checks`,fields:[`check_leading_whitespace`,`check_trailing_whitespace`,`check_double_spaces`,`checkMissingTranslation`]},{id:`codes`,label:`Code Checks`,fields:[`checkInlineCodes`,`check_patterns`]}],properties:{check_leading_whitespace:{type:`boolean`,default:!0,description:`Check for leading whitespace mismatches`},check_trailing_whitespace:{type:`boolean`,default:!0,description:`Check trailing whitespace`},check_double_spaces:{type:`boolean`,default:!0,description:`Flag double spaces in target`},checkMissingTranslation:{type:`boolean`,default:!0,description:`Flag empty translations`},checkInlineCodes:{type:`boolean`,default:!0,description:`Verify inline codes are preserved`},check_patterns:{type:`boolean`,default:!1,description:`Check for pattern mismatches`},severityLevel:{type:`string`,default:`warning`,enum:[`error`,`warning`,`info`],description:`Default severity`}}},"search-replace":{title:`Search and Replace`,type:`object`,toolMeta:{id:`search-replace`,category:`transform`},properties:{search:{type:`string`,description:`Search pattern`},replace:{type:`string`,description:`Replacement text`},regex:{type:`boolean`,default:!1,description:`Use regular expressions`},target:{type:`boolean`,default:!0,description:`Apply to target text`},source:{type:`boolean`,default:!1,description:`Apply to source text`},dot_all:{type:`boolean`,default:!1,description:`Dot matches newlines`}}}},x={"pseudo-translate":{displayName:`Pseudo Translation`,overview:`Generates pseudo-translations by applying diacritical marks, padding, and brackets to source text. Useful for testing UI layout, detecting hardcoded strings, and verifying internationalization readiness without real translations.`,parameters:{prefix:{description:`Character(s) prepended to each translated string. Helps identify translated vs untranslated strings in the UI.`},suffix:{description:`Character(s) appended to each translated string.`},expansion_percent:{description:`Percentage to expand text length to simulate longer translations (e.g. German is ~30% longer than English).`,notes:[`Set to 0 to disable expansion. Values above 100% double the original length.`]},applyAccents:{description:`Replace ASCII characters with visually similar accented characters (e.g. a→á, e→é) to test rendering.`}},limitations:[`Does not handle right-to-left scripts.`,`Inline codes are preserved but not expanded.`],examples:[{title:`Basic pseudo`,description:`Default settings`,input:`Hello World`,output:`[Ĥéĺĺö Ŵöŕĺð]`}]},qa:{displayName:`Quality Check`,overview:`Runs rule-based checks over translations. Detects whitespace mismatches, missing translations, broken inline codes, and pattern inconsistencies between source and target.`,parameters:{check_leading_whitespace:{description:`Verify that leading whitespace in target matches source.`},checkInlineCodes:{description:`Verify all inline codes from source are preserved in target translation.`,notes:[`Inline codes include format specifiers ({0}), HTML tags, and printf patterns.`]},severityLevel:{description:`Default severity for issues found. Can be error, warning, or info.`}},processingNotes:[`Checks run independently — disabling one does not affect others.`,`Results are attached as annotations to each block.`]},"search-replace":{displayName:`Search and Replace`,overview:`Performs search and replace operations on source or target text. Supports both literal string matching and Java regular expressions.`,parameters:{search:{description:`The text or regex pattern to search for.`},replace:{description:`The replacement text. Supports $1, $2 backreferences when regex is enabled.`},regex:{description:`When enabled, the search pattern is treated as a Java regular expression.`,notes:[`Use \\\\n for newline, \\\\t for tab in regex mode.`]}},wikiUrl:`https://okapiframework.org/wiki/index.php/Search_and_Replace_Step`}},S={title:`Flow Editor/FlowEditor`,component:c,tags:[`autodocs`],args:{onChange:v(),run:{onRun:v()},onGetSchema:m,onGetDoc:h},parameters:{layout:`fullscreen`},decorators:[e=>(0,_.jsx)(`div`,{style:{height:700},children:(0,_.jsx)(e,{})})]},C={args:{flow:{steps:[{tool:`translate`}]},tools:y}},w={name:`Binding: Interchange → Files`,args:{flow:{steps:[{tool:`translate`},{tool:`qa`}],source:`xliff`},tools:y}},T={name:`Binding: Store → Store`,args:{flow:{steps:[{tool:`translate`}],source:`store`,sink:`store`},tools:y}},E={name:`Binding: Files → None (annotate in place)`,args:{flow:{steps:[{tool:`qa`}],sink:`none`},tools:y}},D={args:{flow:{steps:[{tool:`translate`},{tool:`qa`}]},tools:y}},O={name:`Loaded parallel group (invalid, fix live)`,render:e=>{let[t,n]=(0,g.useState)({steps:[{tool:`translate`},{tool:``,parallel:[{tool:`qa`},{tool:`voice-vocab-check`}]},{tool:`word-count`}]});return(0,_.jsx)(c,{...e,flow:t,onChange:n})},args:{tools:y,run:{onRun:()=>{}}}},k={name:`Lesson focus (focusRequest highlight)`,args:{flow:{steps:[{tool:`redact`},{tool:`translate`},{tool:`qa`}]},tools:y,lesson:{focusRequest:{nonce:1,select:`tool-0`,mode:`configure`}}}},A={name:`Lesson callout (lessonPanel overlay)`,args:{flow:{steps:[{tool:`redact`},{tool:`translate`},{tool:`qa`}]},tools:y,lesson:{focusRequest:{nonce:1,select:`tool-0`,mode:`configure`},panel:(0,_.jsx)(`div`,{style:{borderRadius:8,border:`1px solid var(--border)`,borderLeft:`4px solid var(--primary)`,background:`var(--card)`,padding:`10px 12px`,fontSize:13,boxShadow:`0 8px 24px oklch(0 0 0 / 0.25)`},children:o(`3UMrL320Tdo`,`Host-rendered walkthrough step — prose, Back/Next, Run — floating over the canvas.`)})}}},j={name:`Endpoint inspectors (Inspect satellites)`,args:{flow:{steps:[{tool:`translate`},{tool:`qa`}]},tools:y,renderEndpointPanel:e=>(0,_.jsx)(`div`,{style:{fontSize:11,color:`var(--muted-foreground)`},children:e===`source`?o(`drBQkLHAbHw`,`Host-rendered source inspector — e.g. the content-model tree the reader produced.`):o(`ftdWfDJIM2w`,`Host-rendered sink inspector — e.g. the written output with a round-trip diff.`)})}},M={args:{flow:{steps:[{tool:`recycle`},{tool:`translate`},{tool:`pseudo-translate`,config:{prefix:`>>`,suffix:`<<`}},{tool:`qa`},{tool:`word-count`}]},tools:y}},N={name:`Run Metadata (multi-row)`,decorators:[e=>(0,_.jsx)(`div`,{style:{width:760,height:660},children:(0,_.jsx)(e,{})})],args:{flow:{steps:[{tool:`recycle`},{tool:`translate`},{tool:`pseudo-translate`},{tool:`qa`},{tool:`word-count`}]},tools:y,access:{readOnly:!0},run:{onRun:void 0},traceEvents:[{ts:0,type:`enter`,node_id:`tool-0`,part_id:`p1`},{ts:100,type:`exit`,node_id:`tool-0`,part_id:`p1`},{ts:120,type:`enter`,node_id:`tool-1`,part_id:`p1`},{ts:220,type:`exit`,node_id:`tool-1`,part_id:`p1`},{ts:240,type:`enter`,node_id:`tool-2`,part_id:`p1`},{ts:340,type:`exit`,node_id:`tool-2`,part_id:`p1`},{ts:360,type:`enter`,node_id:`tool-3`,part_id:`p1`},{ts:460,type:`exit`,node_id:`tool-3`,part_id:`p1`},{ts:480,type:`enter`,node_id:`tool-4`,part_id:`p1`},{ts:580,type:`exit`,node_id:`tool-4`,part_id:`p1`}]}},P={name:`IO Contract Showcase`,args:{flow:{steps:[{tool:`segmentation`},{tool:`recycle`},{tool:`translate`},{tool:`term-check`},{tool:`qa`}]},tools:y}},F={args:{flow:{steps:[{tool:`okapi:segmentation`},{tool:`okapi:leveraging`},{tool:`okapi:quality-check`}]},tools:y}},I={name:`Empty (Template Library)`,args:{flow:{steps:[]},tools:y}},L={args:{flow:{steps:[{tool:`translate`},{tool:`qa`}]},tools:y,access:{readOnly:!0},run:{onRun:void 0}}},R={args:{flow:{steps:[{tool:`pseudo-translate`,config:{prefix:`>>`,suffix:`<<`,expansion_percent:40}},{tool:`qa`,config:{check_leading_whitespace:!1}},{tool:`search-replace`,config:{search:`foo`,replace:`bar`,regex:!1}}]},tools:y}},z={name:`Loaded many-branch group (wrap clearance)`,args:{flow:{steps:[{tool:`recycle`,label:`Memory Lookup`},{tool:``,parallel:[{tool:`qa`,label:`Quality`},{tool:`voice-vocab-check`,label:`Brand`},{tool:`entity-extract`,label:`Entities`},{tool:`term-check`,label:`Terminology`},{tool:`word-count`,label:`Word Count`},{tool:`translate`,label:`Back-translate`}]}]},tools:y}},B={name:`With Port Visualization`,args:{flow:{steps:[{tool:`translate`},{tool:`qa`},{tool:`word-count`}]},tools:y.map(e=>({...e,inputs:e.name===`translate`||e.name===`qa`?[`block`]:[`block`,`data`],outputs:e.name===`translate`||e.name===`qa`?[`block`]:[`data`]}))}},V={name:`With Trace (Completed)`,args:{flow:{steps:[{tool:`translate`},{tool:`qa`},{tool:`word-count`}]},tools:y,access:{readOnly:!0},run:{onRun:void 0},traceEvents:[{ts:0,type:`enter`,node_id:`tool-0`,part_id:`p1`},{ts:500,type:`exit`,node_id:`tool-0`,part_id:`p1`},{ts:600,type:`enter`,node_id:`tool-0`,part_id:`p2`},{ts:900,type:`exit`,node_id:`tool-0`,part_id:`p2`},{ts:550,type:`enter`,node_id:`tool-1`,part_id:`p1`},{ts:1200,type:`exit`,node_id:`tool-1`,part_id:`p1`},{ts:950,type:`enter`,node_id:`tool-1`,part_id:`p2`},{ts:1800,type:`exit`,node_id:`tool-1`,part_id:`p2`},{ts:1250,type:`enter`,node_id:`tool-2`,part_id:`p1`},{ts:1400,type:`exit`,node_id:`tool-2`,part_id:`p1`},{ts:1850,type:`enter`,node_id:`tool-2`,part_id:`p2`},{ts:2e3,type:`exit`,node_id:`tool-2`,part_id:`p2`}],trace:{name:`translate-qa`,nodes:[{id:`tool-0`,type:`tool`,name:`translate`},{id:`tool-1`,type:`tool`,name:`qa`},{id:`tool-2`,type:`tool`,name:`word-count`}],events:[],parts:{p1:{initial:{id:`p1`,type:`Block`,summary:`Hello world`,source_text:`Hello world`},after_node:{"tool-0":{id:`p1`,type:`Block`,summary:`Hello world`,source_text:`Hello world`,target_text:`Bonjour le monde`},"tool-1":{id:`p1`,type:`Block`,summary:`Hello world`,source_text:`Hello world`,target_text:`Bonjour le monde`},"tool-2":{id:`p1`,type:`Block`,summary:`Hello world`,source_text:`Hello world`,target_text:`Bonjour le monde`}}},p2:{initial:{id:`p2`,type:`Block`,summary:`Click here`,source_text:`Click here`},after_node:{"tool-0":{id:`p2`,type:`Block`,summary:`Click here`,source_text:`Click here`,target_text:`Cliquez ici`},"tool-1":{id:`p2`,type:`Block`,summary:`Click here`,source_text:`Click here`,target_text:`Cliquez ici`},"tool-2":{id:`p2`,type:`Block`,summary:`Click here`,source_text:`Click here`,target_text:`Cliquez ici`}}}},duration_us:2e3}}},H={name:`Transformers (redact → translate → unredact)`,args:{flow:{steps:[{tool:`redact`,config:{mode:`placeholder`}},{tool:`translate`},{tool:`unredact`}]},tools:d,onGetSchema:m,onGetDoc:h}},U={name:`Transformers (normalise → redact → translate)`,args:{flow:{steps:[{tool:`source-normalise`},{tool:`redact`},{tool:`translate`},{tool:`qa`},{tool:`word-count`}]},tools:d}},W={name:`Placement Diagnostics (misplaced transformers)`,args:{flow:{steps:[{tool:`entity-extract`},{tool:`redact`},{tool:`translate`},{tool:`case-transform`}]},tools:d,onGetSchema:m,onGetDoc:h}},G={name:`Placement Exemption (entity-driven redaction)`,args:{flow:{steps:[{tool:`entity-extract`},{tool:`redact`,config:{detectors:[`entities`]}},{tool:`translate`},{tool:`unredact`}]},tools:d,onGetSchema:m,onGetDoc:h}},K={name:`Transformers (read-only)`,args:{flow:{steps:[{tool:`redact`},{tool:`translate`},{tool:`qa`}]},tools:d,readOnly:!0,onRun:void 0}},q={name:`Run Review (trace on the designed flow)`,args:{flow:{steps:[{tool:`redact`,config:{detectors:[`entities`]}},{tool:`translate`}]},tools:d,onGetSchema:m,onGetDoc:h,trace:f}},J={name:`Project Presets (defaults.tools)`,args:{flow:{steps:[{tool:`redact`,config:{placeholder:`[HIDDEN:{category}]`}},{tool:`translate`}]},tools:d,onGetSchema:m,onGetDoc:h,projectPresets:{redact:{detectors:[`rules`],placeholder:`[REDACTED:{category}]`,rules:[{term:`Acme Corp`,category:`org`}]},translate:{provider:`ollama`}}}},Y=`SingleStep.InterchangeSource.StoreToStore.NoSinkBinding.MultiStep.LoadedParallelGroup.LessonFocus.LessonCallout.EndpointInspectors.FullPipeline.RunMetadataMultiRow.IoContractShowcase.WithOkapiTools.EmptyWithTemplates.ReadOnly.WithConfiguration.ManyBranchParallel.WithPortVisualization.WithTraceData.SecureTranslate.LeadingTransformers.PlacementDiagnostics.EntityDrivenRedaction.TransformersReadOnly.RunReview.ProjectPresets`.split(`.`),C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    flow: { steps: [{ tool: "translate" }] },
    tools,
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  name: "Binding: Interchange → Files",
  args: {
    flow: {
      steps: [{ tool: "translate" }, { tool: "qa" }],
      // Wire-format string locators: \`xliff\` parses to an interchange binding;
      // \`file\` is the default, so the sink is simply omitted.
      source: "xliff",
    },
    tools,
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  name: "Binding: Store → Store",
  args: {
    flow: {
      steps: [{ tool: "translate" }],
      source: "store",
      sink: "store",
    },
    tools,
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  name: "Binding: Files → None (annotate in place)",
  args: {
    flow: {
      steps: [{ tool: "qa" }],
      // Files is the default source (omitted); sink \`none\` = annotate in place.
      sink: "none",
    },
    tools,
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    flow: {
      steps: [{ tool: "translate" }, { tool: "qa" }],
    },
    tools,
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Loaded parallel group (invalid, fix live)",
  render: (args) => {
    const [flow, setFlow] = useState<FlowSpec>({
      steps: [
        { tool: "translate" },
        { tool: "", parallel: [{ tool: "qa" }, { tool: "voice-vocab-check" }] },
        { tool: "word-count" },
      ],
    });
    return <FlowEditor {...args} flow={flow} onChange={setFlow} />;
  },
  args: { tools, run: { onRun: () => {} } },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Lesson focus (focusRequest highlight)",
  args: {
    flow: {
      steps: [{ tool: "redact" }, { tool: "translate" }, { tool: "qa" }],
    },
    tools,
    lesson: { focusRequest: { nonce: 1, select: "tool-0", mode: "configure" } },
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Lesson callout (lessonPanel overlay)",
  args: {
    flow: {
      steps: [{ tool: "redact" }, { tool: "translate" }, { tool: "qa" }],
    },
    tools,
    lesson: {
      focusRequest: { nonce: 1, select: "tool-0", mode: "configure" },
      panel: (
        <div
          style={{
            borderRadius: 8,
            border: "1px solid var(--border)",
            borderLeft: "4px solid var(--primary)",
            background: "var(--card)",
            padding: "10px 12px",
            fontSize: 13,
            boxShadow: "0 8px 24px oklch(0 0 0 / 0.25)",
          }}
        >
          Host-rendered walkthrough step — prose, Back/Next, Run — floating over the canvas.
        </div>
      ),
    },
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Endpoint inspectors (Inspect satellites)",
  args: {
    flow: {
      steps: [{ tool: "translate" }, { tool: "qa" }],
    },
    tools,
    renderEndpointPanel: (role: "source" | "sink") => (
      <div style={{ fontSize: 11, color: "var(--muted-foreground)" }}>
        {role === "source"
          ? "Host-rendered source inspector — e.g. the content-model tree the reader produced."
          : "Host-rendered sink inspector — e.g. the written output with a round-trip diff."}
      </div>
    ),
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    flow: {
      steps: [
        { tool: "recycle" },
        { tool: "translate" },
        { tool: "pseudo-translate", config: { prefix: ">>", suffix: "<<" } },
        { tool: "qa" },
        { tool: "word-count" },
      ],
    },
    tools,
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "Run Metadata (multi-row)",
  decorators: [
    (Story) => (
      <div style={{ width: 760, height: 660 }}>
        <Story />
      </div>
    ),
  ],
  args: {
    flow: {
      steps: [
        { tool: "recycle" },
        { tool: "translate" },
        { tool: "pseudo-translate" },
        { tool: "qa" },
        { tool: "word-count" },
      ],
    },
    tools,
    access: { readOnly: true },
    run: { onRun: undefined },
    // A completed single-part run; the transport replays it on the nodes.
    traceEvents: [
      { ts: 0, type: "enter", node_id: "tool-0", part_id: "p1" },
      { ts: 100, type: "exit", node_id: "tool-0", part_id: "p1" },
      { ts: 120, type: "enter", node_id: "tool-1", part_id: "p1" },
      { ts: 220, type: "exit", node_id: "tool-1", part_id: "p1" },
      { ts: 240, type: "enter", node_id: "tool-2", part_id: "p1" },
      { ts: 340, type: "exit", node_id: "tool-2", part_id: "p1" },
      { ts: 360, type: "enter", node_id: "tool-3", part_id: "p1" },
      { ts: 460, type: "exit", node_id: "tool-3", part_id: "p1" },
      { ts: 480, type: "enter", node_id: "tool-4", part_id: "p1" },
      { ts: 580, type: "exit", node_id: "tool-4", part_id: "p1" },
    ],
  },
}`,...N.parameters?.docs?.source},description:{story:`Run metadata on a wrapped, multi-row pipeline: the run review is literal —
node badges carry parts + wall window, each crossed edge a count chip, and a
dot appears on an edge only when a part is actually mid-hop at the cursor
(scrub back one event to park a part on an edge; press Play to watch the
dots advance with the events; paused is a frozen frame). Shown in a
deliberately narrow frame so the five steps wrap across rows.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "IO Contract Showcase",
  args: {
    flow: {
      steps: [
        { tool: "segmentation" },
        { tool: "recycle" },
        { tool: "translate" },
        { tool: "term-check" },
        { tool: "qa" },
      ],
    },
    tools,
  },
}`,...P.parameters?.docs?.source},description:{story:`IO-contract showcase: every node shows its typed reads → writes chips, edges
carry the data type flowing across them, and the legend (top-right) decodes
the family colors. segmentation produces a segments overlay that recycle
optionally consumes; translate writes target; term-check / qa read
target and write findings.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    flow: {
      steps: [
        { tool: "okapi:segmentation" },
        { tool: "okapi:leveraging" },
        { tool: "okapi:quality-check" },
      ],
    },
    tools,
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "Empty (Template Library)",
  args: {
    flow: { steps: [] },
    tools,
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    flow: {
      steps: [{ tool: "translate" }, { tool: "qa" }],
    },
    tools,
    access: { readOnly: true },
    run: { onRun: undefined },
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    flow: {
      steps: [
        { tool: "pseudo-translate", config: { prefix: ">>", suffix: "<<", expansion_percent: 40 } },
        { tool: "qa", config: { check_leading_whitespace: false } },
        { tool: "search-replace", config: { search: "foo", replace: "bar", regex: false } },
      ],
    },
    tools,
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "Loaded many-branch group (wrap clearance)",
  args: {
    flow: {
      steps: [
        { tool: "recycle", label: "Memory Lookup" },
        {
          tool: "",
          parallel: [
            { tool: "qa", label: "Quality" },
            { tool: "voice-vocab-check", label: "Brand" },
            { tool: "entity-extract", label: "Entities" },
            { tool: "term-check", label: "Terminology" },
            { tool: "word-count", label: "Word Count" },
            { tool: "translate", label: "Back-translate" },
          ],
        },
      ],
    },
    tools,
  },
}`,...z.parameters?.docs?.source},description:{story:`A loaded parallel group with six branches, followed by a wrap. Guards that
the carriage-return wrap edge clears the tall group instead of cutting
through it: row spacing grows with the tallest node so the wrap's mid-gap
sweep stays below the group (see centerAlignRows).`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "With Port Visualization",
  args: {
    flow: {
      steps: [{ tool: "translate" }, { tool: "qa" }, { tool: "word-count" }],
    },
    tools: tools.map((t) => ({
      ...t,
      inputs: t.name === "translate" ? ["block"] : t.name === "qa" ? ["block"] : ["block", "data"],
      outputs: t.name === "translate" ? ["block"] : t.name === "qa" ? ["block"] : ["data"],
    })),
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: "With Trace (Completed)",
  args: {
    flow: {
      steps: [{ tool: "translate" }, { tool: "qa" }, { tool: "word-count" }],
    },
    tools,
    access: { readOnly: true },
    run: { onRun: undefined },
    traceEvents: [
      { ts: 0, type: "enter", node_id: "tool-0", part_id: "p1" },
      { ts: 500, type: "exit", node_id: "tool-0", part_id: "p1" },
      { ts: 600, type: "enter", node_id: "tool-0", part_id: "p2" },
      { ts: 900, type: "exit", node_id: "tool-0", part_id: "p2" },
      { ts: 550, type: "enter", node_id: "tool-1", part_id: "p1" },
      { ts: 1200, type: "exit", node_id: "tool-1", part_id: "p1" },
      { ts: 950, type: "enter", node_id: "tool-1", part_id: "p2" },
      { ts: 1800, type: "exit", node_id: "tool-1", part_id: "p2" },
      { ts: 1250, type: "enter", node_id: "tool-2", part_id: "p1" },
      { ts: 1400, type: "exit", node_id: "tool-2", part_id: "p1" },
      { ts: 1850, type: "enter", node_id: "tool-2", part_id: "p2" },
      { ts: 2000, type: "exit", node_id: "tool-2", part_id: "p2" },
    ],
    trace: {
      name: "translate-qa",
      nodes: [
        { id: "tool-0", type: "tool", name: "translate" },
        { id: "tool-1", type: "tool", name: "qa" },
        { id: "tool-2", type: "tool", name: "word-count" },
      ],
      events: [],
      parts: {
        p1: {
          initial: { id: "p1", type: "Block", summary: "Hello world", source_text: "Hello world" },
          after_node: {
            "tool-0": {
              id: "p1",
              type: "Block",
              summary: "Hello world",
              source_text: "Hello world",
              target_text: "Bonjour le monde",
            },
            "tool-1": {
              id: "p1",
              type: "Block",
              summary: "Hello world",
              source_text: "Hello world",
              target_text: "Bonjour le monde",
            },
            "tool-2": {
              id: "p1",
              type: "Block",
              summary: "Hello world",
              source_text: "Hello world",
              target_text: "Bonjour le monde",
            },
          },
        },
        p2: {
          initial: { id: "p2", type: "Block", summary: "Click here", source_text: "Click here" },
          after_node: {
            "tool-0": {
              id: "p2",
              type: "Block",
              summary: "Click here",
              source_text: "Click here",
              target_text: "Cliquez ici",
            },
            "tool-1": {
              id: "p2",
              type: "Block",
              summary: "Click here",
              source_text: "Click here",
              target_text: "Cliquez ici",
            },
            "tool-2": {
              id: "p2",
              type: "Block",
              summary: "Click here",
              source_text: "Click here",
              target_text: "Cliquez ici",
            },
          },
        },
      },
      duration_us: 2000,
    },
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "Transformers (redact → translate → unredact)",
  args: {
    flow: {
      steps: [
        { tool: "redact", config: { mode: "placeholder" } },
        { tool: "translate" },
        { tool: "unredact" },
      ],
    },
    tools: transformerAwareTools,
    onGetSchema: getSchema,
    onGetDoc: getDoc,
  },
}`,...H.parameters?.docs?.source},description:{story:`Secure translate as ordered steps: redact → translate → unredact. redact
runs before the remote provider sees the source; unredact restores the
originals last. No placement diagnostics fire — this is the safe ordering.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: "Transformers (normalise → redact → translate)",
  args: {
    flow: {
      steps: [
        { tool: "source-normalise" },
        { tool: "redact" },
        { tool: "translate" },
        { tool: "qa" },
        { tool: "word-count" },
      ],
    },
    tools: transformerAwareTools,
  },
}`,...U.parameters?.docs?.source},description:{story:`Two leading transformers as plain ordered steps: normalise, then redact,
before translation and checks.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: "Placement Diagnostics (misplaced transformers)",
  args: {
    flow: {
      steps: [
        { tool: "entity-extract" },
        { tool: "redact" },
        { tool: "translate" },
        { tool: "case-transform" },
      ],
    },
    tools: transformerAwareTools,
    onGetSchema: getSchema,
    onGetDoc: getDoc,
  },
}`,...W.parameters?.docs?.source},description:{story:`Deliberately misplaced transformers, so the inline placement diagnostics
(AD-006) render:

 - redact sits AFTER the remote NER without entity-driven config →
   "unsafe placement" (transformer-after-remote-egress): the source leaks
   to the cloud before redaction applies.
 - case-transform sits AFTER translate, which produces targets →
   "unsafe placement" (transformer-after-target): rewriting the source
   orphans the targets anchored to it.

Click a flagged node to see the placement boxes in the config panel.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: "Placement Exemption (entity-driven redaction)",
  args: {
    flow: {
      steps: [
        { tool: "entity-extract" },
        { tool: "redact", config: { detectors: ["entities"] } },
        { tool: "translate" },
        { tool: "unredact" },
      ],
    },
    tools: transformerAwareTools,
    onGetSchema: getSchema,
    onGetDoc: getDoc,
  },
}`,...G.parameters?.docs?.source},description:{story:`The same NER → redact ordering, made safe by configuration: redact's
detectors include "entities", so the upstream NER produces a port the
transformer's contract requires (the AD-020 detection trade-off) — no
placement error.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: "Transformers (read-only)",
  args: {
    flow: {
      steps: [{ tool: "redact" }, { tool: "translate" }, { tool: "qa" }],
    },
    tools: transformerAwareTools,
    readOnly: true,
    onRun: undefined,
  },
}`,...K.parameters?.docs?.source},description:{story:`Read-only view of a flow with leading transformers — no palette, no config
panel.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: "Run Review (trace on the designed flow)",
  args: {
    flow: {
      steps: [{ tool: "redact", config: { detectors: ["entities"] } }, { tool: "translate" }],
    },
    tools: transformerAwareTools,
    onGetSchema: getSchema,
    onGetDoc: getDoc,
    trace: runReviewTrace,
  },
}`,...q.parameters?.docs?.source},description:{story:`Run review: the designed flow IS the run flow. A completed trace of this
exact flow is loaded, so the transport at the bottom replays the events on
the same nodes (active highlight, part counts) and selecting a node opens
its run inspector — the blocks that passed through, with the
overlay/annotation delta the step produced (entity consumed, secret
vaulted, target written).`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: "Project Presets (defaults.tools)",
  args: {
    flow: {
      steps: [
        { tool: "redact", config: { placeholder: "[HIDDEN:{category}]" } },
        { tool: "translate" },
      ],
    },
    tools: transformerAwareTools,
    onGetSchema: getSchema,
    onGetDoc: getDoc,
    projectPresets: {
      redact: {
        detectors: ["rules"],
        placeholder: "[REDACTED:{category}]",
        rules: [{ term: "Acme Corp", category: "org" }],
      },
      translate: { provider: "ollama" },
    },
  },
}`,...J.parameters?.docs?.source},description:{story:`Project presets: the recipe's defaults.tools supplies per-tool config the
engine merges under each step (the step wins per key). Preset-backed nodes
carry a "preset" chip and the config panel lists the inherited values with
override indicators.`,...J.parameters?.docs?.description}}}})))()}X();export{I as EmptyWithTemplates,j as EndpointInspectors,G as EntityDrivenRedaction,M as FullPipeline,w as InterchangeSource,P as IoContractShowcase,U as LeadingTransformers,A as LessonCallout,k as LessonFocus,O as LoadedParallelGroup,z as ManyBranchParallel,D as MultiStep,E as NoSinkBinding,W as PlacementDiagnostics,J as ProjectPresets,L as ReadOnly,N as RunMetadataMultiRow,q as RunReview,H as SecureTranslate,C as SingleStep,T as StoreToStore,K as TransformersReadOnly,R as WithConfiguration,F as WithOkapiTools,B as WithPortVisualization,V as WithTraceData,Y as __namedExportsOrder,S as default};