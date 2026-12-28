import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Au as t,Co as n,Dl as r,El as ee,In as te,Jc as ne,Ld as i,Ln as re,Mn as ie,Ou as a,Rd as ae,So as o,Yc as s,Yn as c,_f as l,_o as u,al as d,cs as f,en as oe,i as se,il as ce,js as le,ku as p,r as m,rn as h,s as g,wa as ue,yo as _,zd as v,zo as de}from"./iframe-BVCfVNLO.js";import{n as y,t as b}from"./useQuery-BeDWGE98.js";import{n as x,t as S}from"./book-open-Dul0SOyV.js";import{n as C,t as et}from"./folder-open-CKbFuZm2.js";import{r as w,t as T}from"./useApi-hHk61EFN.js";import{n as E,t as D}from"./queryKeys-Dvfs6mo_.js";import{n as O,t as k}from"./ActiveFilterContext-BOJxGnn9.js";import{a as tt,i as A,n as j,o as M,r as N,t as P}from"./concepts-D-6X720V.js";import{n as nt,t as F}from"./useProjectHandles-Bb1dv_7X.js";import{n as I,t as rt}from"./StoreList-BdiG_Qst.js";function L({tabID:e,resources:t,forceLoading:r=!1,store:i}={}){let s=ae(),[l,d]=R.useState(null),[m,g]=R.useState(``),[v,b]=R.useState(``),[x,C]=R.useState(!1),[w,D]=R.useState(``),[k,A]=R.useState(null),[j,M]=R.useState(``),[N,P]=R.useState(!1),{showError:F}=se(),{active:I}=O(),L=nt(e),B=L.termsHandle??null,V=y({queryKey:E.project(e??``),queryFn:()=>T.getProject(e),enabled:!!e}).data?.defaults?.source_language??``,H=B||l,U=I?.languages?.length?[V,...I.languages].filter(Boolean):void 0,W=y({queryKey:E.termsStats(H??``),queryFn:()=>T.getTermsStats(H),enabled:!!H}),G=H?W.data??null:null,K=y({queryKey:E.namedTerms(),queryFn:()=>T.listNamedTerms(),enabled:!t&&!r&&!B&&!i}),q=t??K.data??[],J=r||!t&&!B&&K.isLoading;R.useEffect(()=>{K.error&&F(`Failed to load terms`,K.error)},[K.error,F]);let Y=R.useCallback(()=>{s.invalidateQueries({queryKey:E.namedTerms()})},[s]),X=R.useCallback(async(e,t)=>{try{let n=await T.openTerms(e);n&&(d(n),g(t),b(e))}catch{A(e),M(t)}},[]),Z=R.useCallback(async()=>{if(k){P(!0);try{await T.recoverResource(k);let e=await T.createTerms(k);e&&(d(e),g(j),b(k)),A(null),M(``)}catch(e){F(`Recovery failed`,e)}finally{P(!1)}}},[k,j,F]),Q=R.useCallback(async()=>{try{let e=await T.openTermsDialog();e&&(d(e),g(`Terms`),b(``))}catch(e){F(`Failed to open terms`,e)}},[F]),$=R.useCallback(async()=>{if(w.trim())try{let e=await T.createNamedTerms(w.trim());e&&(d(e),g(w.trim()),b(``),C(!1),D(``))}catch(e){F(`Failed to create terms`,e)}},[w,F]),it=R.useCallback(()=>{l&&(T.closeTerms(l),d(null),g(``),b(``),Y())},[l,Y]);if(!H&&!i&&L.loading)return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(h,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:a(`coCE5BUtRQJ`,`Terms`),subtitle:z.jsx(re,{})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(ie,{above:z.jsx(te,{filters:!1})})})]});if(H||i){let e=!!B||!!i,t=i?.count??G?.count;return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(h,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:i?.name??(e?`Terms`:m),subtitle:t===void 0?v||void 0:a(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:z.jsx(ue,{content:`Close terms`,children:z.jsx(f,{variant:`ghost`,size:`icon-xs`,onClick:it,"aria-label":a(`2OV3ppEFEGU`,`Close terms`),children:z.jsx(ne,{size:16})})})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(tt,{handle:H??`story:${i?.name??``}`,source:i?.source,defaultSelected:i?.defaultSelected,localeScope:U,sourceLocale:V||(i?`en-US`:``)})})]})}return z.jsxs(oe,{width:`narrow`,children:[z.jsx(h,{help:`voice-and-terms`,title:a(`coCE5BUtRQJ`,`Terms`),actions:z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(f,{variant:`outline`,size:`sm`,onClick:Q,children:p(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":z.jsx(et,{size:12})})}),z.jsx(f,{size:`sm`,onClick:()=>C(!0),children:p(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":z.jsx(ee,{size:12})})})]})}),e&&!B&&!J&&z.jsx(c,{className:`mb-4`,icon:z.jsx(S,{size:20}),title:a(`QOpTmVCqaq`,`This project has no terms store`),description:a(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),z.jsx(rt,{stores:q,loading:J,icon:z.jsx(S,{size:16}),onOpen:e=>void X(e.path,e.name),"aria-label":a(`3Lj9t9jY0nX`,`Terms stores`)}),!J&&q.length===0&&!e&&z.jsx(c,{icon:z.jsx(S,{size:24,className:`text-muted-foreground/50`}),title:a(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:z.jsxs(`div`,{className:`flex justify-center gap-2`,children:[z.jsx(f,{size:`sm`,onClick:()=>C(!0),children:a(`PIoi8HM9GA`,`New Terms`)}),z.jsx(f,{variant:`outline`,size:`sm`,onClick:Q,children:a(`3PSoSOBv2zZ`,`Open File...`)})]})}),z.jsx(u,{open:x,onOpenChange:C,children:z.jsxs(_,{showCloseButton:!1,children:[z.jsx(o,{children:z.jsx(n,{children:a(`fn66YuKyxoP`,`New terms store`)})}),z.jsxs(`div`,{children:[z.jsx(le,{className:`mb-1 block text-xs text-muted-foreground`,children:a(`7FAPLVXTDKm`,`Name`)}),z.jsx(de,{type:`text`,value:w,onChange:e=>D(e.target.value),onKeyDown:e=>{e.key===`Enter`&&$()},placeholder:a(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(f,{size:`sm`,onClick:()=>void $(),disabled:!w.trim(),children:a(`2zTxJ1rRgyD`,`Create`)}),z.jsx(f,{variant:`outline`,size:`sm`,onClick:()=>C(!1),children:a(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),z.jsx(u,{open:!!k,onOpenChange:e=>{e||(A(null),M(``))},children:z.jsxs(_,{showCloseButton:!1,children:[z.jsx(o,{children:z.jsx(n,{className:`flex items-center gap-2`,children:p(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":z.jsx(ce,{size:18,className:`text-destructive`})})})}),z.jsxs(`div`,{children:[z.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:p(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":z.jsx(`strong`,{children:j})},{corruptName:j})}),z.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:p(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":z.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(f,{size:`sm`,onClick:()=>void Z(),disabled:N,children:N?a(`cV7ZoogVB5q`,`Recovering…`):a(`bpQ81TufZDr`,`Create fresh terms`)}),z.jsx(f,{variant:`outline`,size:`sm`,onClick:()=>{A(null),M(``)},children:a(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var R,z;function B(){return(B=e((()=>{t(),R=l(),b(),i(),x(),r(),C(),s(),d(),g(),w(),F(),D(),m(),k(),M(),I(),z=v()})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{B(),j(),V=v(),H={title:`Pages/TermsPage`,component:L,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
the top of the list. With no store open, the named stores are listed one row
each.`}},layout:`fullscreen`},decorators:[e=>V.jsx(`div`,{className:`h-screen bg-background`,children:V.jsx(e,{})})]},U={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:A(),count:P.length}})},W={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:A(),count:P.length,defaultSelected:`c1`}})},G={...W,globals:{theme:`dark`}},K={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:A(N(1e3)),count:1e3,defaultSelected:`m0`}})},q={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:A([]),count:0}})},J={render:()=>V.jsx(L,{resources:[{name:`my-terms`,path:`/stores/terms/my-terms.db`,size:262144,modified:`2026-10-14T10:00:00Z`},{name:`voice-terms`,path:`/stores/terms/voice-terms.db`,size:131072,modified:`2026-10-12T10:00:00Z`}]})},Y={...J,globals:{theme:`dark`}},X={render:()=>V.jsx(L,{resources:[]})},Z={render:()=>V.jsx(L,{resources:[],forceLoading:!0})},Q=[`OpenStore`,`ConceptSelected`,`ConceptSelectedDark`,`ManyConcepts`,`EmptyStore`,`WithResources`,`WithResourcesDark`,`Empty`,`Loading`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => (
    <TermsPage
      store={{ name: "Project Terms", source: storyConceptSource(), count: SAMPLE_CONCEPTS.length }}
    />
  ),
}`,...U.parameters?.docs?.source},description:{story:`The project's terms, open, with nothing selected yet.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => (
    <TermsPage
      store={{
        name: "Project Terms",
        source: storyConceptSource(),
        count: SAMPLE_CONCEPTS.length,
        defaultSelected: "c1",
      }}
    />
  ),
}`,...W.parameters?.docs?.source},description:{story:`A concept selected: its terms by language, what it replaces, where it came from.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  ...ConceptSelected,
  globals: { theme: "dark" },
}`,...G.parameters?.docs?.source},description:{story:`The same in the dark theme.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => (
    <TermsPage
      store={{
        name: "Project Terms",
        source: storyConceptSource(manyConcepts(1000)),
        count: 1000,
        defaultSelected: "m0",
      }}
    />
  ),
}`,...K.parameters?.docs?.source},description:{story:`A store of a thousand concepts: the list reads a page at a time.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <TermsPage store={{ name: "Project Terms", source: storyConceptSource([]), count: 0 }} />
  ),
}`,...q.parameters?.docs?.source},description:{story:`An open store with nothing in it yet.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => (
    <TermsPage
      resources={[
        {
          name: "my-terms",
          path: "/stores/terms/my-terms.db",
          size: 262144,
          modified: "2026-10-14T10:00:00Z",
        },
        {
          name: "voice-terms",
          path: "/stores/terms/voice-terms.db",
          size: 131072,
          modified: "2026-10-12T10:00:00Z",
        },
      ]}
    />
  ),
}`,...J.parameters?.docs?.source},description:{story:`No store open: the named stores, one row each.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{ ...WithResources, globals: { theme: "dark" } }`,...Y.parameters?.docs?.source},description:{story:`The store list in the dark theme.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <TermsPage resources={[]} />,
}`,...X.parameters?.docs?.source},description:{story:`No named stores to open.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <TermsPage resources={[]} forceLoading />,
}`,...Z.parameters?.docs?.source},description:{story:`Loading the named stores.`,...Z.parameters?.docs?.description}}}})))()}$();export{W as ConceptSelected,G as ConceptSelectedDark,X as Empty,q as EmptyStore,Z as Loading,K as ManyConcepts,U as OpenStore,J as WithResources,Y as WithResourcesDark,Q as __namedExportsOrder,H as default};