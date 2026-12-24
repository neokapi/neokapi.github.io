import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$d as t,$o as n,Bu as r,Mn as i,Qd as a,Vu as o,_d as s,au as c,bd as l,bn as u,ef as d,ri as ee,rs as f,s as p,su as m,vd as h,yd as te}from"./iframe-pJ1pNFnG.js";import{n as ne,t as g}from"./useQuery-DdIbHp7y.js";import{n as _,t as v}from"./useMutation-BTOXtWPE.js";import{n as re,t as y}from"./useProjectStoreSync-L_zB-a21.js";import{n as b,t as x}from"./sparkles-CJdNTM3L.js";import{r as S,t as C}from"./useApi-j3R_rxaM.js";import{n as w,t as T}from"./queryKeys-DSsWXWw_.js";import{n as ie,t as E}from"./useInvalidateOnEvent-D8Apl3VC.js";import{n as D,t as O}from"./ConnectAICard-D5smfErq.js";import{r as k,t as ae}from"./guides-CgsO3NZr.js";import{p as A}from"./screens-D-15LXK_.js";import{t as j}from"./src-gbnBzbmA.js";import{n as M,t as oe}from"./FilePreview-D58gppAo.js";import{S as N,t as P,y as F}from"./fixtures-CW68uWYg.js";function I(e,t){let n=`reader:${encodeURIComponent(e)}`;return t?`${n}:${encodeURIComponent(t)}`:n}function se(e){switch(e.kind){case`overview`:return`map`;case`reader`:return I(e.path,e.block);case`rules`:return e.row?`context:rules:${e.row}`:`context:rules`;case`kept`:return`context:atlas`;case`checks`:return`checks`;case`blocks`:return`context:explorer`;case`setup`:return`setup`;case`connect-assistant`:return`project-settings:assistants`;case`share`:return`project-settings:share`}}function ce(e){return/no AI provider configured/.test(String(e?.message??e))}function L({tabID:e,projectName:t,summary:r,deeperLookModel:a,onDecide:o,onNavigate:s,onOpenReader:l,setupPending:d,standing:p}){let m=i(),h=te(),g=w.overviewSummary(e),v=ne({queryKey:g,queryFn:()=>C.overviewSummary(e),enabled:!r,placeholderData:e=>e});ie([`project:extracted`,`project-files-changed`,`workspace:changed`],[g]);let{syncing:y}=re(e),b=z.useRef(y);z.useEffect(()=>{b.current&&!y&&h.invalidateQueries({queryKey:g}),b.current=y},[y,h,g]);let x=r??v.data??null,S=_({mutationFn:()=>C.dismissOverviewSteps(e),onSettled:()=>h.invalidateQueries({queryKey:g})}),T=_({mutationFn:()=>C.runChecks(e,{id:``,name:``,languages:x?.target_languages??[]}),onSettled:()=>h.invalidateQueries({queryKey:g})});z.useEffect(()=>{r||!x||y||T.isPending||x.findings!==null||x.files===0||V.has(e)||(V.add(e),T.mutate())},[r,x,y,T,e]);let E=w.deeperLookModel(e),D=ne({queryKey:E,queryFn:()=>C.deeperLookModel(e),enabled:!a}),k=a??D.data??null,[j,M]=z.useState(!1),[N,P]=z.useState(null),F=_({mutationFn:()=>C.deeperLook(e),onMutate:()=>P(null),onSuccess:e=>{e&&P(e)},onError:e=>{ce(e)&&(h.invalidateQueries({queryKey:E}),M(!0))},onSettled:()=>h.invalidateQueries({queryKey:g})});z.useEffect(()=>{if(!N)return;let e=setTimeout(()=>P(null),H);return()=>clearTimeout(e)},[N]);let[I,L]=z.useState(null),U=z.useRef(null);return x?B.jsx(ee,{className:`h-full`,children:B.jsx(A,{projectName:t,summary:x,running:T.isPending,runError:T.error,onRun:()=>T.mutate(),onDismissSteps:r?void 0:()=>S.mutate(),onStepsGuide:m?()=>m.start(ae.project):void 0,standing:p,deeperLook:B.jsx(R,{state:{model:k?.connected?k.model??k.provider??``:null,pending:k===null,running:F.isPending,result:N,error:F.error&&!ce(F.error)?F.error:void 0},disabled:x.files===0,onRun:()=>{k!==null&&(k.connected?F.mutate():M(e=>!e))}}),connectAI:j&&k&&!k.connected&&B.jsx(O,{description:c(`88F7lFxcdd0`,`Pick the model kapi reads your files with. You can change it any time in Settings.`),onConfigured:()=>{M(!1),h.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>{e.kind===`rules`?o(e.row):e.kind===`reader`?l?.(e.path):s(se(e))},canNavigate:e=>e.kind!==`reader`||!!l,setupPending:d,onShowFiles:()=>U.current?.scrollIntoView({behavior:`smooth`}),onPreviewFile:L,addFiles:B.jsx(n,{size:`sm`,variant:`outline`,onClick:async()=>{let t=await C.addFilesDialog(e,``);t&&t.length>0&&h.invalidateQueries({queryKey:g})},children:c(`4d38P50g48h`,`Add files`)}),filePreview:B.jsx(oe,{tabID:e,filePath:I?.path??null,filename:I?.relative??``,onClose:()=>L(null)}),filesRef:U})}):v.error?B.jsx(`div`,{className:`p-6`,children:B.jsx(f,{error:v.error,title:c(`gpgb7lgkdBD`,`The project could not be read`)})}):B.jsx(`div`,{className:`p-6`,children:B.jsx(u,{})})}function R({state:e,disabled:t,onRun:r}){let{model:i,pending:a,running:o,result:s,error:l}=e,d=c(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return o?d=null:s&&s.filed>0?d=c(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:s.filed,model:s.model}):s&&(d=c(`9Cj2cjzBPO1`,`Nothing more to suggest`)),B.jsxs(`div`,{className:`space-y-2 pt-2`,children:[B.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[B.jsxs(n,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":i!==null,disabled:a||o||t,onClick:r,children:[o?B.jsx(u,{size:`sm`}):B.jsx(x,{size:14}),o?c(`8zEVbKlReRK`,`Reading with {model}`,{model:i??``}):B.jsx(B.Fragment,{children:c(`c1C37xj3je3`,`Deeper look with AI`)})]}),d&&B.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":s?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:d})]}),!!l&&B.jsx(f,{error:l,title:c(`fshVkwxSb02`,`The deeper look did not run`)})]})}var z,B,V,H;function U(){return(U=e((()=>{m(),z=a(),v(),g(),h(),b(),p(),j(),S(),D(),T(),E(),y(),M(),k(),B=l(),V=new Set,H=6e3})))()}function le(e){let t=new r({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return G.jsx(s,{client:t,children:G.jsx(`div`,{className:`h-[56rem]`,children:G.jsx(e,{})})})}function W({state:e,summary:t=N,connectAI:n}){return G.jsx(A,{projectName:`Fernwell`,summary:t,onRun:K(),navigate:K(),deeperLook:G.jsx(R,{state:e,onRun:K()}),connectAI:n})}var G,K,q,J,Y,X,Z,Q,$,ue;function de(){return(de=e((()=>{t(),m(),o(),h(),j(),P(),U(),D(),G=l(),d(),{fn:K}=__STORYBOOK_MODULE_TEST__,q={title:`Pages/OverviewPage`,component:L,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:N,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onDecide:K(),onNavigate:K()},decorators:[le],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},J={},Y={render:()=>G.jsx(W,{state:{model:null},connectAI:G.jsx(O,{detection:{detected:[],configured:!1},description:c(`2597LkpQZ7P`,`Pick the model kapi reads your files with. You can change it any time in Settings.`)})})},X={render:()=>G.jsx(W,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>G.jsx(W,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>G.jsx(W,{summary:F,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>G.jsx(W,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},ue=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{}`,...J.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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