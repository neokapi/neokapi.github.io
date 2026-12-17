import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gd as t,Kd as n,Mn as r,Nu as i,Pu as a,Ql as o,Xo as s,bn as ee,dd as c,es as l,eu as u,fd as d,pd as f,qd as te,ri as ne,s as p,ud as m}from"./iframe-B6ToLtzQ.js";import{n as h,t as g}from"./useQuery-CzMirnXr.js";import{n as _,t as v}from"./useMutation-C5lYxU-Z.js";import{n as re,t as y}from"./useProjectStoreSync-J9GKB-a_.js";import{n as b,t as x}from"./sparkles-CIsPAaps.js";import{r as ie,t as S}from"./useApi-5ixDvuQ9.js";import{n as ae,t as C}from"./queryKeys-DSsWXWw_.js";import{n as oe,t as w}from"./useInvalidateOnEvent-DiJEbB2V.js";import{n as T,t as E}from"./ConnectAICard-DvH8_58-.js";import{r as D,t as se}from"./guides-CLugkPXv.js";import{p as O}from"./screens-Cvvihp27.js";import{t as k}from"./src-DGtmLFUl.js";import{n as A,t as ce}from"./FilePreview-ei7DLVVT.js";import{S as j,t as M,y as N}from"./fixtures-CW68uWYg.js";function P(e,t){let n=`reader:${encodeURIComponent(e)}`;return t?`${n}:${encodeURIComponent(t)}`:n}function le(e){switch(e.kind){case`overview`:return`map`;case`reader`:return P(e.path,e.block);case`rules`:return e.row?`context:rules:${e.row}`:`context:rules`;case`kept`:return`context:atlas`;case`checks`:return`checks`;case`blocks`:return`context:explorer`;case`setup`:return`setup`;case`connect-assistant`:return`project-settings:assistants`;case`share`:return`project-settings:share`}}function F(e){return/no AI provider configured/.test(String(e?.message??e))}function I({tabID:e,projectName:t,summary:n,deeperLookModel:i,onDecide:a,onNavigate:c,onOpenReader:u,setupPending:f,standing:te}){let p=r(),m=d(),g=ae.overviewSummary(e),v=h({queryKey:g,queryFn:()=>S.overviewSummary(e),enabled:!n,placeholderData:e=>e});oe([`project:extracted`,`project-files-changed`,`workspace:changed`],[g]);let{syncing:y}=re(e),b=(0,R.useRef)(y);(0,R.useEffect)(()=>{b.current&&!y&&m.invalidateQueries({queryKey:g}),b.current=y},[y,m,g]);let x=n??v.data??null,ie=_({mutationFn:()=>S.dismissOverviewSteps(e),onSettled:()=>m.invalidateQueries({queryKey:g})}),C=_({mutationFn:()=>S.runChecks(e,{id:``,name:``,languages:x?.target_languages??[]}),onSettled:()=>m.invalidateQueries({queryKey:g})});(0,R.useEffect)(()=>{n||!x||y||C.isPending||x.findings!==null||x.files===0||B.has(e)||(B.add(e),C.mutate())},[n,x,y,C,e]);let w=ae.deeperLookModel(e),T=h({queryKey:w,queryFn:()=>S.deeperLookModel(e),enabled:!i}),D=i??T.data??null,[k,A]=(0,R.useState)(!1),[j,M]=(0,R.useState)(null),N=_({mutationFn:()=>S.deeperLook(e),onMutate:()=>M(null),onSuccess:e=>{e&&M(e)},onError:e=>{F(e)&&(m.invalidateQueries({queryKey:w}),A(!0))},onSettled:()=>m.invalidateQueries({queryKey:g})});(0,R.useEffect)(()=>{if(!j)return;let e=setTimeout(()=>M(null),V);return()=>clearTimeout(e)},[j]);let[P,I]=(0,R.useState)(null),H=(0,R.useRef)(null);return x?(0,z.jsx)(ne,{className:`h-full`,children:(0,z.jsx)(O,{projectName:t,summary:x,running:C.isPending,runError:C.error,onRun:()=>C.mutate(),onDismissSteps:n?void 0:()=>ie.mutate(),onStepsGuide:p?()=>p.start(se.project):void 0,standing:te,deeperLook:(0,z.jsx)(L,{state:{model:D?.connected?D.model??D.provider??``:null,pending:D===null,running:N.isPending,result:j,error:N.error&&!F(N.error)?N.error:void 0},disabled:x.files===0,onRun:()=>{D!==null&&(D.connected?N.mutate():A(e=>!e))}}),connectAI:k&&D&&!D.connected&&(0,z.jsx)(E,{description:o(`88F7lFxcdd0`,`Pick the model kapi reads your files with. You can change it any time in Settings.`),onConfigured:()=>{A(!1),m.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>{e.kind===`rules`?a(e.row):e.kind===`reader`?u?.(e.path):c(le(e))},canNavigate:e=>e.kind!==`reader`||!!u,setupPending:f,onShowFiles:()=>H.current?.scrollIntoView({behavior:`smooth`}),onPreviewFile:I,addFiles:(0,z.jsx)(s,{size:`sm`,variant:`outline`,onClick:async()=>{let t=await S.addFilesDialog(e,``);t&&t.length>0&&m.invalidateQueries({queryKey:g})},children:o(`4d38P50g48h`,`Add files`)}),filePreview:(0,z.jsx)(ce,{tabID:e,filePath:P?.path??null,filename:P?.relative??``,onClose:()=>I(null)}),filesRef:H})}):v.error?(0,z.jsx)(`div`,{className:`p-6`,children:(0,z.jsx)(l,{error:v.error,title:o(`gpgb7lgkdBD`,`The project could not be read`)})}):(0,z.jsx)(`div`,{className:`p-6`,children:(0,z.jsx)(ee,{})})}function L({state:e,disabled:t,onRun:n}){let{model:r,pending:i,running:a,result:c,error:u}=e,d=o(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return a?d=null:c&&c.filed>0?d=o(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:c.filed,model:c.model}):c&&(d=o(`9Cj2cjzBPO1`,`Nothing more to suggest`)),(0,z.jsxs)(`div`,{className:`space-y-2 pt-2`,children:[(0,z.jsxs)(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[(0,z.jsxs)(s,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:i||a||t,onClick:n,children:[a?(0,z.jsx)(ee,{size:`sm`}):(0,z.jsx)(x,{size:14}),a?o(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):(0,z.jsx)(z.Fragment,{children:o(`c1C37xj3je3`,`Deeper look with AI`)})]}),d&&(0,z.jsx)(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":c?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:d})]}),!!u&&(0,z.jsx)(l,{error:u,title:o(`fshVkwxSb02`,`The deeper look did not run`)})]})}var R,z,B,V;function H(){return(H=e((()=>{u(),R=t(),v(),g(),c(),b(),p(),k(),ie(),T(),C(),w(),y(),A(),D(),z=f(),B=new Set,V=6e3})))()}function ue(e){let t=new i({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return(0,W.jsx)(m,{client:t,children:(0,W.jsx)(`div`,{className:`h-[56rem]`,children:(0,W.jsx)(e,{})})})}function U({state:e,summary:t=j,connectAI:n}){return(0,W.jsx)(O,{projectName:`Fernwell`,summary:t,onRun:G(),navigate:G(),deeperLook:(0,W.jsx)(L,{state:e,onRun:G()}),connectAI:n})}var W,G,K,q,J,Y,X,Z,Q,$,de;function fe(){return(fe=e((()=>{n(),u(),a(),c(),k(),M(),H(),T(),W=f(),te(),{fn:G}=__STORYBOOK_MODULE_TEST__,K=`tab-fernwell`,q={title:`Pages/OverviewPage`,component:I,tags:[`autodocs`],args:{tabID:K,projectName:`Fernwell`,summary:j,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onDecide:G(),onNavigate:G()},decorators:[ue],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},J={},Y={render:()=>(0,W.jsx)(U,{state:{model:null},connectAI:(0,W.jsx)(E,{detection:{detected:[],configured:!1},description:o(`2597LkpQZ7P`,`Pick the model kapi reads your files with. You can change it any time in Settings.`)})})},X={render:()=>(0,W.jsx)(U,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>(0,W.jsx)(U,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>(0,W.jsx)(U,{summary:N,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>(0,W.jsx)(U,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},de=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{}`,...J.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DeeperLookMap
      state={{ model: null }}
      connectAI={
        <ConnectAICard
          detection={{ detected: [], configured: false }}
          description="Pick the model kapi reads your files with. You can change it any time in Settings."
        />
      }
    />
  ),
}`,...Y.parameters?.docs?.source},description:{story:`No model connected: the deeper look's button opened the Connect your AI card.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <DeeperLookMap state={{ model: "demo-stub", running: true }} />,
}`,...X.parameters?.docs?.source},description:{story:`The connected model reads the files: the quiet progress state, with its name.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DeeperLookMap
      state={{
        model: "demo-stub",
        result: {
          provider: "demo",
          model: "demo-stub",
          filed: 3,
          asked: 251,
          blocks: 251,
          tokens: 1200,
        },
      }}
    />
  ),
}`,...Z.parameters?.docs?.source},description:{story:`The run filed three suggestions, which appear as rows; the line says so for a few seconds.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DeeperLookMap
      summary={MAP_ALL_KEPT}
      state={{
        model: "demo-stub",
        result: {
          provider: "demo",
          model: "demo-stub",
          filed: 0,
          asked: 251,
          blocks: 251,
          tokens: 900,
        },
      }}
    />
  ),
}`,...Q.parameters?.docs?.source},description:{story:`The run found nothing the queue does not hold already.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DeeperLookMap
      state={{
        model: "claude-sonnet-4-5-20250929",
        error: new Error("anthropic: API error 401: the API key was not accepted"),
      }}
    />
  ),
}`,...$.parameters?.docs?.source},description:{story:`A long model name, and a run that failed.`,...$.parameters?.docs?.description}}}})))()}fe();export{Z as DeeperLookDone,$ as DeeperLookFailed,Y as DeeperLookNoModel,Q as DeeperLookNothingMore,X as DeeperLookRunning,J as SuggestionsPending,de as __namedExportsOrder,q as default};