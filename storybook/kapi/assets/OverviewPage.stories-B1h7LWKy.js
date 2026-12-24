import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$l as t,Bd as n,En as r,Hd as i,Ho as a,Ko as o,Ou as s,Qr as c,Vd as l,Zl as u,ad as d,cd as f,fn as p,ku as m,od as h,s as g,sd as ee}from"./iframe-B22hKKw7.js";import{n as te,t as _}from"./useQuery-BUiPI7d_.js";import{n as v,t as y}from"./useMutation-BdusWsGF.js";import{n as b,t as x}from"./sparkles-Bicx3R2p.js";import{r as S,t as C}from"./useApi-BYoZcuu3.js";import{n as w,t as T}from"./queryKeys-CYE-6Rxq.js";import{v as E}from"./screens-haNxRL9o.js";import{t as D}from"./src-DFdTDYE9.js";import{n as O,t as k}from"./ConnectAICard-5a9LwHHJ.js";import{r as A,t as ne}from"./guides-DZZuAbZE.js";import{F as j,R as M,t as re}from"./fixtures-D9SrOAGr.js";import{i as ie,t as ae}from"./screenTargets-DDY3v67r.js";import{a as N,i as P,r as oe,t as se}from"./DocumentsPage-CqSurwld.js";function F(e){return/no AI provider configured/.test(String(e?.message??e))}function ce({tabID:e,projectName:t,summary:n,deeperLookModel:i,onNavigate:a,setupPending:s,standing:l}){let d=r(),f=ee(),m=w.overviewSummary(e),{summary:h,error:g,syncing:_}=N(e,n),y=v({mutationFn:()=>C.dismissOverviewSteps(e),onSettled:()=>f.invalidateQueries({queryKey:m})}),b=v({mutationFn:()=>C.runChecks(e,{id:``,name:``,languages:h?.target_languages??[]}),onSettled:()=>f.invalidateQueries({queryKey:m})});L.useEffect(()=>{n||!h||_||b.isPending||h.findings!==null||h.files===0||z.has(e)||(z.add(e),b.mutate())},[n,h,_,b,e]);let x=w.deeperLookModel(e),S=te({queryKey:x,queryFn:()=>C.deeperLookModel(e),enabled:!i}),T=i??S.data??null,[D,O]=L.useState(!1),[A,j]=L.useState(null),M=v({mutationFn:()=>C.deeperLook(e),onMutate:()=>j(null),onSuccess:e=>{e&&j(e)},onError:e=>{F(e)&&(f.invalidateQueries({queryKey:x}),O(!0))},onSettled:()=>f.invalidateQueries({queryKey:m})});return L.useEffect(()=>{if(!A)return;let e=setTimeout(()=>j(null),B);return()=>clearTimeout(e)},[A]),h?R.jsx(c,{className:`h-full`,children:R.jsx(E,{projectName:t,summary:h,running:b.isPending,runError:b.error,onRun:()=>b.mutate(),onDismissSteps:n?void 0:()=>y.mutate(),onStepsGuide:d?()=>d.start(ne.project):void 0,standing:l,deeperLook:R.jsx(I,{state:{model:T?.connected?T.model??T.provider??``:null,pending:T===null,running:M.isPending,result:A,error:M.error&&!F(M.error)?M.error:void 0},disabled:h.files===0,onRun:()=>{T!==null&&(T.connected?M.mutate():O(e=>!e))}}),connectAI:D&&T&&!T.connected&&R.jsx(k,{description:u(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{O(!1),f.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>a(ae(e)),files:`elsewhere`,onShowFiles:()=>a(`content:documents`),setupPending:s,addFiles:R.jsx(se,{tabID:e})})}):g?R.jsx(`div`,{className:`p-6`,children:R.jsx(o,{error:g,title:u(`gpgb7lgkdBD`,`The project could not be read`)})}):R.jsx(`div`,{className:`p-6`,children:R.jsx(p,{})})}function I({state:e,disabled:t,onRun:n}){let{model:r,pending:i,running:s,result:c,error:l}=e,d=u(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return s?d=null:c&&c.filed>0?d=u(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:c.filed,model:c.model}):c&&(d=u(`9Cj2cjzBPO1`,`Nothing more to suggest`)),R.jsxs(`div`,{className:`space-y-2 pt-2`,children:[R.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[R.jsxs(a,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:i||s||t,onClick:n,children:[s?R.jsx(p,{size:`sm`}):R.jsx(x,{size:14}),s?u(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):R.jsx(R.Fragment,{children:u(`c1C37xj3je3`,`Deeper look with AI`)})]}),d&&R.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":c?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:d})]}),!!l&&R.jsx(o,{error:l,title:u(`fshVkwxSb02`,`The deeper look did not run`)})]})}var L,R,z,B;function V(){return(V=e((()=>{t(),L=n(),y(),_(),h(),b(),g(),D(),S(),O(),T(),ie(),P(),oe(),A(),R=f(),z=new Set,B=6e3})))()}function le(e){let t=new s({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return U.jsx(d,{client:t,children:U.jsx(`div`,{className:`h-[56rem]`,children:U.jsx(e,{})})})}function H({state:e,summary:t=M,connectAI:n}){return U.jsx(E,{projectName:`Fernwell`,summary:t,onRun:W(),navigate:W(),deeperLook:U.jsx(I,{state:e,onRun:W()}),connectAI:n})}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{l(),t(),m(),h(),D(),re(),V(),O(),U=f(),i(),{fn:W}=__STORYBOOK_MODULE_TEST__,G={title:`Pages/OverviewPage`,component:ce,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:M,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:W()},decorators:[le],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},K={},q={render:()=>U.jsx(H,{state:{model:null},connectAI:U.jsx(k,{detection:{detected:[],configured:!1},description:u(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},J={render:()=>U.jsx(H,{state:{model:`demo-stub`,running:!0}})},Y={render:()=>U.jsx(H,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},X={render:()=>U.jsx(H,{summary:j,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},Z={render:()=>U.jsx(H,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},Q=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{}`,...K.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DeeperLookMap
      state={{ model: null }}
      connectAI={
        <ConnectAICard
          detection={{ detected: [], configured: false }}
          description="Pick the model kapi reads your files with. You can change it any time in App settings."
        />
      }
    />
  ),
}`,...q.parameters?.docs?.source},description:{story:`No model connected: the deeper look's button opened the Connect your AI card.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <DeeperLookMap state={{ model: "demo-stub", running: true }} />,
}`,...J.parameters?.docs?.source},description:{story:`The connected model reads the files: the quiet progress state, with its name.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source},description:{story:`The run filed three suggestions, which appear as rows; the line says so for a few seconds.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source},description:{story:`The run found nothing the queue does not hold already.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DeeperLookMap
      state={{
        model: "claude-sonnet-4-5-20250929",
        error: new Error("anthropic: API error 401: the API key was not accepted"),
      }}
    />
  ),
}`,...Z.parameters?.docs?.source},description:{story:`A long model name, and a run that failed.`,...Z.parameters?.docs?.description}}}})))()}$();export{Y as DeeperLookDone,Z as DeeperLookFailed,q as DeeperLookNoModel,X as DeeperLookNothingMore,J as DeeperLookRunning,K as SuggestionsPending,Q as __namedExportsOrder,G as default};