import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Hu as t,Mn as n,Sd as r,Uu as i,as as a,bd as o,bn as s,ef as c,lu as l,nf as u,ri as ee,s as d,su as f,tf as p,ts as te,xd as ne,yd as m}from"./iframe-T7m9mpvQ.js";import{n as h,t as g}from"./useQuery-CO3g5VYw.js";import{n as _,t as v}from"./useMutation-Bjfk4Bm2.js";import{n as re,t as y}from"./useProjectStoreSync-DQcTOWtw.js";import{n as b,t as x}from"./sparkles-CGubh-IG.js";import{r as S,t as C}from"./useApi-j3R_rxaM.js";import{n as ie,t as w}from"./queryKeys-DSsWXWw_.js";import{n as ae,t as T}from"./useInvalidateOnEvent-C4m0w15M.js";import{n as E,t as D}from"./ConnectAICard-CRL6OI00.js";import{r as O,t as oe}from"./guides-CcwDdOpl.js";import{p as k}from"./screens-BTfknWj3.js";import{t as A}from"./src-DbmszpFV.js";import{n as j,t as se}from"./FilePreview-5m4bm3Vl.js";import{S as M,t as N,y as P}from"./fixtures-CW68uWYg.js";function F(e,t){let n=`reader:${encodeURIComponent(e)}`;return t?`${n}:${encodeURIComponent(t)}`:n}function ce(e){switch(e.kind){case`overview`:return`map`;case`reader`:return F(e.path,e.block);case`rules`:return e.row?`context:rules:${e.row}`:`context:rules`;case`kept`:return`context:atlas`;case`checks`:return`checks`;case`blocks`:return`context:explorer`;case`setup`:return`setup`;case`connect-assistant`:return`project-settings:assistants`;case`share`:return`project-settings:share`}}function I(e){return/no AI provider configured/.test(String(e?.message??e))}function L({tabID:e,projectName:t,summary:r,deeperLookModel:i,onDecide:o,onNavigate:c,onOpenReader:l,setupPending:u,standing:d}){let p=n(),m=ne(),g=ie.overviewSummary(e),v=h({queryKey:g,queryFn:()=>C.overviewSummary(e),enabled:!r,placeholderData:e=>e});ae([`project:extracted`,`project-files-changed`,`workspace:changed`],[g]);let{syncing:y}=re(e),b=z.useRef(y);z.useEffect(()=>{b.current&&!y&&m.invalidateQueries({queryKey:g}),b.current=y},[y,m,g]);let x=r??v.data??null,S=_({mutationFn:()=>C.dismissOverviewSteps(e),onSettled:()=>m.invalidateQueries({queryKey:g})}),w=_({mutationFn:()=>C.runChecks(e,{id:``,name:``,languages:x?.target_languages??[]}),onSettled:()=>m.invalidateQueries({queryKey:g})});z.useEffect(()=>{r||!x||y||w.isPending||x.findings!==null||x.files===0||V.has(e)||(V.add(e),w.mutate())},[r,x,y,w,e]);let T=ie.deeperLookModel(e),E=h({queryKey:T,queryFn:()=>C.deeperLookModel(e),enabled:!i}),O=i??E.data??null,[A,j]=z.useState(!1),[M,N]=z.useState(null),P=_({mutationFn:()=>C.deeperLook(e),onMutate:()=>N(null),onSuccess:e=>{e&&N(e)},onError:e=>{I(e)&&(m.invalidateQueries({queryKey:T}),j(!0))},onSettled:()=>m.invalidateQueries({queryKey:g})});z.useEffect(()=>{if(!M)return;let e=setTimeout(()=>N(null),H);return()=>clearTimeout(e)},[M]);let[F,L]=z.useState(null),U=z.useRef(null);return x?B.jsx(ee,{className:`h-full`,children:B.jsx(k,{projectName:t,summary:x,running:w.isPending,runError:w.error,onRun:()=>w.mutate(),onDismissSteps:r?void 0:()=>S.mutate(),onStepsGuide:p?()=>p.start(oe.project):void 0,standing:d,deeperLook:B.jsx(R,{state:{model:O?.connected?O.model??O.provider??``:null,pending:O===null,running:P.isPending,result:M,error:P.error&&!I(P.error)?P.error:void 0},disabled:x.files===0,onRun:()=>{O!==null&&(O.connected?P.mutate():j(e=>!e))}}),connectAI:A&&O&&!O.connected&&B.jsx(D,{description:f(`88F7lFxcdd0`,`Pick the model kapi reads your files with. You can change it any time in Settings.`),onConfigured:()=>{j(!1),m.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>{e.kind===`rules`?o(e.row):e.kind===`reader`?l?.(e.path):c(ce(e))},canNavigate:e=>e.kind!==`reader`||!!l,setupPending:u,onShowFiles:()=>U.current?.scrollIntoView({behavior:`smooth`}),onPreviewFile:L,addFiles:B.jsx(te,{size:`sm`,variant:`outline`,onClick:async()=>{let t=await C.addFilesDialog(e,``);t&&t.length>0&&m.invalidateQueries({queryKey:g})},children:f(`4d38P50g48h`,`Add files`)}),filePreview:B.jsx(se,{tabID:e,filePath:F?.path??null,filename:F?.relative??``,onClose:()=>L(null)}),filesRef:U})}):v.error?B.jsx(`div`,{className:`p-6`,children:B.jsx(a,{error:v.error,title:f(`gpgb7lgkdBD`,`The project could not be read`)})}):B.jsx(`div`,{className:`p-6`,children:B.jsx(s,{})})}function R({state:e,disabled:t,onRun:n}){let{model:r,pending:i,running:o,result:c,error:l}=e,u=f(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return o?u=null:c&&c.filed>0?u=f(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:c.filed,model:c.model}):c&&(u=f(`9Cj2cjzBPO1`,`Nothing more to suggest`)),B.jsxs(`div`,{className:`space-y-2 pt-2`,children:[B.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[B.jsxs(te,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:i||o||t,onClick:n,children:[o?B.jsx(s,{size:`sm`}):B.jsx(x,{size:14}),o?f(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):B.jsx(B.Fragment,{children:f(`c1C37xj3je3`,`Deeper look with AI`)})]}),u&&B.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":c?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:u})]}),!!l&&B.jsx(a,{error:l,title:f(`fshVkwxSb02`,`The deeper look did not run`)})]})}var z,B,V,H;function U(){return(U=e((()=>{l(),z=c(),v(),g(),o(),b(),d(),A(),S(),E(),w(),T(),y(),j(),O(),B=r(),V=new Set,H=6e3})))()}function le(e){let n=new t({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return G.jsx(m,{client:n,children:G.jsx(`div`,{className:`h-[56rem]`,children:G.jsx(e,{})})})}function W({state:e,summary:t=M,connectAI:n}){return G.jsx(k,{projectName:`Fernwell`,summary:t,onRun:K(),navigate:K(),deeperLook:G.jsx(R,{state:e,onRun:K()}),connectAI:n})}var G,K,q,J,Y,X,Z,Q,$,ue;function de(){return(de=e((()=>{p(),l(),i(),o(),A(),N(),U(),E(),G=r(),u(),{fn:K}=__STORYBOOK_MODULE_TEST__,q={title:`Pages/OverviewPage`,component:L,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:M,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onDecide:K(),onNavigate:K()},decorators:[le],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},J={},Y={render:()=>G.jsx(W,{state:{model:null},connectAI:G.jsx(D,{detection:{detected:[],configured:!1},description:f(`2597LkpQZ7P`,`Pick the model kapi reads your files with. You can change it any time in Settings.`)})})},X={render:()=>G.jsx(W,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>G.jsx(W,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>G.jsx(W,{summary:P,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>G.jsx(W,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},ue=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{}`,...J.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`A long model name, and a run that failed.`,...$.parameters?.docs?.description}}}})))()}de();export{Z as DeeperLookDone,$ as DeeperLookFailed,Y as DeeperLookNoModel,Q as DeeperLookNothingMore,X as DeeperLookRunning,J as SuggestionsPending,ue as __namedExportsOrder,q as default};