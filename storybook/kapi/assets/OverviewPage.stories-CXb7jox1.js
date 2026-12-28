import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Au as t,Fn as n,Id as r,Ja as i,Ld as a,Ln as o,Nn as s,Ol as c,Ou as l,Rd as ee,Xt as u,_f as d,ad as f,cs as p,ds as m,en as te,kl as h,od as g,pi as ne,pn as _,ps as v,rn as re,s as y,un as ie,v as ae,vf as oe,yf as se,zd as b,zn as x}from"./iframe-nm24kPYr.js";import{n as S,t as C}from"./useQuery-yG5p82n8.js";import{n as w,t as ce}from"./useMutation-Dr60m85e.js";import{i as le,r as T}from"./useProjectStoreSync-Bp7spq0E.js";import{n as E,t as ue}from"./sparkles-CYceXw7X.js";import{r as de,t as D}from"./useApi-hHk61EFN.js";import{n as O,t as et}from"./queryKeys-Dvfs6mo_.js";import{n as tt,t as nt}from"./useProjectKey-DxD7udw0.js";import{n as rt,t as it}from"./useInvalidateOnEvent-MuhPQFSq.js";import{_ as at,x as ot,y as st}from"./screens-CGZLK7PH.js";import{a as ct}from"./shapes-ZGhNVYD9.js";import{n as lt,r as ut}from"./NeedsYou-BGJy3XFB.js";import{t as dt}from"./src-D8jUGUBd.js";import{f as en,i as tn}from"./contextFeed-BFJBTUy3.js";import{n as nn,t as rn}from"./ConnectAICard-CjFHUUDe.js";import{r as an,t as on}from"./guides-BOVry0wU.js";import{a as sn,i as k,n as A,o as cn,r as ln,s as un,t as dn}from"./home-C3Z3Fros.js";import{r as er,t as tr}from"./passages-TO5Eooi-.js";import{n as nr,t as rr}from"./ActiveFilterContext-whndAtsD.js";import{I as j,N as ir,P as ar,t as or}from"./fixtures-CUN7FTlW.js";import{n as sr,t as cr}from"./useConvergence-HPGj3neD.js";import{i as lr,t as ur}from"./screenTargets-DrMrC64t.js";import{a as dr,i as ei,r as ti,t as ni}from"./DocumentsPage-ykCYDV0Y.js";import{d as ri,n as ii,p as ai,t as oi}from"./reviewQueue-EEMbipMG.js";function si(e,t,n){let{active:r}=nr(),{query:i}=ai(e,!n),a=S({queryKey:O.reviewCounts(e,r),queryFn:async()=>await D.reviewCounts(e,r??{id:``,name:``})??[],enabled:t&&!n,refetchOnMount:`always`});rt(tr,[O.reviewQueue(e)]);let o=i.data?.decisions,s=t?a.data:li,c=ci.useMemo(()=>o&&s&&oi(o,s),[o,s]);return n?{counts:n,error:null}:{counts:c,looking:i.data?.looking,error:i.error??a.error}}var ci,li;function ui(){return(ui=e((()=>{ci=d(),C(),rr(),er(),ri(),et(),ii(),de(),it(),li=[]})))()}function di(e){let t=new Map;for(let n of e)t.set(n.locale,[...t.get(n.locale)??[],n]);return[...t].map(([e,t])=>{let n=t.reduce((e,t)=>e+t.total,0),r=e=>n>0?Math.floor(t.reduce((t,n)=>t+n.total*(n.pct?.[e]??0),0)/n):0;return{locale:e,total:n,translated:r(`translated`),approved:r(`established`),heldBack:t.some(e=>!e.shippable)}})}function ea({report:e,error:t,onOpen:n}){if(t)return M.jsx(v,{error:t,title:l(`cbWXXTSPIez`,`The languages could not be read`)});let r=di(e?.locales??[]);return r.length===0?null:M.jsxs(`section`,{"data-slot":`home-languages`,className:`space-y-2`,children:[M.jsx(_,{children:l(`hoU2zJItA1l`,`Languages`)}),M.jsx(`ul`,{className:`divide-y divide-border/60 overflow-hidden rounded-xl border bg-card text-sm`,children:r.map(({locale:e,translated:t,approved:r,heldBack:a})=>M.jsxs(`li`,{"data-slot":`home-language`,"data-locale":e,className:`relative space-y-1.5 px-4 py-3`,children:[M.jsxs(`span`,{className:`flex items-center justify-between gap-2`,children:[M.jsx(`button`,{type:`button`,onClick:n,className:`min-w-0 truncate text-left font-medium ${lt}`,children:M.jsx(i,{locale:e,hideCode:!0})}),a&&M.jsx(m,{variant:`warning`,className:`text-[11px] font-normal`,children:l(`fZh54NV6IAh`,`Not shipping yet`)})]}),M.jsxs(`span`,{"aria-hidden":!0,className:`relative block h-1.5 overflow-hidden rounded-full bg-muted`,children:[M.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary/35`,style:{width:`${t}%`}}),M.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary`,style:{width:`${r}%`}})]}),M.jsx(`span`,{className:`block text-xs text-muted-foreground tabular-nums`,children:l(`6aP1EyTvZX3`,`{translated}% translated · {approved}% approved`,{translated:t,approved:r})})]},e))})]})}var M;function ta(){return(ta=e((()=>{t(),y(),dt(),M=b()})))()}function na(e){return/no AI provider configured/.test(String(e?.message??e))}function ra(){return P.jsxs(s,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[P.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[P.jsxs(`div`,{className:`space-y-2`,children:[P.jsx(x,{size:`xs`,className:`w-20`}),P.jsx(ct,{})]}),P.jsxs(`div`,{className:`space-y-2`,children:[P.jsx(x,{size:`xs`,className:`w-28`}),P.jsx(n,{look:`card`,rows:4,mark:`icon`,second:!0,trail:!0})]})]}),P.jsxs(`div`,{className:`min-w-0 space-y-2`,children:[P.jsx(x,{size:`xs`,className:`w-20`}),P.jsx(n,{look:`card`,rows:3,trail:!0})]})]})}function ia({tabID:e,projectName:t,languages:n,given:r,deeperLookModel:i,onNavigate:a,onOpenReview:s,setupPending:d,notices:f}){let m=ie(),h=ee(),g=O.overviewSummary(e),{summary:_,error:y,syncing:ae}=dr(e,r?.summary),oe=w({mutationFn:()=>D.dismissOverviewSteps(e),onSettled:()=>h.invalidateQueries({queryKey:g})}),se=[`run-checks`,e],b=w({mutationKey:se,gcTime:1/0,mutationFn:t=>(t===`app`?D.runFirstChecks:D.runChecks)(e,{id:``,name:``,languages:_?.target_languages??[]}),onSettled:()=>h.invalidateQueries({queryKey:g})}),x=le({filters:{mutationKey:se,exact:!0},select:e=>e.state}),S=x[x.length-1],C=S?.status===`pending`;N.useEffect(()=>{r||!_||ae||C||_.findings!==null||_.files===0||F.has(e)||(F.add(e),b.mutate(`app`))},[r,_,ae,C,b,e]);let ce=sr(e,{},n&&!r),T=r?r.convergence:ce,E=e=>a(ur(e));return _?P.jsx(ne,{className:`h-full`,children:P.jsxs(te,{width:`wide`,"data-slot":`overview`,className:`space-y-8`,children:[P.jsxs(`div`,{className:`flex flex-col gap-5`,children:[P.jsx(re,{help:`overview`,className:`mb-0`,title:t,subtitle:P.jsx(at,{summary:_}),actions:P.jsxs(p,{size:`sm`,variant:`outline`,"data-slot":`overview-run`,disabled:C||_.files===0,onClick:()=>b.mutate(`person`),children:[C?P.jsx(u,{size:`sm`}):P.jsx(c,{size:14}),C?P.jsx(P.Fragment,{children:l(`8tl7AnG72Dd`,`Checking`)}):P.jsx(P.Fragment,{children:l(`aVq9ilNWvqC`,`Run on everything`)})]})}),S?.status===`error`&&P.jsx(v,{error:S.error,title:l(`i0bXjaI7oKf`,`The checks did not run`)}),f]}),P.jsxs(`div`,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[P.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[_.files===0&&P.jsx(`section`,{"data-slot":`overview-files`,children:P.jsx(ot,{rows:_.file_rows,setupPending:d,addFiles:P.jsx(ni,{tabID:e}),navigate:E})}),_.steps&&_.steps.length>0&&P.jsx(st,{steps:_.steps,onRun:()=>b.mutate(`person`),running:C,onDismiss:r?void 0:()=>oe.mutate(),onGuide:m?()=>m.start(on.project):void 0,navigate:E}),P.jsxs(`div`,{className:`space-y-3`,children:[P.jsx(aa,{tabID:e,languages:n,given:r,paused:n?oa(T,a):[],onOpenReview:s}),P.jsx(la,{tabID:e,given:i,disabled:_.files===0,onDone:()=>{h.invalidateQueries({queryKey:g}),h.invalidateQueries({queryKey:O.rulesDecide(e)})}})]}),P.jsx(sa,{tabID:e,given:r?.feed,onNavigate:a})]}),P.jsxs(`aside`,{className:`min-w-0 space-y-6`,children:[n&&P.jsx(ea,{report:T?.convergence??null,error:T?.derivationError,onOpen:()=>a(`content:languages`)}),P.jsx(ca,{summary:_,running:C,onNavigate:a})]})]})]})}):P.jsxs(te,{width:`wide`,children:[P.jsx(re,{help:`overview`,title:t,subtitle:!y&&P.jsx(o,{})}),y?P.jsx(v,{error:y,title:l(`gpgb7lgkdBD`,`The project could not be read`)}):P.jsx(ra,{})]})}function aa({tabID:e,languages:t,given:n,paused:r,onOpenReview:i}){let{counts:a,looking:o,error:s}=si(e,t,n?.waiting);return P.jsx(ut,{counts:a,looking:o??n?.summary.looking,error:s,paused:r,link:(e,t)=>P.jsx(`button`,{type:`button`,onClick:()=>i(e),...t})})}function oa(e,t){let n=(e,n)=>P.jsx(p,{variant:`link`,size:`sm`,className:`h-auto p-0 text-xs`,onClick:()=>t(n),children:e});if(!e)return[];if(e.filesMissing)return[{id:`files-missing`,title:l(`eG2UP34yIG4`,`Project files are missing or moved`),detail:l(`jOG2PBAnbox`,`Reopen the project to continue.`)}];let r=[];return e.lastRunError&&e.lastRunError.kind!==`canceled`&&r.push({id:`run`,title:l(`1VvNypADcbn`,`The last run failed`),action:n(l(`hoU2zJItA1l`,`Languages`),`content:languages`)}),e.plan?.plan?.no_targets&&r.push({id:`no-targets`,title:l(`9NQjCZABm3Y`,`No target folder set`),action:n(l(`4lyKGU5Zrh1`,`Set target folder`),`settings:files`)}),r}function sa({tabID:e,given:t,onNavigate:n}){let{key:r,isPending:i,error:a}=tt(e,!t);return P.jsx(cn,{projectKey:r,error:a,feed:t??(!i&&!a&&!r?eo:void 0),onOpen:e=>n(e?`home:activity:${e}`:`home:activity`)})}function ca({summary:e,running:t,onNavigate:n}){let{files:r,findings:i}=e,a=[{id:`files`,value:r,label:l(`jess7RUOmMh`,`{count, plural, one {file} other {files}}`,{count:r}),onClick:()=>n(`content:documents`)}];return i!==null&&a.push({id:`findings`,value:i,label:l(`jh3kLdnne8x`,`{count, plural, one {finding} other {findings}}`,{count:i}),tone:i>0?`warning`:`default`,hint:t?l(`iSLAtqiux7Q`,`Checking`):void 0,onClick:()=>n(`content:checks`)}),P.jsxs(`div`,{className:`flex flex-wrap items-center gap-x-7 gap-y-3`,children:[P.jsx(ae,{"data-slot":`overview-counts`,items:a}),i===null&&r>0&&P.jsx(`span`,{"data-slot":`overview-unchecked`,className:`text-xs text-muted-foreground`,children:t?l(`iSLAtqiux7Q`,`Checking`):l(`kVikjixJU6i`,`Not checked yet`)})]})}function la({tabID:e,given:t,disabled:n,onDone:r}){let i=ee(),a=O.deeperLookModel(e),o=S({queryKey:a,queryFn:()=>D.deeperLookModel(e),enabled:!t}),s=t??o.data??null,[c,u]=N.useState(!1),[d,f]=N.useState(null),p=w({mutationFn:()=>D.deeperLook(e),onMutate:()=>f(null),onSuccess:e=>{e&&f(e)},onError:e=>{na(e)&&(i.invalidateQueries({queryKey:a}),u(!0))},onSettled:r});return N.useEffect(()=>{if(!d)return;let e=setTimeout(()=>f(null),da);return()=>clearTimeout(e)},[d]),P.jsxs(P.Fragment,{children:[P.jsx(ua,{state:{model:s?.connected?s.model??s.provider??``:null,pending:s===null,running:p.isPending,result:d,error:p.error&&!na(p.error)?p.error:void 0},disabled:n,onRun:()=>{s!==null&&(s.connected?p.mutate():u(e=>!e))}}),c&&s&&!s.connected&&P.jsx(rn,{description:l(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{u(!1),i.invalidateQueries({queryKey:[`ai`]})}})]})}function ua({state:e,disabled:t,onRun:n}){let{model:r,pending:i,running:a,result:o,error:s}=e,c=l(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return a?c=null:o&&o.filed>0?c=l(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:o.filed,model:o.model}):o&&(c=l(`9Cj2cjzBPO1`,`Nothing more to suggest`)),P.jsxs(`div`,{className:`space-y-2 pt-2`,children:[P.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[P.jsxs(p,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:i||a||t,onClick:n,children:[a?P.jsx(u,{size:`sm`}):P.jsx(ue,{size:14}),a?l(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):P.jsx(P.Fragment,{children:l(`c1C37xj3je3`,`Deeper look with AI`)})]}),c&&P.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":o?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:c})]}),!!s&&P.jsx(v,{error:s,title:l(`fshVkwxSb02`,`The deeper look did not run`)})]})}var N,P,F,da,eo;function to(){return(to=e((()=>{t(),N=d(),ce(),T(),C(),a(),h(),E(),y(),dt(),de(),nn(),et(),lr(),cr(),ei(),nt(),ui(),ti(),ta(),un(),an(),P=b(),F=new Set,da=6e3,eo={groups:[],truncated:!1,read_only:!1}})))()}function no(e){let t=new f({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return L.jsx(r,{client:t,children:L.jsx(`div`,{className:`h-[56rem]`,children:L.jsx(e,{})})})}function I({state:e,connectAI:t}){return L.jsxs(`div`,{className:`space-y-3 p-6`,children:[L.jsx(ua,{state:e,onRun:R()}),t]})}var L,R,ro,z,io,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ao;function oo(){return(oo=e((()=>{oe(),t(),g(),a(),or(),to(),nn(),en(),sn(),L=b(),se(),{fn:R}=__STORYBOOK_MODULE_TEST__,ro=`tab-fernwell`,z={summary:j,waiting:ln,feed:dn,convergence:k()},io={title:`Pages/OverviewPage`,component:ia,tags:[`autodocs`],args:{tabID:ro,projectName:`Fernwell`,languages:!0,given:z,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:R(),onOpenReview:R()},decorators:[no],parameters:{docs:{description:{component:`A project's Home: what needs the person, what changed, and the numbers at the side.`}},layout:`fullscreen`}},B={theme:`dark`},V={args:{given:{...z,summary:{...j,steps:[{id:`decide`,done:!1,count:j.awaiting},{id:`check`,done:!0},{id:`fix`,done:!1,count:j.findings??0},{id:`connect`,done:!1},{id:`share`,done:!1}]}}}},H={...V,globals:B},U={args:{languages:!1,given:{summary:{...j,looking:!0,awaiting:0,findings:null,steps:[{id:`decide`,done:!1},{id:`check`,done:!1},{id:`fix`,done:!1},{id:`connect`,done:!1},{id:`share`,done:!1}]},waiting:A,feed:tn,convergence:k()}}},W={...U,globals:B},G={args:{given:{...z,summary:{...ir,steps:[]},waiting:A}}},K={args:{given:{...z,convergence:k({lastRunError:{kind:`failed`,message:`the provider rejected the request`},plan:{plan:{no_targets:!0}}})}}},q={args:{languages:!1,given:{...z,convergence:void 0,waiting:{kinds:ln.kinds.map(e=>e.kind===`translation`?{...e,waiting:0}:e),languages:[]}}}},J={args:{languages:!1,given:{summary:ar,waiting:A,feed:tn}}},Y={render:()=>L.jsx(I,{state:{model:null},connectAI:L.jsx(rn,{detection:{detected:[],configured:!1},description:l(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},X={render:()=>L.jsx(I,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>L.jsx(I,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>L.jsx(I,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>L.jsx(I,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},ao=[`SomethingWaits`,`SomethingWaitsDark`,`LookingThroughTheFiles`,`LookingThroughTheFilesDark`,`NothingWaits`,`WorkStandsStill`,`OneLanguage`,`NoFiles`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`A long model name, and a run that failed.`,...$.parameters?.docs?.description}}}})))()}oo();export{Z as DeeperLookDone,$ as DeeperLookFailed,Y as DeeperLookNoModel,Q as DeeperLookNothingMore,X as DeeperLookRunning,U as LookingThroughTheFiles,W as LookingThroughTheFilesDark,J as NoFiles,G as NothingWaits,q as OneLanguage,V as SomethingWaits,H as SomethingWaitsDark,K as WorkStandsStill,ao as __namedExportsOrder,io as default};