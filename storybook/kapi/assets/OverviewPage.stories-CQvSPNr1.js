import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$u as t,Hl as n,Ho as r,Md as i,Nd as a,Qu as ee,Ro as o,Wl as s,Xr as c,Xu as l,Zu as u,bu as d,fn as f,jd as te,s as p,wn as ne,yu as m}from"./iframe-BCjA6F7s.js";import{n as h,t as g}from"./useQuery-ByEb1zce.js";import{n as _,t as v}from"./useMutation-BlMpQN3b.js";import{n as re,t as y}from"./useProjectStoreSync-ByEQBY9y.js";import{n as b,t as x}from"./sparkles-B7y0vmc0.js";import{r as ie,t as S}from"./useApi-CZbBYVIT.js";import{n as C,t as w}from"./queryKeys-Bekr5Txp.js";import{n as ae,t as T}from"./useInvalidateOnEvent-BH_9jGkA.js";import{n as E,t as D}from"./ConnectAICard-CFNy-gPX.js";import{r as O,t as oe}from"./guides--mPfjLPU.js";import{v as se}from"./screens-C33YX_LW.js";import{t as k}from"./src-bOOmG3eT.js";import{n as A,t as ce}from"./FilePreview-DhSVYvdd.js";import{L as j,P as M,t as N}from"./fixtures-B6-1AmPd.js";import{t as le}from"./screenTargets-BIU8eUEw.js";function P(e){return/no AI provider configured/.test(String(e?.message??e))}function F({tabID:e,projectName:t,summary:i,deeperLookModel:a,onDecide:s,onNavigate:l,onOpenReader:u,setupPending:d,standing:te}){let p=ne(),m=ee(),g=C.overviewSummary(e),v=h({queryKey:g,queryFn:()=>S.overviewSummary(e),enabled:!i,placeholderData:e=>e});ae([`project:extracted`,`project-files-changed`,`workspace:changed`],[g]);let{syncing:y}=re(e),b=L.useRef(y);L.useEffect(()=>{b.current&&!y&&m.invalidateQueries({queryKey:g}),b.current=y},[y,m,g]);let x=i??v.data??null,ie=_({mutationFn:()=>S.dismissOverviewSteps(e),onSettled:()=>m.invalidateQueries({queryKey:g})}),w=_({mutationFn:()=>S.runChecks(e,{id:``,name:``,languages:x?.target_languages??[]}),onSettled:()=>m.invalidateQueries({queryKey:g})});L.useEffect(()=>{i||!x||y||w.isPending||x.findings!==null||x.files===0||z.has(e)||(z.add(e),w.mutate())},[i,x,y,w,e]);let T=C.deeperLookModel(e),E=h({queryKey:T,queryFn:()=>S.deeperLookModel(e),enabled:!a}),O=a??E.data??null,[k,A]=L.useState(!1),[j,M]=L.useState(null),N=_({mutationFn:()=>S.deeperLook(e),onMutate:()=>M(null),onSuccess:e=>{e&&M(e)},onError:e=>{P(e)&&(m.invalidateQueries({queryKey:T}),A(!0))},onSettled:()=>m.invalidateQueries({queryKey:g})});L.useEffect(()=>{if(!j)return;let e=setTimeout(()=>M(null),B);return()=>clearTimeout(e)},[j]);let[F,V]=L.useState(null),H=L.useRef(null);return x?R.jsx(c,{className:`h-full`,children:R.jsx(se,{projectName:t,summary:x,running:w.isPending,runError:w.error,onRun:()=>w.mutate(),onDismissSteps:i?void 0:()=>ie.mutate(),onStepsGuide:p?()=>p.start(oe.project):void 0,standing:te,deeperLook:R.jsx(I,{state:{model:O?.connected?O.model??O.provider??``:null,pending:O===null,running:N.isPending,result:j,error:N.error&&!P(N.error)?N.error:void 0},disabled:x.files===0,onRun:()=>{O!==null&&(O.connected?N.mutate():A(e=>!e))}}),connectAI:k&&O&&!O.connected&&R.jsx(D,{description:n(`88F7lFxcdd0`,`Pick the model kapi reads your files with. You can change it any time in Settings.`),onConfigured:()=>{A(!1),m.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>{e.kind===`rules`?s(e.row):e.kind===`reader`?u?.(e.path):l(le(e))},canNavigate:e=>e.kind!==`reader`||!!u,setupPending:d,onShowFiles:()=>H.current?.scrollIntoView({behavior:`smooth`}),onPreviewFile:V,addFiles:R.jsx(o,{size:`sm`,variant:`outline`,onClick:async()=>{let t=await S.addFilesDialog(e,``);t&&t.length>0&&m.invalidateQueries({queryKey:g})},children:n(`4d38P50g48h`,`Add files`)}),filePreview:R.jsx(ce,{tabID:e,filePath:F?.path??null,filename:F?.relative??``,onClose:()=>V(null)}),filesRef:H})}):v.error?R.jsx(`div`,{className:`p-6`,children:R.jsx(r,{error:v.error,title:n(`gpgb7lgkdBD`,`The project could not be read`)})}):R.jsx(`div`,{className:`p-6`,children:R.jsx(f,{})})}function I({state:e,disabled:t,onRun:i}){let{model:a,pending:ee,running:s,result:c,error:l}=e,u=n(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return s?u=null:c&&c.filed>0?u=n(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:c.filed,model:c.model}):c&&(u=n(`9Cj2cjzBPO1`,`Nothing more to suggest`)),R.jsxs(`div`,{className:`space-y-2 pt-2`,children:[R.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[R.jsxs(o,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":a!==null,disabled:ee||s||t,onClick:i,children:[s?R.jsx(f,{size:`sm`}):R.jsx(x,{size:14}),s?n(`8zEVbKlReRK`,`Reading with {model}`,{model:a??``}):R.jsx(R.Fragment,{children:n(`c1C37xj3je3`,`Deeper look with AI`)})]}),u&&R.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":c?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:u})]}),!!l&&R.jsx(r,{error:l,title:n(`fshVkwxSb02`,`The deeper look did not run`)})]})}var L,R,z,B;function V(){return(V=e((()=>{s(),L=te(),v(),g(),u(),b(),p(),k(),ie(),E(),w(),T(),y(),A(),O(),R=t(),z=new Set,B=6e3})))()}function H(e){let t=new m({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return W.jsx(l,{client:t,children:W.jsx(`div`,{className:`h-[56rem]`,children:W.jsx(e,{})})})}function U({state:e,summary:t=j,connectAI:n}){return W.jsx(se,{projectName:`Fernwell`,summary:t,onRun:G(),navigate:G(),deeperLook:W.jsx(I,{state:e,onRun:G()}),connectAI:n})}var W,G,K,q,J,Y,X,Z,Q,$;function ue(){return(ue=e((()=>{i(),s(),d(),u(),k(),N(),V(),E(),W=t(),a(),{fn:G}=__STORYBOOK_MODULE_TEST__,K={title:`Pages/OverviewPage`,component:F,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:j,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onDecide:G(),onNavigate:G()},decorators:[H],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},q={},J={render:()=>W.jsx(U,{state:{model:null},connectAI:W.jsx(D,{detection:{detected:[],configured:!1},description:n(`2597LkpQZ7P`,`Pick the model kapi reads your files with. You can change it any time in Settings.`)})})},Y={render:()=>W.jsx(U,{state:{model:`demo-stub`,running:!0}})},X={render:()=>W.jsx(U,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Z={render:()=>W.jsx(U,{summary:M,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},Q={render:()=>W.jsx(U,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},$=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{}`,...q.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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