import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$l as t,Dn as n,Fn as r,Gd as i,Kd as a,Ql as o,Qo as ee,Xc as te,Xo as s,Zc as c,dl as l,es as ne,eu as u,pd as d,qd as f,ra as p,s as m,ul as re,wn as ie}from"./iframe-CHrvSLO2.js";import{n as ae,t as oe}from"./folder-open-BPXUCLDy.js";import{n as se,t as ce}from"./KeptConflicts-D_xvDyAK.js";import{r as le,t as h}from"./useApi-CzRRkSU9.js";import{n as ue,t as g}from"./queryKeys-DSsWXWw_.js";import{n as _,t as v}from"./useShortenHome-D2c2zlOb.js";import{r as de,t as y}from"./useAppInit-BeTBb_Bq.js";import{n as b,t as fe}from"./ConnectAICard-B35f4VAJ.js";import{n as x,t as pe}from"./RemoveProjectDialog-DWXJvLHY.js";import{n as S,t as me}from"./StartHere-CGG_F6eQ.js";import{n as he,r as C,t as ge}from"./WhatsNew-CRTRWaG4.js";import{n as w,r as _e,t as ve}from"./WorkspaceProjectRow-CE7LiFgb.js";import{n as ye,t as be}from"./WorkspaceRules-Bzg9MvoN.js";import{i as xe,t as Se}from"./keptConflicts-d8gJhMM2.js";import{a as T,c as E,f as D,l as Ce,r as we,u as Te}from"./standings-BfLGVzcS.js";function Ee({conflicts:e,client:t,rebase:n,discard:r}){return(0,O.jsx)(ce,{tabID:``,conflicts:e,source:A,client:t??k,rebase:n??((e,t)=>h.rebaseWorkspaceDocument(e,t)),discard:r??(async(e,t)=>{await h.discardWorkspaceDocument(e,t)}),release:async()=>{}})}var O,k,A;function j(){return(j=e((()=>{le(),g(),se(),O=d(),k={read:async()=>null,apply:async e=>{let t=await h.applyWorkspaceDocument(JSON.stringify(e));return t?JSON.parse(t):null},describe:async()=>null,history:async()=>null},A={key:ue.workspaceDocumentConflicts(),load:()=>h.getWorkspaceDocumentConflicts()}})))()}function De({workspace:e,workspaceError:i,standings:a,workspaceRules:c,startHereDismissed:l,onDismissStartHere:u,hasOpenProject:d,onOpenWhatsNew:f,onOpenCheckout:m,onOpenContext:ae,onForgetProject:se,onNewProject:ce,onOpenProject:le,onNavigate:h,onCreateSampleProject:ue,aiDetection:g,documentConflicts:_}){let[v,y]=(0,M.useState)(null),b=e?.projects??[],x=(0,M.useMemo)(()=>de(e),[e]),S=a??x,C=!i&&!!e&&b.length===0,w=!l&&(0,N.jsx)(me,{onDismiss:u,onCreateSampleProject:ue,hasOpenProject:d});return(0,N.jsxs)(ie,{width:`wide`,"data-slot":`app-home`,className:`space-y-8`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(n,{help:`your-context`,className:`mb-4`,title:o(`17fgryidkD4`,`Your context`),actions:(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(s,{variant:`link`,size:`sm`,"data-slot":`home-history`,className:`h-auto px-0`,onClick:()=>h(`history`),children:o(`5oJcEqiwmRD`,`History`)}),e?.location&&(0,N.jsx)(Oe,{location:e.location}),e?.read_only&&(0,N.jsx)(p,{content:o(`2o437K1XjiL`,`This workspace is open for reading only, so nothing new registers here.`),children:(0,N.jsx)(ee,{variant:`outline`,"data-slot":`workspace-read-only`,tabIndex:0,className:`text-[11px] font-normal text-muted-foreground`,children:t(`8Q1pkNtx4jh`,`{=m0} Read only`,{"=m0":(0,N.jsx)(re,{"aria-hidden":!0})})})})]})}),!C&&(0,N.jsx)(he,{standings:S,projects:b.length})]}),(0,N.jsx)(`div`,{className:`empty:hidden`,children:(0,N.jsx)(Ee,{conflicts:_})}),C&&w,!C&&(0,N.jsx)(ge,{standings:S,onOpen:f}),(0,N.jsxs)(`div`,{className:`flex flex-col gap-8 xl:flex-row xl:items-start [&>*]:min-w-0 [&>*]:flex-1`,children:[(0,N.jsxs)(`section`,{"data-slot":`home-projects`,"aria-labelledby":`home-projects-heading`,children:[(0,N.jsxs)(`div`,{className:`mb-1 flex items-center justify-between gap-3`,children:[(0,N.jsx)(`div`,{id:`home-projects-heading`,children:(0,N.jsx)(r,{children:o(`cgKY9yeEJBs`,`Projects`)})}),(0,N.jsxs)(`div`,{className:`flex items-center gap-1`,children:[(0,N.jsx)(s,{variant:`ghost`,size:`sm`,onClick:ce,children:t(`loXS0MZXbam`,`{=m0} New project`,{"=m0":(0,N.jsx)(te,{size:14})})}),(0,N.jsx)(s,{variant:`ghost`,size:`sm`,onClick:le,children:t(`jyhKqUY4OMM`,`{=m0} Open a folder`,{"=m0":(0,N.jsx)(oe,{size:14})})})]})]}),i?(0,N.jsx)(ne,{error:i,title:o(`2X9JLQqx6og`,`Your workspace could not be read`)}):b.length>0?(0,N.jsx)(`div`,{className:`divide-y divide-border/50`,children:b.map(e=>(0,N.jsx)(ve,{project:e,onOpenCheckout:m,onOpenContext:ae,onRemove:y},e.key))}):e&&(0,N.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:t(`bc9hbxTdCoU`,`Nothing here yet. Projects appear as soon as kapi runs in them, whether you open one here or run {=m0} in a folder.`,{"=m0":(0,N.jsx)(`code`,{className:`font-mono text-xs`,translate:`no`,children:`kapi`})})})]}),!C&&(0,N.jsx)(be,{rules:c})]}),!C&&w,(0,N.jsx)(pe,{project:v,onClose:()=>y(null),onConfirm:se}),(0,N.jsx)(`div`,{className:`empty:hidden`,children:(0,N.jsx)(fe,{detection:g})})]})}function Oe({location:e}){let t=_();return(0,N.jsx)(p,{content:(0,N.jsxs)(`span`,{className:`block max-w-80`,children:[o(`1bTIxE73LR6`,`Where Kapi stores the context of every project you work on`),(0,N.jsx)(`span`,{className:`mt-0.5 block font-mono break-all`,translate:`no`,children:t(e)})]}),children:(0,N.jsx)(`span`,{"data-slot":`workspace-location`,tabIndex:0,translate:`no`,className:`max-w-40 truncate rounded-md border border-border/70 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground`,children:_e(e)})})}var M,N;function P(){return(P=e((()=>{u(),M=i(),ae(),l(),c(),m(),v(),y(),b(),x(),S(),C(),j(),w(),ye(),N=d()})))()}function F(e){return{location:we,read_only:!1,projects:e}}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,ke;function $(){return($=e((()=>{a(),P(),xe(),Te(),f(),{fn:I}=__STORYBOOK_MODULE_TEST__,L={title:`Components/AppHome`,component:De,tags:[`autodocs`],args:{workspaceRules:[],startHereDismissed:!1,hasOpenProject:!1,onDismissStartHere:I(),onOpenWhatsNew:I(),onOpenCheckout:I(),onOpenContext:I(),onForgetProject:I(),onNewProject:I(),onOpenProject:I(),onNavigate:I(),onCreateSampleProject:I()},parameters:{layout:`fullscreen`}},R={theme:`dark`},z={args:{workspace:F([])}},B={args:z.args,globals:R},V={args:{workspace:D(T),hasOpenProject:!0}},H={args:V.args,globals:R},U={args:{workspace:D(E),startHereDismissed:!0}},W={args:U.args,globals:R},G={args:{workspace:D(E),workspaceRules:Ce,startHereDismissed:!0}},K={args:G.args,globals:R},q={args:{startHereDismissed:!0,workspace:D(T,!0)}},J={args:q.args,globals:R},Y={args:{startHereDismissed:!0,workspace:{location:`/fakehome/Library/Application Support/kapi/workspaces/acme-documentation-team`,read_only:!1,projects:[{...E[0],name:`Acme Help Center and Developer Documentation Portal (2027 edition)`,voice:`acme-developer-documentation-voice`,context_files:{files:[`kapi/terms.yaml`],command:`kapi store import`,message:"this project has context files (kapi/terms.yaml) that are not imported into its store yet. Nothing in them applies until `kapi store import` imports them"}},...E.slice(1)]}}},X={args:{workspace:D(T),startHereDismissed:!0,documentConflicts:[{...Se,doc:`/fakehome/handoff/loose.kpz!messages.json`}]}},Z={args:{startHereDismissed:!0,workspace:F([{key:`prj_kapimart`,name:`KapiMart`,last_active:`2026-09-21T08:05:00Z`,checkouts:[{path:`/fakehome/src/kapimart`,recipe:`/fakehome/src/kapimart/kapi.yaml`,missing:!1},{path:`/fakehome/src/kapimart-release`,recipe:`/fakehome/src/kapimart-release/kapi.yaml`,missing:!1}]},{key:`prj_movedaway`,name:`Old Handbook`,last_active:`2026-08-02T11:00:00Z`,checkouts:[{path:`/fakehome/projects/handbook`,recipe:`/fakehome/projects/handbook/kapi.yaml`,missing:!0}]},{key:`prj_elsewhere`,name:`Field Guide`,last_active:`2026-09-10T16:45:00Z`,checkouts:[]}])}},Q={args:{startHereDismissed:!0,workspace:null,workspaceError:Error(`workspace: /fakehome/Dropbox/kapi is inside a synchronized folder`)}},ke=[`FirstRun`,`FirstRunDark`,`OneProjectWorking`,`OneProjectWorkingDark`,`SeveralProjects`,`SeveralProjectsDark`,`WithWorkspaceRules`,`WithWorkspaceRulesDark`,`ReadOnlyWorkspace`,`ReadOnlyWorkspaceDark`,`LongContent`,`WithDocumentConflict`,`CheckoutsAndLosses`,`WorkspaceUnreadable`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:`The workspace could not be opened at all.`,...Q.parameters?.docs?.description}}}})))()}$();export{Z as CheckoutsAndLosses,z as FirstRun,B as FirstRunDark,Y as LongContent,V as OneProjectWorking,H as OneProjectWorkingDark,q as ReadOnlyWorkspace,J as ReadOnlyWorkspaceDark,U as SeveralProjects,W as SeveralProjectsDark,X as WithDocumentConflict,G as WithWorkspaceRules,K as WithWorkspaceRulesDark,Q as WorkspaceUnreadable,ke as __namedExportsOrder,L as default};