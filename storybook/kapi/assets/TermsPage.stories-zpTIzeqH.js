import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cd as t,Fc as n,Gc as r,Jo as i,Pc as ee,Td as a,To as te,Wc as ne,_s as re,ao as o,co as s,fl as ie,fn as ae,gu as c,hn as l,hu as u,i as oe,lo as d,mu as f,on as p,pl as m,r as h,rf as g,ro as _,s as v,ua as se,wd as ce}from"./iframe-DhxP9-t4.js";import{n as y,t as b}from"./useQuery-Dfq4kQQi.js";import{n as x,t as S}from"./book-open-DqbxstDr.js";import{n as C,t as le}from"./folder-open-CbACROps.js";import{r as w,t as T}from"./useApi-DVSfXu9e.js";import{n as E,t as D}from"./queryKeys-Dvfs6mo_.js";import{n as ue,t as O}from"./ActiveFilterContext-Pt6wJHIN.js";import{a as de,i as k,n as A,o as j,r as M,t as N}from"./concepts-lgJ9jsa7.js";import{n as P,t as F}from"./useProjectHandles-CusTwR2d.js";import{n as I,t as et}from"./StoreList-KTSD0_Gq.js";function L({tabID:e,resources:t,forceLoading:n=!1,store:r}={}){let a=ce(),[c,m]=R.useState(null),[h,g]=R.useState(``),[v,b]=R.useState(``),[x,C]=R.useState(!1),[w,D]=R.useState(``),[O,k]=R.useState(null),[A,j]=R.useState(``),[M,N]=R.useState(!1),{showError:F}=oe(),{active:I}=ue(),L=P(e).termsHandle??null,B=y({queryKey:E.project(e??``),queryFn:()=>T.getProject(e),enabled:!!e}).data?.defaults?.source_language??``,V=L||c,H=I?.languages?.length?[B,...I.languages].filter(Boolean):void 0,U=y({queryKey:E.termsStats(V??``),queryFn:()=>T.getTermsStats(V),enabled:!!V}),W=V?U.data??null:null,G=y({queryKey:E.namedTerms(),queryFn:()=>T.listNamedTerms(),enabled:!t&&!n&&!L&&!r}),K=t??G.data??[],q=n||!t&&!L&&G.isLoading;R.useEffect(()=>{G.error&&F(`Failed to load terms`,G.error)},[G.error,F]);let J=R.useCallback(()=>{a.invalidateQueries({queryKey:E.namedTerms()})},[a]),Y=R.useCallback(async(e,t)=>{try{let n=await T.openTerms(e);n&&(m(n),g(t),b(e))}catch{k(e),j(t)}},[]),X=R.useCallback(async()=>{if(O){N(!0);try{await T.recoverResource(O);let e=await T.createTerms(O);e&&(m(e),g(A),b(O)),k(null),j(``)}catch(e){F(`Recovery failed`,e)}finally{N(!1)}}},[O,A,F]),Z=R.useCallback(async()=>{try{let e=await T.openTermsDialog();e&&(m(e),g(`Terms`),b(``))}catch(e){F(`Failed to open terms`,e)}},[F]),Q=R.useCallback(async()=>{if(w.trim())try{let e=await T.createNamedTerms(w.trim());e&&(m(e),g(w.trim()),b(``),C(!1),D(``))}catch(e){F(`Failed to create terms`,e)}},[w,F]),$=R.useCallback(()=>{c&&(T.closeTerms(c),m(null),g(``),b(``),J())},[c,J]);if(V||r){let e=!!L||!!r,t=r?.count??W?.count;return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(l,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:r?.name??(e?`Terms`:h),subtitle:t===void 0?v||void 0:f(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:z.jsx(se,{content:`Close terms`,children:z.jsx(i,{variant:`ghost`,size:`icon-xs`,onClick:$,"aria-label":f(`2OV3ppEFEGU`,`Close terms`),children:z.jsx(ee,{size:16})})})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(de,{handle:V??`story:${r?.name??``}`,source:r?.source,defaultSelected:r?.defaultSelected,localeScope:H,sourceLocale:B||(r?`en-US`:``)})})]})}return z.jsxs(ae,{width:`narrow`,children:[z.jsx(l,{help:`voice-and-terms`,title:f(`coCE5BUtRQJ`,`Terms`),actions:z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(i,{variant:`outline`,size:`sm`,onClick:Z,children:u(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":z.jsx(le,{size:12})})}),z.jsx(i,{size:`sm`,onClick:()=>C(!0),children:u(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":z.jsx(ie,{size:12})})})]})}),e&&!L&&!q&&z.jsx(p,{className:`mb-4`,icon:z.jsx(S,{size:20}),title:f(`QOpTmVCqaq`,`This project has no terms store`),description:f(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),z.jsx(et,{stores:K,loading:q,icon:z.jsx(S,{size:16}),onOpen:e=>void Y(e.path,e.name),"aria-label":f(`3Lj9t9jY0nX`,`Terms stores`)}),!q&&K.length===0&&!e&&z.jsx(p,{icon:z.jsx(S,{size:24,className:`text-muted-foreground/50`}),title:f(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:z.jsxs(`div`,{className:`flex justify-center gap-2`,children:[z.jsx(i,{size:`sm`,onClick:()=>C(!0),children:f(`PIoi8HM9GA`,`New Terms`)}),z.jsx(i,{variant:`outline`,size:`sm`,onClick:Z,children:f(`3PSoSOBv2zZ`,`Open File...`)})]})}),z.jsx(_,{open:x,onOpenChange:C,children:z.jsxs(o,{showCloseButton:!1,children:[z.jsx(s,{children:z.jsx(d,{children:f(`fn66YuKyxoP`,`New terms store`)})}),z.jsxs(`div`,{children:[z.jsx(re,{className:`mb-1 block text-xs text-muted-foreground`,children:f(`7FAPLVXTDKm`,`Name`)}),z.jsx(te,{type:`text`,value:w,onChange:e=>D(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Q()},placeholder:f(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(i,{size:`sm`,onClick:()=>void Q(),disabled:!w.trim(),children:f(`2zTxJ1rRgyD`,`Create`)}),z.jsx(i,{variant:`outline`,size:`sm`,onClick:()=>C(!1),children:f(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),z.jsx(_,{open:!!O,onOpenChange:e=>{e||(k(null),j(``))},children:z.jsxs(o,{showCloseButton:!1,children:[z.jsx(s,{children:z.jsx(d,{className:`flex items-center gap-2`,children:u(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":z.jsx(ne,{size:18,className:`text-destructive`})})})}),z.jsxs(`div`,{children:[z.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:u(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":z.jsx(`strong`,{children:A})},{corruptName:A})}),z.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:u(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":z.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(i,{size:`sm`,onClick:()=>void X(),disabled:M,children:M?f(`cV7ZoogVB5q`,`Recovering…`):f(`bpQ81TufZDr`,`Create fresh terms`)}),z.jsx(i,{variant:`outline`,size:`sm`,onClick:()=>{k(null),j(``)},children:f(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var R,z;function B(){return(B=e((()=>{c(),R=g(),b(),t(),x(),m(),C(),n(),r(),v(),w(),F(),D(),h(),O(),j(),I(),z=a()})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{B(),A(),V=a(),H={title:`Pages/TermsPage`,component:L,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
the top of the list. With no store open, the named stores are listed one row
each.`}},layout:`fullscreen`},decorators:[e=>V.jsx(`div`,{className:`h-screen bg-background`,children:V.jsx(e,{})})]},U={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:k(),count:N.length}})},W={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:k(),count:N.length,defaultSelected:`c1`}})},G={...W,globals:{theme:`dark`}},K={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:k(M(1e3)),count:1e3,defaultSelected:`m0`}})},q={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:k([]),count:0}})},J={render:()=>V.jsx(L,{resources:[{name:`my-terms`,path:`/stores/terms/my-terms.db`,size:262144,modified:`2026-10-14T10:00:00Z`},{name:`voice-terms`,path:`/stores/terms/voice-terms.db`,size:131072,modified:`2026-10-12T10:00:00Z`}]})},Y={...J,globals:{theme:`dark`}},X={render:()=>V.jsx(L,{resources:[]})},Z={render:()=>V.jsx(L,{resources:[],forceLoading:!0})},Q=[`OpenStore`,`ConceptSelected`,`ConceptSelectedDark`,`ManyConcepts`,`EmptyStore`,`WithResources`,`WithResourcesDark`,`Empty`,`Loading`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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