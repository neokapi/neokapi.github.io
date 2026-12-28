import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$c as t,Al as n,Ao as ee,Fs as te,Hd as ne,In as re,Ln as r,Mn as ie,Mu as i,Nu as a,Pu as o,Qc as ae,Ud as s,Vd as c,Yn as l,cl as oe,co as se,en as ce,fs as u,i as le,jl as d,ll as f,mo as p,po as m,r as h,rn as g,s as _,uo as v,wa as ue,xf as y}from"./iframe-DrGr1IU8.js";import{n as b,t as x}from"./useQuery-D9pw9fl6.js";import{n as S,t as C}from"./book-open-DXxsJyho.js";import{n as w,t as de}from"./folder-open-CtcLozDs.js";import{r as T,t as E}from"./useApi-bMgOSv_f.js";import{n as D,t as O}from"./queryKeys-Dvfs6mo_.js";import{n as et,t as k}from"./ActiveFilterContext-d46D_wU9.js";import{a as tt,i as A,n as j,o as M,r as N,t as P}from"./concepts-DEZAvjxR.js";import{n as nt,t as F}from"./useProjectHandles-COaBlYr0.js";import{n as I,t as rt}from"./StoreList-DSqd6Ccy.js";function L({tabID:e,resources:t,forceLoading:o=!1,store:s}={}){let c=ne(),[d,f]=R.useState(null),[h,_]=R.useState(``),[y,x]=R.useState(``),[S,w]=R.useState(!1),[T,O]=R.useState(``),[k,A]=R.useState(null),[j,M]=R.useState(``),[N,P]=R.useState(!1),{showError:F}=le(),{active:I}=et(),L=nt(e),B=L.termsHandle??null,V=b({queryKey:D.project(e??``),queryFn:()=>E.getProject(e),enabled:!!e}).data?.defaults?.source_language??``,H=B||d,U=I?.languages?.length?[V,...I.languages].filter(Boolean):void 0,W=b({queryKey:D.termsStats(H??``),queryFn:()=>E.getTermsStats(H),enabled:!!H}),G=H?W.data??null:null,K=b({queryKey:D.namedTerms(),queryFn:()=>E.listNamedTerms(),enabled:!t&&!o&&!B&&!s}),q=t??K.data??[],J=o||!t&&!B&&K.isLoading;R.useEffect(()=>{K.error&&F(`Failed to load terms`,K.error)},[K.error,F]);let Y=R.useCallback(()=>{c.invalidateQueries({queryKey:D.namedTerms()})},[c]),X=R.useCallback(async(e,t)=>{try{let n=await E.openTerms(e);n&&(f(n),_(t),x(e))}catch{A(e),M(t)}},[]),Z=R.useCallback(async()=>{if(k){P(!0);try{await E.recoverResource(k);let e=await E.createTerms(k);e&&(f(e),_(j),x(k)),A(null),M(``)}catch(e){F(`Recovery failed`,e)}finally{P(!1)}}},[k,j,F]),Q=R.useCallback(async()=>{try{let e=await E.openTermsDialog();e&&(f(e),_(`Terms`),x(``))}catch(e){F(`Failed to open terms`,e)}},[F]),$=R.useCallback(async()=>{if(T.trim())try{let e=await E.createNamedTerms(T.trim());e&&(f(e),_(T.trim()),x(``),w(!1),O(``))}catch(e){F(`Failed to create terms`,e)}},[T,F]),it=R.useCallback(()=>{d&&(E.closeTerms(d),f(null),_(``),x(``),Y())},[d,Y]);if(!H&&!s&&L.loading)return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(g,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:i(`coCE5BUtRQJ`,`Terms`),subtitle:z.jsx(r,{})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(ie,{above:z.jsx(re,{filters:!1})})})]});if(H||s){let e=!!B||!!s,t=s?.count??G?.count;return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(g,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:s?.name??(e?`Terms`:h),subtitle:t===void 0?y||(W.isLoading?z.jsx(r,{}):void 0):i(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:z.jsx(ue,{content:`Close terms`,children:z.jsx(u,{variant:`ghost`,size:`icon-xs`,onClick:it,"aria-label":i(`2OV3ppEFEGU`,`Close terms`),children:z.jsx(ae,{size:16})})})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(tt,{handle:H??`story:${s?.name??``}`,source:s?.source,defaultSelected:s?.defaultSelected,localeScope:U,sourceLocale:V||(s?`en-US`:``)})})]})}return z.jsxs(ce,{width:`narrow`,children:[z.jsx(g,{help:`voice-and-terms`,title:i(`coCE5BUtRQJ`,`Terms`),actions:z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(u,{variant:`outline`,size:`sm`,onClick:Q,children:a(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":z.jsx(de,{size:12})})}),z.jsx(u,{size:`sm`,onClick:()=>w(!0),children:a(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":z.jsx(n,{size:12})})})]})}),e&&!B&&!J&&z.jsx(l,{className:`mb-4`,icon:z.jsx(C,{size:20}),title:i(`QOpTmVCqaq`,`This project has no terms store`),description:i(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),z.jsx(rt,{stores:q,loading:J,icon:z.jsx(C,{size:16}),onOpen:e=>void X(e.path,e.name),"aria-label":i(`3Lj9t9jY0nX`,`Terms stores`)}),!J&&q.length===0&&!e&&z.jsx(l,{icon:z.jsx(C,{size:24,className:`text-muted-foreground/50`}),title:i(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:z.jsxs(`div`,{className:`flex justify-center gap-2`,children:[z.jsx(u,{size:`sm`,onClick:()=>w(!0),children:i(`PIoi8HM9GA`,`New Terms`)}),z.jsx(u,{variant:`outline`,size:`sm`,onClick:Q,children:i(`3PSoSOBv2zZ`,`Open File...`)})]})}),z.jsx(se,{open:S,onOpenChange:w,children:z.jsxs(v,{showCloseButton:!1,children:[z.jsx(m,{children:z.jsx(p,{children:i(`fn66YuKyxoP`,`New terms store`)})}),z.jsxs(`div`,{children:[z.jsx(te,{className:`mb-1 block text-xs text-muted-foreground`,children:i(`7FAPLVXTDKm`,`Name`)}),z.jsx(ee,{type:`text`,value:T,onChange:e=>O(e.target.value),onKeyDown:e=>{e.key===`Enter`&&$()},placeholder:i(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(u,{size:`sm`,onClick:()=>void $(),disabled:!T.trim(),children:i(`2zTxJ1rRgyD`,`Create`)}),z.jsx(u,{variant:`outline`,size:`sm`,onClick:()=>w(!1),children:i(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),z.jsx(se,{open:!!k,onOpenChange:e=>{e||(A(null),M(``))},children:z.jsxs(v,{showCloseButton:!1,children:[z.jsx(m,{children:z.jsx(p,{className:`flex items-center gap-2`,children:a(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":z.jsx(oe,{size:18,className:`text-destructive`})})})}),z.jsxs(`div`,{children:[z.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:a(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":z.jsx(`strong`,{children:j})},{corruptName:j})}),z.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:a(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":z.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(u,{size:`sm`,onClick:()=>void Z(),disabled:N,children:N?i(`cV7ZoogVB5q`,`Recovering…`):i(`bpQ81TufZDr`,`Create fresh terms`)}),z.jsx(u,{variant:`outline`,size:`sm`,onClick:()=>{A(null),M(``)},children:i(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var R,z;function B(){return(B=e((()=>{o(),R=y(),x(),c(),S(),d(),w(),t(),f(),_(),T(),F(),O(),h(),k(),M(),I(),z=s()})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{B(),j(),V=s(),H={title:`Pages/TermsPage`,component:L,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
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