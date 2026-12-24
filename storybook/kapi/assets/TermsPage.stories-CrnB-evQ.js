import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$c as t,Co as n,Ko as r,Mc as i,Sc as a,Wd as o,ca as ee,dd as te,el as s,fd as c,gn as ne,i as re,jc as ie,ms as ae,nu as l,oo as u,r as d,ro as f,ru as p,s as m,so as h,to as g,tu as _,ud as v,un as y,xc as oe,yn as b}from"./iframe-oek9168f.js";import{n as x,t as S}from"./useQuery-CSvZhY5D.js";import{n as C,t as w}from"./book-open-dB1AU0Gi.js";import{n as T,t as se}from"./folder-open-BCBxAVuN.js";import{r as E,t as D}from"./useApi-Bkrykvk2.js";import{n as O,t as k}from"./queryKeys-CYE-6Rxq.js";import{n as ce,t as A}from"./ActiveFilterContext-BoJojNMa.js";import{a as le,i as j,n as M,o as N,r as P,t as F}from"./concepts-DirI6clJ.js";import{n as I,t as ue}from"./StoreList-1sncYRZy.js";function L({tabID:e,resources:i,forceLoading:a=!1,store:o}={}){let s=te(),[c,d]=R.useState(null),[p,m]=R.useState(``),[v,S]=R.useState(``),[C,T]=R.useState(!1),[E,k]=R.useState(``),[A,j]=R.useState(null),[M,N]=R.useState(``),[P,F]=R.useState(!1),{showError:I}=re(),{active:L}=ce(),B=x({queryKey:O.projectHandles(e??``),queryFn:()=>D.getProjectHandles(e),enabled:!!e}),V=x({queryKey:O.project(e??``),queryFn:()=>D.getProject(e),enabled:!!e}),H=e?B.data?.termsHandle??null:null,U=V.data?.defaults?.source_language??``,W=H||c,G=L?.languages?.length?[U,...L.languages].filter(Boolean):void 0,K=x({queryKey:O.termsStats(W??``),queryFn:()=>D.getTermsStats(W),enabled:!!W}),q=W?K.data??null:null,J=x({queryKey:O.namedTerms(),queryFn:()=>D.listNamedTerms(),enabled:!i&&!a&&!H&&!o}),Y=i??J.data??[],X=a||!i&&!H&&J.isLoading;R.useEffect(()=>{J.error&&I(`Failed to load terms`,J.error)},[J.error,I]);let Z=R.useCallback(()=>{s.invalidateQueries({queryKey:O.namedTerms()})},[s]),Q=R.useCallback(async(e,t)=>{try{let n=await D.openTerms(e);n&&(d(n),m(t),S(e))}catch{j(e),N(t)}},[]),$=R.useCallback(async()=>{if(A){F(!0);try{await D.recoverResource(A);let e=await D.createTerms(A);e&&(d(e),m(M),S(A)),j(null),N(``)}catch(e){I(`Recovery failed`,e)}finally{F(!1)}}},[A,M,I]),de=R.useCallback(async()=>{try{let e=await D.openTermsDialog();e&&(d(e),m(`Terms`),S(``))}catch(e){I(`Failed to open terms`,e)}},[I]),et=R.useCallback(async()=>{if(E.trim())try{let e=await D.createNamedTerms(E.trim());e&&(d(e),m(E.trim()),S(``),T(!1),k(``))}catch(e){I(`Failed to create terms`,e)}},[E,I]),tt=R.useCallback(()=>{c&&(D.closeTerms(c),d(null),m(``),S(``),Z())},[c,Z]);if(W||o){let e=!!H||!!o,t=o?.count??q?.count;return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(b,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:o?.name??(e?`Terms`:p),subtitle:t===void 0?v||void 0:_(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:z.jsx(ee,{content:`Close terms`,children:z.jsx(r,{variant:`ghost`,size:`icon-xs`,onClick:tt,"aria-label":_(`2OV3ppEFEGU`,`Close terms`),children:z.jsx(oe,{size:16})})})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(le,{handle:W??`story:${o?.name??``}`,source:o?.source,defaultSelected:o?.defaultSelected,localeScope:G,sourceLocale:U||(o?`en-US`:``)})})]})}return z.jsxs(ne,{width:`narrow`,children:[z.jsx(b,{help:`voice-and-terms`,title:_(`coCE5BUtRQJ`,`Terms`),actions:z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(r,{variant:`outline`,size:`sm`,onClick:de,children:l(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":z.jsx(se,{size:12})})}),z.jsx(r,{size:`sm`,onClick:()=>T(!0),children:l(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":z.jsx(t,{size:12})})})]})}),e&&!H&&!X&&z.jsx(y,{className:`mb-4`,icon:z.jsx(w,{size:20}),title:_(`QOpTmVCqaq`,`This project has no terms store`),description:_(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),z.jsx(ue,{stores:Y,loading:X,icon:z.jsx(w,{size:16}),onOpen:e=>void Q(e.path,e.name),"aria-label":_(`3Lj9t9jY0nX`,`Terms stores`)}),!X&&Y.length===0&&!e&&z.jsx(y,{icon:z.jsx(w,{size:24,className:`text-muted-foreground/50`}),title:_(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:z.jsxs(`div`,{className:`flex justify-center gap-2`,children:[z.jsx(r,{size:`sm`,onClick:()=>T(!0),children:_(`PIoi8HM9GA`,`New Terms`)}),z.jsx(r,{variant:`outline`,size:`sm`,onClick:de,children:_(`3PSoSOBv2zZ`,`Open File...`)})]})}),z.jsx(g,{open:C,onOpenChange:T,children:z.jsxs(f,{showCloseButton:!1,children:[z.jsx(u,{children:z.jsx(h,{children:_(`fn66YuKyxoP`,`New terms store`)})}),z.jsxs(`div`,{children:[z.jsx(ae,{className:`mb-1 block text-xs text-muted-foreground`,children:_(`7FAPLVXTDKm`,`Name`)}),z.jsx(n,{type:`text`,value:E,onChange:e=>k(e.target.value),onKeyDown:e=>{e.key===`Enter`&&et()},placeholder:_(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(r,{size:`sm`,onClick:()=>void et(),disabled:!E.trim(),children:_(`2zTxJ1rRgyD`,`Create`)}),z.jsx(r,{variant:`outline`,size:`sm`,onClick:()=>T(!1),children:_(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),z.jsx(g,{open:!!A,onOpenChange:e=>{e||(j(null),N(``))},children:z.jsxs(f,{showCloseButton:!1,children:[z.jsx(u,{children:z.jsx(h,{className:`flex items-center gap-2`,children:l(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":z.jsx(ie,{size:18,className:`text-destructive`})})})}),z.jsxs(`div`,{children:[z.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:l(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":z.jsx(`strong`,{children:M})},{corruptName:M})}),z.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:l(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":z.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(r,{size:`sm`,onClick:()=>void $(),disabled:P,children:P?_(`cV7ZoogVB5q`,`Recovering…`):_(`bpQ81TufZDr`,`Create fresh terms`)}),z.jsx(r,{variant:`outline`,size:`sm`,onClick:()=>{j(null),N(``)},children:_(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var R,z;function B(){return(B=e((()=>{p(),R=o(),S(),v(),C(),s(),T(),a(),i(),m(),E(),k(),d(),A(),N(),I(),z=c()})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{B(),M(),V=c(),H={title:`Pages/TermsPage`,component:L,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
the top of the list. With no store open, the named stores are listed one row
each.`}},layout:`fullscreen`},decorators:[e=>V.jsx(`div`,{className:`h-screen bg-background`,children:V.jsx(e,{})})]},U={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:j(),count:F.length}})},W={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:j(),count:F.length,defaultSelected:`c1`}})},G={...W,globals:{theme:`dark`}},K={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:j(P(1e3)),count:1e3,defaultSelected:`m0`}})},q={render:()=>V.jsx(L,{store:{name:`Project Terms`,source:j([]),count:0}})},J={render:()=>V.jsx(L,{resources:[{name:`my-terms`,path:`/stores/terms/my-terms.db`,size:262144,modified:`2026-10-14T10:00:00Z`},{name:`voice-terms`,path:`/stores/terms/voice-terms.db`,size:131072,modified:`2026-10-12T10:00:00Z`}]})},Y={...J,globals:{theme:`dark`}},X={render:()=>V.jsx(L,{resources:[]})},Z={render:()=>V.jsx(L,{resources:[],forceLoading:!0})},Q=[`OpenStore`,`ConceptSelected`,`ConceptSelectedDark`,`ManyConcepts`,`EmptyStore`,`WithResources`,`WithResourcesDark`,`Empty`,`Loading`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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