import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Jd as t,Jo as n,Kd as r,Qo as ee,Xo as te,au as i,gl as a,gn as ne,hl as re,iu as o,kn as ie,md as s,nl as c,qd as l,ru as u,s as d,tl as ae,ua as f,yn as oe}from"./iframe-UgzfbQMv.js";import{n as p,t as se}from"./folder-open--M_0jzSL.js";import{i as m,o as h,s as g,t as _}from"./keptConflicts-BSgUnnQg.js";import{n as v,r as y,t as ce}from"./WorkspaceProjectRow-D4o4uZsw.js";import{r as le,t as b}from"./useApi-BVlu-DgO.js";import{n as x,t as ue}from"./queryKeys-CYE-6Rxq.js";import{n as S,t as C}from"./useShortenHome-BPAV_JKm.js";import{r as de,t as w}from"./useAppInit-DkWPZRql.js";import{n as et,t as tt}from"./ConnectAICard-C8CDOgB6.js";import{n as nt,t as rt}from"./RemoveProjectDialog-qneaX-ue.js";import{n as it,t as at}from"./StartHere-BWpM916W.js";import{n as ot,r as st,t as ct}from"./WhatsNew-wrujZjRK.js";import{n as lt,t as ut}from"./WorkspaceRules-DMgrTsDq.js";import{a as T,c as E,f as D,l as dt,r as en,u as tn}from"./standings-BfLGVzcS.js";function nn({conflicts:e,client:t,rebase:n,discard:r}){return O.jsx(h,{tabID:``,conflicts:e,source:A,client:t??k,rebase:n??((e,t)=>b.rebaseWorkspaceDocument(e,t)),discard:r??(async(e,t)=>{await b.discardWorkspaceDocument(e,t)}),release:async()=>{}})}var O,k,A;function j(){return(j=e((()=>{le(),ue(),g(),O=s(),k={read:async()=>null,apply:async e=>{let t=await b.applyWorkspaceDocument(JSON.stringify(e));return t?JSON.parse(t):null},describe:async()=>null,history:async()=>null},A={key:x.workspaceDocumentConflicts(),load:()=>b.getWorkspaceDocumentConflicts()}})))()}function rn({workspace:e,workspaceError:t,standings:r,workspaceRules:i,startHereDismissed:a,onDismissStartHere:s,hasOpenProject:c,onOpenWhatsNew:l,onOpenCheckout:d,onOpenContext:p,onForgetProject:m,onNewProject:h,onOpenProject:g,onCreateSampleProject:_,aiDetection:v,documentConflicts:y}){let[le,b]=M.useState(null),x=e?.projects??[],ue=M.useMemo(()=>de(e),[e]),S=r??ue,C=!t&&!!e&&x.length===0,w=!a&&N.jsx(at,{onDismiss:s,onCreateSampleProject:_,hasOpenProject:c});return N.jsxs(ne,{width:`wide`,"data-slot":`app-home`,className:`space-y-8`,children:[N.jsxs(`div`,{children:[N.jsx(oe,{help:`your-context`,className:`mb-4`,title:u(`b9kqZdk11gZ`,`All projects`),actions:N.jsxs(N.Fragment,{children:[e?.location&&N.jsx(an,{location:e.location}),e?.read_only&&N.jsx(f,{content:u(`2o437K1XjiL`,`This workspace is open for reading only, so nothing new registers here.`),children:N.jsx(te,{variant:`outline`,"data-slot":`workspace-read-only`,tabIndex:0,className:`text-[11px] font-normal text-muted-foreground`,children:o(`8Q1pkNtx4jh`,`{=m0} Read only`,{"=m0":N.jsx(re,{"aria-hidden":!0})})})})]})}),!C&&N.jsx(ot,{standings:S,projects:x.length})]}),N.jsx(`div`,{className:`empty:hidden`,children:N.jsx(nn,{conflicts:y})}),C&&w,!C&&N.jsx(ct,{standings:S,onOpen:l}),N.jsxs(`div`,{className:`flex flex-col gap-8 xl:flex-row xl:items-start [&>*]:min-w-0 [&>*]:flex-1`,children:[N.jsxs(`section`,{"data-slot":`home-projects`,"aria-labelledby":`home-projects-heading`,children:[N.jsxs(`div`,{className:`mb-1 flex items-center justify-between gap-3`,children:[N.jsx(`div`,{id:`home-projects-heading`,children:N.jsx(ie,{children:u(`cgKY9yeEJBs`,`Projects`)})}),N.jsxs(`div`,{className:`flex items-center gap-1`,children:[N.jsx(n,{variant:`ghost`,size:`sm`,onClick:h,children:o(`loXS0MZXbam`,`{=m0} New project`,{"=m0":N.jsx(ae,{size:14})})}),N.jsx(n,{variant:`ghost`,size:`sm`,onClick:g,children:o(`jyhKqUY4OMM`,`{=m0} Open a folder`,{"=m0":N.jsx(se,{size:14})})})]})]}),t?N.jsx(ee,{error:t,title:u(`2X9JLQqx6og`,`Your workspace could not be read`)}):x.length>0?N.jsx(`div`,{className:`divide-y divide-border/50`,children:x.map(e=>N.jsx(ce,{project:e,onOpenCheckout:d,onOpenContext:p,onRemove:b},e.key))}):e&&N.jsx(`p`,{className:`text-sm text-muted-foreground`,children:o(`bc9hbxTdCoU`,`Nothing here yet. Projects appear as soon as kapi runs in them, whether you open one here or run {=m0} in a folder.`,{"=m0":N.jsx(`code`,{className:`font-mono text-xs`,translate:`no`,children:`kapi`})})})]}),!C&&N.jsx(ut,{rules:i})]}),!C&&w,N.jsx(rt,{project:le,onClose:()=>b(null),onConfirm:m}),N.jsx(`div`,{className:`empty:hidden`,children:N.jsx(tt,{detection:v})})]})}function an({location:e}){let t=S();return N.jsx(f,{content:N.jsxs(`span`,{className:`block max-w-80`,children:[u(`1bTIxE73LR6`,`Where Kapi stores the context of every project you work on`),N.jsx(`span`,{className:`mt-0.5 block font-mono break-all`,translate:`no`,children:t(e)})]}),children:N.jsx(`span`,{"data-slot":`workspace-location`,tabIndex:0,translate:`no`,className:`max-w-40 truncate rounded-md border border-border/70 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground`,children:y(e)})})}var M,N;function P(){return(P=e((()=>{i(),M=r(),p(),a(),c(),d(),C(),w(),et(),nt(),it(),st(),j(),v(),lt(),N=s()})))()}function F(e){return{location:en,read_only:!1,projects:e}}var I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,on;function $(){return($=e((()=>{l(),P(),m(),tn(),t(),{fn:I}=__STORYBOOK_MODULE_TEST__,L={title:`Components/AppHome`,component:rn,tags:[`autodocs`],args:{workspaceRules:[],startHereDismissed:!1,hasOpenProject:!1,onDismissStartHere:I(),onOpenWhatsNew:I(),onOpenCheckout:I(),onOpenContext:I(),onForgetProject:I(),onNewProject:I(),onOpenProject:I(),onCreateSampleProject:I()},parameters:{layout:`fullscreen`}},R={theme:`dark`},z={args:{workspace:F([])}},B={args:z.args,globals:R},V={args:{workspace:D(T),hasOpenProject:!0}},H={args:V.args,globals:R},U={args:{workspace:D(E),startHereDismissed:!0}},W={args:U.args,globals:R},G={args:{workspace:D(E),workspaceRules:dt,startHereDismissed:!0}},K={args:G.args,globals:R},q={args:{startHereDismissed:!0,workspace:D(T,!0)}},J={args:q.args,globals:R},Y={args:{startHereDismissed:!0,workspace:{location:`/fakehome/Library/Application Support/kapi/workspaces/acme-documentation-team`,read_only:!1,projects:[{...E[0],name:`Acme Help Center and Developer Documentation Portal (2027 edition)`,voice:`acme-developer-documentation-voice`,context_files:{files:[`kapi/terms.yaml`],command:`kapi store import`,message:"this project has context files (kapi/terms.yaml) that are not imported into its store yet. Nothing in them applies until `kapi store import` imports them"}},...E.slice(1)]}}},X={args:{workspace:D(T),startHereDismissed:!0,documentConflicts:[{..._,doc:`/fakehome/handoff/loose.kpz!messages.json`}]}},Z={args:{startHereDismissed:!0,workspace:F([{key:`prj_kapimart`,name:`KapiMart`,last_active:`2026-09-21T08:05:00Z`,checkouts:[{path:`/fakehome/src/kapimart`,recipe:`/fakehome/src/kapimart/kapi.yaml`,missing:!1},{path:`/fakehome/src/kapimart-release`,recipe:`/fakehome/src/kapimart-release/kapi.yaml`,missing:!1}]},{key:`prj_movedaway`,name:`Old Handbook`,last_active:`2026-08-02T11:00:00Z`,checkouts:[{path:`/fakehome/projects/handbook`,recipe:`/fakehome/projects/handbook/kapi.yaml`,missing:!0}]},{key:`prj_elsewhere`,name:`Field Guide`,last_active:`2026-09-10T16:45:00Z`,checkouts:[]}])}},Q={args:{startHereDismissed:!0,workspace:null,workspaceError:Error(`workspace: /fakehome/Dropbox/kapi is inside a synchronized folder`)}},on=[`FirstRun`,`FirstRunDark`,`OneProjectWorking`,`OneProjectWorkingDark`,`SeveralProjects`,`SeveralProjectsDark`,`WithWorkspaceRules`,`WithWorkspaceRulesDark`,`ReadOnlyWorkspace`,`ReadOnlyWorkspaceDark`,`LongContent`,`WithDocumentConflict`,`CheckoutsAndLosses`,`WorkspaceUnreadable`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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