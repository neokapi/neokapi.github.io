import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$d as t,En as n,Hu as r,Jo as i,Qo as a,Vu as o,bd as s,ef as c,fn as l,fu as u,ii as d,s as f,tf as p,uu as m,vd as h,xd as g,yd as _}from"./iframe-BXOb0Gn6.js";import{n as ee,t as v}from"./useQuery-DDygP3XK.js";import{n as y,t as b}from"./useMutation-C3AUBNWK.js";import{n as x,t as S}from"./sparkles-BM1o4sKc.js";import{r as C,t as w}from"./useApi-BVlu-DgO.js";import{n as T,t as E}from"./queryKeys-CYE-6Rxq.js";import{g as D}from"./screens-D42NzMXP.js";import{t as O}from"./src-MOx4ic2B.js";import{n as k,t as A}from"./ConnectAICard-jV8mbobt.js";import{r as j,t as te}from"./guides-x8Cg9NwN.js";import{I as M,N,t as ne}from"./fixtures-CnsET5Fr.js";import{i as re,t as ie}from"./screenTargets-pHzJPNLu.js";import{a as ae,i as oe,r as P,t as se}from"./DocumentsPage-D3XbnBYl.js";function F(e){return/no AI provider configured/.test(String(e?.message??e))}function ce({tabID:e,projectName:t,summary:r,deeperLookModel:i,onNavigate:o,setupPending:c,standing:u}){let f=n(),p=s(),h=T.overviewSummary(e),{summary:g,error:_,syncing:v}=ae(e,r),b=y({mutationFn:()=>w.dismissOverviewSteps(e),onSettled:()=>p.invalidateQueries({queryKey:h})}),x=y({mutationFn:()=>w.runChecks(e,{id:``,name:``,languages:g?.target_languages??[]}),onSettled:()=>p.invalidateQueries({queryKey:h})});L.useEffect(()=>{r||!g||v||x.isPending||g.findings!==null||g.files===0||z.has(e)||(z.add(e),x.mutate())},[r,g,v,x,e]);let S=T.deeperLookModel(e),C=ee({queryKey:S,queryFn:()=>w.deeperLookModel(e),enabled:!i}),E=i??C.data??null,[O,k]=L.useState(!1),[j,M]=L.useState(null),N=y({mutationFn:()=>w.deeperLook(e),onMutate:()=>M(null),onSuccess:e=>{e&&M(e)},onError:e=>{F(e)&&(p.invalidateQueries({queryKey:S}),k(!0))},onSettled:()=>p.invalidateQueries({queryKey:h})});return L.useEffect(()=>{if(!j)return;let e=setTimeout(()=>M(null),B);return()=>clearTimeout(e)},[j]),g?R.jsx(d,{className:`h-full`,children:R.jsx(D,{projectName:t,summary:g,running:x.isPending,runError:x.error,onRun:()=>x.mutate(),onDismissSteps:r?void 0:()=>b.mutate(),onStepsGuide:f?()=>f.start(te.project):void 0,standing:u,deeperLook:R.jsx(I,{state:{model:E?.connected?E.model??E.provider??``:null,pending:E===null,running:N.isPending,result:j,error:N.error&&!F(N.error)?N.error:void 0},disabled:g.files===0,onRun:()=>{E!==null&&(E.connected?N.mutate():k(e=>!e))}}),connectAI:O&&E&&!E.connected&&R.jsx(A,{description:m(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{k(!1),p.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>o(ie(e)),files:`elsewhere`,onShowFiles:()=>o(`content:documents`),setupPending:c,addFiles:R.jsx(se,{tabID:e})})}):_?R.jsx(`div`,{className:`p-6`,children:R.jsx(a,{error:_,title:m(`gpgb7lgkdBD`,`The project could not be read`)})}):R.jsx(`div`,{className:`p-6`,children:R.jsx(l,{})})}function I({state:e,disabled:t,onRun:n}){let{model:r,pending:o,running:s,result:c,error:u}=e,d=m(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return s?d=null:c&&c.filed>0?d=m(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:c.filed,model:c.model}):c&&(d=m(`9Cj2cjzBPO1`,`Nothing more to suggest`)),R.jsxs(`div`,{className:`space-y-2 pt-2`,children:[R.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[R.jsxs(i,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:o||s||t,onClick:n,children:[s?R.jsx(l,{size:`sm`}):R.jsx(S,{size:14}),s?m(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):R.jsx(R.Fragment,{children:m(`c1C37xj3je3`,`Deeper look with AI`)})]}),d&&R.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":c?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:d})]}),!!u&&R.jsx(a,{error:u,title:m(`fshVkwxSb02`,`The deeper look did not run`)})]})}var L,R,z,B;function V(){return(V=e((()=>{u(),L=t(),b(),v(),_(),x(),f(),O(),C(),k(),E(),re(),oe(),P(),j(),R=g(),z=new Set,B=6e3})))()}function le(e){let t=new o({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return U.jsx(h,{client:t,children:U.jsx(`div`,{className:`h-[56rem]`,children:U.jsx(e,{})})})}function H({state:e,summary:t=M,connectAI:n}){return U.jsx(D,{projectName:`Fernwell`,summary:t,onRun:W(),navigate:W(),deeperLook:U.jsx(I,{state:e,onRun:W()}),connectAI:n})}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{c(),u(),r(),_(),O(),ne(),V(),k(),U=g(),p(),{fn:W}=__STORYBOOK_MODULE_TEST__,G={title:`Pages/OverviewPage`,component:ce,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:M,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:W()},decorators:[le],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},K={},q={render:()=>U.jsx(H,{state:{model:null},connectAI:U.jsx(A,{detection:{detected:[],configured:!1},description:m(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},J={render:()=>U.jsx(H,{state:{model:`demo-stub`,running:!0}})},Y={render:()=>U.jsx(H,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},X={render:()=>U.jsx(H,{summary:N,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},Z={render:()=>U.jsx(H,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},Q=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{}`,...K.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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