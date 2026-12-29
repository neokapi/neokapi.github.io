import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Fl as t,Gd as n,Iu as r,Kd as ee,Lu as i,Oa as te,Pl as ne,Pn as re,Po as ie,Rn as ae,Ru as a,Tf as o,Zn as s,_o as c,an as l,fl as oe,fo as u,gs as d,i as se,mo as f,nl as ce,nn as le,pl as p,qd as m,r as h,rl as g,s as _,vo as v,zn as y,zs as ue}from"./iframe-BwjFF3sS.js";import{n as b,t as x}from"./useQuery-BBUky2AT.js";import{n as S,t as C}from"./book-open-CBKC7y8N.js";import{n as w,t as de}from"./folder-open-DZqIY7PM.js";import{r as T,t as E}from"./useApi-Vo2gD5kF.js";import{n as D,t as O}from"./queryKeys-CU139nhg.js";import{n as et,t as k}from"./ActiveFilterContext-U7yy_UyY.js";import{a as tt,i as A,n as j,o as M,r as N,t as P}from"./concepts-exp9HvBo.js";import{n as nt,t as F}from"./useProjectHandles-C2xLDOto.js";import{n as I,t as rt}from"./StoreList-CUaD0NMU.js";function L({tabID:e,resources:t,forceLoading:n=!1,store:a}={}){let o=ee(),[p,m]=R.useState(null),[h,g]=R.useState(``),[_,x]=R.useState(``),[S,w]=R.useState(!1),[T,O]=R.useState(``),[k,A]=R.useState(null),[j,M]=R.useState(``),[N,P]=R.useState(!1),{showError:F}=se(),{active:I}=et(),L=nt(e),B=L.termsHandle??null,V=b({queryKey:D.project(e??``),queryFn:()=>E.getProject(e),enabled:!!e}).data?.defaults?.source_language??``,H=B||p,U=I?.languages?.length?[V,...I.languages].filter(Boolean):void 0,W=b({queryKey:D.termsStats(H??``),queryFn:()=>E.getTermsStats(H),enabled:!!H}),G=H?W.data??null:null,K=b({queryKey:D.namedTerms(),queryFn:()=>E.listNamedTerms(),enabled:!t&&!n&&!B&&!a}),q=t??K.data??[],J=n||!t&&!B&&K.isLoading;R.useEffect(()=>{K.error&&F(`Failed to load terms`,K.error)},[K.error,F]);let Y=R.useCallback(()=>{o.invalidateQueries({queryKey:D.namedTerms()})},[o]),X=R.useCallback(async(e,t)=>{try{let n=await E.openTerms(e);n&&(m(n),g(t),x(e))}catch{A(e),M(t)}},[]),Z=R.useCallback(async()=>{if(k){P(!0);try{await E.recoverResource(k);let e=await E.createTerms(k);e&&(m(e),g(j),x(k)),A(null),M(``)}catch(e){F(`Recovery failed`,e)}finally{P(!1)}}},[k,j,F]),Q=R.useCallback(async()=>{try{let e=await E.openTermsDialog();e&&(m(e),g(`Terms`),x(``))}catch(e){F(`Failed to open terms`,e)}},[F]),$=R.useCallback(async()=>{if(T.trim())try{let e=await E.createNamedTerms(T.trim());e&&(m(e),g(T.trim()),x(``),w(!1),O(``))}catch(e){F(`Failed to create terms`,e)}},[T,F]),it=R.useCallback(()=>{p&&(E.closeTerms(p),m(null),g(``),x(``),Y())},[p,Y]);if(!H&&!a&&L.loading)return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(l,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:r(`coCE5BUtRQJ`,`Terms`),subtitle:z.jsx(y,{})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(re,{above:z.jsx(ae,{filters:!1})})})]});if(H||a){let e=!!B||!!a,t=a?.count??G?.count;return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(l,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:a?.name??(e?`Terms`:h),subtitle:t===void 0?_||(W.isLoading?z.jsx(y,{}):void 0):r(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:z.jsx(te,{content:`Close terms`,children:z.jsx(d,{variant:`ghost`,size:`icon-xs`,onClick:it,"aria-label":r(`2OV3ppEFEGU`,`Close terms`),children:z.jsx(ce,{size:16})})})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(tt,{handle:H??`story:${a?.name??``}`,source:a?.source,defaultSelected:a?.defaultSelected,localeScope:U,sourceLocale:V||(a?`en-US`:``)})})]})}return z.jsxs(le,{width:`narrow`,children:[z.jsx(l,{help:`voice-and-terms`,title:r(`coCE5BUtRQJ`,`Terms`),actions:z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(d,{variant:`outline`,size:`sm`,onClick:Q,children:i(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":z.jsx(de,{size:12})})}),z.jsx(d,{size:`sm`,onClick:()=>w(!0),children:i(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":z.jsx(ne,{size:12})})})]})}),e&&!B&&!J&&z.jsx(s,{className:`mb-4`,icon:z.jsx(C,{size:20}),title:r(`QOpTmVCqaq`,`This project has no terms store`),description:r(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),z.jsx(rt,{stores:q,loading:J,icon:z.jsx(C,{size:16}),onOpen:e=>void X(e.path,e.name),"aria-label":r(`3Lj9t9jY0nX`,`Terms stores`)}),!J&&q.length===0&&!e&&z.jsx(s,{icon:z.jsx(C,{size:24,className:`text-muted-foreground/50`}),title:r(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:z.jsxs(`div`,{className:`flex justify-center gap-2`,children:[z.jsx(d,{size:`sm`,onClick:()=>w(!0),children:r(`PIoi8HM9GA`,`New Terms`)}),z.jsx(d,{variant:`outline`,size:`sm`,onClick:Q,children:r(`3PSoSOBv2zZ`,`Open File...`)})]})}),z.jsx(u,{open:S,onOpenChange:w,children:z.jsxs(f,{showCloseButton:!1,children:[z.jsx(c,{children:z.jsx(v,{children:r(`fn66YuKyxoP`,`New terms store`)})}),z.jsxs(`div`,{children:[z.jsx(ue,{className:`mb-1 block text-xs text-muted-foreground`,children:r(`7FAPLVXTDKm`,`Name`)}),z.jsx(ie,{type:`text`,value:T,onChange:e=>O(e.target.value),onKeyDown:e=>{e.key===`Enter`&&$()},placeholder:r(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(d,{size:`sm`,onClick:()=>void $(),disabled:!T.trim(),children:r(`2zTxJ1rRgyD`,`Create`)}),z.jsx(d,{variant:`outline`,size:`sm`,onClick:()=>w(!1),children:r(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),z.jsx(u,{open:!!k,onOpenChange:e=>{e||(A(null),M(``))},children:z.jsxs(f,{showCloseButton:!1,children:[z.jsx(c,{children:z.jsx(v,{className:`flex items-center gap-2`,children:i(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":z.jsx(oe,{size:18,className:`text-destructive`})})})}),z.jsxs(`div`,{children:[z.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:i(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":z.jsx(`strong`,{children:j})},{corruptName:j})}),z.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:i(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":z.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(d,{size:`sm`,onClick:()=>void Z(),disabled:N,children:N?r(`cV7ZoogVB5q`,`Recovering…`):r(`bpQ81TufZDr`,`Create fresh terms`)}),z.jsx(d,{variant:`outline`,size:`sm`,onClick:()=>{A(null),M(``)},children:r(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var R,z;function B(){return(B=e((()=>{a(),R=o(),x(),n(),S(),t(),w(),g(),p(),_(),T(),F(),O(),h(),k(),M(),I(),z=m()})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{B(),j(),V=m(),H={title:`Pages/TermsPage`,component:L,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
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