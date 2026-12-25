import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$d as t,Jo as n,To as r,_r as i,du as a,fu as o,gs as s,k as c,s as l,ua as u,uu as d,vr as f,xd as p}from"./iframe-QZ5VZvgf.js";import{c as m,l as h,n as g,r as _,t as v}from"./explore-fixtures-yysdFBqC.js";import{i as y,n as b,r as x,t as S}from"./FocusPage-CwHEfSGa.js";import{a as C,c as w,d as T,s as E}from"./types-DlgewCca.js";function D(e,t){switch(e){case`term_rule`:return!t.term||!t.replacement?void 0:{kind:e,term:t.term,replacement:t.replacement,locale:t.locale||void 0,scope:t.scope||void 0};case`voice`:return!t.profile||!t.voice?void 0:{kind:e,profile:t.profile,voice:t.voice};case`move`:return!t.collection||!t.to?void 0:{kind:e,collection:t.collection,to:t.to}}}function O({id:e,label:t,value:n,onChange:i}){return M.jsxs(`div`,{className:`flex min-w-40 flex-1 flex-col gap-1`,children:[M.jsx(s,{htmlFor:e,className:`text-[11px] text-muted-foreground`,children:t}),M.jsx(r,{id:e,value:n,onChange:e=>i(e.target.value)})]})}function k({answer:e,onlyChanged:t}){let n=e.scopes.filter(e=>e.changed).reduce((e,t)=>e+t.blocks,0),r=e.unavailable.find(e=>e.startsWith(`over_limit`)),i=[{id:`governed`,value:n,label:d(`g6mA40FGR8O`,`blocks governed differently`)},{id:`stale`,value:e.totals.would_stale,label:d(`6hTELkDWm71`,`approvals going stale`),tone:e.totals.would_stale>0?`warning`:`default`},{id:`tokens`,value:e.totals.token_estimate,label:d(`46CH3lvvHe0`,`tokens to re-draft`)}],o=e.scopes.filter(e=>!t||e.changed).flatMap(e=>(e.locales.length?e.locales:[void 0]).map(t=>({scope:e,locale:t}))).filter(e=>!t||!e.locale||e.locale.changed);return M.jsxs(`div`,{className:`flex flex-col gap-4`,children:[M.jsxs(`div`,{className:`flex flex-wrap items-start gap-x-7 gap-y-3`,children:[M.jsx(c,{items:i}),M.jsx(`div`,{className:`flex flex-col items-start`,title:r,"data-testid":`impact-over-limit`,children:a(`khlI80D5U9g`,`{=m0}–{/=m0} {=m1} {value} {/=m1}`,{"=m0":M.jsx(`span`,{className:`text-2xl font-semibold text-muted-foreground`,children:`–`}),"=m1":M.jsx(`span`,{className:`text-[11px] text-muted-foreground`,children:r?d(`b5VuJKJpveO`,`over a limit (not measured here)`):d(`gO9dCDPEykw`,`over a limit`)})},{value:r?d(`b5VuJKJpveO`,`over a limit (not measured here)`):d(`gO9dCDPEykw`,`over a limit`)})})]}),M.jsx(`div`,{className:`overflow-x-auto rounded-xl border bg-card`,children:M.jsxs(`table`,{className:`w-full text-sm`,"data-testid":`impact-table`,children:[M.jsx(`thead`,{children:M.jsxs(`tr`,{className:`text-left text-[11px] text-muted-foreground`,children:[M.jsx(`th`,{className:`px-3 py-2 font-medium`,children:d(`3aIegyqrLuO`,`Collection`)}),M.jsx(`th`,{className:`px-3 py-2 font-medium`,children:d(`9oHeWwhfoB6`,`Language`)}),M.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:d(`84cgxGXko6U`,`Blocks`)}),M.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:d(`fwjQnAPCRRm`,`Approvals`)}),M.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:d(`7duIMByk5iP`,`Going stale`)}),M.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:d(`aihusBZHvT6`,`Tokens`)})]})}),M.jsx(`tbody`,{className:`tabular-nums`,children:o.length===0?M.jsx(`tr`,{children:M.jsx(`td`,{colSpan:6,className:`px-3 py-4 text-center text-xs text-muted-foreground`,children:d(`fUnEsgqFHLy`,`The change reaches no block.`)})}):o.map(({scope:e,locale:t})=>M.jsxs(`tr`,{className:`border-t`,"data-changed":t?t.changed:e.changed,children:[M.jsx(`td`,{className:`px-3 py-2`,translate:`no`,children:e.collection}),M.jsx(`td`,{className:`px-3 py-2 font-mono text-xs`,translate:`no`,children:t?.locale??`–`}),M.jsx(`td`,{className:`px-3 py-2 text-right`,children:e.blocks}),M.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?.current??d(`xwcS9zjCTo`,`–`)}),M.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?M.jsx(`span`,{className:t.would_stale>0?`text-warning-ink`:void 0,children:t.would_stale}):d(`xwdbvJCmOV`,`–`)}),M.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?.token_estimate??e.source_tokens})]},`${e.collection}:${t?.locale??``}`))})]})})]})}function A({source:e,initial:t,onApply:r,applyNote:a,className:o}){let[s,c]=j.useState(`term_rule`),[l,p]=j.useState({term:t?.term??``,replacement:t?.replacement??``,locale:t?.locale??``}),[m,h]=j.useState(!0),[g,_]=j.useState(!0),[v,y]=j.useState(void 0),[b,x]=j.useState(void 0),[S,T]=j.useState(!1),A=e=>t=>p(n=>({...n,[e]:t})),N=D(s,l),P=async()=>{if(N&&e.impact){T(!0),x(void 0);try{y(await e.impact(N)),h(!1)}catch(e){x(e instanceof Error?e:Error(String(e)))}finally{T(!1)}}},F;if(!e.impact)return null;switch(s){case`term_rule`:F=M.jsxs(M.Fragment,{children:[M.jsx(O,{id:`impact-term`,label:d(`4Q2B9Kho0VG`,`Term`),value:l.term??``,onChange:A(`term`)}),M.jsx(O,{id:`impact-replacement`,label:d(`cDCgnyB9F9D`,`Use instead`),value:l.replacement??``,onChange:A(`replacement`)}),M.jsx(O,{id:`impact-locale`,label:d(`8oGG58QHtUt`,`Language (optional)`),value:l.locale??``,onChange:A(`locale`)})]});break;case`voice`:F=M.jsxs(M.Fragment,{children:[M.jsx(O,{id:`impact-profile`,label:d(`dPXzQiSN9EH`,`Place`),value:l.profile??``,onChange:A(`profile`)}),M.jsx(O,{id:`impact-voice`,label:d(`8G5KWxxg6nB`,`Voice profile`),value:l.voice??``,onChange:A(`voice`)})]});break;case`move`:F=M.jsxs(M.Fragment,{children:[M.jsx(O,{id:`impact-collection`,label:d(`3aIegyqrLuO`,`Collection`),value:l.collection??``,onChange:A(`collection`)}),M.jsx(O,{id:`impact-to`,label:d(`ffvnuRh7jwk`,`To place`),value:l.to??``,onChange:A(`to`)})]})}let I=M.jsx(n,{size:`sm`,disabled:!r||!v?.evaluated||!N,onClick:()=>N&&r?.(N),children:d(`2AkMt7NIkOo`,`Apply`)});return M.jsx(`div`,{className:o,"data-testid":`impact-preview`,children:M.jsxs(`div`,{className:`flex flex-col gap-4`,children:[M.jsxs(`section`,{className:`flex flex-col gap-3 rounded-xl border bg-card p-4`,children:[M.jsxs(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[M.jsxs(i,{type:`single`,variant:`outline`,size:`sm`,value:s,onValueChange:e=>e&&(c(e),h(!0)),"aria-label":d(`ljPY01yGMur`,`Kind of change`),disabled:!m,children:[M.jsx(f,{value:`term_rule`,className:`text-xs`,children:d(`8ohKJQ7LQW8`,`Term rule`)}),M.jsx(f,{value:`voice`,className:`text-xs`,children:d(`8G5KWxxg6nB`,`Voice profile`)}),M.jsx(f,{value:`move`,className:`text-xs`,children:d(`78o08X8Urp0`,`Move a collection`)})]}),!m&&M.jsxs(`div`,{className:`flex items-center gap-4`,children:[M.jsx(n,{size:`sm`,variant:`outline`,onClick:()=>h(!0),children:d(`lcruoovbC6Q`,`Edit change`)}),r?I:M.jsx(u,{content:a??d(`gwBxRB4CyFJ`,`A person applies the change through a change set`),children:M.jsx(`span`,{children:I})})]})]}),M.jsxs(`fieldset`,{disabled:!m,className:`flex flex-wrap items-end gap-3`,children:[F,m&&M.jsx(n,{size:`sm`,onClick:P,disabled:!N||S,children:d(`lwQAj2dq2Eg`,`Preview`)})]})]}),S?M.jsx(w,{rows:4}):b?M.jsx(E,{error:b}):v?M.jsxs(M.Fragment,{children:[M.jsx(C,{notes:[...v.unsupported?[v.unsupported]:[],...v.notes],className:`mb-0`}),v.evaluated&&M.jsxs(M.Fragment,{children:[M.jsxs(i,{type:`single`,variant:`outline`,size:`sm`,value:g?`changed`:`all`,onValueChange:e=>e&&_(e===`changed`),"aria-label":d(`1lU0nO3j3ex`,`Rows to show`),className:`self-start`,children:[M.jsx(f,{value:`changed`,className:`text-xs`,children:d(`O8qsZMiwo2`,`Affected`)}),M.jsx(f,{value:`all`,className:`text-xs`,children:d(`cl2nSvdjdHI`,`All collections`)})]}),M.jsx(k,{answer:v,onlyChanged:g})]})]}):null]})})}var j,M;function N(){return(N=e((()=>{o(),j=t(),l(),T(),M=p()})))()}var P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z;function Q(){return(Q=e((()=>{b(),N(),h(),y(),g(),P=p(),F={title:`Context/Explore`,component:S,parameters:{layout:`fullscreen`},decorators:[e=>P.jsx(`div`,{style:{padding:24},children:P.jsx(e,{})})]},I={project:`kapimart`},L=()=>{},R={render:()=>P.jsx(S,{source:_(),node:{kind:`block`,id:`faq`},project:`KapiMart`,scope:I,onOpen:L})},z={render:()=>P.jsx(S,{source:_(),node:{kind:`concept`,id:`km-100`},project:`KapiMart`,scope:I,onOpen:L})},B={render:()=>P.jsx(S,{source:_(),node:{kind:`point`,id:`kapimart/web`},project:`KapiMart`,scope:I,onOpen:L})},V={render:()=>P.jsx(S,{source:_(),project:`KapiMart`,scope:I,onOpen:L})},H={render:()=>P.jsx(S,{source:_(),node:{kind:`block`,id:`missing`},project:`KapiMart`,scope:I,onOpen:L})},U={...v,tiles:v.tiles.slice(1,2)},W={...v,tiles:Array.from({length:24},(e,t)=>({ref:{kind:`point`,id:`product-with-a-long-name-${t}/channel-${t}`,label:`product-with-a-long-name-${t}/channel-${t}`},blocks:Math.round(400/(t+1)),translatable:1,health:t%7==3?{stale:2}:t%9==4?{over_limit:1}:{}}))},G={...v,tiles:[],blocks:0},K={render:()=>P.jsxs(`div`,{style:{display:`grid`,gap:32},children:[P.jsx(m,{summary:U}),P.jsx(m,{summary:W}),P.jsx(m,{summary:G}),P.jsx(`div`,{style:{width:224},children:P.jsx(m,{summary:v,current:`kapimart/web`,compact:!0})})]})},q={render:()=>P.jsx(S,{source:_(),node:{kind:`decision`,id:`web/en/faq.md|u-faq|fr`},project:`KapiMart`,scope:I,onOpen:L})},J={render:()=>P.jsx(S,{source:_({venue:`local`}),node:{kind:`decision`,id:`web/en/faq.md|u-faq|fr`},project:`KapiMart`,scope:I,onOpen:L,onSendBack:L})},Y={render:()=>P.jsx(`div`,{style:{maxWidth:320},children:P.jsx(x,{source:_({venue:`local`}),block:`faq`})})},X={render:()=>P.jsx(A,{source:_(),initial:{term:`prod`,replacement:`production`}})},Z=[`Block`,`Term`,`Place`,`ProjectMapPage`,`NotFound`,`MapStates`,`DecidedUnderServer`,`DecidedUnderLocal`,`WhyLocal`,`Impact`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      source={makeExploreSource()}
      node={{ kind: "block", id: "faq" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...R.parameters?.docs?.source},description:{story:`A block: its terms, blocks like it, decisions, its file and where it is shown.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      source={makeExploreSource()}
      node={{ kind: "concept", id: "km-100" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...z.parameters?.docs?.source},description:{story:`A term: where it is used, the uses that break it, the terms beside it.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      source={makeExploreSource()}
      node={{ kind: "point", id: "kapimart/web" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...B.parameters?.docs?.source},description:{story:`A place: its files and kinds of block, its collections and its voice.`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage source={makeExploreSource()} project="KapiMart" scope={scope} onOpen={noop} />
  ),
}`,...V.parameters?.docs?.source},description:{story:`No node chosen: the project map is the page.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      source={makeExploreSource()}
      node={{ kind: "block", id: "missing" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...H.parameters?.docs?.source},description:{story:`A node the venue does not hold.`,...H.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source},description:{story:`The map with one tile, many tiles with long names, and none.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      source={makeExploreSource()}
      node={{ kind: "decision", id: "web/en/faq.md|u-faq|fr" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...q.parameters?.docs?.source},description:{story:`A decision on a venue that cannot reconstruct its context: every rule says so.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      source={makeExploreSource({ venue: "local" })}
      node={{ kind: "decision", id: "web/en/faq.md|u-faq|fr" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
      onSendBack={noop}
    />
  ),
}`,...J.parameters?.docs?.source},description:{story:`A decision whose voice profile has moved since, on a venue that reads the operation log.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <WhyPanel source={makeExploreSource({ venue: "local" })} block="faq" />
    </div>
  ),
}`,...Y.parameters?.docs?.source},description:{story:`The Why panel where the recipe is read and one binding wins.`,...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ImpactPreview
      source={makeExploreSource()}
      initial={{ term: "prod", replacement: "production" }}
    />
  ),
}`,...X.parameters?.docs?.source},description:{story:`A proposed term rule, before it is previewed.`,...X.parameters?.docs?.description}}}})))()}Q();export{R as Block,J as DecidedUnderLocal,q as DecidedUnderServer,X as Impact,K as MapStates,H as NotFound,B as Place,V as ProjectMapPage,z as Term,Y as WhyLocal,Z as __namedExportsOrder,F as default};