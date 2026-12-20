import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Kd as t,pd as n,qd as r}from"./iframe-BXrXMOkD.js";import{n as i,o as a}from"./ContextFeed-CgImQAL-.js";import{i as o,n as s,t as c}from"./ContextWidenDialog-Beo0SZDZ.js";import{a as l,c as u,d,f,i as p,l as m,m as h,n as g,o as _,p as v,r as y,s as b,t as x,u as S}from"./contextFeed-Beke3ScT.js";var C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K;function q(){return(q=e((()=>{t(),a(),h(),s(),f(),C=n(),r(),{fn:w}=__STORYBOOK_MODULE_TEST__,T={parameters:{docs:{description:{component:`History: one row per session in the list, newest first, and the selected
session's operations in the detail pane, with its reset in the toolbar. A
proposal keeps Keep, Edit and Drop on its row, and its evidence opens under
the row.`}}},title:`Components/ContextFeed`,component:i,tags:[`autodocs`],args:{feed:y,keyboard:!1,onKeep:w(),onDrop:w(),onResetSession:w(),onResetBefore:w(),onWiden:w()},decorators:[e=>(0,C.jsx)(`div`,{className:`h-[560px] border border-border bg-background`,children:(0,C.jsx)(e,{})})]},E={},D={globals:{theme:`dark`}},O={args:{feed:x,defaultSelected:`session:sess-1`}},k={args:{feed:x,defaultSelected:`session:sess-1`},globals:{theme:`dark`}},A={args:{defaultSelected:`actor:person/asgeir:2026-09-21`}},j={args:{feed:b,showProject:!0}},M={args:{showProject:!0,feed:{...y,groups:[...y.groups,d({id:`session:sess-2`,session:`sess-2`,project_key:`bowmart`,project_name:`BowMart`,actor:{kind:`agent`,name:`claude`,session:`sess-2`,host:`laptop`},entries:[S({...g,id:`18`,project_key:`bowmart`,project_name:`BowMart`,at:`2026-09-21T09:20:00Z`,subject:{kind:`memory`,source:`Add to basket`,target:`Legg i handlekurv`,target_locale:`nb-NO`,describe:`memory "Add to basket" into nb-NO`},evidence:[{path:`store/checkout.json`,unit:`cart.add`,quote:`Add to basket`}]})]})]},defaultSelected:`session:sess-2`}},N={args:{feed:{...y,groups:[d({id:`session:sess-1`,session:`sess-1`,quiet:!1,entries:[g,_]})]}}},P={args:{feed:{...y,groups:[u,l,...y.groups.slice(1)]},defaultSelected:l.id}},F={...P,globals:{theme:`dark`}},I={args:{feed:{...y,groups:[u,l,...y.groups.slice(1)]},defaultSelected:u.id}},L={args:{feed:m}},R={args:{feed:m},globals:{theme:`dark`}},z={args:{feed:{...m,groups:m.groups.map(e=>e.id===`session:sess-1`?{...e,awaiting:0,entries:e.entries.map(e=>({...e,status:`reset`,decidable:!1,droppable:!1}))}:e)},defaultSelected:`session:sess-1`}},B={args:{feed:p}},V={args:{feed:{...m,read_only:!0}}},H={args:{feed:{...y,groups:[d({id:`session:sess-1`,session:`sess-1`,recipe:void 0,entries:[S({...g,recipe:void 0})]})]}}},U={render:()=>(0,C.jsx)(c,{rule:o(_),to:`workspace`,onClose:w(),onConfirm:w(),preview:{to:`workspace`,from:{level:`project`,describe:`project brand=kapimart`},scope:{level:`workspace`,describe:`workspace brand=kapimart`},rule:_.subject,projects:[{project_key:`bowmart`,project_name:`BowMart`,checked_out:!0},{project_key:`handbook`,project_name:`Old Handbook`,checked_out:!1}],points:[],units:[{project_key:`bowmart`,document:`docs/checkout.md`,unit:`p4`,text:`Utilise the saved basket to finish later.`,matches:1}],coverage:{examined:[{project_key:`bowmart`,project_name:`BowMart`,units:63,matched:1}],not_examined:[{project_key:`kapimart`,project_name:`KapiMart`,reason:`no projection of its content is built on this machine`},{project_key:`handbook`,project_name:`Old Handbook`,reason:`no checkout on this machine`}],truncated:!1}}})},W={render:()=>(0,C.jsx)(c,{rule:o(_),to:`product`,onClose:w(),onConfirm:w(),preview:{to:`product`,from:{level:`project`,describe:`project product=store`},scope:{level:`project`,describe:`project`},rule:_.subject,projects:[],points:[{project_key:`kapimart`,ref:`marketing/web`,label:`marketing/web`,coordinates:{product:`marketing`,channel:`web`},collections:[`campaigns`,`landing`]},{project_key:`kapimart`,ref:`support/help`,label:`support/help`,coordinates:{product:`support`,channel:`help`},collections:[`help-centre`]}],units:[{project_key:`kapimart`,document:`campaigns/spring.md`,unit:`p7`,text:`Utilise the spring offer before it ends.`,matches:1},{project_key:`kapimart`,document:`help/returns.md`,unit:`p2`,text:`Utilise the returns portal to print a label.`,matches:1}],coverage:{examined:[{project_key:`kapimart`,project_name:`KapiMart`,units:140,matched:2}],not_examined:[],truncated:!1}}})},G={render:()=>(0,C.jsx)(v,{request:{project:`kapimart`,before:`sess-1`},onClose:w(),onConfirm:w(),scope:{before:`sess-1`,set_aside:4,decisions:1,restored:0,rules:[`term "sign in", use "log in"`],subjects:[`term "sign in", use "log in"`,`voice "utilise", use "use"`,`note "prices carry no space before the currency"`,`memory "Add to basket" into nb-NO`]}})},K=[`Default`,`DefaultDark`,`ProposalAwaitingADecision`,`ProposalAwaitingADecisionDark`,`SessionSelected`,`ManySessions`,`AcrossProjects`,`StillWorking`,`SessionsTheCheckRanIn`,`SessionsTheCheckRanInDark`,`SuggestionsAndChecksInOneSession`,`AfterAReset`,`AfterAResetDark`,`SessionSetAside`,`Empty`,`ReadOnly`,`NoCheckoutToDecideThrough`,`WidenToTheWorkspace`,`WidenPastAnAxis`,`ResetToBeforeASession`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source},description:{story:`An agent session with a decision waiting, beside a person's own day.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ globals: { theme: "dark" } }`,...D.parameters?.docs?.source},description:{story:`The same in the dark theme.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { feed: AWAITING_FEED, defaultSelected: "session:sess-1" },
}`,...O.parameters?.docs?.source},description:{story:`Two proposals waiting in one session, beside a rule already in force.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { feed: AWAITING_FEED, defaultSelected: "session:sess-1" },
  globals: { theme: "dark" },
}`,...k.parameters?.docs?.source},description:{story:`The same in the dark theme.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { defaultSelected: "actor:person/asgeir:2026-09-21" },
}`,...A.parameters?.docs?.source},description:{story:`A person's day selected: a note they recorded, with nothing to reset.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: { feed: MANY_SESSIONS_FEED, showProject: true },
}`,...j.parameters?.docs?.source},description:{story:`A long history: the list scrolls on its own, and the oldest operations are cut off.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    showProject: true,
    feed: {
      ...CONTEXT_FEED,
      groups: [
        ...CONTEXT_FEED.groups,
        feedGroup({
          id: "session:sess-2",
          session: "sess-2",
          project_key: "bowmart",
          project_name: "BowMart",
          actor: { kind: "agent", name: "claude", session: "sess-2", host: "laptop" },
          entries: [
            feedEntry({
              ...CANDIDATE,
              id: "18",
              project_key: "bowmart",
              project_name: "BowMart",
              at: "2026-09-21T09:20:00Z",
              subject: {
                kind: "memory",
                source: "Add to basket",
                target: "Legg i handlekurv",
                target_locale: "nb-NO",
                describe: 'memory "Add to basket" into nb-NO',
              },
              evidence: [{ path: "store/checkout.json", unit: "cart.add", quote: "Add to basket" }],
            }),
          ],
        }),
      ],
    } satisfies ContextFeed,
    defaultSelected: "session:sess-2",
  },
}`,...M.parameters?.docs?.source},description:{story:`The workspace feed, where each session names the project it came from.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    feed: {
      ...CONTEXT_FEED,
      groups: [
        feedGroup({
          id: "session:sess-1",
          session: "sess-1",
          quiet: false,
          entries: [CANDIDATE, IN_FORCE],
        }),
      ],
    } satisfies ContextFeed,
  },
}`,...N.parameters?.docs?.source},description:{story:`A session still recording: the counts say so.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    feed: {
      ...CONTEXT_FEED,
      groups: [MIXED_SESSION, HOOK_ONLY_SESSION, ...CONTEXT_FEED.groups.slice(1)],
    } satisfies ContextFeed,
    defaultSelected: HOOK_ONLY_SESSION.id,
  },
}`,...P.parameters?.docs?.source},description:{story:`Sessions the check on every edit ran in, the one that only ran the check
selected: its runs newest first, the last one clean, and the findings the
next run no longer found marked caught.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  ...SessionsTheCheckRanIn,
  globals: { theme: "dark" },
}`,...F.parameters?.docs?.source},description:{story:`The same in the dark theme.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    feed: {
      ...CONTEXT_FEED,
      groups: [MIXED_SESSION, HOOK_ONLY_SESSION, ...CONTEXT_FEED.groups.slice(1)],
    } satisfies ContextFeed,
    defaultSelected: MIXED_SESSION.id,
  },
}`,...I.parameters?.docs?.source},description:{story:`A session that recorded suggestions and ran the check between them,
selected: its operations and its runs in one list by time.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{ args: { feed: RESET_FEED } }`,...L.parameters?.docs?.source},description:{story:`A person reset the project to before claude's session; the toolbar takes the reset back.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: { feed: RESET_FEED },
  globals: { theme: "dark" },
}`,...R.parameters?.docs?.source},description:{story:`The same in the dark theme.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    feed: {
      ...RESET_FEED,
      groups: RESET_FEED.groups.map((g) =>
        g.id === "session:sess-1"
          ? {
              ...g,
              awaiting: 0,
              entries: g.entries.map((e) => ({
                ...e,
                status: "reset",
                decidable: false,
                droppable: false,
              })),
            }
          : g,
      ),
    } satisfies ContextFeed,
    defaultSelected: "session:sess-1",
  },
}`,...z.parameters?.docs?.source},description:{story:`The session the reset set aside, still listed, with its operations marked.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: { feed: EMPTY_FEED },
}`,...B.parameters?.docs?.source},description:{story:`Nothing has been recorded in this workspace yet.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: { feed: { ...RESET_FEED, read_only: true } },
}`,...V.parameters?.docs?.source},description:{story:`A workspace open for reading only: the reset cannot be taken back here.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    feed: {
      ...CONTEXT_FEED,
      groups: [
        feedGroup({
          id: "session:sess-1",
          session: "sess-1",
          recipe: undefined,
          entries: [feedEntry({ ...CANDIDATE, recipe: undefined })],
        }),
      ],
    } satisfies ContextFeed,
  },
}`,...H.parameters?.docs?.source},description:{story:`A project the workspace holds and no checkout here carries.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ContextWidenDialog
      rule={widenRuleOfEntry(IN_FORCE)}
      to="workspace"
      onClose={fn()}
      onConfirm={fn()}
      preview={{
        to: "workspace",
        from: { level: "project", describe: "project brand=kapimart" },
        scope: { level: "workspace", describe: "workspace brand=kapimart" },
        rule: IN_FORCE.subject,
        projects: [
          { project_key: "bowmart", project_name: "BowMart", checked_out: true },
          { project_key: "handbook", project_name: "Old Handbook", checked_out: false },
        ],
        points: [],
        units: [
          {
            project_key: "bowmart",
            document: "docs/checkout.md",
            unit: "p4",
            text: "Utilise the saved basket to finish later.",
            matches: 1,
          },
        ],
        coverage: {
          examined: [{ project_key: "bowmart", project_name: "BowMart", units: 63, matched: 1 }],
          not_examined: [
            {
              project_key: "kapimart",
              project_name: "KapiMart",
              reason: "no projection of its content is built on this machine",
            },
            {
              project_key: "handbook",
              project_name: "Old Handbook",
              reason: "no checkout on this machine",
            },
          ],
          truncated: false,
        },
      }}
    />
  ),
}`,...U.parameters?.docs?.source},description:{story:`What a rule reaches once it answers in every project.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ContextWidenDialog
      rule={widenRuleOfEntry(IN_FORCE)}
      to="product"
      onClose={fn()}
      onConfirm={fn()}
      preview={{
        to: "product",
        from: { level: "project", describe: "project product=store" },
        scope: { level: "project", describe: "project" },
        rule: IN_FORCE.subject,
        projects: [],
        points: [
          {
            project_key: "kapimart",
            ref: "marketing/web",
            label: "marketing/web",
            coordinates: { product: "marketing", channel: "web" },
            collections: ["campaigns", "landing"],
          },
          {
            project_key: "kapimart",
            ref: "support/help",
            label: "support/help",
            coordinates: { product: "support", channel: "help" },
            collections: ["help-centre"],
          },
        ],
        units: [
          {
            project_key: "kapimart",
            document: "campaigns/spring.md",
            unit: "p7",
            text: "Utilise the spring offer before it ends.",
            matches: 1,
          },
          {
            project_key: "kapimart",
            document: "help/returns.md",
            unit: "p2",
            text: "Utilise the returns portal to print a label.",
            matches: 1,
          },
        ],
        coverage: {
          examined: [{ project_key: "kapimart", project_name: "KapiMart", units: 140, matched: 2 }],
          not_examined: [],
          truncated: false,
        },
      }}
    />
  ),
}`,...W.parameters?.docs?.source},description:{story:`What a rule reaches once it stops being specific about one axis.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ContextResetDialog
      request={{ project: "kapimart", before: "sess-1" }}
      onClose={fn()}
      onConfirm={fn()}
      scope={{
        before: "sess-1",
        set_aside: 4,
        decisions: 1,
        restored: 0,
        rules: ['term "sign in", use "log in"'],
        subjects: [
          'term "sign in", use "log in"',
          'voice "utilise", use "use"',
          'note "prices carry no space before the currency"',
          'memory "Add to basket" into nb-NO',
        ],
      }}
    />
  ),
}`,...G.parameters?.docs?.source},description:{story:`Resetting to before a session names what it sets aside.`,...G.parameters?.docs?.description}}}})))()}q();export{M as AcrossProjects,L as AfterAReset,R as AfterAResetDark,E as Default,D as DefaultDark,B as Empty,j as ManySessions,H as NoCheckoutToDecideThrough,O as ProposalAwaitingADecision,k as ProposalAwaitingADecisionDark,V as ReadOnly,G as ResetToBeforeASession,A as SessionSelected,z as SessionSetAside,P as SessionsTheCheckRanIn,F as SessionsTheCheckRanInDark,N as StillWorking,I as SuggestionsAndChecksInOneSession,W as WidenPastAnAxis,U as WidenToTheWorkspace,K as __namedExportsOrder,T as default};