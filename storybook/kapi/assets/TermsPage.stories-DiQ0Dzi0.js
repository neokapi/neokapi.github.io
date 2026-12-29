import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Aa as t,Bu as n,Df as r,Il as ee,Io as te,Jd as ne,Ll as i,Pn as re,Rn as ie,Ru as a,Vs as ae,Yd as o,Zn as s,al as c,an as l,bo as u,go as d,hl as f,i as oe,il as se,ml as ce,mo as p,nn as le,qd as m,r as h,s as g,vs as _,yo as v,zn as y,zu as b}from"./iframe-M1OEuy0B.js";import{n as x,t as S}from"./useQuery-Can5CJ1_.js";import{n as ue,t as C}from"./book-open-DYYSVQn7.js";import{n as w,t as de}from"./folder-open-BPJFEilC.js";import{r as T,t as E}from"./useApi-DEU1Ti-m.js";import{n as D,t as O}from"./queryKeys-CU139nhg.js";import{n as et,t as k}from"./ActiveFilterContext-BZUDNMNs.js";import{a as tt,i as A,n as j,o as M,r as N,t as P}from"./concepts-Cjs14j0V.js";import{n as nt,t as F}from"./useProjectHandles-BkVq2l8C.js";import{n as I,t as rt}from"./StoreList-DPNqEODe.js";function L({tabID:e,resources:n,forceLoading:r=!1,store:i}={}){let o=ne(),[c,f]=R.useState(null),[m,h]=R.useState(``),[g,S]=R.useState(``),[ue,w]=R.useState(!1),[T,O]=R.useState(``),[k,A]=R.useState(null),[j,M]=R.useState(``),[N,P]=R.useState(!1),{showError:F}=oe(),{active:I}=et(),L=nt(e),B=L.termsHandle??null,V=x({queryKey:D.project(e??``),queryFn:()=>E.getProject(e),enabled:!!e}).data?.defaults?.source_language??``,H=B||c,U=I?.languages?.length?[V,...I.languages].filter(Boolean):void 0,W=x({queryKey:D.termsStats(H??``),queryFn:()=>E.getTermsStats(H),enabled:!!H}),G=H?W.data??null:null,K=x({queryKey:D.namedTerms(),queryFn:()=>E.listNamedTerms(),enabled:!n&&!r&&!B&&!i}),q=n??K.data??[],J=r||!n&&!B&&K.isLoading;R.useEffect(()=>{K.error&&F(`Failed to load terms`,K.error)},[K.error,F]);let Y=R.useCallback(()=>{o.invalidateQueries({queryKey:D.namedTerms()})},[o]),X=R.useCallback(async(e,t)=>{try{let n=await E.openTerms(e);n&&(f(n),h(t),S(e))}catch{A(e),M(t)}},[]),Z=R.useCallback(async()=>{if(k){P(!0);try{await E.recoverResource(k);let e=await E.createTerms(k);e&&(f(e),h(j),S(k)),A(null),M(``)}catch(e){F(`Recovery failed`,e)}finally{P(!1)}}},[k,j,F]),Q=R.useCallback(async()=>{try{let e=await E.openTermsDialog();e&&(f(e),h(`Terms`),S(``))}catch(e){F(`Failed to open terms`,e)}},[F]),$=R.useCallback(async()=>{if(T.trim())try{let e=await E.createNamedTerms(T.trim());e&&(f(e),h(T.trim()),S(``),w(!1),O(``))}catch(e){F(`Failed to create terms`,e)}},[T,F]),it=R.useCallback(()=>{c&&(E.closeTerms(c),f(null),h(``),S(``),Y())},[c,Y]);if(!H&&!i&&L.loading)return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(l,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:a(`coCE5BUtRQJ`,`Terms`),subtitle:z.jsx(y,{})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(re,{above:z.jsx(ie,{filters:!1})})})]});if(H||i){let e=!!B||!!i,n=i?.count??G?.count;return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(l,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:i?.name??(e?`Terms`:m),subtitle:n===void 0?g||(W.isLoading?z.jsx(y,{}):void 0):a(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:n}),backButton:e?void 0:z.jsx(t,{content:`Close terms`,children:z.jsx(_,{variant:`ghost`,size:`icon-xs`,onClick:it,"aria-label":a(`2OV3ppEFEGU`,`Close terms`),children:z.jsx(se,{size:16})})})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(tt,{handle:H??`story:${i?.name??``}`,source:i?.source,defaultSelected:i?.defaultSelected,localeScope:U,sourceLocale:V||(i?`en-US`:``)})})]})}return z.jsxs(le,{width:`narrow`,children:[z.jsx(l,{help:`voice-and-terms`,title:a(`coCE5BUtRQJ`,`Terms`),actions:z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(_,{variant:`outline`,size:`sm`,onClick:Q,children:b(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":z.jsx(de,{size:12})})}),z.jsx(_,{size:`sm`,onClick:()=>w(!0),children:b(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":z.jsx(ee,{size:12})})})]})}),e&&!B&&!J&&z.jsx(s,{className:`mb-4`,icon:z.jsx(C,{size:20}),title:a(`QOpTmVCqaq`,`This project has no terms store`),description:a(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),z.jsx(rt,{stores:q,loading:J,icon:z.jsx(C,{size:16}),onOpen:e=>void X(e.path,e.name),"aria-label":a(`3Lj9t9jY0nX`,`Terms stores`)}),!J&&q.length===0&&!e&&z.jsx(s,{icon:z.jsx(C,{size:24,className:`text-muted-foreground/50`}),title:a(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:z.jsxs(`div`,{className:`flex justify-center gap-2`,children:[z.jsx(_,{size:`sm`,onClick:()=>w(!0),children:a(`PIoi8HM9GA`,`New Terms`)}),z.jsx(_,{variant:`outline`,size:`sm`,onClick:Q,children:a(`3PSoSOBv2zZ`,`Open File...`)})]})}),z.jsx(p,{open:ue,onOpenChange:w,children:z.jsxs(d,{showCloseButton:!1,children:[z.jsx(v,{children:z.jsx(u,{children:a(`fn66YuKyxoP`,`New terms store`)})}),z.jsxs(`div`,{children:[z.jsx(ae,{className:`mb-1 block text-xs text-muted-foreground`,children:a(`7FAPLVXTDKm`,`Name`)}),z.jsx(te,{type:`text`,value:T,onChange:e=>O(e.target.value),onKeyDown:e=>{e.key===`Enter`&&$()},placeholder:a(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(_,{size:`sm`,onClick:()=>void $(),disabled:!T.trim(),children:a(`2zTxJ1rRgyD`,`Create`)}),z.jsx(_,{variant:`outline`,size:`sm`,onClick:()=>w(!1),children:a(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),z.jsx(p,{open:!!k,onOpenChange:e=>{e||(A(null),M(``))},children:z.jsxs(d,{showCloseButton:!1,children:[z.jsx(v,{children:z.jsx(u,{className:`flex items-center gap-2`,children:b(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":z.jsx(ce,{size:18,className:`text-destructive`})})})}),z.jsxs(`div`,{children:[z.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:b(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":z.jsx(`strong`,{children:j})},{corruptName:j})}),z.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:b(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":z.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(_,{size:`sm`,onClick:()=>void Z(),disabled:N,children:N?a(`cV7ZoogVB5q`,`Recovering…`):a(`bpQ81TufZDr`,`Create fresh terms`)}),z.jsx(_,{variant:`outline`,size:`sm`,onClick:()=>{A(null),M(``)},children:a(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var R,z;function B(){return(B=e((()=>{n(),R=r(),S(),m(),ue(),i(),w(),c(),f(),g(),T(),F(),O(),h(),k(),M(),I(),z=o()})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{B(),j(),V=o(),H={title:`Pages/TermsPage`,component:L,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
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