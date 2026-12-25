import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{En as t,Fu as n,Jd as r,Jo as i,Kd as a,Pu as o,Qo as s,au as c,dd as l,fd as u,fn as d,ii as ee,md as f,pd as te,qd as p,ru as m,s as h}from"./iframe-UgzfbQMv.js";import{n as ne,t as g}from"./useQuery-CZzIDEDP.js";import{n as _,t as v}from"./useMutation-C0PINZVm.js";import{n as y,t as b}from"./sparkles-CuI4THOt.js";import{r as x,t as S}from"./useApi-BVlu-DgO.js";import{n as C,t as w}from"./queryKeys-CYE-6Rxq.js";import{g as T}from"./screens-Drwzld4I.js";import{t as E}from"./src-hO9Qhpu6.js";import{n as D,t as O}from"./ConnectAICard-C8CDOgB6.js";import{r as k,t as re}from"./guides-BwP81GNn.js";import{I as A,N as j,t as ie}from"./fixtures-oinBv6Vx.js";import{i as ae,t as M}from"./screenTargets-CarWH5g4.js";import{a as N,i as P,r as oe,t as se}from"./DocumentsPage-BXK1yTt9.js";function F(e){return/no AI provider configured/.test(String(e?.message??e))}function ce({tabID:e,projectName:n,summary:r,deeperLookModel:i,onNavigate:a,setupPending:o,standing:c}){let l=t(),u=te(),f=C.overviewSummary(e),{summary:p,error:h,syncing:g}=N(e,r),v=_({mutationFn:()=>S.dismissOverviewSteps(e),onSettled:()=>u.invalidateQueries({queryKey:f})}),y=_({mutationFn:()=>S.runChecks(e,{id:``,name:``,languages:p?.target_languages??[]}),onSettled:()=>u.invalidateQueries({queryKey:f})});L.useEffect(()=>{r||!p||g||y.isPending||p.findings!==null||p.files===0||z.has(e)||(z.add(e),y.mutate())},[r,p,g,y,e]);let b=C.deeperLookModel(e),x=ne({queryKey:b,queryFn:()=>S.deeperLookModel(e),enabled:!i}),w=i??x.data??null,[E,D]=L.useState(!1),[k,A]=L.useState(null),j=_({mutationFn:()=>S.deeperLook(e),onMutate:()=>A(null),onSuccess:e=>{e&&A(e)},onError:e=>{F(e)&&(u.invalidateQueries({queryKey:b}),D(!0))},onSettled:()=>u.invalidateQueries({queryKey:f})});return L.useEffect(()=>{if(!k)return;let e=setTimeout(()=>A(null),B);return()=>clearTimeout(e)},[k]),p?R.jsx(ee,{className:`h-full`,children:R.jsx(T,{projectName:n,summary:p,running:y.isPending,runError:y.error,onRun:()=>y.mutate(),onDismissSteps:r?void 0:()=>v.mutate(),onStepsGuide:l?()=>l.start(re.project):void 0,standing:c,deeperLook:R.jsx(I,{state:{model:w?.connected?w.model??w.provider??``:null,pending:w===null,running:j.isPending,result:k,error:j.error&&!F(j.error)?j.error:void 0},disabled:p.files===0,onRun:()=>{w!==null&&(w.connected?j.mutate():D(e=>!e))}}),connectAI:E&&w&&!w.connected&&R.jsx(O,{description:m(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{D(!1),u.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>a(M(e)),files:`elsewhere`,onShowFiles:()=>a(`content:documents`),setupPending:o,addFiles:R.jsx(se,{tabID:e})})}):h?R.jsx(`div`,{className:`p-6`,children:R.jsx(s,{error:h,title:m(`gpgb7lgkdBD`,`The project could not be read`)})}):R.jsx(`div`,{className:`p-6`,children:R.jsx(d,{})})}function I({state:e,disabled:t,onRun:n}){let{model:r,pending:a,running:o,result:c,error:l}=e,u=m(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return o?u=null:c&&c.filed>0?u=m(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:c.filed,model:c.model}):c&&(u=m(`9Cj2cjzBPO1`,`Nothing more to suggest`)),R.jsxs(`div`,{className:`space-y-2 pt-2`,children:[R.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[R.jsxs(i,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:a||o||t,onClick:n,children:[o?R.jsx(d,{size:`sm`}):R.jsx(b,{size:14}),o?m(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):R.jsx(R.Fragment,{children:m(`c1C37xj3je3`,`Deeper look with AI`)})]}),u&&R.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":c?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:u})]}),!!l&&R.jsx(s,{error:l,title:m(`fshVkwxSb02`,`The deeper look did not run`)})]})}var L,R,z,B;function V(){return(V=e((()=>{c(),L=a(),v(),g(),u(),y(),h(),E(),x(),D(),w(),ae(),P(),oe(),k(),R=f(),z=new Set,B=6e3})))()}function le(e){let t=new o({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return U.jsx(l,{client:t,children:U.jsx(`div`,{className:`h-[56rem]`,children:U.jsx(e,{})})})}function H({state:e,summary:t=A,connectAI:n}){return U.jsx(T,{projectName:`Fernwell`,summary:t,onRun:W(),navigate:W(),deeperLook:U.jsx(I,{state:e,onRun:W()}),connectAI:n})}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{p(),c(),n(),u(),E(),ie(),V(),D(),U=f(),r(),{fn:W}=__STORYBOOK_MODULE_TEST__,G={title:`Pages/OverviewPage`,component:ce,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:A,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:W()},decorators:[le],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},K={},q={render:()=>U.jsx(H,{state:{model:null},connectAI:U.jsx(O,{detection:{detected:[],configured:!1},description:m(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},J={render:()=>U.jsx(H,{state:{model:`demo-stub`,running:!0}})},Y={render:()=>U.jsx(H,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},X={render:()=>U.jsx(H,{summary:j,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},Z={render:()=>U.jsx(H,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},Q=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{}`,...K.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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