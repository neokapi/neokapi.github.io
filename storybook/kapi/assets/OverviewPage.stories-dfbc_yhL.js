import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Al as t,Df as n,Ef as r,Fn as i,Gd as a,Il as o,Iu as s,Kd as c,Ll as l,Ln as u,Lu as d,Qa as f,Qt as p,Ru as m,Tf as h,Vn as g,Wd as _,an as ee,fn as te,gs as v,hi as ne,hn as re,jl as ie,md as y,nn as ae,pd as b,qd as x,s as S,v as C,xs as w,ys as oe,zn as se}from"./iframe-BwjFF3sS.js";import{n as T,t as E}from"./useQuery-BBUky2AT.js";import{n as ce,t as le}from"./useMutation-DwNXVEUv.js";import{i as ue,r as de}from"./useProjectStoreSync-Tiln9s7O.js";import{n as et,t as tt}from"./sparkles-CTa2xk3K.js";import{r as nt,t as D}from"./useApi-Vo2gD5kF.js";import{n as O,t as rt}from"./queryKeys-CU139nhg.js";import{n as it,t as at}from"./useProjectKey-BrxCGe-x.js";import{n as ot,t as st}from"./useInvalidateOnEvent-DVhjZHHd.js";import{_ as ct,x as lt,y as ut}from"./screens-kYHZZFNM.js";import{a as dt}from"./shapes-BdqxQrqI.js";import{n as en,r as tn}from"./NeedsYou-_IinxdHj.js";import{t as nn}from"./src-Cn1n7sPa.js";import{f as rn,i as an}from"./contextFeed-BwnBK7T7.js";import{n as on,t as sn}from"./ConnectAICard-EKmUwXUJ.js";import{r as cn,t as ln}from"./guides-v55PlVhS.js";import{a as un,i as k,n as dn,o as er,r as tr,s as nr,t as rr}from"./home-CrPP5aUv.js";import{r as ir,t as ar}from"./passages-vKu3P18A.js";import{n as or,t as sr}from"./ActiveFilterContext-U7yy_UyY.js";import{F as cr,L as A,P as lr,t as ur}from"./fixtures-Bi7DK9lT.js";import{n as dr,t as ei}from"./useConvergence-Ca3_T-67.js";import{i as ti,t as ni}from"./screenTargets-viAvzWjQ.js";import{a as ri,i as ii,r as ai,t as oi}from"./DocumentsPage-C9qieLMl.js";import{d as si,n as ci,p as li,t as ui}from"./reviewQueue-CNBu8txg.js";function di(e,t,n){let{active:r}=or(),{query:i}=li(e,!n),a=T({queryKey:O.reviewCounts(e,r),queryFn:async()=>await D.reviewCounts(e,r??{id:``,name:``})??[],enabled:t&&!n,refetchOnMount:`always`});ot(ar,[O.reviewQueue(e)]);let o=i.data?.decisions,s=t?a.data:ta,c=ea.useMemo(()=>o&&s&&ui(o,s),[o,s]);return n?{counts:n,error:null}:{counts:c,looking:i.data?.looking,error:i.error??a.error}}var ea,ta;function na(){return(na=e((()=>{ea=h(),E(),sr(),ir(),si(),rt(),ci(),nt(),st(),ta=[]})))()}function ra(e){let t=new Map;for(let n of e)t.set(n.locale,[...t.get(n.locale)??[],n]);return[...t].map(([e,t])=>{let n=t.reduce((e,t)=>e+t.total,0),r=e=>n>0?Math.floor(t.reduce((t,n)=>t+n.total*(n.pct?.[e]??0),0)/n):0;return{locale:e,total:n,translated:r(`translated`),approved:r(`established`),heldBack:t.some(e=>!e.shippable)}})}function ia({report:e,error:t,onOpen:n}){if(t)return j.jsx(w,{error:t,title:s(`cbWXXTSPIez`,`The languages could not be read`)});let r=ra(e?.locales??[]);return r.length===0?null:j.jsxs(`section`,{"data-slot":`home-languages`,className:`space-y-2`,children:[j.jsx(re,{children:s(`hoU2zJItA1l`,`Languages`)}),j.jsx(`ul`,{className:`divide-y divide-border/60 overflow-hidden rounded-xl border bg-card text-sm`,children:r.map(({locale:e,translated:t,approved:r,heldBack:i})=>j.jsxs(`li`,{"data-slot":`home-language`,"data-locale":e,className:`relative space-y-1.5 px-4 py-3`,children:[j.jsxs(`span`,{className:`flex items-center justify-between gap-2`,children:[j.jsx(`button`,{type:`button`,onClick:n,className:`min-w-0 truncate text-left font-medium ${en}`,children:j.jsx(f,{locale:e,hideCode:!0})}),i&&j.jsx(oe,{variant:`warning`,className:`text-[11px] font-normal`,children:s(`fZh54NV6IAh`,`Not shipping yet`)})]}),j.jsxs(`span`,{"aria-hidden":!0,className:`relative block h-1.5 overflow-hidden rounded-full bg-muted`,children:[j.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary/35`,style:{width:`${t}%`}}),j.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary`,style:{width:`${r}%`}})]}),j.jsx(`span`,{className:`block text-xs text-muted-foreground tabular-nums`,children:s(`6aP1EyTvZX3`,`{translated}% translated · {approved}% approved`,{translated:t,approved:r})})]},e))})]})}var j;function aa(){return(aa=e((()=>{m(),S(),nn(),j=x()})))()}function oa(e){return/no AI provider configured/.test(String(e?.message??e))}function sa(){return N.jsxs(i,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[N.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[N.jsxs(`div`,{className:`space-y-2`,children:[N.jsx(g,{size:`xs`,className:`w-20`}),N.jsx(dt,{})]}),N.jsxs(`div`,{className:`space-y-2`,children:[N.jsx(g,{size:`xs`,className:`w-28`}),N.jsx(u,{look:`card`,rows:4,mark:`icon`,second:!0,trail:!0})]})]}),N.jsxs(`div`,{className:`min-w-0 space-y-2`,children:[N.jsx(g,{size:`xs`,className:`w-20`}),N.jsx(u,{look:`card`,rows:3,trail:!0})]})]})}function ca({onOpen:e}){return N.jsxs(`div`,{"data-slot":`assistant-files`,className:`flex items-center gap-3 rounded-lg border border-border px-4 py-2.5`,children:[N.jsx(t,{size:16,"aria-hidden":!0,className:`shrink-0 text-muted-foreground`}),N.jsx(`p`,{className:`min-w-0 flex-1 text-sm`,children:d(`jaaK5dYnHms`,`Update the assistant's files with {=m0}`,{"=m0":N.jsx(`code`,{className:`font-mono text-xs`,translate:`no`,children:`kapi connect`})})}),N.jsx(v,{size:`sm`,variant:`outline`,"data-slot":`assistant-files-open`,onClick:e,children:s(`i468V8WZQx6`,`Open Assistants`)})]})}function la({tabID:e,projectName:t,languages:n,given:r,deeperLookModel:i,onNavigate:a,onOpenReview:l,setupPending:u,notices:d}){let f=te(),m=c(),h=O.overviewSummary(e),{summary:g,error:_,syncing:re}=ri(e,r?.summary),ie=ce({mutationFn:()=>D.dismissOverviewSteps(e),onSettled:()=>m.invalidateQueries({queryKey:h})}),y=[`run-checks`,e],b=ce({mutationKey:y,gcTime:1/0,mutationFn:t=>(t===`app`?D.runFirstChecks:D.runChecks)(e,{id:``,name:``,languages:g?.target_languages??[]}),onSettled:()=>m.invalidateQueries({queryKey:h})}),x=ue({filters:{mutationKey:y,exact:!0},select:e=>e.state}),S=x[x.length-1],C=S?.status===`pending`;M.useEffect(()=>{r||!g||re||C||g.findings!==null||g.files===0||io.has(e)||(io.add(e),b.mutate(`app`))},[r,g,re,C,b,e]);let oe=dr(e,{},n&&!r),T=r?r.convergence:oe,E=e=>a(ni(e));return g?N.jsx(ne,{className:`h-full`,children:N.jsxs(ae,{width:`wide`,"data-slot":`overview`,className:`space-y-8`,children:[N.jsxs(`div`,{className:`flex flex-col gap-5`,children:[N.jsx(ee,{help:`overview`,className:`mb-0`,title:t,subtitle:N.jsx(ct,{summary:g}),actions:N.jsxs(v,{size:`sm`,variant:`outline`,"data-slot":`overview-run`,disabled:C||g.files===0,onClick:()=>b.mutate(`person`),children:[C?N.jsx(p,{size:`sm`}):N.jsx(o,{size:14}),C?N.jsx(N.Fragment,{children:s(`8tl7AnG72Dd`,`Checking`)}):N.jsx(N.Fragment,{children:s(`aVq9ilNWvqC`,`Run on everything`)})]})}),S?.status===`error`&&N.jsx(w,{error:S.error,title:s(`i0bXjaI7oKf`,`The checks did not run`)}),d,g.assistant===`outdated`&&N.jsx(ca,{onOpen:()=>E({kind:`connect-assistant`})})]}),N.jsxs(`div`,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[N.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[g.files===0&&N.jsx(`section`,{"data-slot":`overview-files`,children:N.jsx(lt,{rows:g.file_rows,setupPending:u,addFiles:N.jsx(oi,{tabID:e}),navigate:E})}),g.steps&&g.steps.length>0&&N.jsx(ut,{steps:g.steps,onRun:()=>b.mutate(`person`),running:C,onDismiss:r?void 0:()=>ie.mutate(),onGuide:f?()=>f.start(ln.project):void 0,navigate:E}),N.jsxs(`div`,{className:`space-y-3`,children:[N.jsx(ua,{tabID:e,languages:n,given:r,paused:n?da(T,a):[],onOpenReview:l}),N.jsx(no,{tabID:e,given:i,disabled:g.files===0,onDone:()=>{m.invalidateQueries({queryKey:h}),m.invalidateQueries({queryKey:O.rulesDecide(e)})}})]}),N.jsx(eo,{tabID:e,given:r?.feed,recycled:T?.plan?.recycled,onNavigate:a})]}),N.jsxs(`aside`,{className:`min-w-0 space-y-6`,children:[n&&N.jsx(ia,{report:T?.convergence??null,error:T?.derivationError,onOpen:()=>a(`content:languages`)}),N.jsx(to,{summary:g,running:C,onNavigate:a})]})]})]})}):N.jsxs(ae,{width:`wide`,children:[N.jsx(ee,{help:`overview`,title:t,subtitle:!_&&N.jsx(se,{})}),_?N.jsx(w,{error:_,title:s(`gpgb7lgkdBD`,`The project could not be read`)}):N.jsx(sa,{})]})}function ua({tabID:e,languages:t,given:n,paused:r,onOpenReview:i}){let{counts:a,looking:o,error:s}=di(e,t,n?.waiting);return N.jsx(tn,{counts:a,looking:o??n?.summary.looking,error:s,paused:r,link:(e,t)=>N.jsx(`button`,{type:`button`,onClick:()=>i(e),...t})})}function da(e,t){let n=(e,n)=>N.jsx(v,{variant:`link`,size:`sm`,className:`h-auto p-0 text-xs`,onClick:()=>t(n),children:e});if(!e)return[];if(e.filesMissing)return[{id:`files-missing`,title:s(`eG2UP34yIG4`,`Project files are missing or moved`),detail:s(`jOG2PBAnbox`,`Reopen the project to continue.`)}];let r=[];return e.lastRunError&&e.lastRunError.kind!==`canceled`&&r.push({id:`run`,title:s(`1VvNypADcbn`,`The last run failed`),action:n(s(`hoU2zJItA1l`,`Languages`),`content:languages`)}),e.plan?.plan?.no_targets&&r.push({id:`no-targets`,title:s(`9NQjCZABm3Y`,`No target folder set`),action:n(s(`4lyKGU5Zrh1`,`Set target folder`),`settings:files`)}),r}function eo({tabID:e,given:t,recycled:n,onNavigate:r}){let{key:i,isPending:a,error:o}=it(e,!t);return N.jsx(er,{projectKey:i,error:o,feed:t??(!a&&!o&&!i?oo:void 0),recycled:n,onOpen:e=>r(e?`home:activity:${e}`:`home:activity`)})}function to({summary:e,running:t,onNavigate:n}){let{files:r,findings:i}=e,a=[{id:`files`,value:r,label:s(`jess7RUOmMh`,`{count, plural, one {file} other {files}}`,{count:r}),onClick:()=>n(`content:documents`)}];return i!==null&&a.push({id:`findings`,value:i,label:s(`jh3kLdnne8x`,`{count, plural, one {finding} other {findings}}`,{count:i}),tone:i>0?`warning`:`default`,hint:t?s(`iSLAtqiux7Q`,`Checking`):void 0,onClick:()=>n(`content:checks`)}),N.jsxs(`div`,{className:`flex flex-wrap items-center gap-x-7 gap-y-3`,children:[N.jsx(C,{"data-slot":`overview-counts`,items:a}),i===null&&r>0&&N.jsx(`span`,{"data-slot":`overview-unchecked`,className:`text-xs text-muted-foreground`,children:t?s(`iSLAtqiux7Q`,`Checking`):s(`kVikjixJU6i`,`Not checked yet`)})]})}function no({tabID:e,given:t,disabled:n,onDone:r}){let i=c(),a=O.deeperLookModel(e),o=T({queryKey:a,queryFn:()=>D.deeperLookModel(e),enabled:!t}),l=t??o.data??null,[u,d]=M.useState(!1),[f,p]=M.useState(null),m=ce({mutationFn:()=>D.deeperLook(e),onMutate:()=>p(null),onSuccess:e=>{e&&p(e)},onError:e=>{oa(e)&&(i.invalidateQueries({queryKey:a}),d(!0))},onSettled:r});return M.useEffect(()=>{if(!f)return;let e=setTimeout(()=>p(null),ao);return()=>clearTimeout(e)},[f]),N.jsxs(N.Fragment,{children:[N.jsx(ro,{state:{model:l?.connected?l.model??l.provider??``:null,pending:l===null,running:m.isPending,result:f,error:m.error&&!oa(m.error)?m.error:void 0},disabled:n,onRun:()=>{l!==null&&(l.connected?m.mutate():d(e=>!e))}}),u&&l&&!l.connected&&N.jsx(sn,{description:s(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{d(!1),i.invalidateQueries({queryKey:[`ai`]})}})]})}function ro({state:e,disabled:t,onRun:n}){let{model:r,pending:i,running:a,result:o,error:c}=e,l=s(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return a?l=null:o&&o.filed>0?l=s(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:o.filed,model:o.model}):o&&(l=s(`9Cj2cjzBPO1`,`Nothing more to suggest`)),N.jsxs(`div`,{className:`space-y-2 pt-2`,children:[N.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[N.jsxs(v,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:i||a||t,onClick:n,children:[a?N.jsx(p,{size:`sm`}):N.jsx(tt,{size:14}),a?s(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):N.jsx(N.Fragment,{children:s(`c1C37xj3je3`,`Deeper look with AI`)})]}),l&&N.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":o?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:l})]}),!!c&&N.jsx(w,{error:c,title:s(`fshVkwxSb02`,`The deeper look did not run`)})]})}var M,N,io,ao,oo;function so(){return(so=e((()=>{m(),M=h(),le(),de(),E(),a(),l(),ie(),et(),S(),nn(),nt(),on(),rt(),ti(),ei(),ii(),at(),na(),ai(),aa(),nr(),cn(),N=x(),io=new Set,ao=6e3,oo={groups:[],truncated:!1,read_only:!1}})))()}function co(e){let t=new b({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return F.jsx(_,{client:t,children:F.jsx(`div`,{className:`h-[56rem]`,children:F.jsx(e,{})})})}function P({state:e,connectAI:t}){return F.jsxs(`div`,{className:`space-y-3 p-6`,children:[F.jsx(ro,{state:e,onRun:I()}),t]})}var F,I,lo,L,uo,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,es;function ts(){return(ts=e((()=>{r(),m(),y(),a(),ur(),so(),on(),rn(),un(),F=x(),n(),{fn:I}=__STORYBOOK_MODULE_TEST__,lo=`tab-fernwell`,L={summary:A,waiting:tr,feed:rr,convergence:k()},uo={title:`Pages/OverviewPage`,component:la,tags:[`autodocs`],args:{tabID:lo,projectName:`Fernwell`,languages:!0,given:L,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:I(),onOpenReview:I()},decorators:[co],parameters:{docs:{description:{component:`A project's Home: what needs the person, what changed, and the numbers at the side.`}},layout:`fullscreen`}},R={theme:`dark`},z={args:{given:{...L,summary:{...A,steps:[{id:`decide`,done:!1,count:A.awaiting},{id:`check`,done:!0},{id:`fix`,done:!1,count:A.findings??0},{id:`connect`,done:!1},{id:`share`,done:!1}]}}}},B={...z,globals:R},V={args:{languages:!1,given:{summary:{...A,looking:!0,awaiting:0,findings:null,steps:[{id:`decide`,done:!1},{id:`check`,done:!1},{id:`fix`,done:!1},{id:`connect`,done:!1},{id:`share`,done:!1}]},waiting:dn,feed:an,convergence:k()}}},H={...V,globals:R},U={args:{given:{...L,summary:{...lr,steps:[]},waiting:dn}}},W={args:{given:{...L,summary:{...lr,steps:[],assistant:`outdated`}}}},G={...W,globals:R},K={args:{given:{...L,convergence:k({lastRunError:{kind:`failed`,message:`the provider rejected the request`},plan:{plan:{no_targets:!0}}})}}},q={args:{languages:!1,given:{...L,convergence:void 0,waiting:{kinds:tr.kinds.map(e=>e.kind===`translation`?{...e,waiting:0}:e),languages:[]}}}},J={args:{languages:!1,given:{summary:cr,waiting:dn,feed:an}}},Y={render:()=>F.jsx(P,{state:{model:null},connectAI:F.jsx(sn,{detection:{detected:[],configured:!1},description:s(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},X={render:()=>F.jsx(P,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>F.jsx(P,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>F.jsx(P,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>F.jsx(P,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},es=[`SomethingWaits`,`SomethingWaitsDark`,`LookingThroughTheFiles`,`LookingThroughTheFilesDark`,`NothingWaits`,`AssistantFilesToUpdate`,`AssistantFilesToUpdateDark`,`WorkStandsStill`,`OneLanguage`,`NoFiles`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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