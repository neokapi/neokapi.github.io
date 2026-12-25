import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$o as t,Cl as n,Jo as r,Sd as i,Tn as a,Zo as o,du as s,ef as c,fn as l,fu as u,hn as ee,ll as te,nf as d,pu as ne,s as re,tf as ie,ua as ae,ul as oe,wl as f}from"./iframe-DTwXDbyp.js";import{n as se,t as p}from"./folder-open-C3EbptMc.js";import{i as m,o as h,s as g,t as _}from"./keptConflicts-DUtb-3ZH.js";import{n as v,r as y,t as b}from"./WorkspaceProjectRow-BKT2ehxy.js";import{r as x,t as S}from"./useApi-DVSfXu9e.js";import{n as ce,t as le}from"./queryKeys-Dvfs6mo_.js";import{a as ue,i as de,r as et,s as tt,t as nt}from"./NeedsYou-CQDVntEs.js";import{t as rt}from"./src-CJOy8EwO.js";import{n as it,t as at}from"./useShortenHome-CZGLJ7eC.js";import{f as ot,i as st}from"./contextFeed-B9CtCvUF.js";import{n as ct,t as lt}from"./ConnectAICard-DpUV3xqf.js";import{n as ut,t as dt}from"./RemoveProjectDialog-BrxHpqZn.js";import{n as en,t as tn}from"./StartHere-BQZzgqum.js";import{a as nn,o as rn,s as an,t as on}from"./home-BmYKGHe1.js";import{n as sn,t as cn}from"./WorkspaceRules-C3DY-nV_.js";import{a as ln,i as C,n as un,o as dn,r as w,s as T,t as er}from"./standings-D7cKZ8CW.js";function tr({conflicts:e,client:t,rebase:n,discard:r}){return E.jsx(h,{tabID:``,conflicts:e,source:O,client:t??D,rebase:n??((e,t)=>S.rebaseWorkspaceDocument(e,t)),discard:r??(async(e,t)=>{await S.discardWorkspaceDocument(e,t)}),release:async()=>{}})}var E,D,O;function k(){return(k=e((()=>{x(),le(),g(),E=i(),D={read:async()=>null,apply:async e=>{let t=await S.applyWorkspaceDocument(JSON.stringify(e));return t?JSON.parse(t):null},describe:async()=>null,history:async()=>null},O={key:ce.workspaceDocumentConflicts(),load:()=>S.getWorkspaceDocumentConflicts()}})))()}function nr({workspace:e,workspaceError:t,feed:r,workspaceRules:i,startHereDismissed:a,onDismissStartHere:c,hasOpenProject:te,onOpenReview:d,onOpenActivity:ne,onOpenCheckout:re,onOpenContext:ie,onForgetProject:oe,onNewProject:f,onOpenProject:se,onCreateSampleProject:p,aiDetection:m,documentConflicts:h}){let[g,_]=A.useState(null),v=e?.projects??[],y=!t&&!!e&&v.length===0,b=!a&&j.jsx(tn,{onDismiss:c,onCreateSampleProject:p,hasOpenProject:te}),x=j.jsx(rr,{workspace:e,error:t,onNew:f,onOpen:se,onOpenCheckout:re,onOpenContext:ie,onRemove:_});return j.jsxs(l,{width:`wide`,"data-slot":`app-home`,className:`flex flex-col gap-8`,children:[j.jsx(ee,{help:`your-context`,className:`mb-0`,title:s(`b9kqZdk11gZ`,`All projects`),actions:j.jsxs(j.Fragment,{children:[e?.location&&j.jsx(ar,{location:e.location}),e?.read_only&&j.jsx(ae,{content:s(`2o437K1XjiL`,`This workspace is open for reading only, so nothing new registers here.`),children:j.jsx(o,{variant:`outline`,"data-slot":`workspace-read-only`,tabIndex:0,className:`text-[11px] font-normal text-muted-foreground`,children:u(`8Q1pkNtx4jh`,`{=m0} Read only`,{"=m0":j.jsx(n,{"aria-hidden":!0})})})})]})}),j.jsx(`div`,{className:`empty:hidden`,children:j.jsx(tr,{conflicts:h})}),y&&b,y?x:j.jsxs(`div`,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start`,children:[j.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[e&&j.jsx(ir,{projects:v,onOpen:d}),!t&&j.jsx(rn,{projectKey:null,feed:r,onOpen:ne})]}),j.jsxs(`aside`,{className:`min-w-0 space-y-8`,children:[x,j.jsx(cn,{rules:i})]})]}),!y&&b,j.jsx(dt,{project:g,onClose:()=>_(null),onConfirm:oe}),j.jsx(`div`,{className:`empty:hidden`,children:j.jsx(lt,{detection:m})})]})}function rr({workspace:e,error:n,onNew:i,onOpen:o,onOpenCheckout:c,onOpenContext:l,onRemove:ee}){let d=e?.projects??[];return j.jsxs(`section`,{"data-slot":`home-projects`,"aria-labelledby":`home-projects-heading`,children:[j.jsxs(`div`,{className:`mb-1 flex items-center justify-between gap-3`,children:[j.jsx(`div`,{id:`home-projects-heading`,children:j.jsx(a,{children:s(`cgKY9yeEJBs`,`Projects`)})}),j.jsxs(`div`,{className:`flex items-center gap-1`,children:[j.jsx(r,{variant:`ghost`,size:`sm`,onClick:i,children:u(`loXS0MZXbam`,`{=m0} New project`,{"=m0":j.jsx(te,{size:14})})}),j.jsx(r,{variant:`ghost`,size:`sm`,onClick:o,children:u(`jyhKqUY4OMM`,`{=m0} Open a folder`,{"=m0":j.jsx(p,{size:14})})})]})]}),n?j.jsx(t,{error:n,title:s(`2X9JLQqx6og`,`Your workspace could not be read`)}):d.length>0?j.jsx(`div`,{className:`divide-y divide-border/50`,children:d.map(e=>j.jsx(b,{project:e,onOpenCheckout:c,onOpenContext:l,onRemove:ee},e.key))}):e&&j.jsx(`p`,{className:`text-sm text-muted-foreground`,children:u(`bc9hbxTdCoU`,`Nothing here yet. Projects appear as soon as kapi runs in them, whether you open one here or run {=m0} in a folder.`,{"=m0":j.jsx(`code`,{className:`font-mono text-xs`,translate:`no`,children:`kapi`})})})]})}function ir({projects:e,onOpen:t}){let n=e.filter(e=>e.context?.unreadable),r=e.map(e=>({project:e,count:e.context?.unreadable?0:(e.context?.suggested??0)+(e.context?.conflicts??0)})).filter(e=>e.count>0).sort((e,t)=>t.count-e.count);return j.jsxs(et,{total:r.length>1?r.reduce((e,t)=>e+t.count,0):void 0,children:[r.map(({project:e,count:n})=>j.jsxs(ue,{count:n,"data-project":e.key,children:[j.jsx(`button`,{type:`button`,className:nt,onClick:()=>t(e),children:j.jsx(`span`,{translate:`no`,children:e.name})}),j.jsx(`span`,{className:`text-xs text-muted-foreground`,children:tt(`suggestion`,n)})]},e.key)),n.map(({key:e,name:t,context:n})=>j.jsx(de,{title:t,detail:n?.newer?s(`4lGKhuQx8eZ`,`A newer version of kapi wrote its data. Update Kapi Desktop to open it.`):n?.unreadable},e))]})}function ar({location:e}){let t=it();return j.jsx(ae,{content:j.jsxs(`span`,{className:`block max-w-80`,children:[s(`1bTIxE73LR6`,`Where Kapi stores the context of every project you work on`),j.jsx(`span`,{className:`mt-0.5 block font-mono break-all`,translate:`no`,children:t(e)})]}),children:j.jsx(`span`,{"data-slot":`workspace-location`,tabIndex:0,translate:`no`,className:`max-w-40 truncate rounded-md border border-border/70 px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground`,children:y(e)})})}var A,j;function M(){return(M=e((()=>{ne(),A=c(),se(),f(),oe(),rt(),re(),at(),ct(),ut(),en(),an(),k(),v(),sn(),j=i()})))()}function N(e){return{location:er,read_only:!1,projects:e}}var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,or;function $(){return($=e((()=>{ie(),M(),m(),ot(),nn(),dn(),d(),{fn:P}=__STORYBOOK_MODULE_TEST__,F={title:`Components/AppHome`,component:nr,tags:[`autodocs`],args:{workspaceRules:[],feed:on,startHereDismissed:!1,hasOpenProject:!1,onDismissStartHere:P(),onOpenReview:P(),onOpenActivity:P(),onOpenCheckout:P(),onOpenContext:P(),onForgetProject:P(),onNewProject:P(),onOpenProject:P(),onCreateSampleProject:P()},parameters:{layout:`fullscreen`}},I={theme:`dark`},L={args:{workspace:N([])}},R={args:L.args,globals:I},z={args:{workspace:T(w),hasOpenProject:!0}},B={args:z.args,globals:I},V={args:{workspace:T(C),startHereDismissed:!0}},H={args:V.args,globals:I},U={args:{workspace:T([...w,un]),startHereDismissed:!0}},W={args:{workspace:T(C.filter(e=>e.name===`Field Guide`)),feed:st,startHereDismissed:!0}},G={args:{workspace:T(C),workspaceRules:ln,startHereDismissed:!0}},K={args:G.args,globals:I},q={args:{startHereDismissed:!0,workspace:T(w,!0)}},J={args:q.args,globals:I},Y={args:{startHereDismissed:!0,workspace:{location:`/fakehome/Library/Application Support/kapi/workspaces/acme-documentation-team`,read_only:!1,projects:[{...C[0],name:`Acme Help Center and Developer Documentation Portal (2027 edition)`,voice:`acme-developer-documentation-voice`,context_files:{files:[`kapi/terms.yaml`],command:`kapi store import`,message:"this project has context files (kapi/terms.yaml) that are not imported into its store yet. Nothing in them applies until `kapi store import` imports them"}},...C.slice(1)]}}},X={args:{workspace:T(w),startHereDismissed:!0,documentConflicts:[{..._,doc:`/fakehome/handoff/loose.kpz!messages.json`}]}},Z={args:{startHereDismissed:!0,workspace:N([{key:`prj_kapimart`,name:`KapiMart`,last_active:`2026-09-21T08:05:00Z`,checkouts:[{path:`/fakehome/src/kapimart`,recipe:`/fakehome/src/kapimart/kapi.yaml`,missing:!1},{path:`/fakehome/src/kapimart-release`,recipe:`/fakehome/src/kapimart-release/kapi.yaml`,missing:!1}]},{key:`prj_movedaway`,name:`Old Handbook`,last_active:`2026-08-02T11:00:00Z`,checkouts:[{path:`/fakehome/projects/handbook`,recipe:`/fakehome/projects/handbook/kapi.yaml`,missing:!0}]},{key:`prj_elsewhere`,name:`Field Guide`,last_active:`2026-09-10T16:45:00Z`,checkouts:[]}])}},Q={args:{startHereDismissed:!0,workspace:null,workspaceError:Error(`workspace: /fakehome/Dropbox/kapi is inside a synchronized folder`)}},or=[`FirstRun`,`FirstRunDark`,`OneProject`,`OneProjectDark`,`SeveralProjects`,`SeveralProjectsDark`,`ProjectMadeByNewerKapi`,`NothingWaits`,`WithWorkspaceRules`,`WithWorkspaceRulesDark`,`ReadOnlyWorkspace`,`ReadOnlyWorkspaceDark`,`LongContent`,`WithDocumentConflict`,`CheckoutsAndLosses`,`WorkspaceUnreadable`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: { workspace: workspace([]) },
}`,...L.parameters?.docs?.source},description:{story:`The first run: no project yet, so Get started carries the page.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{ args: FirstRun.args, globals: dark }`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    workspace: workspaceOf(ONE_PROJECT_ROWS),
    hasOpenProject: true,
  },
}`,...z.parameters?.docs?.source},description:{story:`One project with four suggestions, what changed in it, and Get started last.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{ args: OneProject.args, globals: dark }`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    workspace: workspaceOf(SEVERAL_ROWS),
    startHereDismissed: true,
  },
}`,...V.parameters?.docs?.source},description:{story:`Several projects: a row for each one something waits in, with the number its
Review shows. Nothing waits in Field Guide, so it stands in the list alone.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{ args: SeveralProjects.args, globals: dark }`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    workspace: workspaceOf([...ONE_PROJECT_ROWS, NEWER_ROW]),
    startHereDismissed: true,
  },
}`,...U.parameters?.docs?.source},description:{story:`A newer version of kapi wrote the data of one project. The others are listed as ever.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    workspace: workspaceOf(SEVERAL_ROWS.filter((p) => p.name === "Field Guide")),
    feed: EMPTY_FEED,
    startHereDismissed: true,
  },
}`,...W.parameters?.docs?.source},description:{story:`Projects in which nothing waits and nothing has changed.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source},description:{story:`The workspace could not be opened at all.`,...Q.parameters?.docs?.description}}}})))()}$();export{Z as CheckoutsAndLosses,L as FirstRun,R as FirstRunDark,Y as LongContent,W as NothingWaits,z as OneProject,B as OneProjectDark,U as ProjectMadeByNewerKapi,q as ReadOnlyWorkspace,J as ReadOnlyWorkspaceDark,V as SeveralProjects,H as SeveralProjectsDark,X as WithDocumentConflict,G as WithWorkspaceRules,K as WithWorkspaceRulesDark,Q as WorkspaceUnreadable,or as __namedExportsOrder,F as default};