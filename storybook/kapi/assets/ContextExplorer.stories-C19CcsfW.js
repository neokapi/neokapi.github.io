import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{pd as t}from"./iframe-CB6hGZgO.js";import{l as n,n as r,t as i,u as a}from"./ContextExplorer-C_0UHy5Y.js";function o(e={}){return c({free:[],...e})}function s(e={}){return c({free:[`project`,`stream`,`collection`,`coordinate`,`locale`],workspaceReach:!0,...e})}function c(e){let t=e.notes??[],n=()=>{throw Error(`the source is unreachable`)},r={capabilities:{free:e.free,governance:`resolved`,relations:e.withoutRelations?`none`:e.workspaceReach?`workspace`:`project`,content:!e.withoutContent,search:!0},governs:()=>{if(e.failing)return n();let r={...d,notes:t};return e.bareGovernance&&(delete r.rules,delete r.clearance),{...r,...e.governance}},search:()=>e.failing?n():{...h,notes:t},options:(e,t)=>t===`project`?[{value:`site`,label:`Northsea site`,count:24},{value:`app`,label:`Northsea app`,count:7}]:t===`locale`?[{value:`en`},{value:`nb`}]:[]};if(e.withoutContent||(r.lives=()=>e.failing?n():{...f,notes:t}),!e.withoutRelations){let i=e.workspaceReach?m:p;r.relates=()=>e.failing?n():{...i,notes:t}}return r}var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{l={workspace:`northsea`,project:`site`,stream:`main`,collection:`docs`,path:`help/billing.md`},u={workspace:`northsea`},d={point:{path:`help/billing.md`,profile:`support`,channel:`northsea/docs`,collection:`docs`,ref:`profiles.support.channel`,default:!1},scope:`project`,voice:{name:`Support`,source:`.kapi/profiles/support/voice.yaml`,field:`profiles.support.voice`},terms:[{concept_id:`c-signin`,term:`sign in`,locale:`en`,status:`preferred`,definition:`The act of authenticating into the product.`,discouraged:!1,uses:42,use_blocks:31},{concept_id:`c-signin`,term:`log in`,locale:`en`,status:`discouraged`,replacement:`sign in`,discouraged:!0,valid_to:`2026-12-31`},...[[`en`,`warehouse`],[`de`,`Lager`],[`fr`,`entrepôt`],[`ja`,`倉庫`],[`nb`,`lager`],[`ar`,`مستودع`]].map(([e,t])=>({concept_id:`c-warehouse`,term:t,locale:e,status:`preferred`,definition:`A building where stock is held before it ships.`,discouraged:!1}))],terms_total:18,profiles:[{name:`support`,state:`active`,valid_from:`2026-01-01`},{name:`campaign-spring`,state:`expired`,valid_to:`2026-06-30`}],rules:[{id:`r-sentence-case`,label:`Headings are sentence case`,gate:`voice`,severity:`error`}],notes:[]},f={point:d.point,scope:`project`,collections:[],items:[{id:`b-1`,document:`help/billing.md`,collection:`docs`,locale:`en`,text:`Sign in to see your invoices.`,ship_state:`established`},{id:`b-2`,document:`help/billing.md`,collection:`docs`,locale:`nb`,text:`Logg inn for å se fakturaene dine.`,ship_state:`pending`,stale:!0}],items_total:24,coverage:[{locale:`en`,units:24,covered:24,ship_state:`established`},{locale:`nb`,units:24,covered:20,ship_state:`pending`,stale:3}],notes:[]},p={subject:{kind:`concept`,id:`c-signin`,label:`sign in`},reach:`project`,occurrences:[{concept_id:`c-signin`,term:`sign in`,locale:`en`,collection:`docs`,document:`help/billing.md`,block_id:`b-1`,matched:`Sign in`,snippet:`Sign in to see your invoices.`}],occurrences_total:42,projects:[],blessings:[{unit:`help/billing.md#b-1`,variant:`nb`,status:`approved`,stale:!0}],notes:[]},m={...p,reach:`workspace`,occurrences:[...p.occurrences,{concept_id:`c-signin`,term:`sign in`,locale:`en`,project:`app`,collection:`strings`,document:`en.json`,matched:`Sign in`,snippet:`Sign in`}],projects:[{project:`site`,project_name:`Northsea site`,stream:`main`,occurrences:42,collections:[`docs`],status:`deprecated`,discouraged:!0,replacement:`sign in`,terms:[{term:`log in`,locale:`en`,status:`deprecated`,discouraged:!0,occurrences:42}]},{project:`app`,project_name:`Northsea app`,stream:`main`,occurrences:7,collections:[`strings`],status:`preferred`,discouraged:!1,terms:[{term:`sign in`,locale:`en`,status:`preferred`,occurrences:7}]}]},h={query:`sign in`,scope:`project`,groups:[{kind:`terms`,hits:d.terms},{kind:`precedent`,hits:[{entry_id:`m-1`,text:`Sign in to manage your subscription.`,locale:`en`,discouraged:[]}]},{kind:`profiles`,hits:d.profiles}],notes:[]},g=`terms moved since this was last read here — re-read the project's context before continuing`})))()}var v,y,b,x,S,C,w;function T(){return(T=e((()=>{r(),a(),_(),v=t(),y={title:`Context/ContextExplorer`,component:i,parameters:{layout:`fullscreen`},decorators:[e=>(0,v.jsx)(`div`,{style:{padding:24},children:(0,v.jsx)(e,{})})]},b={render:()=>(0,v.jsx)(n,{source:o(),pinned:[`workspace`,`project`,`stream`],scope:l,children:(0,v.jsx)(i,{})})},x={render:()=>(0,v.jsx)(n,{source:s(),pinned:[`workspace`],scope:u,children:(0,v.jsx)(i,{})})},S={render:()=>(0,v.jsx)(n,{source:o({notes:[g]}),pinned:[`workspace`,`project`,`stream`],scope:l,children:(0,v.jsx)(i,{})})},C={render:()=>(0,v.jsx)(n,{source:o({withoutContent:!0,withoutRelations:!0}),pinned:[`workspace`,`project`,`stream`],scope:l,children:(0,v.jsx)(i,{})})},w=[`PinnedToOneProject`,`FreeAcrossAWorkspace`,`BehindItsVenue`,`GovernanceOnly`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ScopeProvider
      source={makePinnedSource()}
      pinned={["workspace", "project", "stream"]}
      scope={pinnedScope}
    >
      <ContextExplorer />
    </ScopeProvider>
  ),
}`,...b.parameters?.docs?.source},description:{story:`kapi's mount: one project on disk, the dimensions pinned to it.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ScopeProvider source={makeFreeSource()} pinned={["workspace"]} scope={freeScope}>
      <ContextExplorer />
    </ScopeProvider>
  ),
}`,...x.parameters?.docs?.source},description:{story:`Bowrain's mount: a workspace, every dimension free.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ScopeProvider
      source={makePinnedSource({ notes: [STALENESS_NOTE] })}
      pinned={["workspace", "project", "stream"]}
      scope={pinnedScope}
    >
      <ContextExplorer />
    </ScopeProvider>
  ),
}`,...S.parameters?.docs?.source},description:{story:`The graph moved under the reader; every answer says so before anything else.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ScopeProvider
      source={makePinnedSource({ withoutContent: true, withoutRelations: true })}
      pinned={["workspace", "project", "stream"]}
      scope={pinnedScope}
    >
      <ContextExplorer />
    </ScopeProvider>
  ),
}`,...C.parameters?.docs?.source},description:{story:`A surface that reads governance only — the other panes state their reach.`,...C.parameters?.docs?.description}}}})))()}T();export{S as BehindItsVenue,x as FreeAcrossAWorkspace,C as GovernanceOnly,b as PinnedToOneProject,w as __namedExportsOrder,y as default};