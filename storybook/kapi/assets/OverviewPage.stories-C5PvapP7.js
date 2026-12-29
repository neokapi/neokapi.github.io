import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bu as t,Cs as n,Df as r,Fn as i,Jd as a,Kd as o,Ln as s,Ml as c,Nl as l,Of as u,Qt as d,Rl as f,Ru as p,Vn as m,Yd as h,an as ee,eo as g,fn as te,gd as _,hd as v,hi as ne,hn as re,kf as ie,nn as ae,qd as y,s as b,v as oe,vs as x,xs as S,zl as C,zn as se,zu as ce}from"./iframe-BgM6BGSl.js";import{n as w,t as T}from"./useQuery-BB0BC7Tv.js";import{n as le,t as ue}from"./useMutation-D7wYRwhP.js";import{i as de,r as et}from"./useProjectStoreSync-CN6Tejyq.js";import{n as tt,t as nt}from"./sparkles-DTBXboFV.js";import{r as rt,t as E}from"./useApi-DEU1Ti-m.js";import{n as D,t as it}from"./queryKeys-CU139nhg.js";import{n as at,t as ot}from"./useProjectKey-D6aluUWP.js";import{n as st,t as ct}from"./useInvalidateOnEvent-DbHJRH2J.js";import{_ as lt,x as ut,y as dt}from"./screens-c3PdIFQL.js";import{a as en}from"./shapes-CvytIrgy.js";import{n as tn,r as nn}from"./NeedsYou-BMiMwtbq.js";import{t as rn}from"./src-B3Cjhq95.js";import{f as an,i as on}from"./contextFeed-BcDfCWD-.js";import{n as sn,t as cn}from"./ConnectAICard-Dd2m3e3X.js";import{r as ln,t as un}from"./guides-CvCO78wh.js";import{a as dn,i as O,n as er,o as tr,r as nr,s as rr,t as ir}from"./home-u6Q4WU2r.js";import{r as ar,t as or}from"./passages-Cm9Zu7We.js";import{n as sr,t as cr}from"./ActiveFilterContext-B0I39sFX.js";import{F as lr,I as ur,R as k,t as dr}from"./fixtures-BrV2mU_p.js";import{n as ei,t as ti}from"./useConvergence-EGNpHAia.js";import{i as ni,t as ri}from"./screenTargets-d6pDqduu.js";import{a as ii,i as ai,r as oi,t as si}from"./DocumentsPage-CoJrApPk.js";import{d as ci,n as li,p as ui,t as di}from"./reviewQueue-d3QN7ma8.js";function ea(e,t,n){let{active:r}=sr(),{query:i}=ui(e,!n),a=w({queryKey:D.reviewCounts(e,r),queryFn:async()=>await E.reviewCounts(e,r??{id:``,name:``})??[],enabled:t&&!n,refetchOnMount:`always`});st(or,[D.reviewQueue(e)]);let o=i.data?.decisions,s=t?a.data:na,c=ta.useMemo(()=>o&&s&&di(o,s),[o,s]);return n?{counts:n,error:null}:{counts:c,looking:i.data?.looking,error:i.error??a.error}}var ta,na;function ra(){return(ra=e((()=>{ta=r(),T(),cr(),ar(),ci(),it(),li(),rt(),ct(),na=[]})))()}function ia(e){let t=new Map;for(let n of e)t.set(n.locale,[...t.get(n.locale)??[],n]);return[...t].map(([e,t])=>{let n=t.reduce((e,t)=>e+t.total,0),r=e=>n>0?Math.floor(t.reduce((t,n)=>t+n.total*(n.pct?.[e]??0),0)/n):0;return{locale:e,total:n,translated:r(`translated`),approved:r(`established`),heldBack:t.some(e=>!e.shippable)}})}function aa({report:e,error:t,onOpen:r}){if(t)return A.jsx(n,{error:t,title:p(`cbWXXTSPIez`,`The languages could not be read`)});let i=ia(e?.locales??[]);return i.length===0?null:A.jsxs(`section`,{"data-slot":`home-languages`,className:`space-y-2`,children:[A.jsx(re,{children:p(`hoU2zJItA1l`,`Languages`)}),A.jsx(`ul`,{className:`divide-y divide-border/60 overflow-hidden rounded-xl border bg-card text-sm`,children:i.map(({locale:e,translated:t,approved:n,heldBack:i})=>A.jsxs(`li`,{"data-slot":`home-language`,"data-locale":e,className:`relative space-y-1.5 px-4 py-3`,children:[A.jsxs(`span`,{className:`flex items-center justify-between gap-2`,children:[A.jsx(`button`,{type:`button`,onClick:r,className:`min-w-0 truncate text-left font-medium ${tn}`,children:A.jsx(g,{locale:e,hideCode:!0})}),i&&A.jsx(S,{variant:`warning`,className:`text-[11px] font-normal`,children:p(`fZh54NV6IAh`,`Not shipping yet`)})]}),A.jsxs(`span`,{"aria-hidden":!0,className:`relative block h-1.5 overflow-hidden rounded-full bg-muted`,children:[A.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary/35`,style:{width:`${t}%`}}),A.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary`,style:{width:`${n}%`}})]}),A.jsx(`span`,{className:`block text-xs text-muted-foreground tabular-nums`,children:p(`6aP1EyTvZX3`,`{translated}% translated · {approved}% approved`,{translated:t,approved:n})})]},e))})]})}var A;function oa(){return(oa=e((()=>{t(),b(),rn(),A=h()})))()}function sa(e){return/no AI provider configured/.test(String(e?.message??e))}function ca(){return M.jsxs(i,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[M.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[M.jsxs(`div`,{className:`space-y-2`,children:[M.jsx(m,{size:`xs`,className:`w-20`}),M.jsx(en,{})]}),M.jsxs(`div`,{className:`space-y-2`,children:[M.jsx(m,{size:`xs`,className:`w-28`}),M.jsx(s,{look:`card`,rows:4,mark:`icon`,second:!0,trail:!0})]})]}),M.jsxs(`div`,{className:`min-w-0 space-y-2`,children:[M.jsx(m,{size:`xs`,className:`w-20`}),M.jsx(s,{look:`card`,rows:3,trail:!0})]})]})}function la({onOpen:e}){return M.jsxs(`div`,{"data-slot":`assistant-files`,className:`flex items-center gap-3 rounded-lg border border-border px-4 py-2.5`,children:[M.jsx(c,{size:16,"aria-hidden":!0,className:`shrink-0 text-muted-foreground`}),M.jsx(`p`,{className:`min-w-0 flex-1 text-sm`,children:ce(`jaaK5dYnHms`,`Update the assistant's files with {=m0}`,{"=m0":M.jsx(`code`,{className:`font-mono text-xs`,translate:`no`,children:`kapi connect`})})}),M.jsx(x,{size:`sm`,variant:`outline`,"data-slot":`assistant-files-open`,onClick:e,children:p(`i468V8WZQx6`,`Open Assistants`)})]})}function ua({tabID:e,projectName:t,languages:r,given:i,deeperLookModel:o,onNavigate:s,onOpenReview:c,setupPending:l,notices:u}){let m=te(),h=a(),g=D.overviewSummary(e),{summary:_,error:v,syncing:re}=ii(e,i?.summary),ie=le({mutationFn:()=>E.dismissOverviewSteps(e),onSettled:()=>h.invalidateQueries({queryKey:g})}),y=[`run-checks`,e],b=le({mutationKey:y,gcTime:1/0,mutationFn:t=>(t===`app`?E.runFirstChecks:E.runChecks)(e,{id:``,name:``,languages:_?.target_languages??[]}),onSettled:()=>h.invalidateQueries({queryKey:g})}),oe=de({filters:{mutationKey:y,exact:!0},select:e=>e.state}),S=oe[oe.length-1],C=S?.status===`pending`;j.useEffect(()=>{i||!_||re||C||_.findings!==null||_.files===0||N.has(e)||(N.add(e),b.mutate(`app`))},[i,_,re,C,b,e]);let ce=ei(e,{},r&&!i),w=i?i.convergence:ce,T=e=>s(ri(e));return _?M.jsx(ne,{className:`h-full`,children:M.jsxs(ae,{width:`wide`,"data-slot":`overview`,className:`space-y-8`,children:[M.jsxs(`div`,{className:`flex flex-col gap-5`,children:[M.jsx(ee,{help:`overview`,className:`mb-0`,title:t,subtitle:M.jsx(lt,{summary:_}),actions:M.jsxs(x,{size:`sm`,variant:`outline`,"data-slot":`overview-run`,disabled:C||_.files===0,onClick:()=>b.mutate(`person`),children:[C?M.jsx(d,{size:`sm`}):M.jsx(f,{size:14}),C?M.jsx(M.Fragment,{children:p(`8tl7AnG72Dd`,`Checking`)}):M.jsx(M.Fragment,{children:p(`aVq9ilNWvqC`,`Run on everything`)})]})}),S?.status===`error`&&M.jsx(n,{error:S.error,title:p(`i0bXjaI7oKf`,`The checks did not run`)}),u,_.assistant===`outdated`&&M.jsx(la,{onOpen:()=>T({kind:`connect-assistant`})})]}),M.jsxs(`div`,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[M.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[_.files===0&&M.jsx(`section`,{"data-slot":`overview-files`,children:M.jsx(ut,{rows:_.file_rows,setupPending:l,addFiles:M.jsx(si,{tabID:e}),navigate:T})}),_.steps&&_.steps.length>0&&M.jsx(dt,{steps:_.steps,onRun:()=>b.mutate(`person`),running:C,onDismiss:i?void 0:()=>ie.mutate(),onGuide:m?()=>m.start(un.project):void 0,navigate:T}),M.jsxs(`div`,{className:`space-y-3`,children:[M.jsx(da,{tabID:e,languages:r,given:i,paused:r?eo(w,s):[],onOpenReview:c}),M.jsx(ro,{tabID:e,given:o,disabled:_.files===0,onDone:()=>{h.invalidateQueries({queryKey:g}),h.invalidateQueries({queryKey:D.rulesDecide(e)})}})]}),M.jsx(to,{tabID:e,given:i?.feed,recycled:w?.plan?.recycled,onNavigate:s})]}),M.jsxs(`aside`,{className:`min-w-0 space-y-6`,children:[r&&M.jsx(aa,{report:w?.convergence??null,error:w?.derivationError,onOpen:()=>s(`content:languages`)}),M.jsx(no,{summary:_,running:C,onNavigate:s})]})]})]})}):M.jsxs(ae,{width:`wide`,children:[M.jsx(ee,{help:`overview`,title:t,subtitle:!v&&M.jsx(se,{})}),v?M.jsx(n,{error:v,title:p(`gpgb7lgkdBD`,`The project could not be read`)}):M.jsx(ca,{})]})}function da({tabID:e,languages:t,given:n,paused:r,onOpenReview:i}){let{counts:a,looking:o,error:s}=ea(e,t,n?.waiting);return M.jsx(nn,{counts:a,looking:o??n?.summary.looking,error:s,paused:r,link:(e,t)=>M.jsx(`button`,{type:`button`,onClick:()=>i(e),...t})})}function eo(e,t){let n=(e,n)=>M.jsx(x,{variant:`link`,size:`sm`,className:`h-auto p-0 text-xs`,onClick:()=>t(n),children:e});if(!e)return[];if(e.filesMissing)return[{id:`files-missing`,title:p(`eG2UP34yIG4`,`Project files are missing or moved`),detail:p(`jOG2PBAnbox`,`Reopen the project to continue.`)}];let r=[];return e.lastRunError&&e.lastRunError.kind!==`canceled`&&r.push({id:`run`,title:p(`1VvNypADcbn`,`The last run failed`),action:n(p(`hoU2zJItA1l`,`Languages`),`content:languages`)}),e.plan?.plan?.no_targets&&r.push({id:`no-targets`,title:p(`9NQjCZABm3Y`,`No target folder set`),action:n(p(`4lyKGU5Zrh1`,`Set target folder`),`settings:files`)}),r}function to({tabID:e,given:t,recycled:n,onNavigate:r}){let{key:i,isPending:a,error:o}=at(e,!t);return M.jsx(tr,{projectKey:i,error:o,feed:t??(!a&&!o&&!i?oo:void 0),recycled:n,onOpen:e=>r(e?`home:activity:${e}`:`home:activity`)})}function no({summary:e,running:t,onNavigate:n}){let{files:r,findings:i}=e,a=[{id:`files`,value:r,label:p(`jess7RUOmMh`,`{count, plural, one {file} other {files}}`,{count:r}),onClick:()=>n(`content:documents`)}];return i!==null&&a.push({id:`findings`,value:i,label:p(`jh3kLdnne8x`,`{count, plural, one {finding} other {findings}}`,{count:i}),tone:i>0?`warning`:`default`,hint:t?p(`iSLAtqiux7Q`,`Checking`):void 0,onClick:()=>n(`content:checks`)}),M.jsxs(`div`,{className:`flex flex-wrap items-center gap-x-7 gap-y-3`,children:[M.jsx(oe,{"data-slot":`overview-counts`,items:a}),i===null&&r>0&&M.jsx(`span`,{"data-slot":`overview-unchecked`,className:`text-xs text-muted-foreground`,children:t?p(`iSLAtqiux7Q`,`Checking`):p(`kVikjixJU6i`,`Not checked yet`)})]})}function ro({tabID:e,given:t,disabled:n,onDone:r}){let i=a(),o=D.deeperLookModel(e),s=w({queryKey:o,queryFn:()=>E.deeperLookModel(e),enabled:!t}),c=t??s.data??null,[l,u]=j.useState(!1),[d,f]=j.useState(null),m=le({mutationFn:()=>E.deeperLook(e),onMutate:()=>f(null),onSuccess:e=>{e&&f(e)},onError:e=>{sa(e)&&(i.invalidateQueries({queryKey:o}),u(!0))},onSettled:r});return j.useEffect(()=>{if(!d)return;let e=setTimeout(()=>f(null),ao);return()=>clearTimeout(e)},[d]),M.jsxs(M.Fragment,{children:[M.jsx(io,{state:{model:c?.connected?c.model??c.provider??``:null,pending:c===null,running:m.isPending,result:d,error:m.error&&!sa(m.error)?m.error:void 0},disabled:n,onRun:()=>{c!==null&&(c.connected?m.mutate():u(e=>!e))}}),l&&c&&!c.connected&&M.jsx(cn,{description:p(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{u(!1),i.invalidateQueries({queryKey:[`ai`]})}})]})}function io({state:e,disabled:t,onRun:r}){let{model:i,pending:a,running:o,result:s,error:c}=e,l=p(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return o?l=null:s&&s.filed>0?l=p(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:s.filed,model:s.model}):s&&(l=p(`9Cj2cjzBPO1`,`Nothing more to suggest`)),M.jsxs(`div`,{className:`space-y-2 pt-2`,children:[M.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[M.jsxs(x,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":i!==null,disabled:a||o||t,onClick:r,children:[o?M.jsx(d,{size:`sm`}):M.jsx(nt,{size:14}),o?p(`8zEVbKlReRK`,`Reading with {model}`,{model:i??``}):M.jsx(M.Fragment,{children:p(`c1C37xj3je3`,`Deeper look with AI`)})]}),l&&M.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":s?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:l})]}),!!c&&M.jsx(n,{error:c,title:p(`fshVkwxSb02`,`The deeper look did not run`)})]})}var j,M,N,ao,oo;function so(){return(so=e((()=>{t(),j=r(),ue(),et(),T(),y(),C(),l(),tt(),b(),rn(),rt(),sn(),it(),ni(),ti(),ai(),ot(),ra(),oi(),oa(),rr(),ln(),M=h(),N=new Set,ao=6e3,oo={groups:[],truncated:!1,read_only:!1}})))()}function co(e){let t=new v({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return F.jsx(o,{client:t,children:F.jsx(`div`,{className:`h-[56rem]`,children:F.jsx(e,{})})})}function P({state:e,connectAI:t}){return F.jsxs(`div`,{className:`space-y-3 p-6`,children:[F.jsx(io,{state:e,onRun:I()}),t]})}var F,I,lo,L,uo,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,es;function ts(){return(ts=e((()=>{u(),t(),_(),y(),dr(),so(),sn(),an(),dn(),F=h(),ie(),{fn:I}=__STORYBOOK_MODULE_TEST__,lo=`tab-fernwell`,L={summary:k,waiting:nr,feed:ir,convergence:O()},uo={title:`Pages/OverviewPage`,component:ua,tags:[`autodocs`],args:{tabID:lo,projectName:`Fernwell`,languages:!0,given:L,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:I(),onOpenReview:I()},decorators:[co],parameters:{docs:{description:{component:`A project's Home: what needs the person, what changed, and the numbers at the side.`}},layout:`fullscreen`}},R={theme:`dark`},z={args:{given:{...L,summary:{...k,steps:[{id:`decide`,done:!1,count:k.awaiting},{id:`check`,done:!0},{id:`fix`,done:!1,count:k.findings??0},{id:`connect`,done:!1},{id:`share`,done:!1}]}}}},B={...z,globals:R},V={args:{languages:!1,given:{summary:{...k,looking:!0,awaiting:0,findings:null,steps:[{id:`decide`,done:!1},{id:`check`,done:!1},{id:`fix`,done:!1},{id:`connect`,done:!1},{id:`share`,done:!1}]},waiting:er,feed:on,convergence:O()}}},H={...V,globals:R},U={args:{given:{...L,summary:{...lr,steps:[]},waiting:er}}},W={args:{given:{...L,summary:{...lr,steps:[],assistant:`outdated`}}}},G={...W,globals:R},K={args:{given:{...L,convergence:O({lastRunError:{kind:`failed`,message:`the provider rejected the request`},plan:{plan:{no_targets:!0}}})}}},q={args:{languages:!1,given:{...L,convergence:void 0,waiting:{kinds:nr.kinds.map(e=>e.kind===`translation`?{...e,waiting:0}:e),languages:[]}}}},J={args:{languages:!1,given:{summary:ur,waiting:er,feed:on}}},Y={render:()=>F.jsx(P,{state:{model:null},connectAI:F.jsx(cn,{detection:{detected:[],configured:!1},description:p(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},X={render:()=>F.jsx(P,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>F.jsx(P,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>F.jsx(P,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>F.jsx(P,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},es=[`SomethingWaits`,`SomethingWaitsDark`,`LookingThroughTheFiles`,`LookingThroughTheFilesDark`,`NothingWaits`,`AssistantFilesToUpdate`,`AssistantFilesToUpdateDark`,`WorkStandsStill`,`OneLanguage`,`NoFiles`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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