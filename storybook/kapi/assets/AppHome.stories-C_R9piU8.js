import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$d as t,$o as n,Dn as r,Fn as ee,Qd as i,aa as a,au as o,bd as s,ef as c,gl as te,hl as ne,nl as re,ou as l,rs as ie,s as ae,su as u,tl as oe,ts as se,wn as ce}from"./iframe-Csv0B7Ym.js";import{n as d,t as le}from"./folder-open-DjhTpTQZ.js";import{n as f,t as p}from"./KeptConflicts-Brn3T6dP.js";import{r as m,t as h}from"./useApi-j3R_rxaM.js";import{n as g,t as _}from"./queryKeys-DSsWXWw_.js";import{n as v,t as y}from"./useShortenHome-DYuu0Jfl.js";import{r as ue,t as b}from"./useAppInit-9Uso1t91.js";import{n as x,t as de}from"./ConnectAICard-DR4nU331.js";import{n as S,t as et}from"./RemoveProjectDialog-DeG3aKVi.js";import{n as C,t as tt}from"./StartHere-DTBcZt7F.js";import{n as nt,r as w,t as rt}from"./WhatsNew-Ce4E4roA.js";import{n as T,r as it,t as at}from"./WorkspaceProjectRow-Djp1arJH.js";import{n as ot,t as st}from"./WorkspaceRules-BCv2GSZN.js";import{i as ct,t as lt}from"./keptConflicts-d8gJhMM2.js";import{a as E,c as D,f as O,l as ut,r as dt,u as en}from"./standings-BfLGVzcS.js";function tn({conflicts:e,client:t,rebase:n,discard:r}){return k.jsx(p,{tabID:``,conflicts:e,source:j,client:t??A,rebase:n??((e,t)=>h.rebaseWorkspaceDocument(e,t)),discard:r??(async(e,t)=>{await h.discardWorkspaceDocument(e,t)}),release:async()=>{}})}var k,A,j;function M(){return(M=e((()=>{m(),_(),f(),k=s(),A={read:async()=>null,apply:async e=>{let t=await h.applyWorkspaceDocument(JSON.stringify(e));return t?JSON.parse(t):null},describe:async()=>null,history:async()=>null},j={key:g.workspaceDocumentConflicts(),load:()=>h.getWorkspaceDocumentConflicts()}})))()}function nn({workspace:e,workspaceError:t,standings:i,workspaceRules:s,startHereDismissed:c,onDismissStartHere:te,hasOpenProject:re,onOpenWhatsNew:ae,onOpenCheckout:u,onOpenContext:d,onForgetProject:f,onNewProject:p,onOpenProject:m,onNavigate:h,onCreateSampleProject:g,aiDetection:_,documentConflicts:v}){let[y,b]=N.useState(null),x=e?.projects??[],S=N.useMemo(()=>ue(e),[e]),C=i??S,w=!t&&!!e&&x.length===0,T=!c&&P.jsx(tt,{onDismiss:te,onCreateSampleProject:g,hasOpenProject:re});return P.jsxs(ce,{width:`wide`,"data-slot":`app-home`,className:`space-y-8`,children:[P.jsxs(`div`,{children:[P.jsx(r,{help:`your-context`,className:`mb-4`,title:o(`17fgryidkD4`,`Your context`),actions:P.jsxs(P.Fragment,{children:[P.jsx(n,{variant:`link`,size:`sm`,"data-slot":`home-history`,className:`h-auto px-0`,onClick:()=>h(`history`),children:o(`5oJcEqiwmRD`,`History`)}),e?.location&&P.jsx(rn,{location:e.location}),e?.read_only&&P.jsx(a,{content:o(`2o437K1XjiL`,`This workspace is open for reading only, so nothing new registers here.`),children:P.jsx(se,{variant:`outline`,"data-slot":`workspace-read-only`,tabIndex:0,className:`text-[11px] font-normal text-muted-foreground`,children:l(`8Q1pkNtx4jh`,`{=m0} Read only`,{"=m0":P.jsx(ne,{"aria-hidden":!0})})})})]})}),!w&&P.jsx(nt,{standings:C,projects:x.length})]}),P.jsx(`div`,{className:`empty:hidden`,children:P.jsx(tn,{conflicts:v})}),w&&T,!w&&P.jsx(rt,{standings:C,onOpen:ae}),P.jsxs(`div`,{className:`flex flex-col gap-8 xl:flex-row xl:items-start [&>*]:min-w-0 [&>*]:flex-1`,children:[P.jsxs(`section`,{"data-slot":`home-projects`,"aria-labelledby":`home-projects-heading`,children:[P.jsxs(`div`,{className:`mb-1 flex items-center justify-between gap-3`,children:[P.jsx(`div`,{id:`home-projects-heading`,children:P.jsx(ee,{children:o(`cgKY9yeEJBs`,`Projects`)})}),P.jsxs(`div`,{className:`flex items-center gap-1`,children:[P.jsx(n,{variant:`ghost`,size:`sm`,onClick:p,children:l(`loXS0MZXbam`,`{=m0} New project`,{"=m0":P.jsx(oe,{size:14})})}),P.jsx(n,{variant:`ghost`,size:`sm`,onClick:m,children:l(`jyhKqUY4OMM`,`{=m0} Open a folder`,{"=m0":P.jsx(le,{size:14})})})]})]}),t?P.jsx(ie,{error:t,title:o(`2X9JLQqx6og`,`Your workspace could not be read`)}):x.length>0?P.jsx(`div`,{className:`divide-y divide-border/50`,children:x.map(e=>P.jsx(at,{project:e,onOpenCheckout:u,onOpenContext:d,onRemove:b},e.key))}):e&&P.jsx(`p`,{className:`text-sm text-muted-foreground`,children:l(`bc9hbxTdCoU`,`Nothing here yet. Projects appear as soon as kapi runs in them, whether you open one here or run {=m0} in a folder.`,{"=m0":P.jsx(`code`,{className:`font-mono text-xs`,translate:`no`,children:`kapi`})})})]}),!w&&P.jsx(st,{rules:s})]}),!w&&T,P.jsx(et,{project:y,onClose:()=>b(null),onConfirm:f}),P.jsx(`div`,{className:`empty:hidden`,children:P.jsx(de,{detection:_})})]})}function rn({location:e}){let t=v();return P.jsx(a,{content:P.jsxs(`span`,{className:`block max-w-80`,children:[o(`1bTIxE73LR6`,`Where Kapi stores the context of every project you work on`),P.jsx(`span`,{className:`mt-0.5 block font-mono break-all`,translate:`no`,children:t(e)})]}),children:P.jsx(`span`,{"data-slot":`workspace-location`,tabIndex:0,translate:`no`,className:`max-w-40 truncate rounded-md border border-border/70 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground`,children:it(e)})})}var N,P;function F(){return(F=e((()=>{u(),N=i(),d(),te(),re(),ae(),y(),b(),x(),S(),C(),w(),M(),T(),ot(),P=s()})))()}function I(e){return{location:dt,read_only:!1,projects:e}}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,an;function on(){return(on=e((()=>{t(),F(),ct(),en(),c(),{fn:L}=__STORYBOOK_MODULE_TEST__,R={title:`Components/AppHome`,component:nn,tags:[`autodocs`],args:{workspaceRules:[],startHereDismissed:!1,hasOpenProject:!1,onDismissStartHere:L(),onOpenWhatsNew:L(),onOpenCheckout:L(),onOpenContext:L(),onForgetProject:L(),onNewProject:L(),onOpenProject:L(),onNavigate:L(),onCreateSampleProject:L()},parameters:{layout:`fullscreen`}},z={theme:`dark`},B={args:{workspace:I([])}},V={args:B.args,globals:z},H={args:{workspace:O(E),hasOpenProject:!0}},U={args:H.args,globals:z},W={args:{workspace:O(D),startHereDismissed:!0}},G={args:W.args,globals:z},K={args:{workspace:O(D),workspaceRules:ut,startHereDismissed:!0}},q={args:K.args,globals:z},J={args:{startHereDismissed:!0,workspace:O(E,!0)}},Y={args:J.args,globals:z},X={args:{startHereDismissed:!0,workspace:{location:`/fakehome/Library/Application Support/kapi/workspaces/acme-documentation-team`,read_only:!1,projects:[{...D[0],name:`Acme Help Center and Developer Documentation Portal (2027 edition)`,voice:`acme-developer-documentation-voice`,context_files:{files:[`kapi/terms.yaml`],command:`kapi store import`,message:"this project has context files (kapi/terms.yaml) that are not imported into its store yet. Nothing in them applies until `kapi store import` imports them"}},...D.slice(1)]}}},Z={args:{workspace:O(E),startHereDismissed:!0,documentConflicts:[{...lt,doc:`/fakehome/handoff/loose.kpz!messages.json`}]}},Q={args:{startHereDismissed:!0,workspace:I([{key:`prj_kapimart`,name:`KapiMart`,last_active:`2026-09-21T08:05:00Z`,checkouts:[{path:`/fakehome/src/kapimart`,recipe:`/fakehome/src/kapimart/kapi.yaml`,missing:!1},{path:`/fakehome/src/kapimart-release`,recipe:`/fakehome/src/kapimart-release/kapi.yaml`,missing:!1}]},{key:`prj_movedaway`,name:`Old Handbook`,last_active:`2026-08-02T11:00:00Z`,checkouts:[{path:`/fakehome/projects/handbook`,recipe:`/fakehome/projects/handbook/kapi.yaml`,missing:!0}]},{key:`prj_elsewhere`,name:`Field Guide`,last_active:`2026-09-10T16:45:00Z`,checkouts:[]}])}},$={args:{startHereDismissed:!0,workspace:null,workspaceError:Error(`workspace: /fakehome/Dropbox/kapi is inside a synchronized folder`)}},an=[`FirstRun`,`FirstRunDark`,`OneProjectWorking`,`OneProjectWorkingDark`,`SeveralProjects`,`SeveralProjectsDark`,`WithWorkspaceRules`,`WithWorkspaceRulesDark`,`ReadOnlyWorkspace`,`ReadOnlyWorkspaceDark`,`LongContent`,`WithDocumentConflict`,`CheckoutsAndLosses`,`WorkspaceUnreadable`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: { workspace: workspace([]) },
}`,...B.parameters?.docs?.source},description:{story:`The first run: nothing has registered, nothing is recorded, and Get started
carries the screen. The counts wait until there is a project to count.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{ args: FirstRun.args, globals: dark }`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    workspace: workspaceOf(ONE_PROJECT_ROWS),
    hasOpenProject: true,
  },
}`,...H.parameters?.docs?.source},description:{story:`One project with four new items while claude-code is working in it: the row
carries claude-code's mark and a working chip, and Get started comes last.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{ args: OneProjectWorking.args, globals: dark }`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    workspace: workspaceOf(SEVERAL_ROWS),
    startHereDismissed: true,
  },
}`,...W.parameters?.docs?.source},description:{story:`Several projects, newest session first. KapiMart holds a disagreement, so
its row carries a "1 needs you" chip and reads Decide, and "needs you" is
the one count in the warning ink. Field Guide is quiet and has no row under
What's new.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{ args: SeveralProjects.args, globals: dark }`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    workspace: workspaceOf(SEVERAL_ROWS),
    workspaceRules: WORKSPACE_RULES,
    startHereDismissed: true,
  },
}`,...K.parameters?.docs?.source},description:{story:`Two rules hold in every project: one kept in a review, one merged.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{ args: WithWorkspaceRules.args, globals: dark }`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    startHereDismissed: true,
    workspace: workspaceOf(ONE_PROJECT_ROWS, true),
  },
}`,...J.parameters?.docs?.source},description:{story:`A workspace directory that refuses writes: readable, and nothing new joins.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{ args: ReadOnlyWorkspace.args, globals: dark }`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    startHereDismissed: true,
    workspace: {
      location: "/fakehome/Library/Application Support/kapi/workspaces/acme-documentation-team",
      read_only: false,
      projects: [
        {
          ...SEVERAL_ROWS[0],
          name: "Acme Help Center and Developer Documentation Portal (2027 edition)",
          voice: "acme-developer-documentation-voice",
          context_files: {
            files: ["kapi/terms.yaml"],
            command: "kapi store import",
            message:
              "this project has context files (kapi/terms.yaml) that are not imported into its store yet. Nothing in them applies until \`kapi store import\` imports them",
          },
        },
        ...SEVERAL_ROWS.slice(1),
      ],
    },
  },
}`,...X.parameters?.docs?.source},description:{story:`Long names: a project name, a voice profile and a workspace directory that
each run past their column truncate in place, with the whole value in the
tooltip.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    workspace: workspaceOf(ONE_PROJECT_ROWS),
    startHereDismissed: true,
    documentConflicts: [
      {
        ...documentConflict,
        doc: "/fakehome/handoff/loose.kpz!messages.json",
      },
    ],
  },
}`,...Z.parameters?.docs?.source},description:{story:`A .kpz outside every project was replaced on disk while it held an edit:
its other version waits on the home to be rebased or discarded.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    startHereDismissed: true,
    workspace: workspace([
      {
        key: "prj_kapimart",
        name: "KapiMart",
        last_active: "2026-09-21T08:05:00Z",
        checkouts: [
          {
            path: "/fakehome/src/kapimart",
            recipe: "/fakehome/src/kapimart/kapi.yaml",
            missing: false,
          },
          {
            path: "/fakehome/src/kapimart-release",
            recipe: "/fakehome/src/kapimart-release/kapi.yaml",
            missing: false,
          },
        ],
      },
      {
        key: "prj_movedaway",
        name: "Old Handbook",
        last_active: "2026-08-02T11:00:00Z",
        checkouts: [
          {
            path: "/fakehome/projects/handbook",
            recipe: "/fakehome/projects/handbook/kapi.yaml",
            missing: true,
          },
        ],
      },
      {
        key: "prj_elsewhere",
        name: "Field Guide",
        last_active: "2026-09-10T16:45:00Z",
        checkouts: [],
      },
    ]),
  },
}`,...Q.parameters?.docs?.source},description:{story:`Two worktrees of one repository are one project with two places to open it
from; a checkout that went away is shown as missing rather than dropped; and
a project only ever opened on another machine still opens, on its context.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    startHereDismissed: true,
    workspace: null,
    workspaceError: new Error("workspace: /fakehome/Dropbox/kapi is inside a synchronized folder"),
  },
}`,...$.parameters?.docs?.source},description:{story:`The workspace could not be opened at all.`,...$.parameters?.docs?.description}}}})))()}on();export{Q as CheckoutsAndLosses,B as FirstRun,V as FirstRunDark,X as LongContent,H as OneProjectWorking,U as OneProjectWorkingDark,J as ReadOnlyWorkspace,Y as ReadOnlyWorkspaceDark,W as SeveralProjects,G as SeveralProjectsDark,Z as WithDocumentConflict,K as WithWorkspaceRules,q as WithWorkspaceRulesDark,$ as WorkspaceUnreadable,an as __namedExportsOrder,R as default};