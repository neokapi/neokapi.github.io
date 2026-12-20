import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{pd as t}from"./iframe-CQGD10J9.js";import{d as n,u as r}from"./ExploreMap-BQrjr_Zf.js";import{a as i,i as a,n as o,t as s}from"./FocusPage-C17XxoRG.js";import{n as c,t as l}from"./ImpactPreview-DtSbD3Jh.js";import{n as u,r as d,t as f}from"./explore-fixtures-DLrebpfc.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{o(),c(),n(),i(),u(),p=t(),m={title:`Context/Explore`,component:s,parameters:{layout:`fullscreen`},decorators:[e=>(0,p.jsx)(`div`,{style:{padding:24},children:(0,p.jsx)(e,{})})]},h={project:`kapimart`},g=()=>{},_={render:()=>(0,p.jsx)(s,{source:d(),node:{kind:`block`,id:`faq`},project:`KapiMart`,scope:h,onOpen:g})},v={render:()=>(0,p.jsx)(s,{source:d(),node:{kind:`concept`,id:`km-100`},project:`KapiMart`,scope:h,onOpen:g})},y={render:()=>(0,p.jsx)(s,{source:d(),node:{kind:`point`,id:`kapimart/web`},project:`KapiMart`,scope:h,onOpen:g})},b={render:()=>(0,p.jsx)(s,{source:d(),project:`KapiMart`,scope:h,onOpen:g})},x={render:()=>(0,p.jsx)(s,{source:d(),node:{kind:`block`,id:`missing`},project:`KapiMart`,scope:h,onOpen:g})},S={...f,tiles:f.tiles.slice(1,2)},C={...f,tiles:Array.from({length:24},(e,t)=>({ref:{kind:`point`,id:`product-with-a-long-name-${t}/channel-${t}`,label:`product-with-a-long-name-${t}/channel-${t}`},blocks:Math.round(400/(t+1)),translatable:1,health:t%7==3?{stale:2}:t%9==4?{over_limit:1}:{}}))},w={...f,tiles:[],blocks:0},T={render:()=>(0,p.jsxs)(`div`,{style:{display:`grid`,gap:32},children:[(0,p.jsx)(r,{summary:S}),(0,p.jsx)(r,{summary:C}),(0,p.jsx)(r,{summary:w}),(0,p.jsx)(`div`,{style:{width:224},children:(0,p.jsx)(r,{summary:f,current:`kapimart/web`,compact:!0})})]})},E={render:()=>(0,p.jsx)(s,{source:d(),node:{kind:`decision`,id:`web/en/faq.md|u-faq|fr`},project:`KapiMart`,scope:h,onOpen:g})},D={render:()=>(0,p.jsx)(s,{source:d({venue:`local`}),node:{kind:`decision`,id:`web/en/faq.md|u-faq|fr`},project:`KapiMart`,scope:h,onOpen:g,onSendBack:g})},O={render:()=>(0,p.jsx)(`div`,{style:{maxWidth:320},children:(0,p.jsx)(a,{source:d({venue:`local`}),block:`faq`})})},k={render:()=>(0,p.jsx)(l,{source:d(),initial:{term:`prod`,replacement:`production`}})},A=[`Block`,`Term`,`Place`,`ProjectMapPage`,`NotFound`,`MapStates`,`DecidedUnderServer`,`DecidedUnderLocal`,`WhyLocal`,`Impact`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      source={makeExploreSource()}
      node={{ kind: "block", id: "faq" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,..._.parameters?.docs?.source},description:{story:`A block: its terms, blocks like it, decisions, its file and where it is shown.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      source={makeExploreSource()}
      node={{ kind: "concept", id: "km-100" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...v.parameters?.docs?.source},description:{story:`A term: where it is used, the uses that break it, the terms beside it.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      source={makeExploreSource()}
      node={{ kind: "point", id: "kapimart/web" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...y.parameters?.docs?.source},description:{story:`A place: its files and kinds of block, its collections and its voice.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage source={makeExploreSource()} project="KapiMart" scope={scope} onOpen={noop} />
  ),
}`,...b.parameters?.docs?.source},description:{story:`No node chosen: the project map is the page.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      source={makeExploreSource()}
      node={{ kind: "block", id: "missing" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...x.parameters?.docs?.source},description:{story:`A node the venue does not hold.`,...x.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:`The map with one tile, many tiles with long names, and none.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FocusPage
      source={makeExploreSource()}
      node={{ kind: "decision", id: "web/en/faq.md|u-faq|fr" }}
      project="KapiMart"
      scope={scope}
      onOpen={noop}
    />
  ),
}`,...E.parameters?.docs?.source},description:{story:`A decision on a venue that cannot reconstruct its context: every rule says so.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:`A decision whose voice profile has moved since, on a venue that reads the operation log.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ maxWidth: 320 }}>
      <WhyPanel source={makeExploreSource({ venue: "local" })} block="faq" />
    </div>
  ),
}`,...O.parameters?.docs?.source},description:{story:`The Why panel where the recipe is read and one binding wins.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ImpactPreview
      source={makeExploreSource()}
      initial={{ term: "prod", replacement: "production" }}
    />
  ),
}`,...k.parameters?.docs?.source},description:{story:`A proposed term rule, before it is previewed.`,...k.parameters?.docs?.description}}}})))()}j();export{_ as Block,D as DecidedUnderLocal,E as DecidedUnderServer,k as Impact,T as MapStates,x as NotFound,y as Place,b as ProjectMapPage,v as Term,O as WhyLocal,A as __namedExportsOrder,m as default};