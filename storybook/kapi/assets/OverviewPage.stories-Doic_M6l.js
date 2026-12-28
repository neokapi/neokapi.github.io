import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Au as t,Id as n,Ja as r,Ld as i,Ol as a,Ou as o,Rd as s,Xt as c,_f as l,ad as u,cs as d,ds as f,en as p,kl as m,od as h,pi as ee,pn as g,ps as _,rn as te,s as v,un as ne,v as y,vf as re,yf as ie,zd as b}from"./iframe-CkP83PFC.js";import{n as x,t as S}from"./useQuery-D9VpES7p.js";import{n as ae,t as C}from"./useMutation-BAMhXYwm.js";import{i as oe,r as w}from"./useProjectStoreSync-DC1EerS4.js";import{n as T,t as se}from"./sparkles-BOwJlitd.js";import{r as E,t as D}from"./useApi-hHk61EFN.js";import{n as O,t as k}from"./queryKeys-Dvfs6mo_.js";import{n as ce,t as le}from"./useProjectKey-DZa8MKak.js";import{n as ue,t as de}from"./useInvalidateOnEvent-CoeMwPq6.js";import{_ as et,x as tt,y as nt}from"./screens-Czrgb4MO.js";import{n as rt,r as it}from"./NeedsYou-BPCzyxdf.js";import{t as at}from"./src-gZraqT79.js";import{f as ot,i as st}from"./contextFeed-DnyeetDg.js";import{n as ct,t as lt}from"./ConnectAICard-FzWM9rH_.js";import{r as ut,t as dt}from"./guides-RTGaODwx.js";import{a as en,i as A,n as j,o as tn,r as nn,s as rn,t as an}from"./home-Dbkosh2v.js";import{r as on,t as sn}from"./passages-DQRcwA5u.js";import{n as cn,t as ln}from"./ActiveFilterContext-DBlwLo-v.js";import{I as M,N as un,P as dn,t as er}from"./fixtures-DLi6c26A.js";import{n as tr,t as nr}from"./useConvergence-BcF94SCO.js";import{i as rr,t as ir}from"./screenTargets-B0sAKnZ-.js";import{a as ar,i as or,r as sr,t as cr}from"./DocumentsPage-Ds2BqIae.js";import{d as lr,n as ur,p as dr,t as ei}from"./reviewQueue-pPS78Tou.js";function ti(e,t,n){let{active:r}=cn(),{query:i}=dr(e,!n),a=x({queryKey:O.reviewCounts(e,r),queryFn:async()=>await D.reviewCounts(e,r??{id:``,name:``})??[],enabled:t&&!n,refetchOnMount:`always`});ue(sn,[O.reviewQueue(e)]);let o=i.data?.decisions,s=t?a.data:ri,c=ni.useMemo(()=>o&&s&&ei(o,s),[o,s]);return n?{counts:n,error:null}:{counts:c,looking:i.data?.looking,error:i.error??a.error}}var ni,ri;function ii(){return(ii=e((()=>{ni=l(),S(),ln(),on(),lr(),k(),ur(),E(),de(),ri=[]})))()}function ai(e){let t=new Map;for(let n of e)t.set(n.locale,[...t.get(n.locale)??[],n]);return[...t].map(([e,t])=>{let n=t.reduce((e,t)=>e+t.total,0),r=e=>n>0?Math.floor(t.reduce((t,n)=>t+n.total*(n.pct?.[e]??0),0)/n):0;return{locale:e,total:n,translated:r(`translated`),approved:r(`established`),heldBack:t.some(e=>!e.shippable)}})}function oi({report:e,error:t,onOpen:n}){if(t)return N.jsx(_,{error:t,title:o(`cbWXXTSPIez`,`The languages could not be read`)});let i=ai(e?.locales??[]);return i.length===0?null:N.jsxs(`section`,{"data-slot":`home-languages`,className:`space-y-2`,children:[N.jsx(g,{children:o(`hoU2zJItA1l`,`Languages`)}),N.jsx(`ul`,{className:`divide-y divide-border/60 overflow-hidden rounded-xl border bg-card text-sm`,children:i.map(({locale:e,translated:t,approved:i,heldBack:a})=>N.jsxs(`li`,{"data-slot":`home-language`,"data-locale":e,className:`relative space-y-1.5 px-4 py-3`,children:[N.jsxs(`span`,{className:`flex items-center justify-between gap-2`,children:[N.jsx(`button`,{type:`button`,onClick:n,className:`min-w-0 truncate text-left font-medium ${rt}`,children:N.jsx(r,{locale:e,hideCode:!0})}),a&&N.jsx(f,{variant:`warning`,className:`text-[11px] font-normal`,children:o(`fZh54NV6IAh`,`Not shipping yet`)})]}),N.jsxs(`span`,{"aria-hidden":!0,className:`relative block h-1.5 overflow-hidden rounded-full bg-muted`,children:[N.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary/35`,style:{width:`${t}%`}}),N.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary`,style:{width:`${i}%`}})]}),N.jsx(`span`,{className:`block text-xs text-muted-foreground tabular-nums`,children:o(`6aP1EyTvZX3`,`{translated}% translated · {approved}% approved`,{translated:t,approved:i})})]},e))})]})}var N;function si(){return(si=e((()=>{t(),v(),at(),N=b()})))()}function ci(e){return/no AI provider configured/.test(String(e?.message??e))}function li({tabID:e,projectName:t,languages:n,given:r,deeperLookModel:i,onNavigate:l,onOpenReview:u,setupPending:f,notices:m}){let h=ne(),g=s(),v=O.overviewSummary(e),{summary:y,error:re,syncing:ie}=ar(e,r?.summary),b=ae({mutationFn:()=>D.dismissOverviewSteps(e),onSettled:()=>g.invalidateQueries({queryKey:v})}),x=[`run-checks`,e],S=ae({mutationKey:x,gcTime:1/0,mutationFn:t=>(t===`app`?D.runFirstChecks:D.runChecks)(e,{id:``,name:``,languages:y?.target_languages??[]}),onSettled:()=>g.invalidateQueries({queryKey:v})}),C=oe({filters:{mutationKey:x,exact:!0},select:e=>e.state}),w=C[C.length-1],T=w?.status===`pending`;P.useEffect(()=>{r||!y||ie||T||y.findings!==null||y.files===0||I.has(e)||(I.add(e),S.mutate(`app`))},[r,y,ie,T,S,e]);let se=tr(e,{},n&&!r),E=r?r.convergence:se,k=e=>l(ir(e));return y?F.jsx(ee,{className:`h-full`,children:F.jsxs(p,{width:`wide`,"data-slot":`overview`,className:`space-y-8`,children:[F.jsxs(`div`,{className:`flex flex-col gap-5`,children:[F.jsx(te,{help:`overview`,className:`mb-0`,title:t,subtitle:F.jsx(et,{summary:y}),actions:F.jsxs(d,{size:`sm`,variant:`outline`,"data-slot":`overview-run`,disabled:T||y.files===0,onClick:()=>S.mutate(`person`),children:[T?F.jsx(c,{size:`sm`}):F.jsx(a,{size:14}),T?F.jsx(F.Fragment,{children:o(`8tl7AnG72Dd`,`Checking`)}):F.jsx(F.Fragment,{children:o(`aVq9ilNWvqC`,`Run on everything`)})]})}),w?.status===`error`&&F.jsx(_,{error:w.error,title:o(`i0bXjaI7oKf`,`The checks did not run`)}),m]}),F.jsxs(`div`,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[F.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[y.files===0&&F.jsx(`section`,{"data-slot":`overview-files`,children:F.jsx(tt,{rows:y.file_rows,setupPending:f,addFiles:F.jsx(cr,{tabID:e}),navigate:k})}),y.steps&&y.steps.length>0&&F.jsx(nt,{steps:y.steps,onRun:()=>S.mutate(`person`),running:T,onDismiss:r?void 0:()=>b.mutate(),onGuide:h?()=>h.start(dt.project):void 0,navigate:k}),F.jsxs(`div`,{className:`space-y-3`,children:[F.jsx(ui,{tabID:e,languages:n,given:r,paused:n?di(E,l):[],onOpenReview:u}),F.jsx(na,{tabID:e,given:i,disabled:y.files===0,onDone:()=>{g.invalidateQueries({queryKey:v}),g.invalidateQueries({queryKey:O.rulesDecide(e)})}})]}),F.jsx(ea,{tabID:e,given:r?.feed,onNavigate:l})]}),F.jsxs(`aside`,{className:`min-w-0 space-y-6`,children:[n&&F.jsx(oi,{report:E?.convergence??null,error:E?.derivationError,onOpen:()=>l(`content:languages`)}),F.jsx(ta,{summary:y,running:T,onNavigate:l})]})]})]})}):F.jsxs(p,{width:`wide`,children:[F.jsx(te,{help:`overview`,title:t}),re?F.jsx(_,{error:re,title:o(`gpgb7lgkdBD`,`The project could not be read`)}):F.jsx(c,{})]})}function ui({tabID:e,languages:t,given:n,paused:r,onOpenReview:i}){let{counts:a,looking:o,error:s}=ti(e,t,n?.waiting);return F.jsx(it,{counts:a,looking:o??n?.summary.looking,error:s,paused:r,link:(e,t)=>F.jsx(`button`,{type:`button`,onClick:()=>i(e),...t})})}function di(e,t){let n=(e,n)=>F.jsx(d,{variant:`link`,size:`sm`,className:`h-auto p-0 text-xs`,onClick:()=>t(n),children:e});if(!e)return[];if(e.filesMissing)return[{id:`files-missing`,title:o(`eG2UP34yIG4`,`Project files are missing or moved`),detail:o(`jOG2PBAnbox`,`Reopen the project to continue.`)}];let r=[];return e.lastRunError&&e.lastRunError.kind!==`canceled`&&r.push({id:`run`,title:o(`1VvNypADcbn`,`The last run failed`),action:n(o(`hoU2zJItA1l`,`Languages`),`content:languages`)}),e.plan?.plan?.no_targets&&r.push({id:`no-targets`,title:o(`9NQjCZABm3Y`,`No target folder set`),action:n(o(`4lyKGU5Zrh1`,`Set target folder`),`settings:files`)}),r}function ea({tabID:e,given:t,onNavigate:n}){let{key:r,isPending:i,error:a}=ce(e,!t);return F.jsx(tn,{projectKey:r,error:a,feed:t??(!i&&!a&&!r?aa:void 0),onOpen:e=>n(e?`home:activity:${e}`:`home:activity`)})}function ta({summary:e,running:t,onNavigate:n}){let{files:r,findings:i}=e,a=[{id:`files`,value:r,label:o(`jess7RUOmMh`,`{count, plural, one {file} other {files}}`,{count:r}),onClick:()=>n(`content:documents`)}];return i!==null&&a.push({id:`findings`,value:i,label:o(`jh3kLdnne8x`,`{count, plural, one {finding} other {findings}}`,{count:i}),tone:i>0?`warning`:`default`,hint:t?o(`iSLAtqiux7Q`,`Checking`):void 0,onClick:()=>n(`content:checks`)}),F.jsxs(`div`,{className:`flex flex-wrap items-center gap-x-7 gap-y-3`,children:[F.jsx(y,{"data-slot":`overview-counts`,items:a}),i===null&&r>0&&F.jsx(`span`,{"data-slot":`overview-unchecked`,className:`text-xs text-muted-foreground`,children:t?o(`iSLAtqiux7Q`,`Checking`):o(`kVikjixJU6i`,`Not checked yet`)})]})}function na({tabID:e,given:t,disabled:n,onDone:r}){let i=s(),a=O.deeperLookModel(e),c=x({queryKey:a,queryFn:()=>D.deeperLookModel(e),enabled:!t}),l=t??c.data??null,[u,d]=P.useState(!1),[f,p]=P.useState(null),m=ae({mutationFn:()=>D.deeperLook(e),onMutate:()=>p(null),onSuccess:e=>{e&&p(e)},onError:e=>{ci(e)&&(i.invalidateQueries({queryKey:a}),d(!0))},onSettled:r});return P.useEffect(()=>{if(!f)return;let e=setTimeout(()=>p(null),ia);return()=>clearTimeout(e)},[f]),F.jsxs(F.Fragment,{children:[F.jsx(ra,{state:{model:l?.connected?l.model??l.provider??``:null,pending:l===null,running:m.isPending,result:f,error:m.error&&!ci(m.error)?m.error:void 0},disabled:n,onRun:()=>{l!==null&&(l.connected?m.mutate():d(e=>!e))}}),u&&l&&!l.connected&&F.jsx(lt,{description:o(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{d(!1),i.invalidateQueries({queryKey:[`ai`]})}})]})}function ra({state:e,disabled:t,onRun:n}){let{model:r,pending:i,running:a,result:s,error:l}=e,u=o(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return a?u=null:s&&s.filed>0?u=o(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:s.filed,model:s.model}):s&&(u=o(`9Cj2cjzBPO1`,`Nothing more to suggest`)),F.jsxs(`div`,{className:`space-y-2 pt-2`,children:[F.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[F.jsxs(d,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:i||a||t,onClick:n,children:[a?F.jsx(c,{size:`sm`}):F.jsx(se,{size:14}),a?o(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):F.jsx(F.Fragment,{children:o(`c1C37xj3je3`,`Deeper look with AI`)})]}),u&&F.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":s?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:u})]}),!!l&&F.jsx(_,{error:l,title:o(`fshVkwxSb02`,`The deeper look did not run`)})]})}var P,F,I,ia,aa;function oa(){return(oa=e((()=>{t(),P=l(),C(),w(),S(),i(),m(),T(),v(),at(),E(),ct(),k(),rr(),nr(),or(),le(),ii(),sr(),si(),rn(),ut(),F=b(),I=new Set,ia=6e3,aa={groups:[],truncated:!1,read_only:!1}})))()}function sa(e){let t=new u({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return R.jsx(n,{client:t,children:R.jsx(`div`,{className:`h-[56rem]`,children:R.jsx(e,{})})})}function L({state:e,connectAI:t}){return R.jsxs(`div`,{className:`space-y-3 p-6`,children:[R.jsx(ra,{state:e,onRun:z()}),t]})}var R,z,ca,B,la,ua,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,da;function eo(){return(eo=e((()=>{re(),t(),h(),i(),er(),oa(),ct(),ot(),en(),R=b(),ie(),{fn:z}=__STORYBOOK_MODULE_TEST__,ca=`tab-fernwell`,B={summary:M,waiting:nn,feed:an,convergence:A()},la={title:`Pages/OverviewPage`,component:li,tags:[`autodocs`],args:{tabID:ca,projectName:`Fernwell`,languages:!0,given:B,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:z(),onOpenReview:z()},decorators:[sa],parameters:{docs:{description:{component:`A project's Home: what needs the person, what changed, and the numbers at the side.`}},layout:`fullscreen`}},ua={theme:`dark`},V={args:{given:{...B,summary:{...M,steps:[{id:`decide`,done:!1,count:M.awaiting},{id:`check`,done:!0},{id:`fix`,done:!1,count:M.findings??0},{id:`connect`,done:!1},{id:`share`,done:!1}]}}}},H={...V,globals:ua},U={args:{languages:!1,given:{summary:{...M,looking:!0,awaiting:0,findings:null,steps:[{id:`decide`,done:!1},{id:`check`,done:!1},{id:`fix`,done:!1},{id:`connect`,done:!1},{id:`share`,done:!1}]},waiting:j,feed:st,convergence:A()}}},W={...U,globals:ua},G={args:{given:{...B,summary:{...un,steps:[]},waiting:j}}},K={args:{given:{...B,convergence:A({lastRunError:{kind:`failed`,message:`the provider rejected the request`},plan:{plan:{no_targets:!0}}})}}},q={args:{languages:!1,given:{...B,convergence:void 0,waiting:{kinds:nn.kinds.map(e=>e.kind===`translation`?{...e,waiting:0}:e),languages:[]}}}},J={args:{languages:!1,given:{summary:dn,waiting:j,feed:st}}},Y={render:()=>R.jsx(L,{state:{model:null},connectAI:R.jsx(lt,{detection:{detected:[],configured:!1},description:o(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},X={render:()=>R.jsx(L,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>R.jsx(L,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>R.jsx(L,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>R.jsx(L,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},da=[`SomethingWaits`,`SomethingWaitsDark`,`LookingThroughTheFiles`,`LookingThroughTheFilesDark`,`NothingWaits`,`WorkStandsStill`,`OneLanguage`,`NoFiles`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`A long model name, and a run that failed.`,...$.parameters?.docs?.description}}}})))()}eo();export{Z as DeeperLookDone,$ as DeeperLookFailed,Y as DeeperLookNoModel,Q as DeeperLookNothingMore,X as DeeperLookRunning,U as LookingThroughTheFiles,W as LookingThroughTheFilesDark,J as NoFiles,G as NothingWaits,q as OneLanguage,V as SomethingWaits,H as SomethingWaitsDark,K as WorkStandsStill,da as __namedExportsOrder,la as default};