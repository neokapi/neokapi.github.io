import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Hc as t,Jo as n,Mc as r,Sd as i,To as ee,Vc as te,_s as ne,ao as a,bd as o,co as s,du as c,ef as l,fn as re,fu as u,hn as d,i as ie,jc as ae,ll as oe,lo as f,on as p,pu as m,r as h,ro as g,s as _,ua as se,ul as v,xd as ce}from"./iframe-BXZsawZb.js";import{n as y,t as b}from"./useQuery-9u-i9461.js";import{n as x,t as S}from"./book-open-Cf3qMjUD.js";import{n as C,t as le}from"./folder-open-DDpu4anL.js";import{r as w,t as T}from"./useApi-D_YJJMnV.js";import{n as E,t as D}from"./queryKeys-BL9JJSQL.js";import{n as ue,t as O}from"./ActiveFilterContext-Bxq4C-Ce.js";import{a as de,i as k,n as A,o as j,r as M,t as N}from"./concepts-11gm3Lqm.js";import{n as P,t as F}from"./useProjectHandles-BZh4fbJq.js";import{n as I,t as et}from"./StoreList-BFPYeS9q.js";function L({tabID:e,resources:t,forceLoading:r=!1,store:i}={}){let o=ce(),[l,m]=R.useState(null),[h,_]=R.useState(``),[v,b]=R.useState(``),[x,C]=R.useState(!1),[w,D]=R.useState(``),[O,k]=R.useState(null),[A,j]=R.useState(``),[M,N]=R.useState(!1),{showError:F}=ie(),{active:I}=ue(),L=P(e).termsHandle??null,B=y({queryKey:E.project(e??``),queryFn:()=>T.getProject(e),enabled:!!e}).data?.defaults?.source_language??``,V=L||l,H=I?.languages?.length?[B,...I.languages].filter(Boolean):void 0,U=y({queryKey:E.termsStats(V??``),queryFn:()=>T.getTermsStats(V),enabled:!!V}),W=V?U.data??null:null,G=y({queryKey:E.namedTerms(),queryFn:()=>T.listNamedTerms(),enabled:!t&&!r&&!L&&!i}),K=t??G.data??[],q=r||!t&&!L&&G.isLoading;R.useEffect(()=>{G.error&&F(`Failed to load terms`,G.error)},[G.error,F]);let J=R.useCallback(()=>{o.invalidateQueries({queryKey:E.namedTerms()})},[o]),Y=R.useCallback(async(e,t)=>{try{let n=await T.openTerms(e);n&&(m(n),_(t),b(e))}catch{k(e),j(t)}},[]),X=R.useCallback(async()=>{if(O){N(!0);try{await T.recoverResource(O);let e=await T.createTerms(O);e&&(m(e),_(A),b(O)),k(null),j(``)}catch(e){F(`Recovery failed`,e)}finally{N(!1)}}},[O,A,F]),Z=R.useCallback(async()=>{try{let e=await T.openTermsDialog();e&&(m(e),_(`Terms`),b(``))}catch(e){F(`Failed to open terms`,e)}},[F]),Q=R.useCallback(async()=>{if(w.trim())try{let e=await T.createNamedTerms(w.trim());e&&(m(e),_(w.trim()),b(``),C(!1),D(``))}catch(e){F(`Failed to create terms`,e)}},[w,F]),$=R.useCallback(()=>{l&&(T.closeTerms(l),m(null),_(``),b(``),J())},[l,J]);if(V||i){let e=!!L||!!i,t=i?.count??W?.count;return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(d,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:i?.name??(e?`Terms`:h),subtitle:t===void 0?v||void 0:c(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:z.jsx(se,{content:`Close terms`,children:z.jsx(n,{variant:`ghost`,size:`icon-xs`,onClick:$,"aria-label":c(`2OV3ppEFEGU`,`Close terms`),children:z.jsx(ae,{size:16})})})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(de,{handle:V??`story:${i?.name??``}`,source:i?.source,defaultSelected:i?.defaultSelected,localeScope:H,sourceLocale:B||(i?`en-US`:``)})})]})}return z.jsxs(re,{width:`narrow`,children:[z.jsx(d,{help:`voice-and-terms`,title:c(`coCE5BUtRQJ`,`Terms`),actions:z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(n,{variant:`outline`,size:`sm`,onClick:Z,children:u(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":z.jsx(le,{size:12})})}),z.jsx(n,{size:`sm`,onClick:()=>C(!0),children:u(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":z.jsx(oe,{size:12})})})]})}),e&&!L&&!q&&z.jsx(p,{className:`mb-4`,icon:z.jsx(S,{size:20}),title:c(`QOpTmVCqaq`,`This project has no terms store`),description:c(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),z.jsx(et,{stores:K,loading:q,icon:z.jsx(S,{size:16}),onOpen:e=>void Y(e.path,e.name),"aria-label":c(`3Lj9t9jY0nX`,`Terms stores`)}),!q&&K.length===0&&!e&&z.jsx(p,{icon:z.jsx(S,{size:24,className:`text-muted-foreground/50`}),title:c(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:z.jsxs(`div`,{className:`flex justify-center gap-2`,children:[z.jsx(n,{size:`sm`,onClick:()=>C(!0),children:c(`PIoi8HM9GA`,`New Terms`)}),z.jsx(n,{variant:`outline`,size:`sm`,onClick:Z,children:c(`3PSoSOBv2zZ`,`Open File...`)})]})}),z.jsx(g,{open:x,onOpenChange:C,children:z.jsxs(a,{showCloseButton:!1,children:[z.jsx(s,{children:z.jsx(f,{children:c(`fn66YuKyxoP`,`New terms store`)})}),z.jsxs(`div`,{children:[z.jsx(ne,{className:`mb-1 block text-xs text-muted-foreground`,children:c(`7FAPLVXTDKm`,`Name`)}),z.jsx(ee,{type:`text`,value:w,onChange:e=>D(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Q()},placeholder:c(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(n,{size:`sm`,onClick:()=>void Q(),disabled:!w.trim(),children:c(`2zTxJ1rRgyD`,`Create`)}),z.jsx(n,{variant:`outline`,size:`sm`,onClick:()=>C(!1),children:c(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),z.jsx(g,{open:!!O,onOpenChange:e=>{e||(k(null),j(``))},children:z.jsxs(a,{showCloseButton:!1,children:[z.jsx(s,{children:z.jsx(f,{className:`flex items-center gap-2`,children:u(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":z.jsx(te,{size:18,className:`text-destructive`})})})}),z.jsxs(`div`,{children:[z.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:u(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":z.jsx(`strong`,{children:A})},{corruptName:A})}),z.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:u(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":z.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(n,{size:`sm`,onClick:()=>void X(),disabled:M,children:M?c(`cV7ZoogVB5q`,`Recovering…`):c(`bpQ81TufZDr`,`Create fresh terms`)}),z.jsx(n,{variant:`outline`,size:`sm`,onClick:()=>{k(null),j(``)},children:c(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var R,z;function B(){return(B=e((()=>{m(),R=l(),b(),o(),x(),v(),C(),r(),t(),_(),w(),F(),D(),h(),O(),j(),I(),z=i()})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{B(),A(),V=i(),H={title:`Pages/TermsPage`,component:L,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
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