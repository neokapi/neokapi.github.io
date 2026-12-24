import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Eu as t,Jl as n,Ld as r,Rd as i,Tu as a,Uo as o,Xl as s,Xr as c,ad as l,fn as u,id as d,nd as f,rd as p,s as m,wn as ee,zd as h,zo as g}from"./iframe-C4bCliJN.js";import{n as _,t as v}from"./useQuery-Dypj8vHn.js";import{n as y,t as b}from"./useMutation-QhjsznNf.js";import{n as x,t as S}from"./sparkles-DTlbHyBg.js";import{r as C,t as w}from"./useApi-CZbBYVIT.js";import{n as T,t as E}from"./queryKeys-DGZwD9bA.js";import{v as D}from"./screens-DuG3zAFz.js";import{t as O}from"./src-BRnGcKmk.js";import{n as k,t as A}from"./ConnectAICard-gMrxhIC1.js";import{r as j,t as M}from"./guides-C998BzUr.js";import{F as N,R as P,t as te}from"./fixtures-C7MUYYyV.js";import{a as ne,i as re,o as ie,r as ae,s as oe,t as se}from"./DocumentsPage-BZdr92Tp.js";function F(e){return/no AI provider configured/.test(String(e?.message??e))}function ce({tabID:e,projectName:t,summary:r,deeperLookModel:i,onNavigate:a,setupPending:s,standing:l}){let f=ee(),p=d(),m=T.overviewSummary(e),{summary:h,error:g,syncing:v}=ne(e,r),b=y({mutationFn:()=>w.dismissOverviewSteps(e),onSettled:()=>p.invalidateQueries({queryKey:m})}),x=y({mutationFn:()=>w.runChecks(e,{id:``,name:``,languages:h?.target_languages??[]}),onSettled:()=>p.invalidateQueries({queryKey:m})});L.useEffect(()=>{r||!h||v||x.isPending||h.findings!==null||h.files===0||z.has(e)||(z.add(e),x.mutate())},[r,h,v,x,e]);let S=T.deeperLookModel(e),C=_({queryKey:S,queryFn:()=>w.deeperLookModel(e),enabled:!i}),E=i??C.data??null,[O,k]=L.useState(!1),[j,N]=L.useState(null),P=y({mutationFn:()=>w.deeperLook(e),onMutate:()=>N(null),onSuccess:e=>{e&&N(e)},onError:e=>{F(e)&&(p.invalidateQueries({queryKey:S}),k(!0))},onSettled:()=>p.invalidateQueries({queryKey:m})});return L.useEffect(()=>{if(!j)return;let e=setTimeout(()=>N(null),B);return()=>clearTimeout(e)},[j]),h?R.jsx(c,{className:`h-full`,children:R.jsx(D,{projectName:t,summary:h,running:x.isPending,runError:x.error,onRun:()=>x.mutate(),onDismissSteps:r?void 0:()=>b.mutate(),onStepsGuide:f?()=>f.start(M.project):void 0,standing:l,deeperLook:R.jsx(I,{state:{model:E?.connected?E.model??E.provider??``:null,pending:E===null,running:P.isPending,result:j,error:P.error&&!F(P.error)?P.error:void 0},disabled:h.files===0,onRun:()=>{E!==null&&(E.connected?P.mutate():k(e=>!e))}}),connectAI:O&&E&&!E.connected&&R.jsx(A,{description:n(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{k(!1),p.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>a(ie(e)),files:`elsewhere`,onShowFiles:()=>a(`content:documents`),setupPending:s,addFiles:R.jsx(se,{tabID:e})})}):g?R.jsx(`div`,{className:`p-6`,children:R.jsx(o,{error:g,title:n(`gpgb7lgkdBD`,`The project could not be read`)})}):R.jsx(`div`,{className:`p-6`,children:R.jsx(u,{})})}function I({state:e,disabled:t,onRun:r}){let{model:i,pending:a,running:s,result:c,error:l}=e,d=n(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return s?d=null:c&&c.filed>0?d=n(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:c.filed,model:c.model}):c&&(d=n(`9Cj2cjzBPO1`,`Nothing more to suggest`)),R.jsxs(`div`,{className:`space-y-2 pt-2`,children:[R.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[R.jsxs(g,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":i!==null,disabled:a||s||t,onClick:r,children:[s?R.jsx(u,{size:`sm`}):R.jsx(S,{size:14}),s?n(`8zEVbKlReRK`,`Reading with {model}`,{model:i??``}):R.jsx(R.Fragment,{children:n(`c1C37xj3je3`,`Deeper look with AI`)})]}),d&&R.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":c?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:d})]}),!!l&&R.jsx(o,{error:l,title:n(`fshVkwxSb02`,`The deeper look did not run`)})]})}var L,R,z,B;function V(){return(V=e((()=>{s(),L=r(),b(),v(),p(),x(),m(),O(),C(),k(),E(),oe(),re(),ae(),j(),R=l(),z=new Set,B=6e3})))()}function le(e){let t=new a({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return U.jsx(f,{client:t,children:U.jsx(`div`,{className:`h-[56rem]`,children:U.jsx(e,{})})})}function H({state:e,summary:t=P,connectAI:n}){return U.jsx(D,{projectName:`Fernwell`,summary:t,onRun:W(),navigate:W(),deeperLook:U.jsx(I,{state:e,onRun:W()}),connectAI:n})}var U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{i(),s(),t(),p(),O(),te(),V(),k(),U=l(),h(),{fn:W}=__STORYBOOK_MODULE_TEST__,G={title:`Pages/OverviewPage`,component:ce,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:P,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:W()},decorators:[le],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},K={},q={render:()=>U.jsx(H,{state:{model:null},connectAI:U.jsx(A,{detection:{detected:[],configured:!1},description:n(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},J={render:()=>U.jsx(H,{state:{model:`demo-stub`,running:!0}})},Y={render:()=>U.jsx(H,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},X={render:()=>U.jsx(H,{summary:N,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},Z={render:()=>U.jsx(H,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},Q=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{}`,...K.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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