import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$a as t,$c as n,Ac as ee,Go as r,Qc as te,So as ne,Ud as i,ao as a,bc as re,dd as o,eu as s,gn as ie,i as ae,io as c,jc as l,ld as u,nu as d,oa as oe,ps as se,r as f,s as p,to as m,tu as h,ud as ce,un as g,xc as _,yn as v}from"./iframe-nQffxdUy.js";import{n as y,t as b}from"./useQuery-VVdDRJzO.js";import{n as x,t as S}from"./book-open-CeXTRVMw.js";import{n as C,t as le}from"./folder-open-CqfW1KIn.js";import{r as w,t as T}from"./useApi-Bkrykvk2.js";import{n as E,t as D}from"./queryKeys-CYE-6Rxq.js";import{n as ue,t as O}from"./ActiveFilterContext-BOGtZh4L.js";import{a as de,i as k,n as A,o as j,r as M,t as N}from"./concepts-B6iGTJgE.js";import{n as P,t as et}from"./StoreList-CbvX22IN.js";function F({tabID:e,resources:n,forceLoading:i=!1,store:o}={}){let l=ce(),[u,d]=I.useState(null),[f,p]=I.useState(``),[_,b]=I.useState(``),[x,C]=I.useState(!1),[w,D]=I.useState(``),[O,k]=I.useState(null),[A,j]=I.useState(``),[M,N]=I.useState(!1),{showError:P}=ae(),{active:F}=ue(),R=y({queryKey:E.projectHandles(e??``),queryFn:()=>T.getProjectHandles(e),enabled:!!e}),z=y({queryKey:E.project(e??``),queryFn:()=>T.getProject(e),enabled:!!e}),B=e?R.data?.termsHandle??null:null,V=z.data?.defaults?.source_language??``,H=B||u,U=F?.languages?.length?[V,...F.languages].filter(Boolean):void 0,W=y({queryKey:E.termsStats(H??``),queryFn:()=>T.getTermsStats(H),enabled:!!H}),G=H?W.data??null:null,K=y({queryKey:E.namedTerms(),queryFn:()=>T.listNamedTerms(),enabled:!n&&!i&&!B&&!o}),q=n??K.data??[],J=i||!n&&!B&&K.isLoading;I.useEffect(()=>{K.error&&P(`Failed to load terms`,K.error)},[K.error,P]);let Y=I.useCallback(()=>{l.invalidateQueries({queryKey:E.namedTerms()})},[l]),X=I.useCallback(async(e,t)=>{try{let n=await T.openTerms(e);n&&(d(n),p(t),b(e))}catch{k(e),j(t)}},[]),Z=I.useCallback(async()=>{if(O){N(!0);try{await T.recoverResource(O);let e=await T.createTerms(O);e&&(d(e),p(A),b(O)),k(null),j(``)}catch(e){P(`Recovery failed`,e)}finally{N(!1)}}},[O,A,P]),Q=I.useCallback(async()=>{try{let e=await T.openTermsDialog();e&&(d(e),p(`Terms`),b(``))}catch(e){P(`Failed to open terms`,e)}},[P]),$=I.useCallback(async()=>{if(w.trim())try{let e=await T.createNamedTerms(w.trim());e&&(d(e),p(w.trim()),b(``),C(!1),D(``))}catch(e){P(`Failed to create terms`,e)}},[w,P]),tt=I.useCallback(()=>{u&&(T.closeTerms(u),d(null),p(``),b(``),Y())},[u,Y]);if(H||o){let e=!!B||!!o,t=o?.count??G?.count;return L.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[L.jsx(v,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:o?.name??(e?`Terms`:f),subtitle:t===void 0?_||void 0:s(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:L.jsx(oe,{content:`Close terms`,children:L.jsx(r,{variant:`ghost`,size:`icon-xs`,onClick:tt,"aria-label":s(`2OV3ppEFEGU`,`Close terms`),children:L.jsx(re,{size:16})})})}),L.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:L.jsx(de,{handle:H??`story:${o?.name??``}`,source:o?.source,defaultSelected:o?.defaultSelected,localeScope:U,sourceLocale:V||(o?`en-US`:``)})})]})}return L.jsxs(ie,{width:`narrow`,children:[L.jsx(v,{help:`voice-and-terms`,title:s(`coCE5BUtRQJ`,`Terms`),actions:L.jsxs(`div`,{className:`flex gap-2`,children:[L.jsx(r,{variant:`outline`,size:`sm`,onClick:Q,children:h(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":L.jsx(le,{size:12})})}),L.jsx(r,{size:`sm`,onClick:()=>C(!0),children:h(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":L.jsx(te,{size:12})})})]})}),e&&!B&&!J&&L.jsx(g,{className:`mb-4`,icon:L.jsx(S,{size:20}),title:s(`QOpTmVCqaq`,`This project has no terms store`),description:s(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),L.jsx(et,{stores:q,loading:J,icon:L.jsx(S,{size:16}),onOpen:e=>void X(e.path,e.name),"aria-label":s(`3Lj9t9jY0nX`,`Terms stores`)}),!J&&q.length===0&&!e&&L.jsx(g,{icon:L.jsx(S,{size:24,className:`text-muted-foreground/50`}),title:s(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:L.jsxs(`div`,{className:`flex justify-center gap-2`,children:[L.jsx(r,{size:`sm`,onClick:()=>C(!0),children:s(`PIoi8HM9GA`,`New Terms`)}),L.jsx(r,{variant:`outline`,size:`sm`,onClick:Q,children:s(`3PSoSOBv2zZ`,`Open File...`)})]})}),L.jsx(t,{open:x,onOpenChange:C,children:L.jsxs(m,{showCloseButton:!1,children:[L.jsx(c,{children:L.jsx(a,{children:s(`fn66YuKyxoP`,`New terms store`)})}),L.jsxs(`div`,{children:[L.jsx(se,{className:`mb-1 block text-xs text-muted-foreground`,children:s(`7FAPLVXTDKm`,`Name`)}),L.jsx(ne,{type:`text`,value:w,onChange:e=>D(e.target.value),onKeyDown:e=>{e.key===`Enter`&&$()},placeholder:s(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),L.jsxs(`div`,{className:`flex gap-2`,children:[L.jsx(r,{size:`sm`,onClick:()=>void $(),disabled:!w.trim(),children:s(`2zTxJ1rRgyD`,`Create`)}),L.jsx(r,{variant:`outline`,size:`sm`,onClick:()=>C(!1),children:s(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),L.jsx(t,{open:!!O,onOpenChange:e=>{e||(k(null),j(``))},children:L.jsxs(m,{showCloseButton:!1,children:[L.jsx(c,{children:L.jsx(a,{className:`flex items-center gap-2`,children:h(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":L.jsx(ee,{size:18,className:`text-destructive`})})})}),L.jsxs(`div`,{children:[L.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:h(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":L.jsx(`strong`,{children:A})},{corruptName:A})}),L.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:h(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":L.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),L.jsxs(`div`,{className:`flex gap-2`,children:[L.jsx(r,{size:`sm`,onClick:()=>void Z(),disabled:M,children:M?s(`cV7ZoogVB5q`,`Recovering…`):s(`bpQ81TufZDr`,`Create fresh terms`)}),L.jsx(r,{variant:`outline`,size:`sm`,onClick:()=>{k(null),j(``)},children:s(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var I,L;function R(){return(R=e((()=>{d(),I=i(),b(),u(),x(),n(),C(),_(),l(),p(),w(),D(),f(),O(),j(),P(),L=o()})))()}var z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{R(),A(),z=o(),B={title:`Pages/TermsPage`,component:F,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
the top of the list. With no store open, the named stores are listed one row
each.`}},layout:`fullscreen`},decorators:[e=>z.jsx(`div`,{className:`h-screen bg-background`,children:z.jsx(e,{})})]},V={render:()=>z.jsx(F,{store:{name:`Project Terms`,source:k(),count:N.length}})},H={render:()=>z.jsx(F,{store:{name:`Project Terms`,source:k(),count:N.length,defaultSelected:`c1`}})},U={...H,globals:{theme:`dark`}},W={render:()=>z.jsx(F,{store:{name:`Project Terms`,source:k(M(1e3)),count:1e3,defaultSelected:`m0`}})},G={render:()=>z.jsx(F,{store:{name:`Project Terms`,source:k([]),count:0}})},K={render:()=>z.jsx(F,{resources:[{name:`my-terms`,path:`/stores/terms/my-terms.db`,size:262144,modified:`2026-10-14T10:00:00Z`},{name:`voice-terms`,path:`/stores/terms/voice-terms.db`,size:131072,modified:`2026-10-12T10:00:00Z`}]})},q={...K,globals:{theme:`dark`}},J={render:()=>z.jsx(F,{resources:[]})},Y={render:()=>z.jsx(F,{resources:[],forceLoading:!0})},X=[`OpenStore`,`ConceptSelected`,`ConceptSelectedDark`,`ManyConcepts`,`EmptyStore`,`WithResources`,`WithResourcesDark`,`Empty`,`Loading`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => (
    <TermsPage
      store={{ name: "Project Terms", source: storyConceptSource(), count: SAMPLE_CONCEPTS.length }}
    />
  ),
}`,...V.parameters?.docs?.source},description:{story:`The project's terms, open, with nothing selected yet.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source},description:{story:`A concept selected: its terms by language, what it replaces, where it came from.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...ConceptSelected,
  globals: { theme: "dark" },
}`,...U.parameters?.docs?.source},description:{story:`The same in the dark theme.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source},description:{story:`A store of a thousand concepts: the list reads a page at a time.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => (
    <TermsPage store={{ name: "Project Terms", source: storyConceptSource([]), count: 0 }} />
  ),
}`,...G.parameters?.docs?.source},description:{story:`An open store with nothing in it yet.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:`No store open: the named stores, one row each.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{ ...WithResources, globals: { theme: "dark" } }`,...q.parameters?.docs?.source},description:{story:`The store list in the dark theme.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => <TermsPage resources={[]} />,
}`,...J.parameters?.docs?.source},description:{story:`No named stores to open.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <TermsPage resources={[]} forceLoading />,
}`,...Y.parameters?.docs?.source},description:{story:`Loading the named stores.`,...Y.parameters?.docs?.description}}}})))()}Z();export{H as ConceptSelected,U as ConceptSelectedDark,J as Empty,G as EmptyStore,Y as Loading,W as ManyConcepts,V as OpenStore,K as WithResources,q as WithResourcesDark,X as __namedExportsOrder,B as default};