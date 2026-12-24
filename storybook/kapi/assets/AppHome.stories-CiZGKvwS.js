import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as t,Fn as n,Sd as r,_l as ee,as as te,cu as i,ef as a,il as ne,lu as re,nf as o,rl as ie,rs as ae,s,sa as c,su as l,tf as u,ts as d,vl as f,wn as oe}from"./iframe-DtXClsPA.js";import{n as p,t as se}from"./folder-open-bBZKtEIK.js";import{n as m,t as h}from"./KeptConflicts-Dmt4OpLu.js";import{r as g,t as _}from"./useApi-j3R_rxaM.js";import{n as v,t as y}from"./queryKeys-DSsWXWw_.js";import{n as ce,t as le}from"./useShortenHome-B-sxDIHd.js";import{r as ue,t as b}from"./useAppInit-C61ABpc7.js";import{n as x,t as de}from"./ConnectAICard-DVpOd0Ni.js";import{n as S,t as et}from"./RemoveProjectDialog-C1U7QoFg.js";import{n as C,t as tt}from"./StartHere-B0ZFE8LN.js";import{n as nt,r as w,t as rt}from"./WhatsNew-D3E0neRu.js";import{n as T,r as it,t as at}from"./WorkspaceProjectRow-BtgALvBk.js";import{n as ot,t as st}from"./WorkspaceRules-1CqCIhiI.js";import{i as ct,t as lt}from"./keptConflicts-d8gJhMM2.js";import{a as E,c as D,f as O,l as ut,r as dt,u as en}from"./standings-BfLGVzcS.js";function tn({conflicts:e,client:t,rebase:n,discard:r}){return k.jsx(h,{tabID:``,conflicts:e,source:j,client:t??A,rebase:n??((e,t)=>_.rebaseWorkspaceDocument(e,t)),discard:r??(async(e,t)=>{await _.discardWorkspaceDocument(e,t)}),release:async()=>{}})}var k,A,j;function nn(){return(nn=e((()=>{g(),y(),m(),k=r(),A={read:async()=>null,apply:async e=>{let t=await _.applyWorkspaceDocument(JSON.stringify(e));return t?JSON.parse(t):null},describe:async()=>null,history:async()=>null},j={key:v.workspaceDocumentConflicts(),load:()=>_.getWorkspaceDocumentConflicts()}})))()}function rn({workspace:e,workspaceError:r,standings:a,workspaceRules:ne,startHereDismissed:re,onDismissStartHere:o,hasOpenProject:s,onOpenWhatsNew:u,onOpenCheckout:f,onOpenContext:p,onForgetProject:m,onNewProject:h,onOpenProject:g,onNavigate:_,onCreateSampleProject:v,aiDetection:y,documentConflicts:ce}){let[le,b]=M.useState(null),x=e?.projects??[],S=M.useMemo(()=>ue(e),[e]),C=a??S,w=!r&&!!e&&x.length===0,T=!re&&N.jsx(tt,{onDismiss:o,onCreateSampleProject:v,hasOpenProject:s});return N.jsxs(oe,{width:`wide`,"data-slot":`app-home`,className:`space-y-8`,children:[N.jsxs(`div`,{children:[N.jsx(t,{help:`your-context`,className:`mb-4`,title:l(`17fgryidkD4`,`Your context`),actions:N.jsxs(N.Fragment,{children:[N.jsx(d,{variant:`link`,size:`sm`,"data-slot":`home-history`,className:`h-auto px-0`,onClick:()=>_(`history`),children:l(`5oJcEqiwmRD`,`History`)}),e?.location&&N.jsx(an,{location:e.location}),e?.read_only&&N.jsx(c,{content:l(`2o437K1XjiL`,`This workspace is open for reading only, so nothing new registers here.`),children:N.jsx(ae,{variant:`outline`,"data-slot":`workspace-read-only`,tabIndex:0,className:`text-[11px] font-normal text-muted-foreground`,children:i(`8Q1pkNtx4jh`,`{=m0} Read only`,{"=m0":N.jsx(ee,{"aria-hidden":!0})})})})]})}),!w&&N.jsx(nt,{standings:C,projects:x.length})]}),N.jsx(`div`,{className:`empty:hidden`,children:N.jsx(tn,{conflicts:ce})}),w&&T,!w&&N.jsx(rt,{standings:C,onOpen:u}),N.jsxs(`div`,{className:`flex flex-col gap-8 xl:flex-row xl:items-start [&>*]:min-w-0 [&>*]:flex-1`,children:[N.jsxs(`section`,{"data-slot":`home-projects`,"aria-labelledby":`home-projects-heading`,children:[N.jsxs(`div`,{className:`mb-1 flex items-center justify-between gap-3`,children:[N.jsx(`div`,{id:`home-projects-heading`,children:N.jsx(n,{children:l(`cgKY9yeEJBs`,`Projects`)})}),N.jsxs(`div`,{className:`flex items-center gap-1`,children:[N.jsx(d,{variant:`ghost`,size:`sm`,onClick:h,children:i(`loXS0MZXbam`,`{=m0} New project`,{"=m0":N.jsx(ie,{size:14})})}),N.jsx(d,{variant:`ghost`,size:`sm`,onClick:g,children:i(`jyhKqUY4OMM`,`{=m0} Open a folder`,{"=m0":N.jsx(se,{size:14})})})]})]}),r?N.jsx(te,{error:r,title:l(`2X9JLQqx6og`,`Your workspace could not be read`)}):x.length>0?N.jsx(`div`,{className:`divide-y divide-border/50`,children:x.map(e=>N.jsx(at,{project:e,onOpenCheckout:f,onOpenContext:p,onRemove:b},e.key))}):e&&N.jsx(`p`,{className:`text-sm text-muted-foreground`,children:i(`bc9hbxTdCoU`,`Nothing here yet. Projects appear as soon as kapi runs in them, whether you open one here or run {=m0} in a folder.`,{"=m0":N.jsx(`code`,{className:`font-mono text-xs`,translate:`no`,children:`kapi`})})})]}),!w&&N.jsx(st,{rules:ne})]}),!w&&T,N.jsx(et,{project:le,onClose:()=>b(null),onConfirm:m}),N.jsx(`div`,{className:`empty:hidden`,children:N.jsx(de,{detection:y})})]})}function an({location:e}){let t=ce();return N.jsx(c,{content:N.jsxs(`span`,{className:`block max-w-80`,children:[l(`1bTIxE73LR6`,`Where Kapi stores the context of every project you work on`),N.jsx(`span`,{className:`mt-0.5 block font-mono break-all`,translate:`no`,children:t(e)})]}),children:N.jsx(`span`,{"data-slot":`workspace-location`,tabIndex:0,translate:`no`,className:`max-w-40 truncate rounded-md border border-border/70 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground`,children:it(e)})})}var M,N;function P(){return(P=e((()=>{re(),M=a(),p(),f(),ne(),s(),le(),b(),x(),S(),C(),w(),nn(),T(),ot(),N=r()})))()}function F(e){return{location:dt,read_only:!1,projects:e}}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,on;function $(){return($=e((()=>{u(),P(),ct(),en(),o(),{fn:I}=__STORYBOOK_MODULE_TEST__,L={title:`Components/AppHome`,component:rn,tags:[`autodocs`],args:{workspaceRules:[],startHereDismissed:!1,hasOpenProject:!1,onDismissStartHere:I(),onOpenWhatsNew:I(),onOpenCheckout:I(),onOpenContext:I(),onForgetProject:I(),onNewProject:I(),onOpenProject:I(),onNavigate:I(),onCreateSampleProject:I()},parameters:{layout:`fullscreen`}},R={theme:`dark`},z={args:{workspace:F([])}},B={args:z.args,globals:R},V={args:{workspace:O(E),hasOpenProject:!0}},H={args:V.args,globals:R},U={args:{workspace:O(D),startHereDismissed:!0}},W={args:U.args,globals:R},G={args:{workspace:O(D),workspaceRules:ut,startHereDismissed:!0}},K={args:G.args,globals:R},q={args:{startHereDismissed:!0,workspace:O(E,!0)}},J={args:q.args,globals:R},Y={args:{startHereDismissed:!0,workspace:{location:`/fakehome/Library/Application Support/kapi/workspaces/acme-documentation-team`,read_only:!1,projects:[{...D[0],name:`Acme Help Center and Developer Documentation Portal (2027 edition)`,voice:`acme-developer-documentation-voice`,context_files:{files:[`kapi/terms.yaml`],command:`kapi store import`,message:"this project has context files (kapi/terms.yaml) that are not imported into its store yet. Nothing in them applies until `kapi store import` imports them"}},...D.slice(1)]}}},X={args:{workspace:O(E),startHereDismissed:!0,documentConflicts:[{...lt,doc:`/fakehome/handoff/loose.kpz!messages.json`}]}},Z={args:{startHereDismissed:!0,workspace:F([{key:`prj_kapimart`,name:`KapiMart`,last_active:`2026-09-21T08:05:00Z`,checkouts:[{path:`/fakehome/src/kapimart`,recipe:`/fakehome/src/kapimart/kapi.yaml`,missing:!1},{path:`/fakehome/src/kapimart-release`,recipe:`/fakehome/src/kapimart-release/kapi.yaml`,missing:!1}]},{key:`prj_movedaway`,name:`Old Handbook`,last_active:`2026-08-02T11:00:00Z`,checkouts:[{path:`/fakehome/projects/handbook`,recipe:`/fakehome/projects/handbook/kapi.yaml`,missing:!0}]},{key:`prj_elsewhere`,name:`Field Guide`,last_active:`2026-09-10T16:45:00Z`,checkouts:[]}])}},Q={args:{startHereDismissed:!0,workspace:null,workspaceError:Error(`workspace: /fakehome/Dropbox/kapi is inside a synchronized folder`)}},on=[`FirstRun`,`FirstRunDark`,`OneProjectWorking`,`OneProjectWorkingDark`,`SeveralProjects`,`SeveralProjectsDark`,`WithWorkspaceRules`,`WithWorkspaceRulesDark`,`ReadOnlyWorkspace`,`ReadOnlyWorkspaceDark`,`LongContent`,`WithDocumentConflict`,`CheckoutsAndLosses`,`WorkspaceUnreadable`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: { workspace: workspace([]) },
}`,...z.parameters?.docs?.source},description:{story:`The first run: nothing has registered, nothing is recorded, and Get started
carries the screen. The counts wait until there is a project to count.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{ args: FirstRun.args, globals: dark }`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    workspace: workspaceOf(ONE_PROJECT_ROWS),
    hasOpenProject: true,
  },
}`,...V.parameters?.docs?.source},description:{story:`One project with four new items while claude-code is working in it: the row
carries claude-code's mark and a working chip, and Get started comes last.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{ args: OneProjectWorking.args, globals: dark }`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    workspace: workspaceOf(SEVERAL_ROWS),
    startHereDismissed: true,
  },
}`,...U.parameters?.docs?.source},description:{story:`Several projects, newest session first. KapiMart holds a disagreement, so
its row carries a "1 needs you" chip and reads Decide, and "needs you" is
the one count in the warning ink. Field Guide is quiet and has no row under
What's new.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{ args: SeveralProjects.args, globals: dark }`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    workspace: workspaceOf(SEVERAL_ROWS),
    workspaceRules: WORKSPACE_RULES,
    startHereDismissed: true,
  },
}`,...G.parameters?.docs?.source},description:{story:`Two rules hold in every project: one kept in a review, one merged.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{ args: WithWorkspaceRules.args, globals: dark }`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    startHereDismissed: true,
    workspace: workspaceOf(ONE_PROJECT_ROWS, true),
  },
}`,...q.parameters?.docs?.source},description:{story:`A workspace directory that refuses writes: readable, and nothing new joins.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{ args: ReadOnlyWorkspace.args, globals: dark }`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source},description:{story:`Long names: a project name, a voice profile and a workspace directory that
each run past their column truncate in place, with the whole value in the
tooltip.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:`A .kpz outside every project was replaced on disk while it held an edit:
its other version waits on the home to be rebased or discarded.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source},description:{story:`Two worktrees of one repository are one project with two places to open it
from; a checkout that went away is shown as missing rather than dropped; and
a project only ever opened on another machine still opens, on its context.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    startHereDismissed: true,
    workspace: null,
    workspaceError: new Error("workspace: /fakehome/Dropbox/kapi is inside a synchronized folder"),
  },
}`,...Q.parameters?.docs?.source},description:{story:`The workspace could not be opened at all.`,...Q.parameters?.docs?.description}}}})))()}$();export{Z as CheckoutsAndLosses,z as FirstRun,B as FirstRunDark,Y as LongContent,V as OneProjectWorking,H as OneProjectWorkingDark,q as ReadOnlyWorkspace,J as ReadOnlyWorkspaceDark,U as SeveralProjects,W as SeveralProjectsDark,X as WithDocumentConflict,G as WithWorkspaceRules,K as WithWorkspaceRulesDark,Q as WorkspaceUnreadable,on as __namedExportsOrder,L as default};