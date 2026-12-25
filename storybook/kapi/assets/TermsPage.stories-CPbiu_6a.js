import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Eo as t,Hc as n,Mc as r,Sd as i,Vc as ee,Yo as a,_s as te,bd as o,da as ne,du as s,ef as c,fu as l,gn as u,i as re,io as d,jc as ie,ll as ae,lo as f,oo as p,pn as oe,pu as m,r as h,s as g,sn as _,ul as v,uo as y,xd as se}from"./iframe-DAbGGu4_.js";import{n as b,t as x}from"./useQuery-DFYAl3F8.js";import{n as S,t as C}from"./book-open-CObh95xm.js";import{n as w,t as ce}from"./folder-open-mOwcgW4_.js";import{r as T,t as E}from"./useApi-BjWp5wO-.js";import{n as D,t as O}from"./queryKeys-CYE-6Rxq.js";import{n as le,t as k}from"./ActiveFilterContext-B8ioCTsL.js";import{a as ue,i as A,n as j,o as M,r as N,t as P}from"./concepts-BCyg8qjd.js";import{n as de,t as F}from"./useProjectHandles-DraENnli.js";import{n as I,t as et}from"./StoreList-BruQ7tJW.js";function L({tabID:e,resources:n,forceLoading:r=!1,store:i}={}){let o=se(),[c,m]=R.useState(null),[h,g]=R.useState(``),[v,x]=R.useState(``),[S,w]=R.useState(!1),[T,O]=R.useState(``),[k,A]=R.useState(null),[j,M]=R.useState(``),[N,P]=R.useState(!1),{showError:F}=re(),{active:I}=le(),L=de(e).termsHandle??null,B=b({queryKey:D.project(e??``),queryFn:()=>E.getProject(e),enabled:!!e}).data?.defaults?.source_language??``,V=L||c,H=I?.languages?.length?[B,...I.languages].filter(Boolean):void 0,U=b({queryKey:D.termsStats(V??``),queryFn:()=>E.getTermsStats(V),enabled:!!V}),W=V?U.data??null:null,G=b({queryKey:D.namedTerms(),queryFn:()=>E.listNamedTerms(),enabled:!n&&!r&&!L&&!i}),K=n??G.data??[],q=r||!n&&!L&&G.isLoading;R.useEffect(()=>{G.error&&F(`Failed to load terms`,G.error)},[G.error,F]);let J=R.useCallback(()=>{o.invalidateQueries({queryKey:D.namedTerms()})},[o]),Y=R.useCallback(async(e,t)=>{try{let n=await E.openTerms(e);n&&(m(n),g(t),x(e))}catch{A(e),M(t)}},[]),X=R.useCallback(async()=>{if(k){P(!0);try{await E.recoverResource(k);let e=await E.createTerms(k);e&&(m(e),g(j),x(k)),A(null),M(``)}catch(e){F(`Recovery failed`,e)}finally{P(!1)}}},[k,j,F]),Z=R.useCallback(async()=>{try{let e=await E.openTermsDialog();e&&(m(e),g(`Terms`),x(``))}catch(e){F(`Failed to open terms`,e)}},[F]),Q=R.useCallback(async()=>{if(T.trim())try{let e=await E.createNamedTerms(T.trim());e&&(m(e),g(T.trim()),x(``),w(!1),O(``))}catch(e){F(`Failed to create terms`,e)}},[T,F]),$=R.useCallback(()=>{c&&(E.closeTerms(c),m(null),g(``),x(``),J())},[c,J]);if(V||i){let e=!!L||!!i,t=i?.count??W?.count;return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(u,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:i?.name??(e?`Terms`:h),subtitle:t===void 0?v||void 0:s(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:z.jsx(ne,{content:`Close terms`,children:z.jsx(a,{variant:`ghost`,size:`icon-xs`,onClick:$,"aria-label":s(`2OV3ppEFEGU`,`Close terms`),children:z.jsx(ie,{size:16})})})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(ue,{handle:V??`story:${i?.name??``}`,source:i?.source,defaultSelected:i?.defaultSelected,localeScope:H,sourceLocale:B||(i?`en-US`:``)})})]})}return z.jsxs(oe,{width:`narrow`,children:[z.jsx(u,{help:`voice-and-terms`,title:s(`coCE5BUtRQJ`,`Terms`),actions:z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(a,{variant:`outline`,size:`sm`,onClick:Z,children:l(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":z.jsx(ce,{size:12})})}),z.jsx(a,{size:`sm`,onClick:()=>w(!0),children:l(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":z.jsx(ae,{size:12})})})]})}),e&&!L&&!q&&z.jsx(_,{className:`mb-4`,icon:z.jsx(C,{size:20}),title:s(`QOpTmVCqaq`,`This project has no terms store`),description:s(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),z.jsx(et,{stores:K,loading:q,icon:z.jsx(C,{size:16}),onOpen:e=>void Y(e.path,e.name),"aria-label":s(`3Lj9t9jY0nX`,`Terms stores`)}),!q&&K.length===0&&!e&&z.jsx(_,{icon:z.jsx(C,{size:24,className:`text-muted-foreground/50`}),title:s(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:z.jsxs(`div`,{className:`flex justify-center gap-2`,children:[z.jsx(a,{size:`sm`,onClick:()=>w(!0),children:s(`PIoi8HM9GA`,`New Terms`)}),z.jsx(a,{variant:`outline`,size:`sm`,onClick:Z,children:s(`3PSoSOBv2zZ`,`Open File...`)})]})}),z.jsx(d,{open:S,onOpenChange:w,children:z.jsxs(p,{showCloseButton:!1,children:[z.jsx(f,{children:z.jsx(y,{children:s(`fn66YuKyxoP`,`New terms store`)})}),z.jsxs(`div`,{children:[z.jsx(te,{className:`mb-1 block text-xs text-muted-foreground`,children:s(`7FAPLVXTDKm`,`Name`)}),z.jsx(t,{type:`text`,value:T,onChange:e=>O(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Q()},placeholder:s(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(a,{size:`sm`,onClick:()=>void Q(),disabled:!T.trim(),children:s(`2zTxJ1rRgyD`,`Create`)}),z.jsx(a,{variant:`outline`,size:`sm`,onClick:()=>w(!1),children:s(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),z.jsx(d,{open:!!k,onOpenChange:e=>{e||(A(null),M(``))},children:z.jsxs(p,{showCloseButton:!1,children:[z.jsx(f,{children:z.jsx(y,{className:`flex items-center gap-2`,children:l(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":z.jsx(ee,{size:18,className:`text-destructive`})})})}),z.jsxs(`div`,{children:[z.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:l(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":z.jsx(`strong`,{children:j})},{corruptName:j})}),z.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:l(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":z.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(a,{size:`sm`,onClick:()=>void X(),disabled:N,children:N?s(`cV7ZoogVB5q`,`Recovering…`):s(`bpQ81TufZDr`,`Create fresh terms`)}),z.jsx(a,{variant:`outline`,size:`sm`,onClick:()=>{A(null),M(``)},children:s(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var R,z;function B(){return(B=e((()=>{m(),R=c(),x(),o(),S(),v(),w(),r(),n(),g(),T(),F(),O(),h(),k(),M(),I(),z=i()})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{B(),j(),V=i(),H={title:`Pages/TermsPage`,component:L,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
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