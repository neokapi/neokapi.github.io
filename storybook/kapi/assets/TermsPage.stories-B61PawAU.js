import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$a as t,Ja as n,Jl as r,Kc as ee,Ld as i,Tc as a,Xa as o,Xl as s,Yl as c,ad as l,eo as u,gn as te,go as ne,hc as d,i as re,id as ie,mc as ae,qc as f,r as p,rd as m,s as h,ss as oe,ta as se,un as g,wc as ce,yn as _,zo as v}from"./iframe-C4bCliJN.js";import{n as y,t as b}from"./useQuery-Dypj8vHn.js";import{n as x,t as S}from"./book-open-Ds9XRH4b.js";import{n as C,t as le}from"./folder-open-Bx8pyyBm.js";import{r as w,t as T}from"./useApi-CZbBYVIT.js";import{n as E,t as D}from"./queryKeys-DGZwD9bA.js";import{n as ue,t as O}from"./ActiveFilterContext-CwT3WunF.js";import{a as de,i as k,n as A,o as j,r as M,t as N}from"./concepts-Dd4Ee_W-.js";import{n as P,t as et}from"./StoreList-BAO7fKX7.js";function F({tabID:e,resources:i,forceLoading:a=!1,store:s}={}){let l=ie(),[d,f]=I.useState(null),[p,m]=I.useState(``),[h,b]=I.useState(``),[x,C]=I.useState(!1),[w,D]=I.useState(``),[O,k]=I.useState(null),[A,j]=I.useState(``),[M,N]=I.useState(!1),{showError:P}=re(),{active:F}=ue(),R=y({queryKey:E.projectHandles(e??``),queryFn:()=>T.getProjectHandles(e),enabled:!!e}),z=y({queryKey:E.project(e??``),queryFn:()=>T.getProject(e),enabled:!!e}),B=e?R.data?.termsHandle??null:null,V=z.data?.defaults?.source_language??``,H=B||d,U=F?.languages?.length?[V,...F.languages].filter(Boolean):void 0,W=y({queryKey:E.termsStats(H??``),queryFn:()=>T.getTermsStats(H),enabled:!!H}),G=H?W.data??null:null,K=y({queryKey:E.namedTerms(),queryFn:()=>T.listNamedTerms(),enabled:!i&&!a&&!B&&!s}),q=i??K.data??[],J=a||!i&&!B&&K.isLoading;I.useEffect(()=>{K.error&&P(`Failed to load terms`,K.error)},[K.error,P]);let Y=I.useCallback(()=>{l.invalidateQueries({queryKey:E.namedTerms()})},[l]),X=I.useCallback(async(e,t)=>{try{let n=await T.openTerms(e);n&&(f(n),m(t),b(e))}catch{k(e),j(t)}},[]),Z=I.useCallback(async()=>{if(O){N(!0);try{await T.recoverResource(O);let e=await T.createTerms(O);e&&(f(e),m(A),b(O)),k(null),j(``)}catch(e){P(`Recovery failed`,e)}finally{N(!1)}}},[O,A,P]),Q=I.useCallback(async()=>{try{let e=await T.openTermsDialog();e&&(f(e),m(`Terms`),b(``))}catch(e){P(`Failed to open terms`,e)}},[P]),$=I.useCallback(async()=>{if(w.trim())try{let e=await T.createNamedTerms(w.trim());e&&(f(e),m(w.trim()),b(``),C(!1),D(``))}catch(e){P(`Failed to create terms`,e)}},[w,P]),tt=I.useCallback(()=>{d&&(T.closeTerms(d),f(null),m(``),b(``),Y())},[d,Y]);if(H||s){let e=!!B||!!s,t=s?.count??G?.count;return L.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[L.jsx(_,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:s?.name??(e?`Terms`:p),subtitle:t===void 0?h||void 0:r(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:L.jsx(se,{content:`Close terms`,children:L.jsx(v,{variant:`ghost`,size:`icon-xs`,onClick:tt,"aria-label":r(`2OV3ppEFEGU`,`Close terms`),children:L.jsx(ae,{size:16})})})}),L.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:L.jsx(de,{handle:H??`story:${s?.name??``}`,source:s?.source,defaultSelected:s?.defaultSelected,localeScope:U,sourceLocale:V||(s?`en-US`:``)})})]})}return L.jsxs(te,{width:`narrow`,children:[L.jsx(_,{help:`voice-and-terms`,title:r(`coCE5BUtRQJ`,`Terms`),actions:L.jsxs(`div`,{className:`flex gap-2`,children:[L.jsx(v,{variant:`outline`,size:`sm`,onClick:Q,children:c(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":L.jsx(le,{size:12})})}),L.jsx(v,{size:`sm`,onClick:()=>C(!0),children:c(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":L.jsx(ee,{size:12})})})]})}),e&&!B&&!J&&L.jsx(g,{className:`mb-4`,icon:L.jsx(S,{size:20}),title:r(`QOpTmVCqaq`,`This project has no terms store`),description:r(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),L.jsx(et,{stores:q,loading:J,icon:L.jsx(S,{size:16}),onOpen:e=>void X(e.path,e.name),"aria-label":r(`3Lj9t9jY0nX`,`Terms stores`)}),!J&&q.length===0&&!e&&L.jsx(g,{icon:L.jsx(S,{size:24,className:`text-muted-foreground/50`}),title:r(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:L.jsxs(`div`,{className:`flex justify-center gap-2`,children:[L.jsx(v,{size:`sm`,onClick:()=>C(!0),children:r(`PIoi8HM9GA`,`New Terms`)}),L.jsx(v,{variant:`outline`,size:`sm`,onClick:Q,children:r(`3PSoSOBv2zZ`,`Open File...`)})]})}),L.jsx(n,{open:x,onOpenChange:C,children:L.jsxs(o,{showCloseButton:!1,children:[L.jsx(t,{children:L.jsx(u,{children:r(`fn66YuKyxoP`,`New terms store`)})}),L.jsxs(`div`,{children:[L.jsx(oe,{className:`mb-1 block text-xs text-muted-foreground`,children:r(`7FAPLVXTDKm`,`Name`)}),L.jsx(ne,{type:`text`,value:w,onChange:e=>D(e.target.value),onKeyDown:e=>{e.key===`Enter`&&$()},placeholder:r(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),L.jsxs(`div`,{className:`flex gap-2`,children:[L.jsx(v,{size:`sm`,onClick:()=>void $(),disabled:!w.trim(),children:r(`2zTxJ1rRgyD`,`Create`)}),L.jsx(v,{variant:`outline`,size:`sm`,onClick:()=>C(!1),children:r(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),L.jsx(n,{open:!!O,onOpenChange:e=>{e||(k(null),j(``))},children:L.jsxs(o,{showCloseButton:!1,children:[L.jsx(t,{children:L.jsx(u,{className:`flex items-center gap-2`,children:c(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":L.jsx(ce,{size:18,className:`text-destructive`})})})}),L.jsxs(`div`,{children:[L.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:c(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":L.jsx(`strong`,{children:A})},{corruptName:A})}),L.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:c(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":L.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),L.jsxs(`div`,{className:`flex gap-2`,children:[L.jsx(v,{size:`sm`,onClick:()=>void Z(),disabled:M,children:M?r(`cV7ZoogVB5q`,`Recovering…`):r(`bpQ81TufZDr`,`Create fresh terms`)}),L.jsx(v,{variant:`outline`,size:`sm`,onClick:()=>{k(null),j(``)},children:r(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var I,L;function R(){return(R=e((()=>{s(),I=i(),b(),m(),x(),f(),C(),d(),a(),h(),w(),D(),p(),O(),j(),P(),L=l()})))()}var z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{R(),A(),z=l(),B={title:`Pages/TermsPage`,component:F,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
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