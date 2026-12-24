import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ad as t,Bl as n,Hl as r,Ju as i,Lo as a,Vo as ee,Xu as te,Yr as o,Yu as s,Zu as c,_u as l,fn as u,jd as d,kd as ne,s as f,vu as p,wn as re}from"./iframe-CDjD7rGH.js";import{n as m,t as h}from"./useQuery-SyJBDZ1t.js";import{n as g,t as _}from"./useMutation-CKU4i7h8.js";import{n as ie,t as v}from"./useProjectStoreSync-StQeRome.js";import{n as y,t as b}from"./sparkles-CKmxhO9r.js";import{r as ae,t as x}from"./useApi-C8d-pqlo.js";import{n as S,t as C}from"./queryKeys-Bekr5Txp.js";import{n as oe,t as w}from"./useInvalidateOnEvent-DiXjs3CS.js";import{n as T,t as E}from"./ConnectAICard-Dw4Ch3X8.js";import{r as D,t as se}from"./guides-87G5HUio.js";import{p as O}from"./screens-DZC7j2Ze.js";import{t as k}from"./src-DvqMevY2.js";import{n as A,t as ce}from"./FilePreview-CEC4E9bU.js";import{C as j,E as M,t as N}from"./fixtures-B7XLCN3e.js";import{t as le}from"./screenTargets-BIU8eUEw.js";function P(e){return/no AI provider configured/.test(String(e?.message??e))}function F({tabID:e,projectName:t,summary:r,deeperLookModel:i,onDecide:s,onNavigate:c,onOpenReader:l,setupPending:d,standing:ne}){let f=re(),p=te(),h=S.overviewSummary(e),_=m({queryKey:h,queryFn:()=>x.overviewSummary(e),enabled:!r,placeholderData:e=>e});oe([`project:extracted`,`project-files-changed`,`workspace:changed`],[h]);let{syncing:v}=ie(e),y=L.useRef(v);L.useEffect(()=>{y.current&&!v&&p.invalidateQueries({queryKey:h}),y.current=v},[v,p,h]);let b=r??_.data??null,ae=g({mutationFn:()=>x.dismissOverviewSteps(e),onSettled:()=>p.invalidateQueries({queryKey:h})}),C=g({mutationFn:()=>x.runChecks(e,{id:``,name:``,languages:b?.target_languages??[]}),onSettled:()=>p.invalidateQueries({queryKey:h})});L.useEffect(()=>{r||!b||v||C.isPending||b.findings!==null||b.files===0||z.has(e)||(z.add(e),C.mutate())},[r,b,v,C,e]);let w=S.deeperLookModel(e),T=m({queryKey:w,queryFn:()=>x.deeperLookModel(e),enabled:!i}),D=i??T.data??null,[k,A]=L.useState(!1),[j,M]=L.useState(null),N=g({mutationFn:()=>x.deeperLook(e),onMutate:()=>M(null),onSuccess:e=>{e&&M(e)},onError:e=>{P(e)&&(p.invalidateQueries({queryKey:w}),A(!0))},onSettled:()=>p.invalidateQueries({queryKey:h})});L.useEffect(()=>{if(!j)return;let e=setTimeout(()=>M(null),B);return()=>clearTimeout(e)},[j]);let[F,V]=L.useState(null),H=L.useRef(null);return b?R.jsx(o,{className:`h-full`,children:R.jsx(O,{projectName:t,summary:b,running:C.isPending,runError:C.error,onRun:()=>C.mutate(),onDismissSteps:r?void 0:()=>ae.mutate(),onStepsGuide:f?()=>f.start(se.project):void 0,standing:ne,deeperLook:R.jsx(I,{state:{model:D?.connected?D.model??D.provider??``:null,pending:D===null,running:N.isPending,result:j,error:N.error&&!P(N.error)?N.error:void 0},disabled:b.files===0,onRun:()=>{D!==null&&(D.connected?N.mutate():A(e=>!e))}}),connectAI:k&&D&&!D.connected&&R.jsx(E,{description:n(`88F7lFxcdd0`,`Pick the model kapi reads your files with. You can change it any time in Settings.`),onConfigured:()=>{A(!1),p.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>{e.kind===`rules`?s(e.row):e.kind===`reader`?l?.(e.path):c(le(e))},canNavigate:e=>e.kind!==`reader`||!!l,setupPending:d,onShowFiles:()=>H.current?.scrollIntoView({behavior:`smooth`}),onPreviewFile:V,addFiles:R.jsx(a,{size:`sm`,variant:`outline`,onClick:async()=>{let t=await x.addFilesDialog(e,``);t&&t.length>0&&p.invalidateQueries({queryKey:h})},children:n(`4d38P50g48h`,`Add files`)}),filePreview:R.jsx(ce,{tabID:e,filePath:F?.path??null,filename:F?.relative??``,onClose:()=>V(null)}),filesRef:H})}):_.error?R.jsx(`div`,{className:`p-6`,children:R.jsx(ee,{error:_.error,title:n(`gpgb7lgkdBD`,`The project could not be read`)})}):R.jsx(`div`,{className:`p-6`,children:R.jsx(u,{})})}function I({state:e,disabled:t,onRun:r}){let{model:i,pending:te,running:o,result:s,error:c}=e,l=n(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return o?l=null:s&&s.filed>0?l=n(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:s.filed,model:s.model}):s&&(l=n(`9Cj2cjzBPO1`,`Nothing more to suggest`)),R.jsxs(`div`,{className:`space-y-2 pt-2`,children:[R.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[R.jsxs(a,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":i!==null,disabled:te||o||t,onClick:r,children:[o?R.jsx(u,{size:`sm`}):R.jsx(b,{size:14}),o?n(`8zEVbKlReRK`,`Reading with {model}`,{model:i??``}):R.jsx(R.Fragment,{children:n(`c1C37xj3je3`,`Deeper look with AI`)})]}),l&&R.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":s?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:l})]}),!!c&&R.jsx(ee,{error:c,title:n(`fshVkwxSb02`,`The deeper look did not run`)})]})}var L,R,z,B;function V(){return(V=e((()=>{r(),L=ne(),_(),h(),s(),y(),f(),k(),ae(),T(),C(),w(),v(),A(),D(),R=c(),z=new Set,B=6e3})))()}function H(e){let t=new l({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return W.jsx(i,{client:t,children:W.jsx(`div`,{className:`h-[56rem]`,children:W.jsx(e,{})})})}function U({state:e,summary:t=M,connectAI:n}){return W.jsx(O,{projectName:`Fernwell`,summary:t,onRun:G(),navigate:G(),deeperLook:W.jsx(I,{state:e,onRun:G()}),connectAI:n})}var W,G,K,q,J,Y,X,Z,Q,$;function ue(){return(ue=e((()=>{t(),r(),p(),s(),k(),N(),V(),T(),W=c(),d(),{fn:G}=__STORYBOOK_MODULE_TEST__,K={title:`Pages/OverviewPage`,component:F,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:M,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onDecide:G(),onNavigate:G()},decorators:[H],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},q={},J={render:()=>W.jsx(U,{state:{model:null},connectAI:W.jsx(E,{detection:{detected:[],configured:!1},description:n(`2597LkpQZ7P`,`Pick the model kapi reads your files with. You can change it any time in Settings.`)})})},Y={render:()=>W.jsx(U,{state:{model:`demo-stub`,running:!0}})},X={render:()=>W.jsx(U,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Z={render:()=>W.jsx(U,{summary:j,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},Q={render:()=>W.jsx(U,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},$=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{}`,...q.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source},description:{story:`No model connected: the deeper look's button opened the Connect your AI card.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <DeeperLookMap state={{ model: "demo-stub", running: true }} />,
}`,...Y.parameters?.docs?.source},description:{story:`The connected model reads the files: the quiet progress state, with its name.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:`The run filed three suggestions, which appear as rows; the line says so for a few seconds.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source},description:{story:`The run found nothing the queue does not hold already.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DeeperLookMap
      state={{
        model: "claude-sonnet-4-5-20250929",
        error: new Error("anthropic: API error 401: the API key was not accepted"),
      }}
    />
  ),
}`,...Q.parameters?.docs?.source},description:{story:`A long model name, and a run that failed.`,...Q.parameters?.docs?.description}}}})))()}ue();export{X as DeeperLookDone,Q as DeeperLookFailed,J as DeeperLookNoModel,Z as DeeperLookNothingMore,Y as DeeperLookRunning,q as SuggestionsPending,$ as __namedExportsOrder,K as default};