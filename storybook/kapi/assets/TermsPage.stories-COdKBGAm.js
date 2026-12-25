import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$d as t,Ac as n,Bc as ee,Jo as r,To as te,Vc as i,ao as a,bd as ne,cl as re,co as o,du as s,fu as c,gn as ie,gs as ae,i as oe,jc as l,ll as u,lo as d,r as f,ro as p,s as m,ua as se,un as h,uu as g,xd as _,yd as v,yn as y}from"./iframe-BJ0rX3oA.js";import{n as b,t as x}from"./useQuery-j_ss9FT7.js";import{n as S,t as C}from"./book-open-CP9UVaGe.js";import{n as w,t as ce}from"./folder-open-CxB3M-hs.js";import{r as T,t as E}from"./useApi-Cdhy8yPn.js";import{n as D,t as O}from"./queryKeys-CYE-6Rxq.js";import{n as le,t as k}from"./ActiveFilterContext-BOE67VkH.js";import{a as ue,i as A,n as j,o as M,r as N,t as P}from"./concepts-BnDCV2rb.js";import{n as F,t as de}from"./StoreList-rJOIzbX5.js";function I({tabID:e,resources:t,forceLoading:i=!1,store:c}={}){let l=ne(),[u,f]=L.useState(null),[m,_]=L.useState(``),[v,x]=L.useState(``),[S,w]=L.useState(!1),[T,O]=L.useState(``),[k,A]=L.useState(null),[j,M]=L.useState(``),[N,P]=L.useState(!1),{showError:F}=oe(),{active:I}=le(),z=b({queryKey:D.projectHandles(e??``),queryFn:()=>E.getProjectHandles(e),enabled:!!e}),B=b({queryKey:D.project(e??``),queryFn:()=>E.getProject(e),enabled:!!e}),V=e?z.data?.termsHandle??null:null,H=B.data?.defaults?.source_language??``,U=V||u,W=I?.languages?.length?[H,...I.languages].filter(Boolean):void 0,G=b({queryKey:D.termsStats(U??``),queryFn:()=>E.getTermsStats(U),enabled:!!U}),K=U?G.data??null:null,q=b({queryKey:D.namedTerms(),queryFn:()=>E.listNamedTerms(),enabled:!t&&!i&&!V&&!c}),J=t??q.data??[],Y=i||!t&&!V&&q.isLoading;L.useEffect(()=>{q.error&&F(`Failed to load terms`,q.error)},[q.error,F]);let X=L.useCallback(()=>{l.invalidateQueries({queryKey:D.namedTerms()})},[l]),Z=L.useCallback(async(e,t)=>{try{let n=await E.openTerms(e);n&&(f(n),_(t),x(e))}catch{A(e),M(t)}},[]),Q=L.useCallback(async()=>{if(k){P(!0);try{await E.recoverResource(k);let e=await E.createTerms(k);e&&(f(e),_(j),x(k)),A(null),M(``)}catch(e){F(`Recovery failed`,e)}finally{P(!1)}}},[k,j,F]),$=L.useCallback(async()=>{try{let e=await E.openTermsDialog();e&&(f(e),_(`Terms`),x(``))}catch(e){F(`Failed to open terms`,e)}},[F]),et=L.useCallback(async()=>{if(T.trim())try{let e=await E.createNamedTerms(T.trim());e&&(f(e),_(T.trim()),x(``),w(!1),O(``))}catch(e){F(`Failed to create terms`,e)}},[T,F]),tt=L.useCallback(()=>{u&&(E.closeTerms(u),f(null),_(``),x(``),X())},[u,X]);if(U||c){let e=!!V||!!c,t=c?.count??K?.count;return R.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[R.jsx(y,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:c?.name??(e?`Terms`:m),subtitle:t===void 0?v||void 0:g(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:R.jsx(se,{content:`Close terms`,children:R.jsx(r,{variant:`ghost`,size:`icon-xs`,onClick:tt,"aria-label":g(`2OV3ppEFEGU`,`Close terms`),children:R.jsx(n,{size:16})})})}),R.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:R.jsx(ue,{handle:U??`story:${c?.name??``}`,source:c?.source,defaultSelected:c?.defaultSelected,localeScope:W,sourceLocale:H||(c?`en-US`:``)})})]})}return R.jsxs(ie,{width:`narrow`,children:[R.jsx(y,{help:`voice-and-terms`,title:g(`coCE5BUtRQJ`,`Terms`),actions:R.jsxs(`div`,{className:`flex gap-2`,children:[R.jsx(r,{variant:`outline`,size:`sm`,onClick:$,children:s(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":R.jsx(ce,{size:12})})}),R.jsx(r,{size:`sm`,onClick:()=>w(!0),children:s(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":R.jsx(re,{size:12})})})]})}),e&&!V&&!Y&&R.jsx(h,{className:`mb-4`,icon:R.jsx(C,{size:20}),title:g(`QOpTmVCqaq`,`This project has no terms store`),description:g(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),R.jsx(de,{stores:J,loading:Y,icon:R.jsx(C,{size:16}),onOpen:e=>void Z(e.path,e.name),"aria-label":g(`3Lj9t9jY0nX`,`Terms stores`)}),!Y&&J.length===0&&!e&&R.jsx(h,{icon:R.jsx(C,{size:24,className:`text-muted-foreground/50`}),title:g(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:R.jsxs(`div`,{className:`flex justify-center gap-2`,children:[R.jsx(r,{size:`sm`,onClick:()=>w(!0),children:g(`PIoi8HM9GA`,`New Terms`)}),R.jsx(r,{variant:`outline`,size:`sm`,onClick:$,children:g(`3PSoSOBv2zZ`,`Open File...`)})]})}),R.jsx(p,{open:S,onOpenChange:w,children:R.jsxs(a,{showCloseButton:!1,children:[R.jsx(o,{children:R.jsx(d,{children:g(`fn66YuKyxoP`,`New terms store`)})}),R.jsxs(`div`,{children:[R.jsx(ae,{className:`mb-1 block text-xs text-muted-foreground`,children:g(`7FAPLVXTDKm`,`Name`)}),R.jsx(te,{type:`text`,value:T,onChange:e=>O(e.target.value),onKeyDown:e=>{e.key===`Enter`&&et()},placeholder:g(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),R.jsxs(`div`,{className:`flex gap-2`,children:[R.jsx(r,{size:`sm`,onClick:()=>void et(),disabled:!T.trim(),children:g(`2zTxJ1rRgyD`,`Create`)}),R.jsx(r,{variant:`outline`,size:`sm`,onClick:()=>w(!1),children:g(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),R.jsx(p,{open:!!k,onOpenChange:e=>{e||(A(null),M(``))},children:R.jsxs(a,{showCloseButton:!1,children:[R.jsx(o,{children:R.jsx(d,{className:`flex items-center gap-2`,children:s(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":R.jsx(ee,{size:18,className:`text-destructive`})})})}),R.jsxs(`div`,{children:[R.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:s(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":R.jsx(`strong`,{children:j})},{corruptName:j})}),R.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:s(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":R.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),R.jsxs(`div`,{className:`flex gap-2`,children:[R.jsx(r,{size:`sm`,onClick:()=>void Q(),disabled:N,children:N?g(`cV7ZoogVB5q`,`Recovering…`):g(`bpQ81TufZDr`,`Create fresh terms`)}),R.jsx(r,{variant:`outline`,size:`sm`,onClick:()=>{A(null),M(``)},children:g(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var L,R;function z(){return(z=e((()=>{c(),L=t(),x(),v(),S(),u(),w(),l(),i(),m(),T(),O(),f(),k(),M(),F(),R=_()})))()}var B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{z(),j(),B=_(),V={title:`Pages/TermsPage`,component:I,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
the top of the list. With no store open, the named stores are listed one row
each.`}},layout:`fullscreen`},decorators:[e=>B.jsx(`div`,{className:`h-screen bg-background`,children:B.jsx(e,{})})]},H={render:()=>B.jsx(I,{store:{name:`Project Terms`,source:A(),count:P.length}})},U={render:()=>B.jsx(I,{store:{name:`Project Terms`,source:A(),count:P.length,defaultSelected:`c1`}})},W={...U,globals:{theme:`dark`}},G={render:()=>B.jsx(I,{store:{name:`Project Terms`,source:A(N(1e3)),count:1e3,defaultSelected:`m0`}})},K={render:()=>B.jsx(I,{store:{name:`Project Terms`,source:A([]),count:0}})},q={render:()=>B.jsx(I,{resources:[{name:`my-terms`,path:`/stores/terms/my-terms.db`,size:262144,modified:`2026-10-14T10:00:00Z`},{name:`voice-terms`,path:`/stores/terms/voice-terms.db`,size:131072,modified:`2026-10-12T10:00:00Z`}]})},J={...q,globals:{theme:`dark`}},Y={render:()=>B.jsx(I,{resources:[]})},X={render:()=>B.jsx(I,{resources:[],forceLoading:!0})},Z=[`OpenStore`,`ConceptSelected`,`ConceptSelectedDark`,`ManyConcepts`,`EmptyStore`,`WithResources`,`WithResourcesDark`,`Empty`,`Loading`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => (
    <TermsPage
      store={{ name: "Project Terms", source: storyConceptSource(), count: SAMPLE_CONCEPTS.length }}
    />
  ),
}`,...H.parameters?.docs?.source},description:{story:`The project's terms, open, with nothing selected yet.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source},description:{story:`A concept selected: its terms by language, what it replaces, where it came from.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  ...ConceptSelected,
  globals: { theme: "dark" },
}`,...W.parameters?.docs?.source},description:{story:`The same in the dark theme.`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source},description:{story:`A store of a thousand concepts: the list reads a page at a time.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => (
    <TermsPage store={{ name: "Project Terms", source: storyConceptSource([]), count: 0 }} />
  ),
}`,...K.parameters?.docs?.source},description:{story:`An open store with nothing in it yet.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source},description:{story:`No store open: the named stores, one row each.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{ ...WithResources, globals: { theme: "dark" } }`,...J.parameters?.docs?.source},description:{story:`The store list in the dark theme.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <TermsPage resources={[]} />,
}`,...Y.parameters?.docs?.source},description:{story:`No named stores to open.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <TermsPage resources={[]} forceLoading />,
}`,...X.parameters?.docs?.source},description:{story:`Loading the named stores.`,...X.parameters?.docs?.description}}}})))()}Q();export{U as ConceptSelected,W as ConceptSelectedDark,Y as Empty,K as EmptyStore,X as Loading,G as ManyConcepts,H as OpenStore,q as WithResources,J as WithResourcesDark,Z as __namedExportsOrder,V as default};