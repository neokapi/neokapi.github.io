import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bl as t,Dd as n,Ju as r,Ku as i,Lo as ee,Od as a,Rl as o,Vo as s,Yr as c,Yu as l,fn as u,gu as d,hu as f,kd as p,qu as m,s as h,wn as te}from"./iframe-Cp3Wk-V6.js";import{n as g,t as _}from"./useQuery-DBHqyF-S.js";import{n as v,t as y}from"./useMutation-Cp3W9KEH.js";import{n as ne,t as b}from"./useProjectStoreSync-o9AF00ys.js";import{n as x,t as S}from"./sparkles-C3ytipEe.js";import{r as C,t as w}from"./useApi-CITDK3RP.js";import{n as re,t as T}from"./queryKeys-Bekr5Txp.js";import{n as ie,t as E}from"./useInvalidateOnEvent-CkfX4W7f.js";import{n as D,t as O}from"./ConnectAICard-DwmOFuGz.js";import{r as k,t as ae}from"./guides-d08apHUA.js";import{p as A}from"./screens-D28ReGcq.js";import{t as j}from"./src-DMIfhXo6.js";import{n as M,t as oe}from"./FilePreview-BJqXaqY1.js";import{C as N,b as P,t as F}from"./fixtures-BZpMXDa9.js";function I(e,t){let n=`reader:${encodeURIComponent(e)}`;return t?`${n}:${encodeURIComponent(t)}`:n}function se(e){switch(e.kind){case`overview`:return`map`;case`reader`:return I(e.path,e.block);case`rules`:return e.row?`context:rules:${e.row}`:`context:rules`;case`kept`:return`context:atlas`;case`checks`:return`checks`;case`blocks`:return`context:explorer`;case`setup`:return`setup`;case`connect-assistant`:return`project-settings:assistants`;case`share`:return`project-settings:share`}}function L(e){return/no AI provider configured/.test(String(e?.message??e))}function R({tabID:e,projectName:t,summary:n,deeperLookModel:i,onDecide:a,onNavigate:l,onOpenReader:d,setupPending:f,standing:p}){let m=te(),h=r(),_=re.overviewSummary(e),y=g({queryKey:_,queryFn:()=>w.overviewSummary(e),enabled:!n,placeholderData:e=>e});ie([`project:extracted`,`project-files-changed`,`workspace:changed`],[_]);let{syncing:b}=ne(e),x=B.useRef(b);B.useEffect(()=>{x.current&&!b&&h.invalidateQueries({queryKey:_}),x.current=b},[b,h,_]);let S=n??y.data??null,C=v({mutationFn:()=>w.dismissOverviewSteps(e),onSettled:()=>h.invalidateQueries({queryKey:_})}),T=v({mutationFn:()=>w.runChecks(e,{id:``,name:``,languages:S?.target_languages??[]}),onSettled:()=>h.invalidateQueries({queryKey:_})});B.useEffect(()=>{n||!S||b||T.isPending||S.findings!==null||S.files===0||H.has(e)||(H.add(e),T.mutate())},[n,S,b,T,e]);let E=re.deeperLookModel(e),D=g({queryKey:E,queryFn:()=>w.deeperLookModel(e),enabled:!i}),k=i??D.data??null,[j,M]=B.useState(!1),[N,P]=B.useState(null),F=v({mutationFn:()=>w.deeperLook(e),onMutate:()=>P(null),onSuccess:e=>{e&&P(e)},onError:e=>{L(e)&&(h.invalidateQueries({queryKey:E}),M(!0))},onSettled:()=>h.invalidateQueries({queryKey:_})});B.useEffect(()=>{if(!N)return;let e=setTimeout(()=>P(null),U);return()=>clearTimeout(e)},[N]);let[I,R]=B.useState(null),W=B.useRef(null);return S?V.jsx(c,{className:`h-full`,children:V.jsx(A,{projectName:t,summary:S,running:T.isPending,runError:T.error,onRun:()=>T.mutate(),onDismissSteps:n?void 0:()=>C.mutate(),onStepsGuide:m?()=>m.start(ae.project):void 0,standing:p,deeperLook:V.jsx(z,{state:{model:k?.connected?k.model??k.provider??``:null,pending:k===null,running:F.isPending,result:N,error:F.error&&!L(F.error)?F.error:void 0},disabled:S.files===0,onRun:()=>{k!==null&&(k.connected?F.mutate():M(e=>!e))}}),connectAI:j&&k&&!k.connected&&V.jsx(O,{description:o(`88F7lFxcdd0`,`Pick the model kapi reads your files with. You can change it any time in Settings.`),onConfigured:()=>{M(!1),h.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>{e.kind===`rules`?a(e.row):e.kind===`reader`?d?.(e.path):l(se(e))},canNavigate:e=>e.kind!==`reader`||!!d,setupPending:f,onShowFiles:()=>W.current?.scrollIntoView({behavior:`smooth`}),onPreviewFile:R,addFiles:V.jsx(ee,{size:`sm`,variant:`outline`,onClick:async()=>{let t=await w.addFilesDialog(e,``);t&&t.length>0&&h.invalidateQueries({queryKey:_})},children:o(`4d38P50g48h`,`Add files`)}),filePreview:V.jsx(oe,{tabID:e,filePath:I?.path??null,filename:I?.relative??``,onClose:()=>R(null)}),filesRef:W})}):y.error?V.jsx(`div`,{className:`p-6`,children:V.jsx(s,{error:y.error,title:o(`gpgb7lgkdBD`,`The project could not be read`)})}):V.jsx(`div`,{className:`p-6`,children:V.jsx(u,{})})}function z({state:e,disabled:t,onRun:n}){let{model:r,pending:i,running:a,result:c,error:l}=e,d=o(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return a?d=null:c&&c.filed>0?d=o(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:c.filed,model:c.model}):c&&(d=o(`9Cj2cjzBPO1`,`Nothing more to suggest`)),V.jsxs(`div`,{className:`space-y-2 pt-2`,children:[V.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[V.jsxs(ee,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:i||a||t,onClick:n,children:[a?V.jsx(u,{size:`sm`}):V.jsx(S,{size:14}),a?o(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):V.jsx(V.Fragment,{children:o(`c1C37xj3je3`,`Deeper look with AI`)})]}),d&&V.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":c?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:d})]}),!!l&&V.jsx(s,{error:l,title:o(`fshVkwxSb02`,`The deeper look did not run`)})]})}var B,V,H,U;function W(){return(W=e((()=>{t(),B=n(),y(),_(),m(),x(),h(),j(),C(),D(),T(),E(),b(),M(),k(),V=l(),H=new Set,U=6e3})))()}function ce(e){let t=new f({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return K.jsx(i,{client:t,children:K.jsx(`div`,{className:`h-[56rem]`,children:K.jsx(e,{})})})}function G({state:e,summary:t=N,connectAI:n}){return K.jsx(A,{projectName:`Fernwell`,summary:t,onRun:q(),navigate:q(),deeperLook:K.jsx(z,{state:e,onRun:q()}),connectAI:n})}var K,q,le,J,Y,X,Z,Q,$,ue;function de(){return(de=e((()=>{a(),t(),d(),m(),j(),F(),W(),D(),K=l(),p(),{fn:q}=__STORYBOOK_MODULE_TEST__,le={title:`Pages/OverviewPage`,component:R,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:N,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onDecide:q(),onNavigate:q()},decorators:[ce],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},J={},Y={render:()=>K.jsx(G,{state:{model:null},connectAI:K.jsx(O,{detection:{detected:[],configured:!1},description:o(`2597LkpQZ7P`,`Pick the model kapi reads your files with. You can change it any time in Settings.`)})})},X={render:()=>K.jsx(G,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>K.jsx(G,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>K.jsx(G,{summary:P,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>K.jsx(G,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},ue=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{}`,...J.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`A long model name, and a run that failed.`,...$.parameters?.docs?.description}}}})))()}de();export{Z as DeeperLookDone,$ as DeeperLookFailed,Y as DeeperLookNoModel,Q as DeeperLookNothingMore,X as DeeperLookRunning,J as SuggestionsPending,ue as __namedExportsOrder,le as default};