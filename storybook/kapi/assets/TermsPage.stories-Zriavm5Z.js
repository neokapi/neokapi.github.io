import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cc as t,Jo as n,Kd as r,Nc as ee,Pc as i,To as te,ao as a,au as o,co as s,fd as c,gn as ne,gs as re,i as ie,iu as l,lo as u,md as d,nl as f,pd as ae,r as p,ro as m,ru as h,s as g,tl as oe,ua as se,un as _,wc as v,yn as y}from"./iframe-UgzfbQMv.js";import{n as b,t as x}from"./useQuery-CZzIDEDP.js";import{n as S,t as C}from"./book-open-CwS-4IU9.js";import{n as w,t as ce}from"./folder-open--M_0jzSL.js";import{r as T,t as E}from"./useApi-BVlu-DgO.js";import{n as D,t as O}from"./queryKeys-CYE-6Rxq.js";import{n as le,t as k}from"./ActiveFilterContext-CiK3FEmp.js";import{a as ue,i as A,n as j,o as M,r as N,t as P}from"./concepts-S94yQPH_.js";import{n as F,t as de}from"./StoreList-B6SNVYP1.js";function I({tabID:e,resources:r,forceLoading:i=!1,store:o}={}){let c=ae(),[d,f]=L.useState(null),[p,g]=L.useState(``),[v,x]=L.useState(``),[S,w]=L.useState(!1),[T,O]=L.useState(``),[k,A]=L.useState(null),[j,M]=L.useState(``),[N,P]=L.useState(!1),{showError:F}=ie(),{active:I}=le(),z=b({queryKey:D.projectHandles(e??``),queryFn:()=>E.getProjectHandles(e),enabled:!!e}),B=b({queryKey:D.project(e??``),queryFn:()=>E.getProject(e),enabled:!!e}),V=e?z.data?.termsHandle??null:null,H=B.data?.defaults?.source_language??``,U=V||d,W=I?.languages?.length?[H,...I.languages].filter(Boolean):void 0,G=b({queryKey:D.termsStats(U??``),queryFn:()=>E.getTermsStats(U),enabled:!!U}),K=U?G.data??null:null,q=b({queryKey:D.namedTerms(),queryFn:()=>E.listNamedTerms(),enabled:!r&&!i&&!V&&!o}),J=r??q.data??[],Y=i||!r&&!V&&q.isLoading;L.useEffect(()=>{q.error&&F(`Failed to load terms`,q.error)},[q.error,F]);let X=L.useCallback(()=>{c.invalidateQueries({queryKey:D.namedTerms()})},[c]),Z=L.useCallback(async(e,t)=>{try{let n=await E.openTerms(e);n&&(f(n),g(t),x(e))}catch{A(e),M(t)}},[]),Q=L.useCallback(async()=>{if(k){P(!0);try{await E.recoverResource(k);let e=await E.createTerms(k);e&&(f(e),g(j),x(k)),A(null),M(``)}catch(e){F(`Recovery failed`,e)}finally{P(!1)}}},[k,j,F]),$=L.useCallback(async()=>{try{let e=await E.openTermsDialog();e&&(f(e),g(`Terms`),x(``))}catch(e){F(`Failed to open terms`,e)}},[F]),et=L.useCallback(async()=>{if(T.trim())try{let e=await E.createNamedTerms(T.trim());e&&(f(e),g(T.trim()),x(``),w(!1),O(``))}catch(e){F(`Failed to create terms`,e)}},[T,F]),tt=L.useCallback(()=>{d&&(E.closeTerms(d),f(null),g(``),x(``),X())},[d,X]);if(U||o){let e=!!V||!!o,r=o?.count??K?.count;return R.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[R.jsx(y,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:o?.name??(e?`Terms`:p),subtitle:r===void 0?v||void 0:h(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:r}),backButton:e?void 0:R.jsx(se,{content:`Close terms`,children:R.jsx(n,{variant:`ghost`,size:`icon-xs`,onClick:tt,"aria-label":h(`2OV3ppEFEGU`,`Close terms`),children:R.jsx(t,{size:16})})})}),R.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:R.jsx(ue,{handle:U??`story:${o?.name??``}`,source:o?.source,defaultSelected:o?.defaultSelected,localeScope:W,sourceLocale:H||(o?`en-US`:``)})})]})}return R.jsxs(ne,{width:`narrow`,children:[R.jsx(y,{help:`voice-and-terms`,title:h(`coCE5BUtRQJ`,`Terms`),actions:R.jsxs(`div`,{className:`flex gap-2`,children:[R.jsx(n,{variant:`outline`,size:`sm`,onClick:$,children:l(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":R.jsx(ce,{size:12})})}),R.jsx(n,{size:`sm`,onClick:()=>w(!0),children:l(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":R.jsx(oe,{size:12})})})]})}),e&&!V&&!Y&&R.jsx(_,{className:`mb-4`,icon:R.jsx(C,{size:20}),title:h(`QOpTmVCqaq`,`This project has no terms store`),description:h(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),R.jsx(de,{stores:J,loading:Y,icon:R.jsx(C,{size:16}),onOpen:e=>void Z(e.path,e.name),"aria-label":h(`3Lj9t9jY0nX`,`Terms stores`)}),!Y&&J.length===0&&!e&&R.jsx(_,{icon:R.jsx(C,{size:24,className:`text-muted-foreground/50`}),title:h(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:R.jsxs(`div`,{className:`flex justify-center gap-2`,children:[R.jsx(n,{size:`sm`,onClick:()=>w(!0),children:h(`PIoi8HM9GA`,`New Terms`)}),R.jsx(n,{variant:`outline`,size:`sm`,onClick:$,children:h(`3PSoSOBv2zZ`,`Open File...`)})]})}),R.jsx(m,{open:S,onOpenChange:w,children:R.jsxs(a,{showCloseButton:!1,children:[R.jsx(s,{children:R.jsx(u,{children:h(`fn66YuKyxoP`,`New terms store`)})}),R.jsxs(`div`,{children:[R.jsx(re,{className:`mb-1 block text-xs text-muted-foreground`,children:h(`7FAPLVXTDKm`,`Name`)}),R.jsx(te,{type:`text`,value:T,onChange:e=>O(e.target.value),onKeyDown:e=>{e.key===`Enter`&&et()},placeholder:h(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),R.jsxs(`div`,{className:`flex gap-2`,children:[R.jsx(n,{size:`sm`,onClick:()=>void et(),disabled:!T.trim(),children:h(`2zTxJ1rRgyD`,`Create`)}),R.jsx(n,{variant:`outline`,size:`sm`,onClick:()=>w(!1),children:h(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),R.jsx(m,{open:!!k,onOpenChange:e=>{e||(A(null),M(``))},children:R.jsxs(a,{showCloseButton:!1,children:[R.jsx(s,{children:R.jsx(u,{className:`flex items-center gap-2`,children:l(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":R.jsx(ee,{size:18,className:`text-destructive`})})})}),R.jsxs(`div`,{children:[R.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:l(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":R.jsx(`strong`,{children:j})},{corruptName:j})}),R.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:l(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":R.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),R.jsxs(`div`,{className:`flex gap-2`,children:[R.jsx(n,{size:`sm`,onClick:()=>void Q(),disabled:N,children:N?h(`cV7ZoogVB5q`,`Recovering…`):h(`bpQ81TufZDr`,`Create fresh terms`)}),R.jsx(n,{variant:`outline`,size:`sm`,onClick:()=>{A(null),M(``)},children:h(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var L,R;function z(){return(z=e((()=>{o(),L=r(),x(),c(),S(),f(),w(),v(),i(),g(),T(),O(),p(),k(),M(),F(),R=d()})))()}var B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{z(),j(),B=d(),V={title:`Pages/TermsPage`,component:I,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
the top of the list. With no store open, the named stores are listed one row
each.`}},layout:`fullscreen`},decorators:[e=>B.jsx(`div`,{className:`h-screen bg-background`,children:B.jsx(e,{})})]},H={render:()=>B.jsx(I,{store:{name:`Project Terms`,source:A(),count:P.length}})},U={render:()=>B.jsx(I,{store:{name:`Project Terms`,source:A(),count:P.length,defaultSelected:`c1`}})},W={...U,globals:{theme:`dark`}},G={render:()=>B.jsx(I,{store:{name:`Project Terms`,source:A(N(1e3)),count:1e3,defaultSelected:`m0`}})},K={render:()=>B.jsx(I,{store:{name:`Project Terms`,source:A([]),count:0}})},q={render:()=>B.jsx(I,{resources:[{name:`my-terms`,path:`/stores/terms/my-terms.db`,size:262144,modified:`2026-10-14T10:00:00Z`},{name:`voice-terms`,path:`/stores/terms/voice-terms.db`,size:131072,modified:`2026-10-12T10:00:00Z`}]})},J={...q,globals:{theme:`dark`}},Y={render:()=>B.jsx(I,{resources:[]})},X={render:()=>B.jsx(I,{resources:[],forceLoading:!0})},Z=[`OpenStore`,`ConceptSelected`,`ConceptSelectedDark`,`ManyConcepts`,`EmptyStore`,`WithResources`,`WithResourcesDark`,`Empty`,`Loading`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => (
    <TermsPage
      store={{ name: "Project Terms", source: storyConceptSource(), count: SAMPLE_CONCEPTS.length }}
    />
  ),
}`,...H.parameters?.docs?.source},description:{story:`The project's terms, open, with nothing selected yet.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:`A concept selected: its terms by language, what it replaces, where it came from.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...ConceptSelected,
  globals: { theme: "dark" },
}`,...W.parameters?.docs?.source},description:{story:`The same in the dark theme.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source},description:{story:`A store of a thousand concepts: the list reads a page at a time.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => (
    <TermsPage store={{ name: "Project Terms", source: storyConceptSource([]), count: 0 }} />
  ),
}`,...K.parameters?.docs?.source},description:{story:`An open store with nothing in it yet.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source},description:{story:`No store open: the named stores, one row each.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{ ...WithResources, globals: { theme: "dark" } }`,...J.parameters?.docs?.source},description:{story:`The store list in the dark theme.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <TermsPage resources={[]} />,
}`,...Y.parameters?.docs?.source},description:{story:`No named stores to open.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <TermsPage resources={[]} forceLoading />,
}`,...X.parameters?.docs?.source},description:{story:`Loading the named stores.`,...X.parameters?.docs?.description}}}})))()}Q();export{U as ConceptSelected,W as ConceptSelectedDark,Y as Empty,K as EmptyStore,X as Loading,G as ManyConcepts,H as OpenStore,q as WithResources,J as WithResourcesDark,Z as __namedExportsOrder,V as default};