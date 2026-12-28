import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Bd as t,Cf as n,Dl as r,El as i,Fn as a,Hd as o,Ja as s,Ln as c,Ml as ee,Mu as l,Nl as u,Nn as d,Nu as f,Pu as p,Sf as m,Ud as h,Vd as g,Xt as te,_s as _,en as ne,fs as v,hs as re,ld as ie,pi as ae,pn as oe,rn as se,s as y,ud as ce,un as le,v as b,xf as x,zn as S}from"./iframe-C4efnxqy.js";import{n as C,t as w}from"./useQuery-BHGRFXGx.js";import{n as T,t as ue}from"./useMutation-BdNHRswV.js";import{i as de,r as et}from"./useProjectStoreSync-6U0G5MBF.js";import{n as tt,t as nt}from"./sparkles-DKm9gyZw.js";import{r as rt,t as E}from"./useApi-bMgOSv_f.js";import{n as D,t as it}from"./queryKeys-Dvfs6mo_.js";import{n as at,t as ot}from"./useProjectKey-Df7lT5kN.js";import{n as st,t as ct}from"./useInvalidateOnEvent-BdOGE3bS.js";import{_ as lt,x as ut,y as dt}from"./screens-p6Fa6XE6.js";import{a as en}from"./shapes-OZzFa-CZ.js";import{n as tn,r as nn}from"./NeedsYou-DLKBq9ir.js";import{t as rn}from"./src-DbsAiMZb.js";import{f as an,i as on}from"./contextFeed-7PnuogvE.js";import{n as sn,t as cn}from"./ConnectAICard-B6f1ZUFC.js";import{r as ln,t as un}from"./guides-C_o63pxm.js";import{a as dn,i as O,n as er,o as tr,r as nr,s as rr,t as ir}from"./home-Cfo2oH6C.js";import{r as ar,t as or}from"./passages-Ckw4yir4.js";import{n as sr,t as cr}from"./ActiveFilterContext-BxAs8YiV.js";import{I as k,N as lr,P as ur,t as dr}from"./fixtures-C-tthlOG.js";import{n as ei,t as ti}from"./useConvergence-D28lgDNZ.js";import{i as ni,t as ri}from"./screenTargets-CrRRs_do.js";import{a as ii,i as ai,r as oi,t as si}from"./DocumentsPage-By59hS_t.js";import{d as ci,n as li,p as ui,t as di}from"./reviewQueue-Bto_EGxU.js";function ea(e,t,n){let{active:r}=sr(),{query:i}=ui(e,!n),a=C({queryKey:D.reviewCounts(e,r),queryFn:async()=>await E.reviewCounts(e,r??{id:``,name:``})??[],enabled:t&&!n,refetchOnMount:`always`});st(or,[D.reviewQueue(e)]);let o=i.data?.decisions,s=t?a.data:na,c=ta.useMemo(()=>o&&s&&di(o,s),[o,s]);return n?{counts:n,error:null}:{counts:c,looking:i.data?.looking,error:i.error??a.error}}var ta,na;function ra(){return(ra=e((()=>{ta=x(),w(),cr(),ar(),ci(),it(),li(),rt(),ct(),na=[]})))()}function ia(e){let t=new Map;for(let n of e)t.set(n.locale,[...t.get(n.locale)??[],n]);return[...t].map(([e,t])=>{let n=t.reduce((e,t)=>e+t.total,0),r=e=>n>0?Math.floor(t.reduce((t,n)=>t+n.total*(n.pct?.[e]??0),0)/n):0;return{locale:e,total:n,translated:r(`translated`),approved:r(`established`),heldBack:t.some(e=>!e.shippable)}})}function aa({report:e,error:t,onOpen:n}){if(t)return A.jsx(_,{error:t,title:l(`cbWXXTSPIez`,`The languages could not be read`)});let r=ia(e?.locales??[]);return r.length===0?null:A.jsxs(`section`,{"data-slot":`home-languages`,className:`space-y-2`,children:[A.jsx(oe,{children:l(`hoU2zJItA1l`,`Languages`)}),A.jsx(`ul`,{className:`divide-y divide-border/60 overflow-hidden rounded-xl border bg-card text-sm`,children:r.map(({locale:e,translated:t,approved:r,heldBack:i})=>A.jsxs(`li`,{"data-slot":`home-language`,"data-locale":e,className:`relative space-y-1.5 px-4 py-3`,children:[A.jsxs(`span`,{className:`flex items-center justify-between gap-2`,children:[A.jsx(`button`,{type:`button`,onClick:n,className:`min-w-0 truncate text-left font-medium ${tn}`,children:A.jsx(s,{locale:e,hideCode:!0})}),i&&A.jsx(re,{variant:`warning`,className:`text-[11px] font-normal`,children:l(`fZh54NV6IAh`,`Not shipping yet`)})]}),A.jsxs(`span`,{"aria-hidden":!0,className:`relative block h-1.5 overflow-hidden rounded-full bg-muted`,children:[A.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary/35`,style:{width:`${t}%`}}),A.jsx(`span`,{className:`absolute inset-y-0 left-0 bg-primary`,style:{width:`${r}%`}})]}),A.jsx(`span`,{className:`block text-xs text-muted-foreground tabular-nums`,children:l(`6aP1EyTvZX3`,`{translated}% translated · {approved}% approved`,{translated:t,approved:r})})]},e))})]})}var A;function oa(){return(oa=e((()=>{p(),y(),rn(),A=h()})))()}function sa(e){return/no AI provider configured/.test(String(e?.message??e))}function ca(){return M.jsxs(d,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[M.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[M.jsxs(`div`,{className:`space-y-2`,children:[M.jsx(S,{size:`xs`,className:`w-20`}),M.jsx(en,{})]}),M.jsxs(`div`,{className:`space-y-2`,children:[M.jsx(S,{size:`xs`,className:`w-28`}),M.jsx(a,{look:`card`,rows:4,mark:`icon`,second:!0,trail:!0})]})]}),M.jsxs(`div`,{className:`min-w-0 space-y-2`,children:[M.jsx(S,{size:`xs`,className:`w-20`}),M.jsx(a,{look:`card`,rows:3,trail:!0})]})]})}function la({onOpen:e}){return M.jsxs(`div`,{"data-slot":`assistant-files`,className:`flex items-center gap-3 rounded-lg border border-border px-4 py-2.5`,children:[M.jsx(i,{size:16,"aria-hidden":!0,className:`shrink-0 text-muted-foreground`}),M.jsx(`p`,{className:`min-w-0 flex-1 text-sm`,children:f(`jaaK5dYnHms`,`Update the assistant's files with {=m0}`,{"=m0":M.jsx(`code`,{className:`font-mono text-xs`,translate:`no`,children:`kapi connect`})})}),M.jsx(v,{size:`sm`,variant:`outline`,"data-slot":`assistant-files-open`,onClick:e,children:l(`i468V8WZQx6`,`Open Assistants`)})]})}function ua({tabID:e,projectName:t,languages:n,given:r,deeperLookModel:i,onNavigate:a,onOpenReview:s,setupPending:u,notices:d}){let f=le(),p=o(),m=D.overviewSummary(e),{summary:h,error:g,syncing:re}=ii(e,r?.summary),ie=T({mutationFn:()=>E.dismissOverviewSteps(e),onSettled:()=>p.invalidateQueries({queryKey:m})}),oe=[`run-checks`,e],y=T({mutationKey:oe,gcTime:1/0,mutationFn:t=>(t===`app`?E.runFirstChecks:E.runChecks)(e,{id:``,name:``,languages:h?.target_languages??[]}),onSettled:()=>p.invalidateQueries({queryKey:m})}),ce=de({filters:{mutationKey:oe,exact:!0},select:e=>e.state}),b=ce[ce.length-1],x=b?.status===`pending`;j.useEffect(()=>{r||!h||re||x||h.findings!==null||h.files===0||N.has(e)||(N.add(e),y.mutate(`app`))},[r,h,re,x,y,e]);let S=ei(e,{},n&&!r),C=r?r.convergence:S,w=e=>a(ri(e));return h?M.jsx(ae,{className:`h-full`,children:M.jsxs(ne,{width:`wide`,"data-slot":`overview`,className:`space-y-8`,children:[M.jsxs(`div`,{className:`flex flex-col gap-5`,children:[M.jsx(se,{help:`overview`,className:`mb-0`,title:t,subtitle:M.jsx(lt,{summary:h}),actions:M.jsxs(v,{size:`sm`,variant:`outline`,"data-slot":`overview-run`,disabled:x||h.files===0,onClick:()=>y.mutate(`person`),children:[x?M.jsx(te,{size:`sm`}):M.jsx(ee,{size:14}),x?M.jsx(M.Fragment,{children:l(`8tl7AnG72Dd`,`Checking`)}):M.jsx(M.Fragment,{children:l(`aVq9ilNWvqC`,`Run on everything`)})]})}),b?.status===`error`&&M.jsx(_,{error:b.error,title:l(`i0bXjaI7oKf`,`The checks did not run`)}),d,h.assistant===`outdated`&&M.jsx(la,{onOpen:()=>w({kind:`connect-assistant`})})]}),M.jsxs(`div`,{className:`grid gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] lg:items-start`,children:[M.jsxs(`div`,{className:`min-w-0 space-y-8`,children:[h.files===0&&M.jsx(`section`,{"data-slot":`overview-files`,children:M.jsx(ut,{rows:h.file_rows,setupPending:u,addFiles:M.jsx(si,{tabID:e}),navigate:w})}),h.steps&&h.steps.length>0&&M.jsx(dt,{steps:h.steps,onRun:()=>y.mutate(`person`),running:x,onDismiss:r?void 0:()=>ie.mutate(),onGuide:f?()=>f.start(un.project):void 0,navigate:w}),M.jsxs(`div`,{className:`space-y-3`,children:[M.jsx(da,{tabID:e,languages:n,given:r,paused:n?eo(C,a):[],onOpenReview:s}),M.jsx(ro,{tabID:e,given:i,disabled:h.files===0,onDone:()=>{p.invalidateQueries({queryKey:m}),p.invalidateQueries({queryKey:D.rulesDecide(e)})}})]}),M.jsx(to,{tabID:e,given:r?.feed,recycled:C?.plan?.recycled,onNavigate:a})]}),M.jsxs(`aside`,{className:`min-w-0 space-y-6`,children:[n&&M.jsx(aa,{report:C?.convergence??null,error:C?.derivationError,onOpen:()=>a(`content:languages`)}),M.jsx(no,{summary:h,running:x,onNavigate:a})]})]})]})}):M.jsxs(ne,{width:`wide`,children:[M.jsx(se,{help:`overview`,title:t,subtitle:!g&&M.jsx(c,{})}),g?M.jsx(_,{error:g,title:l(`gpgb7lgkdBD`,`The project could not be read`)}):M.jsx(ca,{})]})}function da({tabID:e,languages:t,given:n,paused:r,onOpenReview:i}){let{counts:a,looking:o,error:s}=ea(e,t,n?.waiting);return M.jsx(nn,{counts:a,looking:o??n?.summary.looking,error:s,paused:r,link:(e,t)=>M.jsx(`button`,{type:`button`,onClick:()=>i(e),...t})})}function eo(e,t){let n=(e,n)=>M.jsx(v,{variant:`link`,size:`sm`,className:`h-auto p-0 text-xs`,onClick:()=>t(n),children:e});if(!e)return[];if(e.filesMissing)return[{id:`files-missing`,title:l(`eG2UP34yIG4`,`Project files are missing or moved`),detail:l(`jOG2PBAnbox`,`Reopen the project to continue.`)}];let r=[];return e.lastRunError&&e.lastRunError.kind!==`canceled`&&r.push({id:`run`,title:l(`1VvNypADcbn`,`The last run failed`),action:n(l(`hoU2zJItA1l`,`Languages`),`content:languages`)}),e.plan?.plan?.no_targets&&r.push({id:`no-targets`,title:l(`9NQjCZABm3Y`,`No target folder set`),action:n(l(`4lyKGU5Zrh1`,`Set target folder`),`settings:files`)}),r}function to({tabID:e,given:t,recycled:n,onNavigate:r}){let{key:i,isPending:a,error:o}=at(e,!t);return M.jsx(tr,{projectKey:i,error:o,feed:t??(!a&&!o&&!i?oo:void 0),recycled:n,onOpen:e=>r(e?`home:activity:${e}`:`home:activity`)})}function no({summary:e,running:t,onNavigate:n}){let{files:r,findings:i}=e,a=[{id:`files`,value:r,label:l(`jess7RUOmMh`,`{count, plural, one {file} other {files}}`,{count:r}),onClick:()=>n(`content:documents`)}];return i!==null&&a.push({id:`findings`,value:i,label:l(`jh3kLdnne8x`,`{count, plural, one {finding} other {findings}}`,{count:i}),tone:i>0?`warning`:`default`,hint:t?l(`iSLAtqiux7Q`,`Checking`):void 0,onClick:()=>n(`content:checks`)}),M.jsxs(`div`,{className:`flex flex-wrap items-center gap-x-7 gap-y-3`,children:[M.jsx(b,{"data-slot":`overview-counts`,items:a}),i===null&&r>0&&M.jsx(`span`,{"data-slot":`overview-unchecked`,className:`text-xs text-muted-foreground`,children:t?l(`iSLAtqiux7Q`,`Checking`):l(`kVikjixJU6i`,`Not checked yet`)})]})}function ro({tabID:e,given:t,disabled:n,onDone:r}){let i=o(),a=D.deeperLookModel(e),s=C({queryKey:a,queryFn:()=>E.deeperLookModel(e),enabled:!t}),c=t??s.data??null,[ee,u]=j.useState(!1),[d,f]=j.useState(null),p=T({mutationFn:()=>E.deeperLook(e),onMutate:()=>f(null),onSuccess:e=>{e&&f(e)},onError:e=>{sa(e)&&(i.invalidateQueries({queryKey:a}),u(!0))},onSettled:r});return j.useEffect(()=>{if(!d)return;let e=setTimeout(()=>f(null),ao);return()=>clearTimeout(e)},[d]),M.jsxs(M.Fragment,{children:[M.jsx(io,{state:{model:c?.connected?c.model??c.provider??``:null,pending:c===null,running:p.isPending,result:d,error:p.error&&!sa(p.error)?p.error:void 0},disabled:n,onRun:()=>{c!==null&&(c.connected?p.mutate():u(e=>!e))}}),ee&&c&&!c.connected&&M.jsx(cn,{description:l(`9608H7Ekjip`,`Pick the model kapi reads your files with. You can change it any time in App settings.`),onConfigured:()=>{u(!1),i.invalidateQueries({queryKey:[`ai`]})}})]})}function io({state:e,disabled:t,onRun:n}){let{model:r,pending:i,running:a,result:o,error:s}=e,c=l(`a7T5xeARNon`,`Reads your files with the connected model and suggests rules.`);return a?c=null:o&&o.filed>0?c=l(`luO9XHOxyGb`,`{count, plural, one {# new suggestion} other {# new suggestions}} from {model}`,{count:o.filed,model:o.model}):o&&(c=l(`9Cj2cjzBPO1`,`Nothing more to suggest`)),M.jsxs(`div`,{className:`space-y-2 pt-2`,children:[M.jsxs(`div`,{"data-slot":`overview-deeper-look`,className:`flex flex-wrap items-center gap-x-3 gap-y-1`,children:[M.jsxs(v,{size:`sm`,variant:`outline`,"data-slot":`overview-deeper-look-run`,"data-connected":r!==null,disabled:i||a||t,onClick:n,children:[a?M.jsx(te,{size:`sm`}):M.jsx(nt,{size:14}),a?l(`8zEVbKlReRK`,`Reading with {model}`,{model:r??``}):M.jsx(M.Fragment,{children:l(`c1C37xj3je3`,`Deeper look with AI`)})]}),c&&M.jsx(`span`,{"data-slot":`overview-deeper-look-line`,"data-result":o?`done`:void 0,"aria-live":`polite`,className:`text-xs text-muted-foreground`,children:c})]}),!!s&&M.jsx(_,{error:s,title:l(`fshVkwxSb02`,`The deeper look did not run`)})]})}var j,M,N,ao,oo;function so(){return(so=e((()=>{p(),j=x(),ue(),et(),w(),g(),u(),r(),tt(),y(),rn(),rt(),sn(),it(),ni(),ti(),ai(),ot(),ra(),oi(),oa(),rr(),ln(),M=h(),N=new Set,ao=6e3,oo={groups:[],truncated:!1,read_only:!1}})))()}function co(e){let n=new ie({defaultOptions:{queries:{retry:!1,refetchOnWindowFocus:!1,staleTime:1/0}}});return F.jsx(t,{client:n,children:F.jsx(`div`,{className:`h-[56rem]`,children:F.jsx(e,{})})})}function P({state:e,connectAI:t}){return F.jsxs(`div`,{className:`space-y-3 p-6`,children:[F.jsx(io,{state:e,onRun:I()}),t]})}var F,I,lo,L,uo,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,es;function ts(){return(ts=e((()=>{m(),p(),ce(),g(),dr(),so(),sn(),an(),dn(),F=h(),n(),{fn:I}=__STORYBOOK_MODULE_TEST__,lo=`tab-fernwell`,L={summary:k,waiting:nr,feed:ir,convergence:O()},uo={title:`Pages/OverviewPage`,component:ua,tags:[`autodocs`],args:{tabID:lo,projectName:`Fernwell`,languages:!0,given:L,deeperLookModel:{connected:!0,provider:`demo`,model:`demo-stub`},onNavigate:I(),onOpenReview:I()},decorators:[co],parameters:{docs:{description:{component:`A project's Home: what needs the person, what changed, and the numbers at the side.`}},layout:`fullscreen`}},R={theme:`dark`},z={args:{given:{...L,summary:{...k,steps:[{id:`decide`,done:!1,count:k.awaiting},{id:`check`,done:!0},{id:`fix`,done:!1,count:k.findings??0},{id:`connect`,done:!1},{id:`share`,done:!1}]}}}},B={...z,globals:R},V={args:{languages:!1,given:{summary:{...k,looking:!0,awaiting:0,findings:null,steps:[{id:`decide`,done:!1},{id:`check`,done:!1},{id:`fix`,done:!1},{id:`connect`,done:!1},{id:`share`,done:!1}]},waiting:er,feed:on,convergence:O()}}},H={...V,globals:R},U={args:{given:{...L,summary:{...lr,steps:[]},waiting:er}}},W={args:{given:{...L,summary:{...lr,steps:[],assistant:`outdated`}}}},G={...W,globals:R},K={args:{given:{...L,convergence:O({lastRunError:{kind:`failed`,message:`the provider rejected the request`},plan:{plan:{no_targets:!0}}})}}},q={args:{languages:!1,given:{...L,convergence:void 0,waiting:{kinds:nr.kinds.map(e=>e.kind===`translation`?{...e,waiting:0}:e),languages:[]}}}},J={args:{languages:!1,given:{summary:ur,waiting:er,feed:on}}},Y={render:()=>F.jsx(P,{state:{model:null},connectAI:F.jsx(cn,{detection:{detected:[],configured:!1},description:l(`cp6TuOprCqW`,`Pick the model kapi reads your files with. You can change it any time in App settings.`)})})},X={render:()=>F.jsx(P,{state:{model:`demo-stub`,running:!0}})},Z={render:()=>F.jsx(P,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:3,asked:251,blocks:251,tokens:1200}}})},Q={render:()=>F.jsx(P,{state:{model:`demo-stub`,result:{provider:`demo`,model:`demo-stub`,filed:0,asked:251,blocks:251,tokens:900}}})},$={render:()=>F.jsx(P,{state:{model:`claude-sonnet-4-5-20250929`,error:Error(`anthropic: API error 401: the API key was not accepted`)}})},es=[`SomethingWaits`,`SomethingWaitsDark`,`LookingThroughTheFiles`,`LookingThroughTheFilesDark`,`NothingWaits`,`AssistantFilesToUpdate`,`AssistantFilesToUpdateDark`,`WorkStandsStill`,`OneLanguage`,`NoFiles`,`DeeperLookNoModel`,`DeeperLookRunning`,`DeeperLookDone`,`DeeperLookNothingMore`,`DeeperLookFailed`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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