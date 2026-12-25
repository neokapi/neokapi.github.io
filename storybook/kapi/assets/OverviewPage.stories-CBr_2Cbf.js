import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$o as t,Cn as n,Hu as r,Sd as i,Uu as a,Yo as o,bd as s,du as c,ef as l,ln as u,nf as d,pu as f,s as p,tf as m,ti as ee,xd as te,yd as h}from"./iframe-DAbGGu4_.js";import{n as ne,t as g}from"./useQuery-DFYAl3F8.js";import{n as _,t as v}from"./useMutation-BUrqvga8.js";import{n as y,t as b}from"./sparkles-DkO-l_PA.js";import{r as x,t as S}from"./useApi-BjWp5wO-.js";import{n as C,t as w}from"./queryKeys-CYE-6Rxq.js";import{g as T}from"./screens-BNk-xp2F.js";import{t as E}from"./src-D9w-pxYQ.js";import{n as D,t as O}from"./ConnectAICard-DLtV8z4P.js";import{r as k,t as re}from"./guides-CZ_0oDHe.js";import{I as A,N as j,t as ie}from"./fixtures-2LEIyMAu.js";import{i as ae,t as oe}from"./screenTargets-CHp9eBR4.js";import{a as se,i as M,r as N,t as P}from"./DocumentsPage-BABpDI4F.js";function F(e){return/no AI provider configured/.test(String(e?.message??e))}function ce({tabID:e,projectName:r,summary:i,deeperLookModel:a,onNavigate:o,setupPending:s,standing:l}){let d=n(),f=te(),p=C.overviewSummary(e),{summary:m,error:h,syncing:g}=se(e,i),v=_({mutationFn:()=>S.dismissOverviewSteps(e),onSettled:()=>f.invalidateQueries({queryKey:p})}),y=_({mutationFn:()=>S.runChecks(e,{id:``,name:``,languages:m?.target_languages??[]}),onSettled:()=>f.invalidateQueries({queryKey:p})});L.useEffect(()=>{i||!m||g||y.isPending||m.findings!==null||m.files===0||z.has(e)||(z.add(e),y.mutate())},[i,m,g,y,e]);let b=C.deeperLookModel(e),x=ne({queryKey:b,queryFn:()=>S.deeperLookModel(e),enabled:!a}),w=a??x.data??null,[E,D]=L.useState(!1),[k,A]=L.useState(null),j=_({mutationFn:()=>S.deeperLook(e),onMutate:()=>A(null),onSuccess:e=>{e&&A(e)},onError:e=>{F(e)&&(f.invalidateQueries({queryKey:b}),D(!0))},onSettled:()=>f.invalidateQueries({queryKey:p})});return L.useEffect(()=>{if(!k)return;let e=setTimeout(()=>A(null),B);return()=>clearTimeout(e)},[k]),m?R.jsx(ee,{className:`h-full`,children:R.jsx(T,{projectName:r,summary:m,running:y.isPending,runError:y.error,onRun:()=>y.mutate(),onDismissSteps:i?void 0:()=>v.mutate(),onStepsGuide:d?()=>d.start(re.project):void 0,standing:l,deeperLook:R.jsx(I,{state:{model:w?.connected?w.model??w.provider??``:null,pending:w===null,running:j.isPending,result:k,error:j.error&&!F(j.error)?j.error:void 0},disabled:m.files===0,onRun:()=>{w!==null&&(w.connected?j.mutate():D(e=>!e))}}),connectAI:E&&w&&!w.connected&&R.jsx(O,{description:c(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{D(!1),f.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>o(oe(e)),files:`elsewhere`,onShowFiles:()=>o(`content:documents`),setupPending:s,addFiles:R.jsx(P,{tabID:e})})}):h?R.jsx(`div`,{className:`p-6`,children:R.jsx(t,{error:h,title:c(`gpgb7lgkdBD`,`The project could not be read`)})}):R.jsx(`div`,{className:`p-6`,children:R.jsx(u,{})})}function I({state:e,disabled:n,onRun:r}){let{model:i,pending:a,running:s,result:l,error:d}=e,f=c(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return s?f=null:l&&l.filed>0?f=c(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:l.filed,model:l.model}):l&&(f=c(`9Cj2cjzBPO1`,`Nothing more to suggest`)),R.jsxs(`div`,{className:`space-y-2 pt-2`,children:[R.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[R.jsxs(o,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":i!==null,disabled:a||s||n,onClick:r,children:[s?R.jsx(u,{size:`sm`}):R.jsx(b,{size:14}),s?c(`8zEVbKlReRK`,`Reading with {model}`,{model:i??``}):R.jsx(R.Fragment,{children:c(`c1C37xj3je3`,`Deeper look with AI`)})]}),f&&R.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":l?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:f})]}),!!d&&R.jsx(t,{error:d,title:c(`fshVkwxSb02`,`The deeper look did not run`)})]})}var L,R,z,B;function V(){return(V=e((()=>{f(),L=l(),v(),g(),s(),y(),p(),E(),x(),D(),w(),ae(),M(),N(),k(),R=i(),z=new Set,B=6e3})))()}function le(e){let t=new r({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return U.jsx(h,{client:t,children:U.jsx(`div`,{className:`h-[56rem]`,children:U.jsx(e,{})})})}function H({state:e,summary:t=A,connectAI:n}){return U.jsx(T,{projectName:`Fernwell`,summary:t,onRun:W(),navigate:W(),deeperLook:U.jsx(I,{state:e,onRun:W()}),connectAI:n})}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),f(),a(),s(),E(),ie(),V(),D(),U=i(),d(),{fn:W}=__STORYBOOK_MODULE_TEST__,G={title:`Pages/OverviewPage`,component:ce,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:A,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:W()},decorators:[le],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},K={},q={render:()=>U.jsx(H,{state:{model:null},connectAI:U.jsx(O,{detection:{detected:[],configured:!1},description:c(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},J={render:()=>U.jsx(H,{state:{model:`demo-stub`,running:!0}})},Y={render:()=>U.jsx(H,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},X={render:()=>U.jsx(H,{summary:j,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},Z={render:()=>U.jsx(H,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},Q=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{}`,...K.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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