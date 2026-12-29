import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Aa as t,Bu as n,Df as r,Io as i,Or as a,Ru as o,Vs as s,Yd as c,kr as l,s as u,v as d,vs as f,zu as p}from"./iframe-M1OEuy0B.js";import{c as m,l as h,n as g,r as _,t as v}from"./explore-fixtures-NcV7-IrB.js";import{i as y,n as b,r as x,t as S}from"./FocusPage-C-Hcz-8q.js";import{a as C,c as w,d as T,s as ee}from"./types-AJQGbROm.js";import{i as E,r as D}from"./fixtures-Chgdp_GL.js";function te(e,t){switch(e){case`term_rule`:return!t.term||!t.replacement?void 0:{kind:e,term:t.term,replacement:t.replacement,locale:t.locale||void 0,scope:t.scope||void 0};case`voice`:return!t.profile||!t.voice?void 0:{kind:e,profile:t.profile,voice:t.voice};case`move`:return!t.collection||!t.to?void 0:{kind:e,collection:t.collection,to:t.to}}}function O({id:e,label:t,value:n,onChange:r}){return N.jsxs(`div`,{className:`flex min-w-40 flex-1 flex-col gap-1`,children:[N.jsx(s,{htmlFor:e,className:`text-[11px] text-muted-foreground`,children:t}),N.jsx(i,{id:e,value:n,onChange:e=>r(e.target.value)})]})}function k(e){return Number(e.toPrecision(2))}function A({answer:e,onlyChanged:t}){let n=e.scopes.filter(e=>e.changed).reduce((e,t)=>e+t.blocks,0),r=e.unavailable.find(e=>e.startsWith(`over_limit`)),i=[{id:`governed`,value:n,label:o(`g6mA40FGR8O`,`blocks governed differently`)},{id:`stale`,value:e.totals.would_stale,label:o(`6hTELkDWm71`,`approvals going stale`),tone:e.totals.would_stale>0?`warning`:`default`},{id:`tokens`,value:k(e.totals.token_estimate),label:o(`46CH3lvvHe0`,`tokens to re-draft`)}],a=e.scopes.filter(e=>!t||e.changed).flatMap(e=>(e.locales.length?e.locales:[void 0]).map(t=>({scope:e,locale:t}))).filter(e=>!t||!e.locale||e.locale.changed);return N.jsxs(`div`,{className:`flex flex-col gap-4`,children:[N.jsxs(`div`,{className:`flex flex-wrap items-start gap-x-7 gap-y-3`,children:[N.jsx(d,{items:i}),N.jsx(`div`,{className:`flex flex-col items-start`,title:r,"data-testid":`impact-over-limit`,children:p(`khlI80D5U9g`,`{=m0}–{/=m0} {=m1} {value} {/=m1}`,{"=m0":N.jsx(`span`,{className:`text-2xl font-semibold text-muted-foreground`,children:`–`}),"=m1":N.jsx(`span`,{className:`text-[11px] text-muted-foreground`,children:r?o(`b5VuJKJpveO`,`over a limit (not measured here)`):o(`gO9dCDPEykw`,`over a limit`)})},{value:r?o(`b5VuJKJpveO`,`over a limit (not measured here)`):o(`gO9dCDPEykw`,`over a limit`)})})]}),N.jsx(`div`,{className:`overflow-x-auto rounded-xl border bg-card`,children:N.jsxs(`table`,{className:`w-full text-sm`,"data-testid":`impact-table`,children:[N.jsx(`thead`,{children:N.jsxs(`tr`,{className:`text-left text-[11px] text-muted-foreground`,children:[N.jsx(`th`,{className:`px-3 py-2 font-medium`,children:o(`3aIegyqrLuO`,`Collection`)}),N.jsx(`th`,{className:`px-3 py-2 font-medium`,children:o(`9oHeWwhfoB6`,`Language`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:o(`84cgxGXko6U`,`Blocks`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:o(`fwjQnAPCRRm`,`Approvals`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:o(`7duIMByk5iP`,`Going stale`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:o(`aihusBZHvT6`,`Tokens`)})]})}),N.jsx(`tbody`,{className:`tabular-nums`,children:a.length===0?N.jsx(`tr`,{children:N.jsx(`td`,{colSpan:6,className:`px-3 py-4 text-center text-xs text-muted-foreground`,children:o(`fUnEsgqFHLy`,`The change reaches no block.`)})}):a.map(({scope:e,locale:t})=>N.jsxs(`tr`,{className:`border-t`,"data-changed":t?t.changed:e.changed,children:[N.jsx(`td`,{className:`px-3 py-2`,translate:`no`,children:e.collection}),N.jsx(`td`,{className:`px-3 py-2 font-mono text-xs`,translate:`no`,children:t?.locale??`–`}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:e.blocks}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?.current??o(`xwcS9zjCTo`,`–`)}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?N.jsx(`span`,{className:t.would_stale>0?`text-warning-ink`:void 0,children:t.would_stale}):o(`xwdbvJCmOV`,`–`)}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?k(t.token_estimate):o(`xwdbvJCmOV`,`–`)})]},`${e.collection}:${t?.locale??``}`))})]})})]})}function j({source:e,initial:n,onApply:r,applyNote:i,className:s}){let[c,u]=M.useState(`term_rule`),[d,p]=M.useState({term:n?.term??``,replacement:n?.replacement??``,locale:n?.locale??``}),[m,h]=M.useState(!0),[g,_]=M.useState(!0),[v,y]=M.useState(void 0),[b,x]=M.useState(void 0),[S,T]=M.useState(!1),E=e=>t=>p(n=>({...n,[e]:t})),D=te(c,d),k=async()=>{if(D&&e.impact){T(!0),x(void 0);try{y(await e.impact(D)),h(!1)}catch(e){x(e instanceof Error?e:Error(String(e)))}finally{T(!1)}}},j;if(!e.impact)return null;switch(c){case`term_rule`:j=N.jsxs(N.Fragment,{children:[N.jsx(O,{id:`impact-term`,label:o(`4Q2B9Kho0VG`,`Term`),value:d.term??``,onChange:E(`term`)}),N.jsx(O,{id:`impact-replacement`,label:o(`cDCgnyB9F9D`,`Use instead`),value:d.replacement??``,onChange:E(`replacement`)}),N.jsx(O,{id:`impact-locale`,label:o(`8oGG58QHtUt`,`Language (optional)`),value:d.locale??``,onChange:E(`locale`)})]});break;case`voice`:j=N.jsxs(N.Fragment,{children:[N.jsx(O,{id:`impact-profile`,label:o(`dPXzQiSN9EH`,`Place`),value:d.profile??``,onChange:E(`profile`)}),N.jsx(O,{id:`impact-voice`,label:o(`8G5KWxxg6nB`,`Voice profile`),value:d.voice??``,onChange:E(`voice`)})]});break;case`move`:j=N.jsxs(N.Fragment,{children:[N.jsx(O,{id:`impact-collection`,label:o(`3aIegyqrLuO`,`Collection`),value:d.collection??``,onChange:E(`collection`)}),N.jsx(O,{id:`impact-to`,label:o(`ffvnuRh7jwk`,`To place`),value:d.to??``,onChange:E(`to`)})]})}let P=N.jsx(f,{size:`sm`,disabled:!r||!v?.evaluated||!D,onClick:()=>D&&r?.(D),children:o(`2AkMt7NIkOo`,`Apply`)});return N.jsx(`div`,{className:s,"data-testid":`impact-preview`,children:N.jsxs(`div`,{className:`flex flex-col gap-4`,children:[N.jsxs(`section`,{className:`flex flex-col gap-3 rounded-xl border bg-card p-4`,children:[N.jsxs(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[N.jsxs(a,{type:`single`,variant:`outline`,size:`sm`,value:c,onValueChange:e=>e&&(u(e),h(!0)),"aria-label":o(`ljPY01yGMur`,`Kind of change`),disabled:!m,children:[N.jsx(l,{value:`term_rule`,className:`text-xs`,children:o(`8ohKJQ7LQW8`,`Term rule`)}),N.jsx(l,{value:`voice`,className:`text-xs`,children:o(`8G5KWxxg6nB`,`Voice profile`)}),N.jsx(l,{value:`move`,className:`text-xs`,children:o(`78o08X8Urp0`,`Move a collection`)})]}),!m&&N.jsxs(`div`,{className:`flex items-center gap-4`,children:[N.jsx(f,{size:`sm`,variant:`outline`,onClick:()=>h(!0),children:o(`lcruoovbC6Q`,`Edit change`)}),r?P:N.jsx(t,{content:i??o(`gwBxRB4CyFJ`,`A person applies the change through a change set`),children:N.jsx(`span`,{children:P})})]})]}),N.jsxs(`fieldset`,{disabled:!m,className:`flex flex-wrap items-end gap-3`,children:[j,m&&N.jsx(f,{size:`sm`,onClick:k,disabled:!D||S,children:o(`lwQAj2dq2Eg`,`Preview`)})]})]}),S?N.jsx(w,{rows:4}):b?N.jsx(ee,{error:b}):v?N.jsxs(N.Fragment,{children:[N.jsx(C,{notes:[...v.unsupported?[v.unsupported]:[],...v.notes],className:`mb-0`}),v.evaluated&&N.jsxs(N.Fragment,{children:[N.jsxs(a,{type:`single`,variant:`outline`,size:`sm`,value:g?`changed`:`all`,onValueChange:e=>e&&_(e===`changed`),"aria-label":o(`1lU0nO3j3ex`,`Rows to show`),className:`self-start`,children:[N.jsx(l,{value:`changed`,className:`text-xs`,children:o(`O8qsZMiwo2`,`Affected`)}),N.jsx(l,{value:`all`,className:`text-xs`,children:o(`cl2nSvdjdHI`,`All collections`)})]}),N.jsx(A,{answer:v,onlyChanged:g})]})]}):null]})})}var M,N;function P(){return(P=e((()=>{n(),M=r(),u(),T(),N=c()})))()}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{b(),P(),h(),y(),g(),D(),F=c(),I={title:`Context/Explore`,component:S,parameters:{layout:`fullscreen`},decorators:[e=>F.jsx(`div`,{style:{padding:24},children:F.jsx(e,{})})]},L={project:`kapimart`},R=()=>{},z={render:()=>F.jsx(S,{link:E,source:_(),node:{kind:`block`,id:`faq`},project:`KapiMart`,scope:L,onOpen:R})},B={render:()=>F.jsx(S,{link:E,source:_(),node:{kind:`concept`,id:`km-100`},project:`KapiMart`,scope:L,onOpen:R})},V={render:()=>F.jsx(S,{link:E,source:_(),node:{kind:`point`,id:`kapimart/web`},project:`KapiMart`,scope:L,onOpen:R})},H={render:()=>F.jsx(S,{link:E,source:_(),project:`KapiMart`,scope:L,onOpen:R})},U={render:()=>F.jsx(S,{link:E,source:_(),node:{kind:`block`,id:`missing`},project:`KapiMart`,scope:L,onOpen:R})},W={...v,tiles:v.tiles.slice(1,2)},G={...v,tiles:Array.from({length:24},(e,t)=>({ref:{kind:`point`,id:`product-with-a-long-name-${t}/channel-${t}`,label:`product-with-a-long-name-${t}/channel-${t}`},blocks:Math.round(400/(t+1)),translatable:1,health:t%7==3?{stale:2}:t%9==4?{over_limit:1}:{}}))},K={...v,tiles:[],blocks:0},q={render:()=>F.jsxs(`div`,{style:{display:`grid`,gap:32},children:[F.jsx(m,{summary:W}),F.jsx(m,{summary:G}),F.jsx(m,{summary:K}),F.jsx(`div`,{style:{width:224},children:F.jsx(m,{summary:v,current:`kapimart/web`,compact:!0})})]})},J={render:()=>F.jsx(S,{link:E,source:_(),node:{kind:`decision`,id:`web/en/faq.md|u-faq|fr`},project:`KapiMart`,scope:L,onOpen:R})},Y={render:()=>F.jsx(S,{link:E,source:_({venue:`local`}),node:{kind:`decision`,id:`web/en/faq.md|u-faq|fr`},project:`KapiMart`,scope:L,onOpen:R,onSendBack:R})},X={render:()=>F.jsx(`div`,{style:{maxWidth:320},children:F.jsx(x,{source:_({venue:`local`}),block:`faq`})})},Z={render:()=>F.jsx(j,{source:_(),initial:{term:`prod`,replacement:`production`}})},Q=[`Block`,`Term`,`Place`,`ProjectMapPage`,`NotFound`,`MapStates`,`DecidedUnderServer`,`DecidedUnderLocal`,`WhyLocal`,`Impact`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      link={linkTo}
      source={makeExploreSource()}
      node={{ kind: "block", id: "faq" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...z.parameters?.docs?.source},description:{story:`A block: its terms, blocks like it, decisions, its file and where it is shown.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      link={linkTo}
      source={makeExploreSource()}
      node={{ kind: "concept", id: "km-100" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...B.parameters?.docs?.source},description:{story:`A term: where it is used, the uses that break it, the terms beside it.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      link={linkTo}
      source={makeExploreSource()}
      node={{ kind: "point", id: "kapimart/web" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...V.parameters?.docs?.source},description:{story:`A place: its files and kinds of block, its collections and its voice.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      link={linkTo}
      source={makeExploreSource()}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...H.parameters?.docs?.source},description:{story:`No node chosen: the project map is the page.`,...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      link={linkTo}
      source={makeExploreSource()}
      node={{ kind: "block", id: "missing" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...U.parameters?.docs?.source},description:{story:`A node the venue does not hold.`,...U.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: "grid", gap: 32 }}>
      <ProjectMap summary={ONE} />
      <ProjectMap summary={MANY} />
      <ProjectMap summary={EMPTY} />
      <div style={{ width: 224 }}>
        <ProjectMap summary={EXPLORE_MAP} current="kapimart/web" compact />
      </div>
    </div>
  ),
}`,...q.parameters?.docs?.source},description:{story:`The map with one tile, many tiles with long names, and none.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      link={linkTo}
      source={makeExploreSource()}
      node={{ kind: "decision", id: "web/en/faq.md|u-faq|fr" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...J.parameters?.docs?.source},description:{story:`A decision on a venue that cannot reconstruct its context: every rule says so.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      link={linkTo}
      source={makeExploreSource({ venue: "local" })}
      node={{ kind: "decision", id: "web/en/faq.md|u-faq|fr" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
      onSendBack={noop}
    />
  ),
}`,...Y.parameters?.docs?.source},description:{story:`A decision whose voice profile has moved since, on a venue that reads the operation log.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <WhyPanel source={makeExploreSource({ venue: "local" })} block="faq" />
    </div>
  ),
}`,...X.parameters?.docs?.source},description:{story:`The Why panel where the recipe is read and one binding wins.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ImpactPreview
      source={makeExploreSource()}
      initial={{ term: "prod", replacement: "production" }}
    />
  ),
}`,...Z.parameters?.docs?.source},description:{story:`A proposed term rule, before it is previewed.`,...Z.parameters?.docs?.description}}}})))()}$();export{z as Block,Y as DecidedUnderLocal,J as DecidedUnderServer,Z as Impact,q as MapStates,U as NotFound,V as Place,H as ProjectMapPage,B as Term,X as WhyLocal,Q as __namedExportsOrder,I as default};