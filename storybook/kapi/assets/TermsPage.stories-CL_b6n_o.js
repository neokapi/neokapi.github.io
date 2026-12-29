import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Cf as t,Ea as n,Fu as r,Gd as i,Iu as a,Ls as ee,Ml as te,Mo as ne,Nl as o,Pn as re,Pu as s,Rn as ie,Ud as c,Wd as ae,Zn as l,an as u,dl as d,el as oe,fo as f,go as p,ho as m,i as se,ms as h,nn as ce,r as g,s as _,tl as v,ul as le,uo as y,zn as b}from"./iframe-2bm1FiUv.js";import{n as x,t as S}from"./useQuery-CGEY7rRd.js";import{n as ue,t as C}from"./book-open-DkKkkzRf.js";import{n as w,t as de}from"./folder-open-DIbnsEVu.js";import{r as T,t as E}from"./useApi-Vo2gD5kF.js";import{n as D,t as O}from"./queryKeys-CU139nhg.js";import{n as et,t as k}from"./ActiveFilterContext-DdV2JQat.js";import{a as tt,i as A,n as j,o as M,r as N,t as P}from"./concepts-CJOC6kQd.js";import{n as nt,t as F}from"./useProjectHandles-Cia9i3nS.js";import{n as I,t as rt}from"./StoreList-DEt9nT2c.js";function L({tabID:e,resources:t,forceLoading:i=!1,store:a}={}){let o=ae(),[c,d]=R.useState(null),[g,_]=R.useState(``),[v,S]=R.useState(``),[ue,w]=R.useState(!1),[T,O]=R.useState(``),[k,A]=R.useState(null),[j,M]=R.useState(``),[N,P]=R.useState(!1),{showError:F}=se(),{active:I}=et(),L=nt(e),B=L.termsHandle??null,V=x({queryKey:D.project(e??``),queryFn:()=>E.getProject(e),enabled:!!e}).data?.defaults?.source_language??``,H=B||c,U=I?.languages?.length?[V,...I.languages].filter(Boolean):void 0,W=x({queryKey:D.termsStats(H??``),queryFn:()=>E.getTermsStats(H),enabled:!!H}),G=H?W.data??null:null,K=x({queryKey:D.namedTerms(),queryFn:()=>E.listNamedTerms(),enabled:!t&&!i&&!B&&!a}),q=t??K.data??[],J=i||!t&&!B&&K.isLoading;R.useEffect(()=>{K.error&&F(`Failed to load terms`,K.error)},[K.error,F]);let Y=R.useCallback(()=>{o.invalidateQueries({queryKey:D.namedTerms()})},[o]),X=R.useCallback(async(e,t)=>{try{let n=await E.openTerms(e);n&&(d(n),_(t),S(e))}catch{A(e),M(t)}},[]),Z=R.useCallback(async()=>{if(k){P(!0);try{await E.recoverResource(k);let e=await E.createTerms(k);e&&(d(e),_(j),S(k)),A(null),M(``)}catch(e){F(`Recovery failed`,e)}finally{P(!1)}}},[k,j,F]),Q=R.useCallback(async()=>{try{let e=await E.openTermsDialog();e&&(d(e),_(`Terms`),S(``))}catch(e){F(`Failed to open terms`,e)}},[F]),$=R.useCallback(async()=>{if(T.trim())try{let e=await E.createNamedTerms(T.trim());e&&(d(e),_(T.trim()),S(``),w(!1),O(``))}catch(e){F(`Failed to create terms`,e)}},[T,F]),it=R.useCallback(()=>{c&&(E.closeTerms(c),d(null),_(``),S(``),Y())},[c,Y]);if(!H&&!a&&L.loading)return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(u,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:s(`coCE5BUtRQJ`,`Terms`),subtitle:z.jsx(b,{})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(re,{above:z.jsx(ie,{filters:!1})})})]});if(H||a){let e=!!B||!!a,t=a?.count??G?.count;return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(u,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:a?.name??(e?`Terms`:g),subtitle:t===void 0?v||(W.isLoading?z.jsx(b,{}):void 0):s(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:z.jsx(n,{content:`Close terms`,children:z.jsx(h,{variant:`ghost`,size:`icon-xs`,onClick:it,"aria-label":s(`2OV3ppEFEGU`,`Close terms`),children:z.jsx(oe,{size:16})})})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(tt,{handle:H??`story:${a?.name??``}`,source:a?.source,defaultSelected:a?.defaultSelected,localeScope:U,sourceLocale:V||(a?`en-US`:``)})})]})}return z.jsxs(ce,{width:`narrow`,children:[z.jsx(u,{help:`voice-and-terms`,title:s(`coCE5BUtRQJ`,`Terms`),actions:z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(h,{variant:`outline`,size:`sm`,onClick:Q,children:r(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":z.jsx(de,{size:12})})}),z.jsx(h,{size:`sm`,onClick:()=>w(!0),children:r(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":z.jsx(te,{size:12})})})]})}),e&&!B&&!J&&z.jsx(l,{className:`mb-4`,icon:z.jsx(C,{size:20}),title:s(`QOpTmVCqaq`,`This project has no terms store`),description:s(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),z.jsx(rt,{stores:q,loading:J,icon:z.jsx(C,{size:16}),onOpen:e=>void X(e.path,e.name),"aria-label":s(`3Lj9t9jY0nX`,`Terms stores`)}),!J&&q.length===0&&!e&&z.jsx(l,{icon:z.jsx(C,{size:24,className:`text-muted-foreground/50`}),title:s(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:z.jsxs(`div`,{className:`flex justify-center gap-2`,children:[z.jsx(h,{size:`sm`,onClick:()=>w(!0),children:s(`PIoi8HM9GA`,`New Terms`)}),z.jsx(h,{variant:`outline`,size:`sm`,onClick:Q,children:s(`3PSoSOBv2zZ`,`Open File...`)})]})}),z.jsx(y,{open:ue,onOpenChange:w,children:z.jsxs(f,{showCloseButton:!1,children:[z.jsx(m,{children:z.jsx(p,{children:s(`fn66YuKyxoP`,`New terms store`)})}),z.jsxs(`div`,{children:[z.jsx(ee,{className:`mb-1 block text-xs text-muted-foreground`,children:s(`7FAPLVXTDKm`,`Name`)}),z.jsx(ne,{type:`text`,value:T,onChange:e=>O(e.target.value),onKeyDown:e=>{e.key===`Enter`&&$()},placeholder:s(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(h,{size:`sm`,onClick:()=>void $(),disabled:!T.trim(),children:s(`2zTxJ1rRgyD`,`Create`)}),z.jsx(h,{variant:`outline`,size:`sm`,onClick:()=>w(!1),children:s(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),z.jsx(y,{open:!!k,onOpenChange:e=>{e||(A(null),M(``))},children:z.jsxs(f,{showCloseButton:!1,children:[z.jsx(m,{children:z.jsx(p,{className:`flex items-center gap-2`,children:r(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":z.jsx(le,{size:18,className:`text-destructive`})})})}),z.jsxs(`div`,{children:[z.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:r(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":z.jsx(`strong`,{children:j})},{corruptName:j})}),z.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:r(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":z.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(h,{size:`sm`,onClick:()=>void Z(),disabled:N,children:N?s(`cV7ZoogVB5q`,`Recovering…`):s(`bpQ81TufZDr`,`Create fresh terms`)}),z.jsx(h,{variant:`outline`,size:`sm`,onClick:()=>{A(null),M(``)},children:s(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var R,z;function B(){return(B=e((()=>{a(),R=t(),S(),c(),ue(),o(),w(),v(),d(),_(),T(),F(),O(),g(),k(),M(),I(),z=i()})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{B(),j(),V=i(),H={title:`Pages/TermsPage`,component:L,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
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