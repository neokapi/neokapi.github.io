import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gd as t,Kd as n,Mn as r,Nu as i,Pu as a,Ql as o,Xo as s,bn as c,dd as l,es as u,eu as d,fd as f,pd as p,qd as ee,ri as te,s as m,ud as h}from"./iframe-CQGD10J9.js";import{n as g,t as _}from"./useQuery-CeTVa-NC.js";import{n as v,t as y}from"./useMutation-DEwFeFJB.js";import{n as ne,t as b}from"./useProjectStoreSync-DFJ2iSp5.js";import{n as x,t as S}from"./sparkles-DrNbJVGu.js";import{r as re,t as C}from"./useApi-DIaFJbwP.js";import{n as ie,t as w}from"./queryKeys-DSsWXWw_.js";import{n as ae,t as T}from"./useInvalidateOnEvent-Z5se8K5s.js";import{n as E,t as D}from"./ConnectAICard-BFWVjKtG.js";import{r as O,t as oe}from"./guides-7UHvyghU.js";import{p as k}from"./screens-D9pfDYaX.js";import{t as A}from"./src-IXvz4-Yj.js";import{n as j,t as se}from"./FilePreview-Dn2w6AtF.js";import{S as M,t as N,y as P}from"./fixtures-CW68uWYg.js";function F(e,t){let n=`reader:${encodeURIComponent(e)}`;return t?`${n}:${encodeURIComponent(t)}`:n}function ce(e){switch(e.kind){case`overview`:return`map`;case`reader`:return F(e.path,e.block);case`rules`:return e.row?`context:rules:${e.row}`:`context:rules`;case`kept`:return`context:atlas`;case`checks`:return`checks`;case`blocks`:return`context:explorer`;case`setup`:return`setup`;case`connect-assistant`:return`project-settings:assistants`;case`share`:return`project-settings:share`}}function I(e){return/no AI provider configured/.test(String(e?.message??e))}function L({tabID:e,projectName:t,summary:n,deeperLookModel:i,onDecide:a,onNavigate:l,onOpenReader:d,setupPending:p,standing:ee}){let m=r(),h=f(),_=ie.overviewSummary(e),y=g({queryKey:_,queryFn:()=>C.overviewSummary(e),enabled:!n,placeholderData:e=>e});ae([`project:extracted`,`project-files-changed`,`workspace:changed`],[_]);let{syncing:b}=ne(e),x=(0,z.useRef)(b);(0,z.useEffect)(()=>{x.current&&!b&&h.invalidateQueries({queryKey:_}),x.current=b},[b,h,_]);let S=n??y.data??null,re=v({mutationFn:()=>C.dismissOverviewSteps(e),onSettled:()=>h.invalidateQueries({queryKey:_})}),w=v({mutationFn:()=>C.runChecks(e,{id:``,name:``,languages:S?.target_languages??[]}),onSettled:()=>h.invalidateQueries({queryKey:_})});(0,z.useEffect)(()=>{n||!S||b||w.isPending||S.findings!==null||S.files===0||V.has(e)||(V.add(e),w.mutate())},[n,S,b,w,e]);let T=ie.deeperLookModel(e),E=g({queryKey:T,queryFn:()=>C.deeperLookModel(e),enabled:!i}),O=i??E.data??null,[A,j]=(0,z.useState)(!1),[M,N]=(0,z.useState)(null),P=v({mutationFn:()=>C.deeperLook(e),onMutate:()=>N(null),onSuccess:e=>{e&&N(e)},onError:e=>{I(e)&&(h.invalidateQueries({queryKey:T}),j(!0))},onSettled:()=>h.invalidateQueries({queryKey:_})});(0,z.useEffect)(()=>{if(!M)return;let e=setTimeout(()=>N(null),H);return()=>clearTimeout(e)},[M]);let[F,L]=(0,z.useState)(null),U=(0,z.useRef)(null);return S?(0,B.jsx)(te,{className:`h-full`,children:(0,B.jsx)(k,{projectName:t,summary:S,running:w.isPending,runError:w.error,onRun:()=>w.mutate(),onDismissSteps:n?void 0:()=>re.mutate(),onStepsGuide:m?()=>m.start(oe.project):void 0,standing:ee,deeperLook:(0,B.jsx)(R,{state:{model:O?.connected?O.model??O.provider??``:null,pending:O===null,running:P.isPending,result:M,error:P.error&&!I(P.error)?P.error:void 0},disabled:S.files===0,onRun:()=>{O!==null&&(O.connected?P.mutate():j(e=>!e))}}),connectAI:A&&O&&!O.connected&&(0,B.jsx)(D,{description:o(`88F7lFxcdd0`,`Pick the model kapi reads your files with. You can change it any time in Settings.`),onConfigured:()=>{j(!1),h.invalidateQueries({queryKey:[`ai`]})}}),navigate:e=>{e.kind===`rules`?a(e.row):e.kind===`reader`?d?.(e.path):l(ce(e))},canNavigate:e=>e.kind!==`reader`||!!d,setupPending:p,onShowFiles:()=>U.current?.scrollIntoView({behavior:`smooth`}),onPreviewFile:L,addFiles:(0,B.jsx)(s,{size:`sm`,variant:`outline`,onClick:async()=>{let t=await C.addFilesDialog(e,``);t&&t.length>0&&h.invalidateQueries({queryKey:_})},children:o(`4d38P50g48h`,`Add files`)}),filePreview:(0,B.jsx)(se,{tabID:e,filePath:F?.path??null,filename:F?.relative??``,onClose:()=>L(null)}),filesRef:U})}):y.error?(0,B.jsx)(`div`,{className:`p-6`,children:(0,B.jsx)(u,{error:y.error,title:o(`gpgb7lgkdBD`,`The project could not be read`)})}):(0,B.jsx)(`div`,{className:`p-6`,children:(0,B.jsx)(c,{})})}function R({state:e,disabled:t,onRun:n}){let{model:r,pending:i,running:a,result:l,error:d}=e,f=o(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return a?f=null:l&&l.filed>0?f=o(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:l.filed,model:l.model}):l&&(f=o(`9Cj2cjzBPO1`,`Nothing more to suggest`)),(0,B.jsxs)(`div`,{className:`space-y-2 pt-2`,children:[(0,B.jsxs)(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[(0,B.jsxs)(s,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:i||a||t,onClick:n,children:[a?(0,B.jsx)(c,{size:`sm`}):(0,B.jsx)(S,{size:14}),a?o(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):(0,B.jsx)(B.Fragment,{children:o(`c1C37xj3je3`,`Deeper look with AI`)})]}),f&&(0,B.jsx)(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":l?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:f})]}),!!d&&(0,B.jsx)(u,{error:d,title:o(`fshVkwxSb02`,`The deeper look did not run`)})]})}var z,B,V,H;function U(){return(U=e((()=>{d(),z=t(),y(),_(),l(),x(),m(),A(),re(),E(),w(),T(),b(),j(),O(),B=p(),V=new Set,H=6e3})))()}function le(e){let t=new i({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return(0,G.jsx)(h,{client:t,children:(0,G.jsx)(`div`,{className:`h-[56rem]`,children:(0,G.jsx)(e,{})})})}function W({state:e,summary:t=M,connectAI:n}){return(0,G.jsx)(k,{projectName:`Fernwell`,summary:t,onRun:K(),navigate:K(),deeperLook:(0,G.jsx)(R,{state:e,onRun:K()}),connectAI:n})}var G,K,q,J,Y,X,Z,Q,$,ue;function de(){return(de=e((()=>{n(),d(),a(),l(),A(),N(),U(),E(),G=p(),ee(),{fn:K}=__STORYBOOK_MODULE_TEST__,q={title:`Pages/OverviewPage`,component:L,tags:[`autodocs`],args:{tabID:`tab-fernwell`,projectName:`Fernwell`,summary:M,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onDecide:K(),onNavigate:K()},decorators:[le],parameters:{docs:{description:{component:`The Overview in a project tab: the project screens' Overview with the parts only the
desktop has, the deeper look with AI and adding files. The Overview's own states
are under Project screens/Overview.`}},layout:`fullscreen`}},J={},Y={render:()=>(0,G.jsx)(W,{state:{model:null},connectAI:(0,G.jsx)(D,{detection:{detected:[],configured:!1},description:o(`2597LkpQZ7P`,`Pick the model kapi reads your files with. You can change it any time in Settings.`)})})},X={render:()=>(0,G.jsx)(W,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>(0,G.jsx)(W,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>(0,G.jsx)(W,{summary:P,state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>(0,G.jsx)(W,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},ue=[`SuggestionsPending`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{}`,...J.parameters?.docs?.source},description:{story:`An assistant suggested names, words and a way of writing; one disagreement waits.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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