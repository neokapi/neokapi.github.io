import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ed as t,Eo as n,Fc as ee,Gc as te,Ic as r,Kc as i,Td as ne,Yo as a,_u as o,da as re,fn as ie,gu as s,hn as c,hu as l,i as ae,if as u,io as d,lo as f,ml as p,on as m,oo as h,pl as oe,r as g,s as _,uo as v,vs as se,wd as y}from"./iframe-DE5UTKc7.js";import{n as b,t as x}from"./useQuery-DqPm3vp0.js";import{n as S,t as C}from"./book-open-DH7Vv99y.js";import{n as w,t as ce}from"./folder-open-DC56PoUe.js";import{r as T,t as E}from"./useApi-DVSfXu9e.js";import{n as D,t as O}from"./queryKeys-Dvfs6mo_.js";import{n as le,t as k}from"./ActiveFilterContext-CF-QPBdF.js";import{a as ue,i as A,n as j,o as M,r as N,t as P}from"./concepts-C0W3yHQR.js";import{n as de,t as F}from"./useProjectHandles-CGwqnZkl.js";import{n as I,t as et}from"./StoreList-DOSekUpo.js";function L({tabID:e,resources:t,forceLoading:r=!1,store:i}={}){let o=ne(),[u,p]=R.useState(null),[g,_]=R.useState(``),[y,x]=R.useState(``),[S,w]=R.useState(!1),[T,O]=R.useState(``),[k,A]=R.useState(null),[j,M]=R.useState(``),[N,P]=R.useState(!1),{showError:F}=ae(),{active:I}=le(),L=de(e).termsHandle??null,B=b({queryKey:D.project(e??``),queryFn:()=>E.getProject(e),enabled:!!e}).data?.defaults?.source_language??``,V=L||u,H=I?.languages?.length?[B,...I.languages].filter(Boolean):void 0,U=b({queryKey:D.termsStats(V??``),queryFn:()=>E.getTermsStats(V),enabled:!!V}),W=V?U.data??null:null,G=b({queryKey:D.namedTerms(),queryFn:()=>E.listNamedTerms(),enabled:!t&&!r&&!L&&!i}),K=t??G.data??[],q=r||!t&&!L&&G.isLoading;R.useEffect(()=>{G.error&&F(`Failed to load terms`,G.error)},[G.error,F]);let J=R.useCallback(()=>{o.invalidateQueries({queryKey:D.namedTerms()})},[o]),Y=R.useCallback(async(e,t)=>{try{let n=await E.openTerms(e);n&&(p(n),_(t),x(e))}catch{A(e),M(t)}},[]),X=R.useCallback(async()=>{if(k){P(!0);try{await E.recoverResource(k);let e=await E.createTerms(k);e&&(p(e),_(j),x(k)),A(null),M(``)}catch(e){F(`Recovery failed`,e)}finally{P(!1)}}},[k,j,F]),Z=R.useCallback(async()=>{try{let e=await E.openTermsDialog();e&&(p(e),_(`Terms`),x(``))}catch(e){F(`Failed to open terms`,e)}},[F]),Q=R.useCallback(async()=>{if(T.trim())try{let e=await E.createNamedTerms(T.trim());e&&(p(e),_(T.trim()),x(``),w(!1),O(``))}catch(e){F(`Failed to create terms`,e)}},[T,F]),$=R.useCallback(()=>{u&&(E.closeTerms(u),p(null),_(``),x(``),J())},[u,J]);if(V||i){let e=!!L||!!i,t=i?.count??W?.count;return z.jsxs(`div`,{className:`flex h-full min-h-0 flex-col`,children:[z.jsx(c,{help:`voice-and-terms`,className:`mb-0 shrink-0 px-6 pt-5 pb-3`,title:i?.name??(e?`Terms`:g),subtitle:t===void 0?y||void 0:l(`lFzfkDwPzDe`,`{count, plural, one {# concept} other {# concepts}}`,{count:t}),backButton:e?void 0:z.jsx(re,{content:`Close terms`,children:z.jsx(a,{variant:`ghost`,size:`icon-xs`,onClick:$,"aria-label":l(`2OV3ppEFEGU`,`Close terms`),children:z.jsx(ee,{size:16})})})}),z.jsx(`div`,{className:`min-h-0 flex-1 border-t border-border`,children:z.jsx(ue,{handle:V??`story:${i?.name??``}`,source:i?.source,defaultSelected:i?.defaultSelected,localeScope:H,sourceLocale:B||(i?`en-US`:``)})})]})}return z.jsxs(ie,{width:`narrow`,children:[z.jsx(c,{help:`voice-and-terms`,title:l(`coCE5BUtRQJ`,`Terms`),actions:z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(a,{variant:`outline`,size:`sm`,onClick:Z,children:s(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":z.jsx(ce,{size:12})})}),z.jsx(a,{size:`sm`,onClick:()=>w(!0),children:s(`2i9qB79eRrK`,`{=m0} New Terms`,{"=m0":z.jsx(oe,{size:12})})})]})}),e&&!L&&!q&&z.jsx(m,{className:`mb-4`,icon:z.jsx(C,{size:20}),title:l(`QOpTmVCqaq`,`This project has no terms store`),description:l(`6Mep9pyvqkp`,`Create one, or open a terms store you already have.`)}),z.jsx(et,{stores:K,loading:q,icon:z.jsx(C,{size:16}),onOpen:e=>void Y(e.path,e.name),"aria-label":l(`3Lj9t9jY0nX`,`Terms stores`)}),!q&&K.length===0&&!e&&z.jsx(m,{icon:z.jsx(C,{size:24,className:`text-muted-foreground/50`}),title:l(`iOpFSJbzu2o`,`No terms found. Create one or open a .db file.`),action:z.jsxs(`div`,{className:`flex justify-center gap-2`,children:[z.jsx(a,{size:`sm`,onClick:()=>w(!0),children:l(`PIoi8HM9GA`,`New Terms`)}),z.jsx(a,{variant:`outline`,size:`sm`,onClick:Z,children:l(`3PSoSOBv2zZ`,`Open File...`)})]})}),z.jsx(d,{open:S,onOpenChange:w,children:z.jsxs(h,{showCloseButton:!1,children:[z.jsx(f,{children:z.jsx(v,{children:l(`fn66YuKyxoP`,`New terms store`)})}),z.jsxs(`div`,{children:[z.jsx(se,{className:`mb-1 block text-xs text-muted-foreground`,children:l(`7FAPLVXTDKm`,`Name`)}),z.jsx(n,{type:`text`,value:T,onChange:e=>O(e.target.value),onKeyDown:e=>{e.key===`Enter`&&Q()},placeholder:l(`kwgWZsUNISW`,`my-terms`),autoFocus:!0,className:`mb-4`}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(a,{size:`sm`,onClick:()=>void Q(),disabled:!T.trim(),children:l(`2zTxJ1rRgyD`,`Create`)}),z.jsx(a,{variant:`outline`,size:`sm`,onClick:()=>w(!1),children:l(`hVp3F6mmOo9`,`Cancel`)})]})]})]})}),z.jsx(d,{open:!!k,onOpenChange:e=>{e||(A(null),M(``))},children:z.jsxs(h,{showCloseButton:!1,children:[z.jsx(f,{children:z.jsx(v,{className:`flex items-center gap-2`,children:s(`9qkLUKMRrcJ`,`{=m0} Corrupt Terms`,{"=m0":z.jsx(te,{size:18,className:`text-destructive`})})})}),z.jsxs(`div`,{children:[z.jsx(`p`,{className:`mb-2 text-sm text-muted-foreground`,children:s(`8LRBi6r4PQs`,`{=m0}{corruptName}{/=m0} could not be opened.`,{"=m0":z.jsx(`strong`,{children:j})},{corruptName:j})}),z.jsx(`p`,{className:`mb-4 text-xs text-muted-foreground`,children:s(`f6KiJZGhCcc`,`The file will be renamed to {=m0}.db.bak{/=m0} and a fresh database created.`,{"=m0":z.jsx(`code`,{className:`rounded bg-muted px-1 py-0.5 text-[10px]`,children:`.db.bak`})},void 0,{"=m0":`no`})}),z.jsxs(`div`,{className:`flex gap-2`,children:[z.jsx(a,{size:`sm`,onClick:()=>void X(),disabled:N,children:N?l(`cV7ZoogVB5q`,`Recovering…`):l(`bpQ81TufZDr`,`Create fresh terms`)}),z.jsx(a,{variant:`outline`,size:`sm`,onClick:()=>{A(null),M(``)},children:l(`hVp3F6mmOo9`,`Cancel`)})]})]})]})})]})}var R,z;function B(){return(B=e((()=>{o(),R=u(),x(),y(),S(),p(),w(),r(),i(),_(),T(),F(),O(),g(),k(),M(),I(),z=t()})))()}var V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{B(),j(),V=t(),H={title:`Pages/TermsPage`,component:L,tags:[`autodocs`],parameters:{docs:{description:{component:`Terms: a store's concepts as a list beside a detail pane, with the search at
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