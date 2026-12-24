import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ad as t,Ho as n,Md as r,Qu as i,Ro as a,Ul as o,Vl as s,Xr as c,Xu as l,Yu as u,Zu as d,fn as f,jd as ee,s as p,vu as m,wn as te,yu as h}from"./iframe-DlXHffeW.js";import{n as g,t as _}from"./useQuery-GvfxoIKq.js";import{n as v,t as y}from"./useMutation-CJGSEBgz.js";import{n as ne,t as b}from"./useProjectStoreSync-N6PpT2S5.js";import{n as x,t as S}from"./sparkles-NwAo5FkT.js";import{r as re,t as C}from"./useApi-CZbBYVIT.js";import{n as ie,t as w}from"./queryKeys-Bekr5Txp.js";import{n as ae,t as T}from"./useInvalidateOnEvent-BfGI2vGu.js";import{n as E,t as D}from"./ConnectAICard-dl9_W36G.js";import{r as O,t as oe}from"./guides-AEcPWb7m.js";import{x as k}from"./screens-CjTlGY8-.js";import{t as A}from"./src-DNICWJzP.js";import{n as j,t as se}from"./FilePreview-CCbZWMkV.js";import{L as M,P as N,t as P}from"./fixtures-BJOe6V7_.js";import{t as ce}from"./screenTargets-BIU8eUEw.js";function le(e){return/no AI provider configured/.test(String(e?.message??e))}function F({tabID:e,projectName:t,summary:r,deeperLookModel:i,onDecide:o,onNavigate:l,onOpenReader:u,setupPending:ee,standing:p}){let m=te(),h=d(),_=ie.overviewSummary(e),y=g({queryKey:_,queryFn:()=>C.overviewSummary(e),enabled:!r,placeholderData:e=>e});ae([`project:extracted`,`project-files-changed`,`workspace:changed`],[_]);let{syncing:b}=ne(e),x=L.useRef(b);L.useEffect(()=>{x.current&&!b&&h.invalidateQueries({queryKey:_}),x.current=b},[b,h,_]);let S=r??y.data??null,re=v({mutationFn:()=>C.dismissOverviewSteps(e),onSettled:()=>h.invalidateQueries({queryKey:_})}),w=v({mutationFn:()=>C.runChecks(e,{id:``,name:``,languages:S?.target_languages??[]}),onSettled:()=>h.invalidateQueries({queryKey:_})});L.useEffect(()=>{r||!S||b||w.isPending||S.findings!==null||S.files===0||z.has(e)||(z.add(e),w.mutate())},[r,S,b,w,e]);let T=ie.deeperLookModel(e),E=g({queryKey:T,queryFn:()=>C.deeperLookModel(e),enabled:!i}),O=i??E.data??null,[A,j]=L.useState(!1),[M,N]=L.useState(null),P=v({mutationFn:()=>C.deeperLook(e),onMutate:()=>N(null),onSuccess:e=>{e&&N(e)},onError:e=>{le(e)&&(h.invalidateQueries({queryKey:T}),j(!0))},onSettled:()=>h.invalidateQueries({queryKey:_})});L.useEffect(()=>{if(!M)return;let e=setTimeout(()=>N(null),B);return()=>clearTimeout(e)},[M]);let[F,V]=L.useState(null),H=L.useRef(null);return S?R.jsx(c,{className:`h-full`,children:R.jsx(k,{projectName:t,summary:S,running:w.isPending,runError:w.error,onRun:()=>w.mutate(),onDismissSteps:r?void 0:()=>re.mutate(),onStepsGuide:m?()=>m.start(oe.project):void 0,standing:p,deeperLook:R.jsx(I,{state:{model:O?.connected?O.model??O.provider??``:null,pending:O===null,running:P.isPending,result:M,error:P.error&&!le(P.error)?P.error:void 0},disabled:S.files===0,onRun:()=>{O!==null&&(O.connected?P.mutate():j(e=>!e))}}),connectAI:A&&O&&!O.connected&&R.jsx(D,{description:s(`88F7lFxcdd0`,`Pick the model kapi reads your files with. You can change it any time in Settings.`),onConfigured:()=>{j(!1),h.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>{e.kind===`rules`?o(e.row):e.kind===`reader`?u?.(e.path):l(ce(e))},canNavigate:e=>e.kind!==`reader`||!!u,setupPending:ee,onShowFiles:()=>H.current?.scrollIntoView({behavior:`smooth`}),onPreviewFile:V,addFiles:R.jsx(a,{size:`sm`,variant:`outline`,onClick:async()=>{let t=await C.addFilesDialog(e,``);t&&t.length>0&&h.invalidateQueries({queryKey:_})},children:s(`4d38P50g48h`,`Add files`)}),filePreview:R.jsx(se,{tabID:e,filePath:F?.path??null,filename:F?.relative??``,onClose:()=>V(null)}),filesRef:H})}):y.error?R.jsx(`div`,{className:`p-6`,children:R.jsx(n,{error:y.error,title:s(`gpgb7lgkdBD`,`The project could not be read`)})}):R.jsx(`div`,{className:`p-6`,children:R.jsx(f,{})})}function I({state:e,disabled:t,onRun:r}){let{model:i,pending:o,running:c,result:l,error:u}=e,d=s(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return c?d=null:l&&l.filed>0?d=s(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:l.filed,model:l.model}):l&&(d=s(`9Cj2cjzBPO1`,`Nothing more to suggest`)),R.jsxs(`div`,{className:`space-y-2 pt-2`,children:[R.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[R.jsxs(a,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":i!==null,disabled:o||c||t,onClick:r,children:[c?R.jsx(f,{size:`sm`}):R.jsx(S,{size:14}),c?s(`8zEVbKlReRK`,`Reading with {model}`,{model:i??``}):R.jsx(R.Fragment,{children:s(`c1C37xj3je3`,`Deeper look with AI`)})]}),d&&R.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":l?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:d})]}),!!u&&R.jsx(n,{error:u,title:s(`fshVkwxSb02`,`The deeper look did not run`)})]})}var L,R,z,B;function V(){return(V=e((()=>{o(),L=t(),y(),_(),l(),x(),p(),A(),re(),E(),w(),T(),b(),j(),O(),R=i(),z=new Set,B=6e3})))()}function H(e){let t=new m({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return W.jsx(u,{client:t,children:W.jsx(`div`,{className:`h-[56rem]`,children:W.jsx(e,{})})})}function U({state:e,summary:t=M,connectAI:n}){return W.jsx(k,{projectName:`Fernwell`,summary:t,onRun:G(),navigate:G(),deeperLook:W.jsx(I,{state:e,onRun:G()}),connectAI:n})}var W,G,K,q,J,Y,X,Z,Q,$;function ue(){return(ue=e((()=>{ee(),o(),h(),l(),A(),P(),V(),E(),W=i(),r(),{fn:G}=__STORYBOOK_MODULE_TEST__,K={title:`Pages/OverviewPage`,component:F,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:M,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onDecide:G(),onNavigate:G()},decorators:[H],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},q={},J={render:()=>W.jsx(U,{state:{model:null},connectAI:W.jsx(D,{detection:{detected:[],configured:!1},description:s(`2597LkpQZ7P`,`Pick the model kapi reads your files with. You can change it any time in Settings.`)})})},Y={render:()=>W.jsx(U,{state:{model:`demo-stub`,running:!0}})},X={render:()=>W.jsx(U,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Z={render:()=>W.jsx(U,{summary:N,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},Q={render:()=>W.jsx(U,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},$=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{}`,...q.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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