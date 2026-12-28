import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Au as t,Cl as n,Fn as r,Id as i,Ja as a,Ld as o,Ln as s,Nn as c,Ol as l,Ou as u,Rd as ee,Sl as d,Xt as f,_f as p,ad as m,cs as h,ds as g,en as te,kl as _,ku as v,od as ne,pi as re,pn as ie,ps as y,rn as ae,s as b,un as oe,v as x,vf as se,yf as S,zd as C,zn as w}from"./iframe-DfkeJM3g.js";import{n as T,t as E}from"./useQuery-O9pOBIpw.js";import{n as D,t as ce}from"./useMutation-DqqMDHZK.js";import{i as le,r as ue}from"./useProjectStoreSync-C1k7AT-o.js";import{n as de,t as et}from"./sparkles-DW7FOgYy.js";import{r as tt,t as O}from"./useApi-oAxOyBGt.js";import{n as k,t as nt}from"./queryKeys-Dvfs6mo_.js";import{n as rt,t as it}from"./useProjectKey-BXFzXoNA.js";import{n as at,t as ot}from"./useInvalidateOnEvent-CqHr9nnz.js";import{_ as st,x as ct,y as lt}from"./screens-DcKRymYk.js";import{a as ut}from"./shapes-ClDUy818.js";import{n as dt,r as en}from"./NeedsYou-DTQv6hGj.js";import{t as tn}from"./src-DO4hPPAe.js";import{f as nn,i as rn}from"./contextFeed-BsmMkg_p.js";import{n as an,t as on}from"./ConnectAICard-8ohawIYS.js";import{r as sn,t as cn}from"./guides-DxPnqjuV.js";import{a as ln,i as un,n as dn,o as er,r as tr,s as nr,t as rr}from"./home-VAdCYLiK.js";import{r as ir,t as ar}from"./passages-Bos-mZDl.js";import{n as or,t as sr}from"./ActiveFilterContext-dFMl3TVN.js";import{I as A,N as cr,P as lr,t as ur}from"./fixtures-Dfi0eXq_.js";import{n as dr,t as ei}from"./useConvergence-OiJl6pOy.js";import{i as ti,t as ni}from"./screenTargets-DNVSZbRn.js";import{a as ri,i as ii,r as ai,t as oi}from"./DocumentsPage-DucjLewD.js";import{d as si,n as ci,p as li,t as ui}from"./reviewQueue-B6eaSfme.js";function di(e,t,n){let{active:r}=or(),{query:i}=li(e,!n),a=T({queryKey:k.reviewCounts(e,r),queryFn:async()=>await O.reviewCounts(e,r??{id:``,name:``})??[],enabled:t&&!n,refetchOnMount:`always`});at(ar,[k.reviewQueue(e)]);let o=i.data?.decisions,s=t?a.data:ta,c=ea.useMemo(()=>o&&s&&ui(o,s),[o,s]);return n?{counts:n,error:null}:{counts:c,looking:i.data?.looking,error:i.error??a.error}}var ea,ta;function na(){return(na=e((()=>{ea=p(),E(),sr(),ir(),si(),nt(),ci(),tt(),ot(),ta=[]})))()}function ra(e){let t=new Map;for(let n of e)t.set(n.locale,[...t.get(n.locale)??[],n]);return[...t].map(([e,t])=>{let n=t.reduce((e,t)=>e+t.total,0),r=e=>n>0?Math.floor(t.reduce((t,n)=>t+n.total*(n.pct?.[e]??0),0)/n):0;return{locale:e,total:n,translated:r(`translated`),approved:r(`established`),heldBack:t.some(e=>!e.shippable)}})}function ia({report:e,error:t,onOpen:n}){if(t)return j.jsx(y,{error:t,title:u(`cbWXXTSPIez`,`The languages could not be read`)});let r=ra(e?.locales??[]);return r.length===0?null:j.jsxs(`section`,{"data-slot":`home-languages`,className:`space-y-2`,children:[j.jsx(ie,{children:u(`hoU2zJItA1l`,`Languages`)}),j.jsx(`ul`,{className:`divide-y divide-border/60 overflow-hidden rounded-xl border bg-card text-sm`,children:r.map(({locale:e,translated:t,approved:r,heldBack:i})=>j.jsxs(`li`,{"data-slot":`home-language`,"data-locale":e,className:`relative space-y-1.5 px-4 py-3`,children:[j.jsxs(`span`,{className:`flex items-center justify-between gap-2`,children:[j.jsx(`button`,{type:`button`,onClick:n,className:`min-w-0 truncate text-left font-medium ${dt}`,children:j.jsx(a,{locale:e,hideCode:!0})}),i&&j.jsx(g,{variant:`warning`,className:`text-[11px] font-normal`,children:u(`fZh54NV6IAh`,`Not shipping yet`)})]}),j.jsxs(`span`,{"aria-hidden":!0,className:`relative block h-1.5 overflow-hidden rounded-full bg-muted`,children:[j.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary/35`,style:{width:`${t}%`}}),j.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary`,style:{width:`${r}%`}})]}),j.jsx(`span`,{className:`block text-xs text-muted-foreground tabular-nums`,children:u(`6aP1EyTvZX3`,`{translated}% translated · {approved}% approved`,{translated:t,approved:r})})]},e))})]})}var j;function aa(){return(aa=e((()=>{t(),b(),tn(),j=C()})))()}function oa(e){return/no AI provider configured/.test(String(e?.message??e))}function sa(){return N.jsxs(c,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[N.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[N.jsxs(`div`,{className:`space-y-2`,children:[N.jsx(w,{size:`xs`,className:`w-20`}),N.jsx(ut,{})]}),N.jsxs(`div`,{className:`space-y-2`,children:[N.jsx(w,{size:`xs`,className:`w-28`}),N.jsx(r,{look:`card`,rows:4,mark:`icon`,second:!0,trail:!0})]})]}),N.jsxs(`div`,{className:`min-w-0 space-y-2`,children:[N.jsx(w,{size:`xs`,className:`w-20`}),N.jsx(r,{look:`card`,rows:3,trail:!0})]})]})}function ca({onOpen:e}){return N.jsxs(`div`,{"data-slot":`assistant-files`,className:`flex items-center gap-3 rounded-lg border border-border px-4 py-2.5`,children:[N.jsx(d,{size:16,"aria-hidden":!0,className:`shrink-0 text-muted-foreground`}),N.jsx(`p`,{className:`min-w-0 flex-1 text-sm`,children:v(`jaaK5dYnHms`,`Update the assistant's files with {=m0}`,{"=m0":N.jsx(`code`,{className:`font-mono text-xs`,translate:`no`,children:`kapi connect`})})}),N.jsx(h,{size:`sm`,variant:`outline`,"data-slot":`assistant-files-open`,onClick:e,children:u(`i468V8WZQx6`,`Open Assistants`)})]})}function la({tabID:e,projectName:t,languages:n,given:r,deeperLookModel:i,onNavigate:a,onOpenReview:o,setupPending:c,notices:d}){let p=oe(),m=ee(),g=k.overviewSummary(e),{summary:_,error:v,syncing:ne}=ri(e,r?.summary),ie=D({mutationFn:()=>O.dismissOverviewSteps(e),onSettled:()=>m.invalidateQueries({queryKey:g})}),b=[`run-checks`,e],x=D({mutationKey:b,gcTime:1/0,mutationFn:t=>(t===`app`?O.runFirstChecks:O.runChecks)(e,{id:``,name:``,languages:_?.target_languages??[]}),onSettled:()=>m.invalidateQueries({queryKey:g})}),se=le({filters:{mutationKey:b,exact:!0},select:e=>e.state}),S=se[se.length-1],C=S?.status===`pending`;M.useEffect(()=>{r||!_||ne||C||_.findings!==null||_.files===0||io.has(e)||(io.add(e),x.mutate(`app`))},[r,_,ne,C,x,e]);let w=dr(e,{},n&&!r),T=r?r.convergence:w,E=e=>a(ni(e));return _?N.jsx(re,{className:`h-full`,children:N.jsxs(te,{width:`wide`,"data-slot":`overview`,className:`space-y-8`,children:[N.jsxs(`div`,{className:`flex flex-col gap-5`,children:[N.jsx(ae,{help:`overview`,className:`mb-0`,title:t,subtitle:N.jsx(st,{summary:_}),actions:N.jsxs(h,{size:`sm`,variant:`outline`,"data-slot":`overview-run`,disabled:C||_.files===0,onClick:()=>x.mutate(`person`),children:[C?N.jsx(f,{size:`sm`}):N.jsx(l,{size:14}),C?N.jsx(N.Fragment,{children:u(`8tl7AnG72Dd`,`Checking`)}):N.jsx(N.Fragment,{children:u(`aVq9ilNWvqC`,`Run on everything`)})]})}),S?.status===`error`&&N.jsx(y,{error:S.error,title:u(`i0bXjaI7oKf`,`The checks did not run`)}),d,_.assistant===`outdated`&&N.jsx(ca,{onOpen:()=>E({kind:`connect-assistant`})})]}),N.jsxs(`div`,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[N.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[_.files===0&&N.jsx(`section`,{"data-slot":`overview-files`,children:N.jsx(ct,{rows:_.file_rows,setupPending:c,addFiles:N.jsx(oi,{tabID:e}),navigate:E})}),_.steps&&_.steps.length>0&&N.jsx(lt,{steps:_.steps,onRun:()=>x.mutate(`person`),running:C,onDismiss:r?void 0:()=>ie.mutate(),onGuide:p?()=>p.start(cn.project):void 0,navigate:E}),N.jsxs(`div`,{className:`space-y-3`,children:[N.jsx(ua,{tabID:e,languages:n,given:r,paused:n?da(T,a):[],onOpenReview:o}),N.jsx(no,{tabID:e,given:i,disabled:_.files===0,onDone:()=>{m.invalidateQueries({queryKey:g}),m.invalidateQueries({queryKey:k.rulesDecide(e)})}})]}),N.jsx(eo,{tabID:e,given:r?.feed,recycled:T?.plan?.recycled,onNavigate:a})]}),N.jsxs(`aside`,{className:`min-w-0 space-y-6`,children:[n&&N.jsx(ia,{report:T?.convergence??null,error:T?.derivationError,onOpen:()=>a(`content:languages`)}),N.jsx(to,{summary:_,running:C,onNavigate:a})]})]})]})}):N.jsxs(te,{width:`wide`,children:[N.jsx(ae,{help:`overview`,title:t,subtitle:!v&&N.jsx(s,{})}),v?N.jsx(y,{error:v,title:u(`gpgb7lgkdBD`,`The project could not be read`)}):N.jsx(sa,{})]})}function ua({tabID:e,languages:t,given:n,paused:r,onOpenReview:i}){let{counts:a,looking:o,error:s}=di(e,t,n?.waiting);return N.jsx(en,{counts:a,looking:o??n?.summary.looking,error:s,paused:r,link:(e,t)=>N.jsx(`button`,{type:`button`,onClick:()=>i(e),...t})})}function da(e,t){let n=(e,n)=>N.jsx(h,{variant:`link`,size:`sm`,className:`h-auto p-0 text-xs`,onClick:()=>t(n),children:e});if(!e)return[];if(e.filesMissing)return[{id:`files-missing`,title:u(`eG2UP34yIG4`,`Project files are missing or moved`),detail:u(`jOG2PBAnbox`,`Reopen the project to continue.`)}];let r=[];return e.lastRunError&&e.lastRunError.kind!==`canceled`&&r.push({id:`run`,title:u(`1VvNypADcbn`,`The last run failed`),action:n(u(`hoU2zJItA1l`,`Languages`),`content:languages`)}),e.plan?.plan?.no_targets&&r.push({id:`no-targets`,title:u(`9NQjCZABm3Y`,`No target folder set`),action:n(u(`4lyKGU5Zrh1`,`Set target folder`),`settings:files`)}),r}function eo({tabID:e,given:t,recycled:n,onNavigate:r}){let{key:i,isPending:a,error:o}=rt(e,!t);return N.jsx(er,{projectKey:i,error:o,feed:t??(!a&&!o&&!i?oo:void 0),recycled:n,onOpen:e=>r(e?`home:activity:${e}`:`home:activity`)})}function to({summary:e,running:t,onNavigate:n}){let{files:r,findings:i}=e,a=[{id:`files`,value:r,label:u(`jess7RUOmMh`,`{count, plural, one {file} other {files}}`,{count:r}),onClick:()=>n(`content:documents`)}];return i!==null&&a.push({id:`findings`,value:i,label:u(`jh3kLdnne8x`,`{count, plural, one {finding} other {findings}}`,{count:i}),tone:i>0?`warning`:`default`,hint:t?u(`iSLAtqiux7Q`,`Checking`):void 0,onClick:()=>n(`content:checks`)}),N.jsxs(`div`,{className:`flex flex-wrap items-center gap-x-7 gap-y-3`,children:[N.jsx(x,{"data-slot":`overview-counts`,items:a}),i===null&&r>0&&N.jsx(`span`,{"data-slot":`overview-unchecked`,className:`text-xs text-muted-foreground`,children:t?u(`iSLAtqiux7Q`,`Checking`):u(`kVikjixJU6i`,`Not checked yet`)})]})}function no({tabID:e,given:t,disabled:n,onDone:r}){let i=ee(),a=k.deeperLookModel(e),o=T({queryKey:a,queryFn:()=>O.deeperLookModel(e),enabled:!t}),s=t??o.data??null,[c,l]=M.useState(!1),[d,f]=M.useState(null),p=D({mutationFn:()=>O.deeperLook(e),onMutate:()=>f(null),onSuccess:e=>{e&&f(e)},onError:e=>{oa(e)&&(i.invalidateQueries({queryKey:a}),l(!0))},onSettled:r});return M.useEffect(()=>{if(!d)return;let e=setTimeout(()=>f(null),ao);return()=>clearTimeout(e)},[d]),N.jsxs(N.Fragment,{children:[N.jsx(ro,{state:{model:s?.connected?s.model??s.provider??``:null,pending:s===null,running:p.isPending,result:d,error:p.error&&!oa(p.error)?p.error:void 0},disabled:n,onRun:()=>{s!==null&&(s.connected?p.mutate():l(e=>!e))}}),c&&s&&!s.connected&&N.jsx(on,{description:u(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{l(!1),i.invalidateQueries({queryKey:[`ai`]})}})]})}function ro({state:e,disabled:t,onRun:n}){let{model:r,pending:i,running:a,result:o,error:s}=e,c=u(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return a?c=null:o&&o.filed>0?c=u(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:o.filed,model:o.model}):o&&(c=u(`9Cj2cjzBPO1`,`Nothing more to suggest`)),N.jsxs(`div`,{className:`space-y-2 pt-2`,children:[N.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[N.jsxs(h,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:i||a||t,onClick:n,children:[a?N.jsx(f,{size:`sm`}):N.jsx(et,{size:14}),a?u(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):N.jsx(N.Fragment,{children:u(`c1C37xj3je3`,`Deeper look with AI`)})]}),c&&N.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":o?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:c})]}),!!s&&N.jsx(y,{error:s,title:u(`fshVkwxSb02`,`The deeper look did not run`)})]})}var M,N,io,ao,oo;function so(){return(so=e((()=>{t(),M=p(),ce(),ue(),E(),o(),_(),n(),de(),b(),tn(),tt(),an(),nt(),ti(),ei(),ii(),it(),na(),ai(),aa(),nr(),sn(),N=C(),io=new Set,ao=6e3,oo={groups:[],truncated:!1,read_only:!1}})))()}function co(e){let t=new m({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return F.jsx(i,{client:t,children:F.jsx(`div`,{className:`h-[56rem]`,children:F.jsx(e,{})})})}function P({state:e,connectAI:t}){return F.jsxs(`div`,{className:`space-y-3 p-6`,children:[F.jsx(ro,{state:e,onRun:I()}),t]})}var F,I,lo,L,uo,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,es;function ts(){return(ts=e((()=>{se(),t(),ne(),o(),ur(),so(),an(),nn(),ln(),F=C(),S(),{fn:I}=__STORYBOOK_MODULE_TEST__,lo=`tab-fernwell`,L={summary:A,waiting:tr,feed:rr,convergence:un()},uo={title:`Pages/OverviewPage`,component:la,tags:[`autodocs`],args:{tabID:lo,projectName:`Fernwell`,languages:!0,given:L,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:I(),onOpenReview:I()},decorators:[co],parameters:{docs:{description:{component:`A project's Home: what needs the person, what changed, and the numbers at the side.`}},layout:`fullscreen`}},R={theme:`dark`},z={args:{given:{...L,summary:{...A,steps:[{id:`decide`,done:!1,count:A.awaiting},{id:`check`,done:!0},{id:`fix`,done:!1,count:A.findings??0},{id:`connect`,done:!1},{id:`share`,done:!1}]}}}},B={...z,globals:R},V={args:{languages:!1,given:{summary:{...A,looking:!0,awaiting:0,findings:null,steps:[{id:`decide`,done:!1},{id:`check`,done:!1},{id:`fix`,done:!1},{id:`connect`,done:!1},{id:`share`,done:!1}]},waiting:dn,feed:rn,convergence:un()}}},H={...V,globals:R},U={args:{given:{...L,summary:{...cr,steps:[]},waiting:dn}}},W={args:{given:{...L,summary:{...cr,steps:[],assistant:`outdated`}}}},G={...W,globals:R},K={args:{given:{...L,convergence:un({lastRunError:{kind:`failed`,message:`the provider rejected the request`},plan:{plan:{no_targets:!0}}})}}},q={args:{languages:!1,given:{...L,convergence:void 0,waiting:{kinds:tr.kinds.map(e=>e.kind===`translation`?{...e,waiting:0}:e),languages:[]}}}},J={args:{languages:!1,given:{summary:lr,waiting:dn,feed:rn}}},Y={render:()=>F.jsx(P,{state:{model:null},connectAI:F.jsx(on,{detection:{detected:[],configured:!1},description:u(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},X={render:()=>F.jsx(P,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>F.jsx(P,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>F.jsx(P,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>F.jsx(P,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},es=[`SomethingWaits`,`SomethingWaitsDark`,`LookingThroughTheFiles`,`LookingThroughTheFilesDark`,`NothingWaits`,`AssistantFilesToUpdate`,`AssistantFilesToUpdateDark`,`WorkStandsStill`,`OneLanguage`,`NoFiles`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source},description:{story:`Suggestions and translations wait. The person has checked the files, the one step done so far.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{ ...SomethingWaits, globals: dark }`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source},description:{story:`A folder that was just opened: kapi looks through its files, and no step is done.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{ ...LookingThroughTheFiles, globals: dark }`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: { given: { ...GIVEN, summary: { ...MAP_ALL_KEPT, steps: [] }, waiting: NOTHING_WAITING } },
}`,...U.parameters?.docs?.source},description:{story:`Nothing waits, and the first steps are hidden.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    given: { ...GIVEN, summary: { ...MAP_ALL_KEPT, steps: [], assistant: "outdated" } },
  },
}`,...W.parameters?.docs?.source},description:{story:`A connected assistant has files of an older kapi.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{ ...AssistantFilesToUpdate, globals: dark }`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:`A long model name, and a run that failed.`,...$.parameters?.docs?.description}}}})))()}ts();export{W as AssistantFilesToUpdate,G as AssistantFilesToUpdateDark,Z as DeeperLookDone,$ as DeeperLookFailed,Y as DeeperLookNoModel,Q as DeeperLookNothingMore,X as DeeperLookRunning,V as LookingThroughTheFiles,H as LookingThroughTheFilesDark,J as NoFiles,U as NothingWaits,q as OneLanguage,z as SomethingWaits,B as SomethingWaitsDark,K as WorkStandsStill,es as __namedExportsOrder,uo as default};