import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$d as t,Dn as n,Fn as r,Qd as i,Qo as a,Zd as o,au as s,el as ee,es as te,hl as c,ia as l,iu as u,ml as ne,ns as re,ou as d,s as f,tl as p,wn as ie,yd as m}from"./iframe-CUUKQz-0.js";import{n as ae,t as oe}from"./folder-open-DqYeANFX.js";import{n as se,t as ce}from"./KeptConflicts-Ch_3LUPq.js";import{r as le,t as h}from"./useApi-j3R_rxaM.js";import{n as g,t as _}from"./queryKeys-DSsWXWw_.js";import{n as v,t as y}from"./useShortenHome-BOlxxAIJ.js";import{r as ue,t as b}from"./useAppInit-D1Oxse_3.js";import{n as x,t as de}from"./ConnectAICard-C0wJuLRa.js";import{n as S,t as et}from"./RemoveProjectDialog-DXcFeYk1.js";import{n as C,t as tt}from"./StartHere-CBH4NZEk.js";import{n as nt,r as w,t as rt}from"./WhatsNew-BzKIJ9SR.js";import{n as T,r as it,t as at}from"./WorkspaceProjectRow-B1pz-zaM.js";import{n as ot,t as st}from"./WorkspaceRules-CbcJexzF.js";import{i as ct,t as lt}from"./keptConflicts-d8gJhMM2.js";import{a as E,c as D,f as O,l as ut,r as dt,u as en}from"./standings-BfLGVzcS.js";function tn({conflicts:e,client:t,rebase:n,discard:r}){return k.jsx(ce,{tabID:``,conflicts:e,source:j,client:t??A,rebase:n??((e,t)=>h.rebaseWorkspaceDocument(e,t)),discard:r??(async(e,t)=>{await h.discardWorkspaceDocument(e,t)}),release:async()=>{}})}var k,A,j;function nn(){return(nn=e((()=>{le(),_(),se(),k=m(),A={read:async()=>null,apply:async e=>{let t=await h.applyWorkspaceDocument(JSON.stringify(e));return t?JSON.parse(t):null},describe:async()=>null,history:async()=>null},j={key:g.workspaceDocumentConflicts(),load:()=>h.getWorkspaceDocumentConflicts()}})))()}function rn({workspace:e,workspaceError:t,standings:i,workspaceRules:o,startHereDismissed:c,onDismissStartHere:d,hasOpenProject:f,onOpenWhatsNew:p,onOpenCheckout:m,onOpenContext:ae,onForgetProject:se,onNewProject:ce,onOpenProject:le,onNavigate:h,onCreateSampleProject:g,aiDetection:_,documentConflicts:v}){let[y,b]=M.useState(null),x=e?.projects??[],S=M.useMemo(()=>ue(e),[e]),C=i??S,w=!t&&!!e&&x.length===0,T=!c&&N.jsx(tt,{onDismiss:d,onCreateSampleProject:g,hasOpenProject:f});return N.jsxs(ie,{width:`wide`,"data-slot":`app-home`,className:`space-y-8`,children:[N.jsxs(`div`,{children:[N.jsx(n,{help:`your-context`,className:`mb-4`,title:u(`17fgryidkD4`,`Your context`),actions:N.jsxs(N.Fragment,{children:[N.jsx(a,{variant:`link`,size:`sm`,"data-slot":`home-history`,className:`h-auto px-0`,onClick:()=>h(`history`),children:u(`5oJcEqiwmRD`,`History`)}),e?.location&&N.jsx(an,{location:e.location}),e?.read_only&&N.jsx(l,{content:u(`2o437K1XjiL`,`This workspace is open for reading only, so nothing new registers here.`),children:N.jsx(te,{variant:`outline`,"data-slot":`workspace-read-only`,tabIndex:0,className:`text-[11px] font-normal text-muted-foreground`,children:s(`8Q1pkNtx4jh`,`{=m0} Read only`,{"=m0":N.jsx(ne,{"aria-hidden":!0})})})})]})}),!w&&N.jsx(nt,{standings:C,projects:x.length})]}),N.jsx(`div`,{className:`empty:hidden`,children:N.jsx(tn,{conflicts:v})}),w&&T,!w&&N.jsx(rt,{standings:C,onOpen:p}),N.jsxs(`div`,{className:`flex flex-col gap-8 xl:flex-row xl:items-start [&>*]:min-w-0 [&>*]:flex-1`,children:[N.jsxs(`section`,{"data-slot":`home-projects`,"aria-labelledby":`home-projects-heading`,children:[N.jsxs(`div`,{className:`mb-1 flex items-center justify-between gap-3`,children:[N.jsx(`div`,{id:`home-projects-heading`,children:N.jsx(r,{children:u(`cgKY9yeEJBs`,`Projects`)})}),N.jsxs(`div`,{className:`flex items-center gap-1`,children:[N.jsx(a,{variant:`ghost`,size:`sm`,onClick:ce,children:s(`loXS0MZXbam`,`{=m0} New project`,{"=m0":N.jsx(ee,{size:14})})}),N.jsx(a,{variant:`ghost`,size:`sm`,onClick:le,children:s(`jyhKqUY4OMM`,`{=m0} Open a folder`,{"=m0":N.jsx(oe,{size:14})})})]})]}),t?N.jsx(re,{error:t,title:u(`2X9JLQqx6og`,`Your workspace could not be read`)}):x.length>0?N.jsx(`div`,{className:`divide-y divide-border/50`,children:x.map(e=>N.jsx(at,{project:e,onOpenCheckout:m,onOpenContext:ae,onRemove:b},e.key))}):e&&N.jsx(`p`,{className:`text-sm text-muted-foreground`,children:s(`bc9hbxTdCoU`,`Nothing here yet. Projects appear as soon as kapi runs in them, whether you open one here or run {=m0} in a folder.`,{"=m0":N.jsx(`code`,{className:`font-mono text-xs`,translate:`no`,children:`kapi`})})})]}),!w&&N.jsx(st,{rules:o})]}),!w&&T,N.jsx(et,{project:y,onClose:()=>b(null),onConfirm:se}),N.jsx(`div`,{className:`empty:hidden`,children:N.jsx(de,{detection:_})})]})}function an({location:e}){let t=v();return N.jsx(l,{content:N.jsxs(`span`,{className:`block max-w-80`,children:[u(`1bTIxE73LR6`,`Where Kapi stores the context of every project you work on`),N.jsx(`span`,{className:`mt-0.5 block font-mono break-all`,translate:`no`,children:t(e)})]}),children:N.jsx(`span`,{"data-slot":`workspace-location`,tabIndex:0,translate:`no`,className:`max-w-40 truncate rounded-md border border-border/70 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground`,children:it(e)})})}var M,N;function P(){return(P=e((()=>{d(),M=o(),ae(),c(),p(),f(),y(),b(),x(),S(),C(),w(),nn(),T(),ot(),N=m()})))()}function F(e){return{location:dt,read_only:!1,projects:e}}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,on;function $(){return($=e((()=>{i(),P(),ct(),en(),t(),{fn:I}=__STORYBOOK_MODULE_TEST__,L={title:`Components/AppHome`,component:rn,tags:[`autodocs`],args:{workspaceRules:[],startHereDismissed:!1,hasOpenProject:!1,onDismissStartHere:I(),onOpenWhatsNew:I(),onOpenCheckout:I(),onOpenContext:I(),onForgetProject:I(),onNewProject:I(),onOpenProject:I(),onNavigate:I(),onCreateSampleProject:I()},parameters:{layout:`fullscreen`}},R={theme:`dark`},z={args:{workspace:F([])}},B={args:z.args,globals:R},V={args:{workspace:O(E),hasOpenProject:!0}},H={args:V.args,globals:R},U={args:{workspace:O(D),startHereDismissed:!0}},W={args:U.args,globals:R},G={args:{workspace:O(D),workspaceRules:ut,startHereDismissed:!0}},K={args:G.args,globals:R},q={args:{startHereDismissed:!0,workspace:O(E,!0)}},J={args:q.args,globals:R},Y={args:{startHereDismissed:!0,workspace:{location:`/fakehome/Library/Application Support/kapi/workspaces/acme-documentation-team`,read_only:!1,projects:[{...D[0],name:`Acme Help Center and Developer Documentation Portal (2027 edition)`,voice:`acme-developer-documentation-voice`,context_files:{files:[`kapi/terms.yaml`],command:`kapi store import`,message:"this project has context files (kapi/terms.yaml) that are not imported into its store yet. Nothing in them applies until `kapi store import` imports them"}},...D.slice(1)]}}},X={args:{workspace:O(E),startHereDismissed:!0,documentConflicts:[{...lt,doc:`/fakehome/handoff/loose.kpz!messages.json`}]}},Z={args:{startHereDismissed:!0,workspace:F([{key:`prj_kapimart`,name:`KapiMart`,last_active:`2026-09-21T08:05:00Z`,checkouts:[{path:`/fakehome/src/kapimart`,recipe:`/fakehome/src/kapimart/kapi.yaml`,missing:!1},{path:`/fakehome/src/kapimart-release`,recipe:`/fakehome/src/kapimart-release/kapi.yaml`,missing:!1}]},{key:`prj_movedaway`,name:`Old Handbook`,last_active:`2026-08-02T11:00:00Z`,checkouts:[{path:`/fakehome/projects/handbook`,recipe:`/fakehome/projects/handbook/kapi.yaml`,missing:!0}]},{key:`prj_elsewhere`,name:`Field Guide`,last_active:`2026-09-10T16:45:00Z`,checkouts:[]}])}},Q={args:{startHereDismissed:!0,workspace:null,workspaceError:Error(`workspace: /fakehome/Dropbox/kapi is inside a synchronized folder`)}},on=[`FirstRun`,`FirstRunDark`,`OneProjectWorking`,`OneProjectWorkingDark`,`SeveralProjects`,`SeveralProjectsDark`,`WithWorkspaceRules`,`WithWorkspaceRulesDark`,`ReadOnlyWorkspace`,`ReadOnlyWorkspaceDark`,`LongContent`,`WithDocumentConflict`,`CheckoutsAndLosses`,`WorkspaceUnreadable`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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