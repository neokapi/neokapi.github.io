import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cd as t,Ed as n,Fa as r,Ku as i,O as a,Qo as o,Sn as s,Td as c,Tn as l,Yo as u,_u as d,af as f,cn as p,ei as ee,es as m,fn as te,gl as h,hl as ne,hn as re,hu as g,if as _,of as v,qu as ie,s as y,wd as ae}from"./iframe-LVz1F0YL.js";import{n as b,t as x}from"./useQuery-DJXJCrYQ.js";import{n as oe,t as S}from"./useMutation-BPYlruDc.js";import{i as se,r as C}from"./useProjectStoreSync-DdsDSDdB.js";import{n as w,t as ce}from"./sparkles-Dx1nfEMO.js";import{r as T,t as E}from"./useApi-hHk61EFN.js";import{n as D,t as O}from"./queryKeys-Dvfs6mo_.js";import{n as le,t as ue}from"./useProjectKey-BhprCiXp.js";import{n as de,t as et}from"./useInvalidateOnEvent-qW79118B.js";import{_ as tt,x as nt,y as rt}from"./screens-DXojfO-s.js";import{n as it,r as at}from"./NeedsYou-DCz2omTQ.js";import{t as ot}from"./src-DxVh8Spi.js";import{f as st,i as ct}from"./contextFeed-DjN_73at.js";import{n as lt,t as ut}from"./ConnectAICard-C60uFkcP.js";import{r as dt,t as en}from"./guides-BedH-rIk.js";import{a as tn,i as k,n as A,o as nn,r as rn,s as an,t as on}from"./home-DrcHylyu.js";import{r as sn,t as cn}from"./passages-D7X8W8VL.js";import{n as ln,t as un}from"./ActiveFilterContext-CWlLZNjU.js";import{I as j,N as dn,P as er,t as tr}from"./fixtures-DTXby8DG.js";import{n as nr,t as rr}from"./useConvergence-Yw-fPBpy.js";import{i as ir,t as ar}from"./screenTargets-BH4WS3nW.js";import{a as or,i as sr,r as cr,t as lr}from"./DocumentsPage-BcGvtyxM.js";import{d as ur,n as dr,p as ei,t as ti}from"./reviewQueue-dudEUp7R.js";function ni(e,t,n){let{active:r}=ln(),{query:i}=ei(e,!n),a=b({queryKey:D.reviewCounts(e,r),queryFn:async()=>await E.reviewCounts(e,r??{id:``,name:``})??[],enabled:t&&!n,refetchOnMount:`always`});de(cn,[D.reviewQueue(e)]);let o=i.data?.decisions,s=t?a.data:ii,c=ri.useMemo(()=>o&&s&&ti(o,s),[o,s]);return n?{counts:n,error:null}:{counts:c,looking:i.data?.looking,error:i.error??a.error}}var ri,ii;function ai(){return(ai=e((()=>{ri=_(),x(),un(),sn(),ur(),O(),dr(),T(),et(),ii=[]})))()}function oi(e){let t=new Map;for(let n of e)t.set(n.locale,[...t.get(n.locale)??[],n]);return[...t].map(([e,t])=>{let n=t.reduce((e,t)=>e+t.total,0),r=e=>n>0?Math.floor(t.reduce((t,n)=>t+n.total*(n.pct?.[e]??0),0)/n):0;return{locale:e,total:n,translated:r(`translated`),approved:r(`established`),heldBack:t.some(e=>!e.shippable)}})}function si({report:e,error:t,onOpen:n}){if(t)return M.jsx(m,{error:t,title:g(`cbWXXTSPIez`,`The languages could not be read`)});let i=oi(e?.locales??[]);return i.length===0?null:M.jsxs(`section`,{"data-slot":`home-languages`,className:`space-y-2`,children:[M.jsx(l,{children:g(`hoU2zJItA1l`,`Languages`)}),M.jsx(`ul`,{className:`divide-y divide-border/60 overflow-hidden rounded-xl border bg-card text-sm`,children:i.map(({locale:e,translated:t,approved:i,heldBack:a})=>M.jsxs(`li`,{"data-slot":`home-language`,"data-locale":e,className:`relative space-y-1.5 px-4 py-3`,children:[M.jsxs(`span`,{className:`flex items-center justify-between gap-2`,children:[M.jsx(`button`,{type:`button`,onClick:n,className:`min-w-0 truncate text-left font-medium ${it}`,children:M.jsx(r,{locale:e,hideCode:!0})}),a&&M.jsx(o,{variant:`warning`,className:`text-[11px] font-normal`,children:g(`fZh54NV6IAh`,`Not shipping yet`)})]}),M.jsxs(`span`,{"aria-hidden":!0,className:`relative block h-1.5 overflow-hidden rounded-full bg-muted`,children:[M.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary/35`,style:{width:`${t}%`}}),M.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary`,style:{width:`${i}%`}})]}),M.jsx(`span`,{className:`block text-xs text-muted-foreground tabular-nums`,children:g(`6aP1EyTvZX3`,`{translated}% translated · {approved}% approved`,{translated:t,approved:i})})]},e))})]})}var M;function ci(){return(ci=e((()=>{d(),y(),ot(),M=n()})))()}function li(e){return/no AI provider configured/.test(String(e?.message??e))}function ui({tabID:e,projectName:t,languages:n,given:r,deeperLookModel:i,onNavigate:a,onOpenReview:o,setupPending:l,notices:d}){let f=s(),h=c(),_=D.overviewSummary(e),{summary:v,error:ie,syncing:y}=or(e,r?.summary),ae=oe({mutationFn:()=>E.dismissOverviewSteps(e),onSettled:()=>h.invalidateQueries({queryKey:_})}),b=[`run-checks`,e],x=oe({mutationKey:b,gcTime:1/0,mutationFn:t=>(t===`app`?E.runFirstChecks:E.runChecks)(e,{id:``,name:``,languages:v?.target_languages??[]}),onSettled:()=>h.invalidateQueries({queryKey:_})}),S=se({filters:{mutationKey:b,exact:!0},select:e=>e.state}),C=S[S.length-1],w=C?.status===`pending`;N.useEffect(()=>{r||!v||y||w||v.findings!==null||v.files===0||F.has(e)||(F.add(e),x.mutate(`app`))},[r,v,y,w,x,e]);let ce=nr(e,{},n&&!r),T=r?r.convergence:ce,O=e=>a(ar(e));return v?P.jsx(ee,{className:`h-full`,children:P.jsxs(te,{width:`wide`,"data-slot":`overview`,className:`space-y-8`,children:[P.jsxs(`div`,{className:`flex flex-col gap-5`,children:[P.jsx(re,{help:`overview`,className:`mb-0`,title:t,subtitle:P.jsx(tt,{summary:v}),actions:P.jsxs(u,{size:`sm`,variant:`outline`,"data-slot":`overview-run`,disabled:w||v.files===0,onClick:()=>x.mutate(`person`),children:[w?P.jsx(p,{size:`sm`}):P.jsx(ne,{size:14}),w?P.jsx(P.Fragment,{children:g(`8tl7AnG72Dd`,`Checking`)}):P.jsx(P.Fragment,{children:g(`aVq9ilNWvqC`,`Run on everything`)})]})}),C?.status===`error`&&P.jsx(m,{error:C.error,title:g(`i0bXjaI7oKf`,`The checks did not run`)}),d]}),P.jsxs(`div`,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[P.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[v.files===0&&P.jsx(`section`,{"data-slot":`overview-files`,children:P.jsx(nt,{rows:v.file_rows,setupPending:l,addFiles:P.jsx(lr,{tabID:e}),navigate:O})}),v.steps&&v.steps.length>0&&P.jsx(rt,{steps:v.steps,onRun:()=>x.mutate(`person`),running:w,onDismiss:r?void 0:()=>ae.mutate(),onGuide:f?()=>f.start(en.project):void 0,navigate:O}),P.jsxs(`div`,{className:`space-y-3`,children:[P.jsx(di,{tabID:e,languages:n,given:r,paused:n?ea(T,a):[],onOpenReview:o}),P.jsx(ra,{tabID:e,given:i,disabled:v.files===0,onDone:()=>{h.invalidateQueries({queryKey:_}),h.invalidateQueries({queryKey:D.rulesDecide(e)})}})]}),P.jsx(ta,{tabID:e,given:r?.feed,onNavigate:a})]}),P.jsxs(`aside`,{className:`min-w-0 space-y-6`,children:[n&&P.jsx(si,{report:T?.convergence??null,error:T?.derivationError,onOpen:()=>a(`content:languages`)}),P.jsx(na,{summary:v,running:w,onNavigate:a})]})]})]})}):P.jsxs(te,{width:`wide`,children:[P.jsx(re,{help:`overview`,title:t}),ie?P.jsx(m,{error:ie,title:g(`gpgb7lgkdBD`,`The project could not be read`)}):P.jsx(p,{})]})}function di({tabID:e,languages:t,given:n,paused:r,onOpenReview:i}){let{counts:a,looking:o,error:s}=ni(e,t,n?.waiting);return P.jsx(at,{counts:a,looking:o??n?.summary.looking,error:s,paused:r,link:(e,t)=>P.jsx(`button`,{type:`button`,onClick:()=>i(e),...t})})}function ea(e,t){let n=(e,n)=>P.jsx(u,{variant:`link`,size:`sm`,className:`h-auto p-0 text-xs`,onClick:()=>t(n),children:e});if(!e)return[];if(e.filesMissing)return[{id:`files-missing`,title:g(`eG2UP34yIG4`,`Project files are missing or moved`),detail:g(`jOG2PBAnbox`,`Reopen the project to continue.`)}];let r=[];return e.lastRunError&&e.lastRunError.kind!==`canceled`&&r.push({id:`run`,title:g(`1VvNypADcbn`,`The last run failed`),action:n(g(`hoU2zJItA1l`,`Languages`),`content:languages`)}),e.plan?.plan?.no_targets&&r.push({id:`no-targets`,title:g(`9NQjCZABm3Y`,`No target folder set`),action:n(g(`4lyKGU5Zrh1`,`Set target folder`),`settings:files`)}),r}function ta({tabID:e,given:t,onNavigate:n}){let{key:r,isPending:i,error:a}=le(e,!t);return P.jsx(nn,{projectKey:r,error:a,feed:t??(!i&&!a&&!r?oa:void 0),onOpen:e=>n(e?`home:activity:${e}`:`home:activity`)})}function na({summary:e,running:t,onNavigate:n}){let{files:r,findings:i}=e,o=[{id:`files`,value:r,label:g(`jess7RUOmMh`,`{count, plural, one {file} other {files}}`,{count:r}),onClick:()=>n(`content:documents`)}];return i!==null&&o.push({id:`findings`,value:i,label:g(`jh3kLdnne8x`,`{count, plural, one {finding} other {findings}}`,{count:i}),tone:i>0?`warning`:`default`,hint:t?g(`iSLAtqiux7Q`,`Checking`):void 0,onClick:()=>n(`content:checks`)}),P.jsxs(`div`,{className:`flex flex-wrap items-center gap-x-7 gap-y-3`,children:[P.jsx(a,{"data-slot":`overview-counts`,items:o}),i===null&&r>0&&P.jsx(`span`,{"data-slot":`overview-unchecked`,className:`text-xs text-muted-foreground`,children:t?g(`iSLAtqiux7Q`,`Checking`):g(`kVikjixJU6i`,`Not checked yet`)})]})}function ra({tabID:e,given:t,disabled:n,onDone:r}){let i=c(),a=D.deeperLookModel(e),o=b({queryKey:a,queryFn:()=>E.deeperLookModel(e),enabled:!t}),s=t??o.data??null,[l,u]=N.useState(!1),[d,f]=N.useState(null),p=oe({mutationFn:()=>E.deeperLook(e),onMutate:()=>f(null),onSuccess:e=>{e&&f(e)},onError:e=>{li(e)&&(i.invalidateQueries({queryKey:a}),u(!0))},onSettled:r});return N.useEffect(()=>{if(!d)return;let e=setTimeout(()=>f(null),aa);return()=>clearTimeout(e)},[d]),P.jsxs(P.Fragment,{children:[P.jsx(ia,{state:{model:s?.connected?s.model??s.provider??``:null,pending:s===null,running:p.isPending,result:d,error:p.error&&!li(p.error)?p.error:void 0},disabled:n,onRun:()=>{s!==null&&(s.connected?p.mutate():u(e=>!e))}}),l&&s&&!s.connected&&P.jsx(ut,{description:g(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{u(!1),i.invalidateQueries({queryKey:[`ai`]})}})]})}function ia({state:e,disabled:t,onRun:n}){let{model:r,pending:i,running:a,result:o,error:s}=e,c=g(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return a?c=null:o&&o.filed>0?c=g(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:o.filed,model:o.model}):o&&(c=g(`9Cj2cjzBPO1`,`Nothing more to suggest`)),P.jsxs(`div`,{className:`space-y-2 pt-2`,children:[P.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[P.jsxs(u,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:i||a||t,onClick:n,children:[a?P.jsx(p,{size:`sm`}):P.jsx(ce,{size:14}),a?g(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):P.jsx(P.Fragment,{children:g(`c1C37xj3je3`,`Deeper look with AI`)})]}),c&&P.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":o?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:c})]}),!!s&&P.jsx(m,{error:s,title:g(`fshVkwxSb02`,`The deeper look did not run`)})]})}var N,P,F,aa,oa;function sa(){return(sa=e((()=>{d(),N=_(),S(),C(),x(),ae(),h(),w(),y(),ot(),T(),lt(),O(),ir(),rr(),sr(),ue(),ai(),cr(),ci(),an(),dt(),P=n(),F=new Set,aa=6e3,oa={groups:[],truncated:!1,read_only:!1}})))()}function ca(e){let n=new i({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return L.jsx(t,{client:n,children:L.jsx(`div`,{className:`h-[56rem]`,children:L.jsx(e,{})})})}function I({state:e,connectAI:t}){return L.jsxs(`div`,{className:`space-y-3 p-6`,children:[L.jsx(ia,{state:e,onRun:R()}),t]})}var L,R,la,z,ua,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,da;function eo(){return(eo=e((()=>{f(),d(),ie(),ae(),tr(),sa(),lt(),st(),tn(),L=n(),v(),{fn:R}=__STORYBOOK_MODULE_TEST__,la=`tab-fernwell`,z={summary:j,waiting:rn,feed:on,convergence:k()},ua={title:`Pages/OverviewPage`,component:ui,tags:[`autodocs`],args:{tabID:la,projectName:`Fernwell`,languages:!0,given:z,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:R(),onOpenReview:R()},decorators:[ca],parameters:{docs:{description:{component:`A project's Home: what needs the person, what changed, and the numbers at the side.`}},layout:`fullscreen`}},B={theme:`dark`},V={args:{given:{...z,summary:{...j,steps:[{id:`decide`,done:!1,count:j.awaiting},{id:`check`,done:!0},{id:`fix`,done:!1,count:j.findings??0},{id:`connect`,done:!1},{id:`share`,done:!1}]}}}},H={...V,globals:B},U={args:{languages:!1,given:{summary:{...j,looking:!0,awaiting:0,findings:null,steps:[{id:`decide`,done:!1},{id:`check`,done:!1},{id:`fix`,done:!1},{id:`connect`,done:!1},{id:`share`,done:!1}]},waiting:A,feed:ct,convergence:k()}}},W={...U,globals:B},G={args:{given:{...z,summary:{...dn,steps:[]},waiting:A}}},K={args:{given:{...z,convergence:k({lastRunError:{kind:`failed`,message:`the provider rejected the request`},plan:{plan:{no_targets:!0}}})}}},q={args:{languages:!1,given:{...z,convergence:void 0,waiting:{kinds:rn.kinds.map(e=>e.kind===`translation`?{...e,waiting:0}:e),languages:[]}}}},J={args:{languages:!1,given:{summary:er,waiting:A,feed:ct}}},Y={render:()=>L.jsx(I,{state:{model:null},connectAI:L.jsx(ut,{detection:{detected:[],configured:!1},description:g(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},X={render:()=>L.jsx(I,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>L.jsx(I,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>L.jsx(I,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>L.jsx(I,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},da=[`SomethingWaits`,`SomethingWaitsDark`,`LookingThroughTheFiles`,`LookingThroughTheFilesDark`,`NothingWaits`,`WorkStandsStill`,`OneLanguage`,`NoFiles`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    given: {
      ...GIVEN,
      summary: {
        ...MAP_PENDING,
        steps: [
          { id: "decide", done: false, count: MAP_PENDING.awaiting },
          { id: "check", done: true },
          { id: "fix", done: false, count: MAP_PENDING.findings ?? 0 },
          { id: "connect", done: false },
          { id: "share", done: false },
        ],
      },
    },
  },
}`,...V.parameters?.docs?.source},description:{story:`Suggestions and translations wait. The person has checked the files, the one step done so far.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{ ...SomethingWaits, globals: dark }`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    languages: false,
    given: {
      summary: {
        ...MAP_PENDING,
        looking: true,
        awaiting: 0,
        findings: null,
        steps: [
          { id: "decide", done: false },
          { id: "check", done: false },
          { id: "fix", done: false },
          { id: "connect", done: false },
          { id: "share", done: false },
        ],
      },
      waiting: NOTHING_WAITING,
      feed: EMPTY_FEED,
      convergence: convergenceRead(),
    },
  },
}`,...U.parameters?.docs?.source},description:{story:`A folder that was just opened: kapi looks through its files, and no step is done.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{ ...LookingThroughTheFiles, globals: dark }`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: { given: { ...GIVEN, summary: { ...MAP_ALL_KEPT, steps: [] }, waiting: NOTHING_WAITING } },
}`,...G.parameters?.docs?.source},description:{story:`Nothing waits, and the first steps are hidden.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    given: {
      ...GIVEN,
      convergence: convergenceRead({
        lastRunError: { kind: "failed", message: "the provider rejected the request" } as never,
        plan: { plan: { no_targets: true } } as never,
      }),
    },
  },
}`,...K.parameters?.docs?.source},description:{story:`The last run failed and no target folder is set, so the translations stand still.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    languages: false,
    given: {
      ...GIVEN,
      convergence: undefined,
      waiting: {
        kinds: WAITING.kinds.map((k) => (k.kind === "translation" ? { ...k, waiting: 0 } : k)),
        languages: [],
      },
    },
  },
}`,...q.parameters?.docs?.source},description:{story:`A project in one language has no languages at the side.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    languages: false,
    given: { summary: MAP_EMPTY, waiting: NOTHING_WAITING, feed: EMPTY_FEED },
  },
}`,...J.parameters?.docs?.source},description:{story:`No files yet: the page leads to adding them.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DeeperLook
      state={{ model: null }}
      connectAI={
        <ConnectAICard
          detection={{ detected: [], configured: false }}
          description="Pick the model kapi reads your files with. You can change it any time in App settings."
        />
      }
    />
  ),
}`,...Y.parameters?.docs?.source},description:{story:`No model connected: the deeper look's button opened the Connect your AI card.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <DeeperLook state={{ model: "demo-stub", running: true }} />,
}`,...X.parameters?.docs?.source},description:{story:`The connected model reads the files: the quiet progress state, with its name.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DeeperLook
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
    <DeeperLook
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
    <DeeperLook
      state={{
        model: "claude-sonnet-4-5-20250929",
        error: new Error("anthropic: API error 401: the API key was not accepted"),
      }}
    />
  ),
}`,...$.parameters?.docs?.source},description:{story:`A long model name, and a run that failed.`,...$.parameters?.docs?.description}}}})))()}eo();export{Z as DeeperLookDone,$ as DeeperLookFailed,Y as DeeperLookNoModel,Q as DeeperLookNothingMore,X as DeeperLookRunning,U as LookingThroughTheFiles,W as LookingThroughTheFilesDark,J as NoFiles,G as NothingWaits,q as OneLanguage,V as SomethingWaits,H as SomethingWaitsDark,K as WorkStandsStill,da as __namedExportsOrder,ua as default};