import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ao as t,Dr as n,Er as r,Fs as i,Mu as a,Nu as o,Pu as s,Ud as c,fs as l,s as u,v as d,wa as f,xf as p}from"./iframe-C4efnxqy.js";import{c as m,l as h,n as g,r as _,t as v}from"./explore-fixtures-v-gan7q2.js";import{i as y,n as b,r as x,t as S}from"./FocusPage-BLaGiNdn.js";import{a as C,c as w,d as T,s as E}from"./types-CbzewFc_.js";import{i as D,r as O}from"./fixtures-BIV1VbTr.js";function ee(e,t){switch(e){case`term_rule`:return!t.term||!t.replacement?void 0:{kind:e,term:t.term,replacement:t.replacement,locale:t.locale||void 0,scope:t.scope||void 0};case`voice`:return!t.profile||!t.voice?void 0:{kind:e,profile:t.profile,voice:t.voice};case`move`:return!t.collection||!t.to?void 0:{kind:e,collection:t.collection,to:t.to}}}function k({id:e,label:n,value:r,onChange:a}){return N.jsxs(`div`,{className:`flex min-w-40 flex-1 flex-col gap-1`,children:[N.jsx(i,{htmlFor:e,className:`text-[11px] text-muted-foreground`,children:n}),N.jsx(t,{id:e,value:r,onChange:e=>a(e.target.value)})]})}function A(e){return Number(e.toPrecision(2))}function te({answer:e,onlyChanged:t}){let n=e.scopes.filter(e=>e.changed).reduce((e,t)=>e+t.blocks,0),r=e.unavailable.find(e=>e.startsWith(`over_limit`)),i=[{id:`governed`,value:n,label:a(`g6mA40FGR8O`,`blocks governed differently`)},{id:`stale`,value:e.totals.would_stale,label:a(`6hTELkDWm71`,`approvals going stale`),tone:e.totals.would_stale>0?`warning`:`default`},{id:`tokens`,value:A(e.totals.token_estimate),label:a(`46CH3lvvHe0`,`tokens to re-draft`)}],s=e.scopes.filter(e=>!t||e.changed).flatMap(e=>(e.locales.length?e.locales:[void 0]).map(t=>({scope:e,locale:t}))).filter(e=>!t||!e.locale||e.locale.changed);return N.jsxs(`div`,{className:`flex flex-col gap-4`,children:[N.jsxs(`div`,{className:`flex flex-wrap items-start gap-x-7 gap-y-3`,children:[N.jsx(d,{items:i}),N.jsx(`div`,{className:`flex flex-col items-start`,title:r,"data-testid":`impact-over-limit`,children:o(`khlI80D5U9g`,`{=m0}–{/=m0} {=m1} {value} {/=m1}`,{"=m0":N.jsx(`span`,{className:`text-2xl font-semibold text-muted-foreground`,children:`–`}),"=m1":N.jsx(`span`,{className:`text-[11px] text-muted-foreground`,children:r?a(`b5VuJKJpveO`,`over a limit (not measured here)`):a(`gO9dCDPEykw`,`over a limit`)})},{value:r?a(`b5VuJKJpveO`,`over a limit (not measured here)`):a(`gO9dCDPEykw`,`over a limit`)})})]}),N.jsx(`div`,{className:`overflow-x-auto rounded-xl border bg-card`,children:N.jsxs(`table`,{className:`w-full text-sm`,"data-testid":`impact-table`,children:[N.jsx(`thead`,{children:N.jsxs(`tr`,{className:`text-left text-[11px] text-muted-foreground`,children:[N.jsx(`th`,{className:`px-3 py-2 font-medium`,children:a(`3aIegyqrLuO`,`Collection`)}),N.jsx(`th`,{className:`px-3 py-2 font-medium`,children:a(`9oHeWwhfoB6`,`Language`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:a(`84cgxGXko6U`,`Blocks`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:a(`fwjQnAPCRRm`,`Approvals`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:a(`7duIMByk5iP`,`Going stale`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:a(`aihusBZHvT6`,`Tokens`)})]})}),N.jsx(`tbody`,{className:`tabular-nums`,children:s.length===0?N.jsx(`tr`,{children:N.jsx(`td`,{colSpan:6,className:`px-3 py-4 text-center text-xs text-muted-foreground`,children:a(`fUnEsgqFHLy`,`The change reaches no block.`)})}):s.map(({scope:e,locale:t})=>N.jsxs(`tr`,{className:`border-t`,"data-changed":t?t.changed:e.changed,children:[N.jsx(`td`,{className:`px-3 py-2`,translate:`no`,children:e.collection}),N.jsx(`td`,{className:`px-3 py-2 font-mono text-xs`,translate:`no`,children:t?.locale??`–`}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:e.blocks}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?.current??a(`xwcS9zjCTo`,`–`)}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?N.jsx(`span`,{className:t.would_stale>0?`text-warning-ink`:void 0,children:t.would_stale}):a(`xwdbvJCmOV`,`–`)}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?A(t.token_estimate):a(`xwdbvJCmOV`,`–`)})]},`${e.collection}:${t?.locale??``}`))})]})})]})}function j({source:e,initial:t,onApply:i,applyNote:o,className:s}){let[c,u]=M.useState(`term_rule`),[d,p]=M.useState({term:t?.term??``,replacement:t?.replacement??``,locale:t?.locale??``}),[m,h]=M.useState(!0),[g,_]=M.useState(!0),[v,y]=M.useState(void 0),[b,x]=M.useState(void 0),[S,T]=M.useState(!1),D=e=>t=>p(n=>({...n,[e]:t})),O=ee(c,d),A=async()=>{if(O&&e.impact){T(!0),x(void 0);try{y(await e.impact(O)),h(!1)}catch(e){x(e instanceof Error?e:Error(String(e)))}finally{T(!1)}}},j;if(!e.impact)return null;switch(c){case`term_rule`:j=N.jsxs(N.Fragment,{children:[N.jsx(k,{id:`impact-term`,label:a(`4Q2B9Kho0VG`,`Term`),value:d.term??``,onChange:D(`term`)}),N.jsx(k,{id:`impact-replacement`,label:a(`cDCgnyB9F9D`,`Use instead`),value:d.replacement??``,onChange:D(`replacement`)}),N.jsx(k,{id:`impact-locale`,label:a(`8oGG58QHtUt`,`Language (optional)`),value:d.locale??``,onChange:D(`locale`)})]});break;case`voice`:j=N.jsxs(N.Fragment,{children:[N.jsx(k,{id:`impact-profile`,label:a(`dPXzQiSN9EH`,`Place`),value:d.profile??``,onChange:D(`profile`)}),N.jsx(k,{id:`impact-voice`,label:a(`8G5KWxxg6nB`,`Voice profile`),value:d.voice??``,onChange:D(`voice`)})]});break;case`move`:j=N.jsxs(N.Fragment,{children:[N.jsx(k,{id:`impact-collection`,label:a(`3aIegyqrLuO`,`Collection`),value:d.collection??``,onChange:D(`collection`)}),N.jsx(k,{id:`impact-to`,label:a(`ffvnuRh7jwk`,`To place`),value:d.to??``,onChange:D(`to`)})]})}let P=N.jsx(l,{size:`sm`,disabled:!i||!v?.evaluated||!O,onClick:()=>O&&i?.(O),children:a(`2AkMt7NIkOo`,`Apply`)});return N.jsx(`div`,{className:s,"data-testid":`impact-preview`,children:N.jsxs(`div`,{className:`flex flex-col gap-4`,children:[N.jsxs(`section`,{className:`flex flex-col gap-3 rounded-xl border bg-card p-4`,children:[N.jsxs(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[N.jsxs(r,{type:`single`,variant:`outline`,size:`sm`,value:c,onValueChange:e=>e&&(u(e),h(!0)),"aria-label":a(`ljPY01yGMur`,`Kind of change`),disabled:!m,children:[N.jsx(n,{value:`term_rule`,className:`text-xs`,children:a(`8ohKJQ7LQW8`,`Term rule`)}),N.jsx(n,{value:`voice`,className:`text-xs`,children:a(`8G5KWxxg6nB`,`Voice profile`)}),N.jsx(n,{value:`move`,className:`text-xs`,children:a(`78o08X8Urp0`,`Move a collection`)})]}),!m&&N.jsxs(`div`,{className:`flex items-center gap-4`,children:[N.jsx(l,{size:`sm`,variant:`outline`,onClick:()=>h(!0),children:a(`lcruoovbC6Q`,`Edit change`)}),i?P:N.jsx(f,{content:o??a(`gwBxRB4CyFJ`,`A person applies the change through a change set`),children:N.jsx(`span`,{children:P})})]})]}),N.jsxs(`fieldset`,{disabled:!m,className:`flex flex-wrap items-end gap-3`,children:[j,m&&N.jsx(l,{size:`sm`,onClick:A,disabled:!O||S,children:a(`lwQAj2dq2Eg`,`Preview`)})]})]}),S?N.jsx(w,{rows:4}):b?N.jsx(E,{error:b}):v?N.jsxs(N.Fragment,{children:[N.jsx(C,{notes:[...v.unsupported?[v.unsupported]:[],...v.notes],className:`mb-0`}),v.evaluated&&N.jsxs(N.Fragment,{children:[N.jsxs(r,{type:`single`,variant:`outline`,size:`sm`,value:g?`changed`:`all`,onValueChange:e=>e&&_(e===`changed`),"aria-label":a(`1lU0nO3j3ex`,`Rows to show`),className:`self-start`,children:[N.jsx(n,{value:`changed`,className:`text-xs`,children:a(`O8qsZMiwo2`,`Affected`)}),N.jsx(n,{value:`all`,className:`text-xs`,children:a(`cl2nSvdjdHI`,`All collections`)})]}),N.jsx(te,{answer:v,onlyChanged:g})]})]}):null]})})}var M,N;function P(){return(P=e((()=>{s(),M=p(),u(),T(),N=c()})))()}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{b(),P(),h(),y(),g(),O(),F=c(),I={title:`Context/Explore`,component:S,parameters:{layout:`fullscreen`},decorators:[e=>F.jsx(`div`,{style:{padding:24},children:F.jsx(e,{})})]},L={project:`kapimart`},R=()=>{},z={render:()=>F.jsx(S,{link:D,source:_(),node:{kind:`block`,id:`faq`},project:`KapiMart`,scope:L,onOpen:R})},B={render:()=>F.jsx(S,{link:D,source:_(),node:{kind:`concept`,id:`km-100`},project:`KapiMart`,scope:L,onOpen:R})},V={render:()=>F.jsx(S,{link:D,source:_(),node:{kind:`point`,id:`kapimart/web`},project:`KapiMart`,scope:L,onOpen:R})},H={render:()=>F.jsx(S,{link:D,source:_(),project:`KapiMart`,scope:L,onOpen:R})},U={render:()=>F.jsx(S,{link:D,source:_(),node:{kind:`block`,id:`missing`},project:`KapiMart`,scope:L,onOpen:R})},W={...v,tiles:v.tiles.slice(1,2)},G={...v,tiles:Array.from({length:24},(e,t)=>({ref:{kind:`point`,id:`product-with-a-long-name-${t}/channel-${t}`,label:`product-with-a-long-name-${t}/channel-${t}`},blocks:Math.round(400/(t+1)),translatable:1,health:t%7==3?{stale:2}:t%9==4?{over_limit:1}:{}}))},K={...v,tiles:[],blocks:0},q={render:()=>F.jsxs(`div`,{style:{display:`grid`,gap:32},children:[F.jsx(m,{summary:W}),F.jsx(m,{summary:G}),F.jsx(m,{summary:K}),F.jsx(`div`,{style:{width:224},children:F.jsx(m,{summary:v,current:`kapimart/web`,compact:!0})})]})},J={render:()=>F.jsx(S,{link:D,source:_(),node:{kind:`decision`,id:`web/en/faq.md|u-faq|fr`},project:`KapiMart`,scope:L,onOpen:R})},Y={render:()=>F.jsx(S,{link:D,source:_({venue:`local`}),node:{kind:`decision`,id:`web/en/faq.md|u-faq|fr`},project:`KapiMart`,scope:L,onOpen:R,onSendBack:R})},X={render:()=>F.jsx(`div`,{style:{maxWidth:320},children:F.jsx(x,{source:_({venue:`local`}),block:`faq`})})},Z={render:()=>F.jsx(j,{source:_(),initial:{term:`prod`,replacement:`production`}})},Q=[`Block`,`Term`,`Place`,`ProjectMapPage`,`NotFound`,`MapStates`,`DecidedUnderServer`,`DecidedUnderLocal`,`WhyLocal`,`Impact`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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