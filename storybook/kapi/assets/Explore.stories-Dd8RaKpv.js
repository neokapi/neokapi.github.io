import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Au as t,Dr as n,Er as r,Ou as i,_f as a,cs as o,js as s,ku as c,s as l,v as u,wa as d,zd as f,zo as p}from"./iframe-DfkeJM3g.js";import{c as m,l as h,n as g,r as _,t as v}from"./explore-fixtures-BGuyQPbX.js";import{i as y,n as b,r as x,t as S}from"./FocusPage-BLoMdTqf.js";import{a as C,c as w,d as T,s as ee}from"./types-Gz0Rjezi.js";import{i as E,r as D}from"./fixtures-D6UrN_Bl.js";function te(e,t){switch(e){case`term_rule`:return!t.term||!t.replacement?void 0:{kind:e,term:t.term,replacement:t.replacement,locale:t.locale||void 0,scope:t.scope||void 0};case`voice`:return!t.profile||!t.voice?void 0:{kind:e,profile:t.profile,voice:t.voice};case`move`:return!t.collection||!t.to?void 0:{kind:e,collection:t.collection,to:t.to}}}function O({id:e,label:t,value:n,onChange:r}){return N.jsxs(`div`,{className:`flex min-w-40 flex-1 flex-col gap-1`,children:[N.jsx(s,{htmlFor:e,className:`text-[11px] text-muted-foreground`,children:t}),N.jsx(p,{id:e,value:n,onChange:e=>r(e.target.value)})]})}function k(e){return Number(e.toPrecision(2))}function A({answer:e,onlyChanged:t}){let n=e.scopes.filter(e=>e.changed).reduce((e,t)=>e+t.blocks,0),r=e.unavailable.find(e=>e.startsWith(`over_limit`)),a=[{id:`governed`,value:n,label:i(`g6mA40FGR8O`,`blocks governed differently`)},{id:`stale`,value:e.totals.would_stale,label:i(`6hTELkDWm71`,`approvals going stale`),tone:e.totals.would_stale>0?`warning`:`default`},{id:`tokens`,value:k(e.totals.token_estimate),label:i(`46CH3lvvHe0`,`tokens to re-draft`)}],o=e.scopes.filter(e=>!t||e.changed).flatMap(e=>(e.locales.length?e.locales:[void 0]).map(t=>({scope:e,locale:t}))).filter(e=>!t||!e.locale||e.locale.changed);return N.jsxs(`div`,{className:`flex flex-col gap-4`,children:[N.jsxs(`div`,{className:`flex flex-wrap items-start gap-x-7 gap-y-3`,children:[N.jsx(u,{items:a}),N.jsx(`div`,{className:`flex flex-col items-start`,title:r,"data-testid":`impact-over-limit`,children:c(`khlI80D5U9g`,`{=m0}–{/=m0} {=m1} {value} {/=m1}`,{"=m0":N.jsx(`span`,{className:`text-2xl font-semibold text-muted-foreground`,children:`–`}),"=m1":N.jsx(`span`,{className:`text-[11px] text-muted-foreground`,children:r?i(`b5VuJKJpveO`,`over a limit (not measured here)`):i(`gO9dCDPEykw`,`over a limit`)})},{value:r?i(`b5VuJKJpveO`,`over a limit (not measured here)`):i(`gO9dCDPEykw`,`over a limit`)})})]}),N.jsx(`div`,{className:`overflow-x-auto rounded-xl border bg-card`,children:N.jsxs(`table`,{className:`w-full text-sm`,"data-testid":`impact-table`,children:[N.jsx(`thead`,{children:N.jsxs(`tr`,{className:`text-left text-[11px] text-muted-foreground`,children:[N.jsx(`th`,{className:`px-3 py-2 font-medium`,children:i(`3aIegyqrLuO`,`Collection`)}),N.jsx(`th`,{className:`px-3 py-2 font-medium`,children:i(`9oHeWwhfoB6`,`Language`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:i(`84cgxGXko6U`,`Blocks`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:i(`fwjQnAPCRRm`,`Approvals`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:i(`7duIMByk5iP`,`Going stale`)}),N.jsx(`th`,{className:`px-3 py-2 text-right font-medium`,children:i(`aihusBZHvT6`,`Tokens`)})]})}),N.jsx(`tbody`,{className:`tabular-nums`,children:o.length===0?N.jsx(`tr`,{children:N.jsx(`td`,{colSpan:6,className:`px-3 py-4 text-center text-xs text-muted-foreground`,children:i(`fUnEsgqFHLy`,`The change reaches no block.`)})}):o.map(({scope:e,locale:t})=>N.jsxs(`tr`,{className:`border-t`,"data-changed":t?t.changed:e.changed,children:[N.jsx(`td`,{className:`px-3 py-2`,translate:`no`,children:e.collection}),N.jsx(`td`,{className:`px-3 py-2 font-mono text-xs`,translate:`no`,children:t?.locale??`–`}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:e.blocks}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?.current??i(`xwcS9zjCTo`,`–`)}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?N.jsx(`span`,{className:t.would_stale>0?`text-warning-ink`:void 0,children:t.would_stale}):i(`xwdbvJCmOV`,`–`)}),N.jsx(`td`,{className:`px-3 py-2 text-right`,children:t?k(t.token_estimate):i(`xwdbvJCmOV`,`–`)})]},`${e.collection}:${t?.locale??``}`))})]})})]})}function j({source:e,initial:t,onApply:a,applyNote:s,className:c}){let[l,u]=M.useState(`term_rule`),[f,p]=M.useState({term:t?.term??``,replacement:t?.replacement??``,locale:t?.locale??``}),[m,h]=M.useState(!0),[g,_]=M.useState(!0),[v,y]=M.useState(void 0),[b,x]=M.useState(void 0),[S,T]=M.useState(!1),E=e=>t=>p(n=>({...n,[e]:t})),D=te(l,f),k=async()=>{if(D&&e.impact){T(!0),x(void 0);try{y(await e.impact(D)),h(!1)}catch(e){x(e instanceof Error?e:Error(String(e)))}finally{T(!1)}}},j;if(!e.impact)return null;switch(l){case`term_rule`:j=N.jsxs(N.Fragment,{children:[N.jsx(O,{id:`impact-term`,label:i(`4Q2B9Kho0VG`,`Term`),value:f.term??``,onChange:E(`term`)}),N.jsx(O,{id:`impact-replacement`,label:i(`cDCgnyB9F9D`,`Use instead`),value:f.replacement??``,onChange:E(`replacement`)}),N.jsx(O,{id:`impact-locale`,label:i(`8oGG58QHtUt`,`Language (optional)`),value:f.locale??``,onChange:E(`locale`)})]});break;case`voice`:j=N.jsxs(N.Fragment,{children:[N.jsx(O,{id:`impact-profile`,label:i(`dPXzQiSN9EH`,`Place`),value:f.profile??``,onChange:E(`profile`)}),N.jsx(O,{id:`impact-voice`,label:i(`8G5KWxxg6nB`,`Voice profile`),value:f.voice??``,onChange:E(`voice`)})]});break;case`move`:j=N.jsxs(N.Fragment,{children:[N.jsx(O,{id:`impact-collection`,label:i(`3aIegyqrLuO`,`Collection`),value:f.collection??``,onChange:E(`collection`)}),N.jsx(O,{id:`impact-to`,label:i(`ffvnuRh7jwk`,`To place`),value:f.to??``,onChange:E(`to`)})]})}let P=N.jsx(o,{size:`sm`,disabled:!a||!v?.evaluated||!D,onClick:()=>D&&a?.(D),children:i(`2AkMt7NIkOo`,`Apply`)});return N.jsx(`div`,{className:c,"data-testid":`impact-preview`,children:N.jsxs(`div`,{className:`flex flex-col gap-4`,children:[N.jsxs(`section`,{className:`flex flex-col gap-3 rounded-xl border bg-card p-4`,children:[N.jsxs(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[N.jsxs(r,{type:`single`,variant:`outline`,size:`sm`,value:l,onValueChange:e=>e&&(u(e),h(!0)),"aria-label":i(`ljPY01yGMur`,`Kind of change`),disabled:!m,children:[N.jsx(n,{value:`term_rule`,className:`text-xs`,children:i(`8ohKJQ7LQW8`,`Term rule`)}),N.jsx(n,{value:`voice`,className:`text-xs`,children:i(`8G5KWxxg6nB`,`Voice profile`)}),N.jsx(n,{value:`move`,className:`text-xs`,children:i(`78o08X8Urp0`,`Move a collection`)})]}),!m&&N.jsxs(`div`,{className:`flex items-center gap-4`,children:[N.jsx(o,{size:`sm`,variant:`outline`,onClick:()=>h(!0),children:i(`lcruoovbC6Q`,`Edit change`)}),a?P:N.jsx(d,{content:s??i(`gwBxRB4CyFJ`,`A person applies the change through a change set`),children:N.jsx(`span`,{children:P})})]})]}),N.jsxs(`fieldset`,{disabled:!m,className:`flex flex-wrap items-end gap-3`,children:[j,m&&N.jsx(o,{size:`sm`,onClick:k,disabled:!D||S,children:i(`lwQAj2dq2Eg`,`Preview`)})]})]}),S?N.jsx(w,{rows:4}):b?N.jsx(ee,{error:b}):v?N.jsxs(N.Fragment,{children:[N.jsx(C,{notes:[...v.unsupported?[v.unsupported]:[],...v.notes],className:`mb-0`}),v.evaluated&&N.jsxs(N.Fragment,{children:[N.jsxs(r,{type:`single`,variant:`outline`,size:`sm`,value:g?`changed`:`all`,onValueChange:e=>e&&_(e===`changed`),"aria-label":i(`1lU0nO3j3ex`,`Rows to show`),className:`self-start`,children:[N.jsx(n,{value:`changed`,className:`text-xs`,children:i(`O8qsZMiwo2`,`Affected`)}),N.jsx(n,{value:`all`,className:`text-xs`,children:i(`cl2nSvdjdHI`,`All collections`)})]}),N.jsx(A,{answer:v,onlyChanged:g})]})]}):null]})})}var M,N;function P(){return(P=e((()=>{t(),M=a(),l(),T(),N=f()})))()}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{b(),P(),h(),y(),g(),D(),F=f(),I={title:`Context/Explore`,component:S,parameters:{layout:`fullscreen`},decorators:[e=>F.jsx(`div`,{style:{padding:24},children:F.jsx(e,{})})]},L={project:`kapimart`},R=()=>{},z={render:()=>F.jsx(S,{link:E,source:_(),node:{kind:`block`,id:`faq`},project:`KapiMart`,scope:L,onOpen:R})},B={render:()=>F.jsx(S,{link:E,source:_(),node:{kind:`concept`,id:`km-100`},project:`KapiMart`,scope:L,onOpen:R})},V={render:()=>F.jsx(S,{link:E,source:_(),node:{kind:`point`,id:`kapimart/web`},project:`KapiMart`,scope:L,onOpen:R})},H={render:()=>F.jsx(S,{link:E,source:_(),project:`KapiMart`,scope:L,onOpen:R})},U={render:()=>F.jsx(S,{link:E,source:_(),node:{kind:`block`,id:`missing`},project:`KapiMart`,scope:L,onOpen:R})},W={...v,tiles:v.tiles.slice(1,2)},G={...v,tiles:Array.from({length:24},(e,t)=>({ref:{kind:`point`,id:`product-with-a-long-name-${t}/channel-${t}`,label:`product-with-a-long-name-${t}/channel-${t}`},blocks:Math.round(400/(t+1)),translatable:1,health:t%7==3?{stale:2}:t%9==4?{over_limit:1}:{}}))},K={...v,tiles:[],blocks:0},q={render:()=>F.jsxs(`div`,{style:{display:`grid`,gap:32},children:[F.jsx(m,{summary:W}),F.jsx(m,{summary:G}),F.jsx(m,{summary:K}),F.jsx(`div`,{style:{width:224},children:F.jsx(m,{summary:v,current:`kapimart/web`,compact:!0})})]})},J={render:()=>F.jsx(S,{link:E,source:_(),node:{kind:`decision`,id:`web/en/faq.md|u-faq|fr`},project:`KapiMart`,scope:L,onOpen:R})},Y={render:()=>F.jsx(S,{link:E,source:_({venue:`local`}),node:{kind:`decision`,id:`web/en/faq.md|u-faq|fr`},project:`KapiMart`,scope:L,onOpen:R,onSendBack:R})},X={render:()=>F.jsx(`div`,{style:{maxWidth:320},children:F.jsx(x,{source:_({venue:`local`}),block:`faq`})})},Z={render:()=>F.jsx(j,{source:_(),initial:{term:`prod`,replacement:`production`}})},Q=[`Block`,`Term`,`Place`,`ProjectMapPage`,`NotFound`,`MapStates`,`DecidedUnderServer`,`DecidedUnderLocal`,`WhyLocal`,`Impact`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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