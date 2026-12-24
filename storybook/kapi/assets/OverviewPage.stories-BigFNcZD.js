import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{En as t,Gd as n,Kd as r,Ko as i,Mu as a,Nu as o,Wd as s,Xo as c,dd as l,fd as u,fn as d,ld as f,ni as ee,ru as p,s as m,tu as h,ud as g}from"./iframe--wvDcSrD.js";import{n as te,t as _}from"./useQuery-HtxXE70N.js";import{n as v,t as y}from"./useMutation-waQH2P2A.js";import{n as b,t as x}from"./sparkles-DXQCjkSQ.js";import{r as S,t as C}from"./useApi-pnvSmBbE.js";import{n as w,t as T}from"./queryKeys-CYE-6Rxq.js";import{v as E}from"./screens-Bti6lAVA.js";import{t as D}from"./src-CwMbNRfE.js";import{n as O,t as k}from"./ConnectAICard-Y_EaM_Dh.js";import{r as A,t as ne}from"./guides-7T0dPoIV.js";import{F as j,R as M,t as re}from"./fixtures-1XJWy_g6.js";import{i as ie,t as ae}from"./screenTargets-DOn3JEA6.js";import{a as oe,i as se,r as ce,t as N}from"./DocumentsPage-DBB3e-Jn.js";function P(e){return/no AI provider configured/.test(String(e?.message??e))}function le({tabID:e,projectName:n,summary:r,deeperLookModel:i,onNavigate:a,setupPending:o,standing:s}){let u=t(),f=l(),p=w.overviewSummary(e),{summary:m,error:g,syncing:_}=oe(e,r),y=v({mutationFn:()=>C.dismissOverviewSteps(e),onSettled:()=>f.invalidateQueries({queryKey:p})}),b=v({mutationFn:()=>C.runChecks(e,{id:``,name:``,languages:m?.target_languages??[]}),onSettled:()=>f.invalidateQueries({queryKey:p})});I.useEffect(()=>{r||!m||_||b.isPending||m.findings!==null||m.files===0||R.has(e)||(R.add(e),b.mutate())},[r,m,_,b,e]);let x=w.deeperLookModel(e),S=te({queryKey:x,queryFn:()=>C.deeperLookModel(e),enabled:!i}),T=i??S.data??null,[D,O]=I.useState(!1),[A,j]=I.useState(null),M=v({mutationFn:()=>C.deeperLook(e),onMutate:()=>j(null),onSuccess:e=>{e&&j(e)},onError:e=>{P(e)&&(f.invalidateQueries({queryKey:x}),O(!0))},onSettled:()=>f.invalidateQueries({queryKey:p})});return I.useEffect(()=>{if(!A)return;let e=setTimeout(()=>j(null),z);return()=>clearTimeout(e)},[A]),m?L.jsx(ee,{className:`h-full`,children:L.jsx(E,{projectName:n,summary:m,running:b.isPending,runError:b.error,onRun:()=>b.mutate(),onDismissSteps:r?void 0:()=>y.mutate(),onStepsGuide:u?()=>u.start(ne.project):void 0,standing:s,deeperLook:L.jsx(F,{state:{model:T?.connected?T.model??T.provider??``:null,pending:T===null,running:M.isPending,result:A,error:M.error&&!P(M.error)?M.error:void 0},disabled:m.files===0,onRun:()=>{T!==null&&(T.connected?M.mutate():O(e=>!e))}}),connectAI:D&&T&&!T.connected&&L.jsx(k,{description:h(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{O(!1),f.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>a(ae(e)),files:`elsewhere`,onShowFiles:()=>a(`content:documents`),setupPending:o,addFiles:L.jsx(N,{tabID:e})})}):g?L.jsx(`div`,{className:`p-6`,children:L.jsx(c,{error:g,title:h(`gpgb7lgkdBD`,`The project could not be read`)})}):L.jsx(`div`,{className:`p-6`,children:L.jsx(d,{})})}function F({state:e,disabled:t,onRun:n}){let{model:r,pending:a,running:o,result:s,error:l}=e,u=h(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return o?u=null:s&&s.filed>0?u=h(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:s.filed,model:s.model}):s&&(u=h(`9Cj2cjzBPO1`,`Nothing more to suggest`)),L.jsxs(`div`,{className:`space-y-2 pt-2`,children:[L.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[L.jsxs(i,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:a||o||t,onClick:n,children:[o?L.jsx(d,{size:`sm`}):L.jsx(x,{size:14}),o?h(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):L.jsx(L.Fragment,{children:h(`c1C37xj3je3`,`Deeper look with AI`)})]}),u&&L.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":s?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:u})]}),!!l&&L.jsx(c,{error:l,title:h(`fshVkwxSb02`,`The deeper look did not run`)})]})}var I,L,R,z;function B(){return(B=e((()=>{p(),I=s(),y(),_(),g(),b(),m(),D(),S(),O(),T(),ie(),se(),ce(),A(),L=u(),R=new Set,z=6e3})))()}function V(e){let t=new a({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return U.jsx(f,{client:t,children:U.jsx(`div`,{className:`h-[56rem]`,children:U.jsx(e,{})})})}function H({state:e,summary:t=M,connectAI:n}){return U.jsx(E,{projectName:`Fernwell`,summary:t,onRun:W(),navigate:W(),deeperLook:U.jsx(F,{state:e,onRun:W()}),connectAI:n})}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),p(),o(),g(),D(),re(),B(),O(),U=u(),r(),{fn:W}=__STORYBOOK_MODULE_TEST__,G={title:`Pages/OverviewPage`,component:le,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:M,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:W()},decorators:[V],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},K={},q={render:()=>U.jsx(H,{state:{model:null},connectAI:U.jsx(k,{detection:{detected:[],configured:!1},description:h(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},J={render:()=>U.jsx(H,{state:{model:`demo-stub`,running:!0}})},Y={render:()=>U.jsx(H,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},X={render:()=>U.jsx(H,{summary:j,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},Z={render:()=>U.jsx(H,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},Q=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{}`,...K.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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