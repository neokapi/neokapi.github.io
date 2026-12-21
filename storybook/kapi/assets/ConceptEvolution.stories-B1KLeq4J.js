import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{pd as t}from"./iframe-D6mn4Wap.js";import{a as n,c as r,i,n as a,o,r as s,s as c,t as l}from"./evolution-model-DW7jWCOZ.js";function u(){return{concept:{id:`c-folder`,domain:`ui`,source:`brand_vocabulary`,definition:`A named container that groups files and other folders.`,createdAt:`2023-01-01T00:00:00.000Z`,updatedAt:`2025-01-01T00:00:00.000Z`,terms:[{text:`directory`,locale:`en`,status:`deprecated`,note:`Legacy term — replaced by 'folder' in the 2024 voice refresh.`,validity:{validFrom:`2023-01-01T00:00:00.000Z`,validTo:`2024-06-01T00:00:00.000Z`}},{text:`folder`,locale:`en`,status:`preferred`,validity:{validFrom:`2024-06-01T00:00:00.000Z`}},{text:`Ordner`,locale:`de`,status:`approved`,validity:{validFrom:`2023-01-01T00:00:00.000Z`}},{text:`mappe`,locale:`nb`,status:`preferred`,validity:{validFrom:`2024-01-01T00:00:00.000Z`,tags:{market:`nordics`}}},{text:`dossier`,locale:`fr`,status:`approved`,validity:{validFrom:`2024-03-01T00:00:00.000Z`}}]},relations:[{id:`rel-explorer`,sourceId:`c-folder`,targetId:`c-explorer`,type:`COMPETITOR`,note:`Competing 'Explorer' concept tracked for disambiguation.`,validity:{validFrom:`2025-01-01T00:00:00.000Z`}}],neighbourLabels:{"c-explorer":`Explorer`},timeline:[{id:`ev-create`,kind:`create`,at:`2023-01-01T00:00:00.000Z`,actor:`Aria`,summary:`Created concept “folder”`,ref:`rev-1`},{id:`ev-rev-de`,kind:`revision`,at:`2023-02-15T00:00:00.000Z`,actor:`Aria`,summary:`Added German term “Ordner”`,ref:`rev-2`},{id:`ev-rev-nb`,kind:`revision`,at:`2024-01-01T00:00:00.000Z`,actor:`Nils`,summary:`Added Norwegian term “mappe” for the Nordics market`,ref:`rev-3`},{id:`ev-status-folder`,kind:`status`,at:`2024-06-01T00:00:00.000Z`,actor:`Aria`,summary:`Promoted “folder” to preferred (en)`,ref:`rev-4`},{id:`ev-changeset-rename`,kind:`changeset`,at:`2024-06-01T00:00:00.000Z`,actor:`Aria`,summary:`Rename directory→folder merged`,ref:`cs1`,detail:`Deprecated “directory” and blessed “folder” across the term base.`},{id:`ev-obs-competitor`,kind:`observation`,at:`2025-01-01T00:00:00.000Z`,actor:`Priya`,summary:`Logged competitor usage of “Explorer”`,detail:`A rival product calls the same surface “Explorer”.`},{id:`ev-comment`,kind:`comment`,at:`2025-02-10T00:00:00.000Z`,actor:`Léa`,summary:`Discussed keeping the deprecated term visible`,detail:`Keep “directory” listed so writers know what replaced it.`},{id:`ev-rev-fr`,kind:`revision`,at:`2024-03-01T00:00:00.000Z`,actor:`Léa`,summary:`Added French term “dossier”`,ref:`rev-5`}],markets:h}}function d(e,t,n,r){let i=Date.parse(t);return Array.from({length:n},(t,n)=>{let a=new Date(i+n*r*864e5).toISOString();return{id:`${e}-${n+1}`,kind:`revision`,at:a,actor:n%2==0?`Aria`:`Léa`,summary:`Copy tweak #${n+1}`,ref:`${e}-rev-${n+1}`}})}function f(){let e=u(),t=[...d(`burst-a`,`2024-03-04T00:00:00.000Z`,6,2),...d(`burst-b`,`2025-02-03T00:00:00.000Z`,6,1)];return{...e,timeline:[...e.timeline??[],...t]}}function p(){return{concept:{id:`c-folder`,domain:`ui`,source:`brand_vocabulary`,definition:`A named container that groups files and other folders.`,createdAt:`2023-01-01T00:00:00.000Z`,updatedAt:`2025-01-01T00:00:00.000Z`,terms:g.map(e=>({text:e.text,locale:e.locale,status:e.locale===`en`?`preferred`:`approved`,validity:{validFrom:e.validFrom??`2023-01-01T00:00:00.000Z`,...e.market?{tags:{market:e.market}}:{}}}))},markets:h}}var m,h,g;function _(){return(_=e((()=>{m=`2026-06-14T00:00:00.000Z`,h=[{name:`Nordics`,locales:[`nb-NO`,`nb`]},{name:`DACH`,locales:[`de-DE`,`de`]}],g=[{locale:`en`,text:`folder`},{locale:`de`,text:`Ordner`,validFrom:`2023-06-01T00:00:00.000Z`,market:`dach`},{locale:`fr`,text:`dossier`,validFrom:`2023-09-01T00:00:00.000Z`},{locale:`es`,text:`carpeta`,validFrom:`2024-01-01T00:00:00.000Z`},{locale:`it`,text:`cartella`,validFrom:`2024-04-01T00:00:00.000Z`},{locale:`nb`,text:`mappe`,validFrom:`2024-07-01T00:00:00.000Z`,market:`nordics`},{locale:`sv`,text:`mapp`,validFrom:`2024-10-01T00:00:00.000Z`},{locale:`ja`,text:`フォルダー`,validFrom:`2025-01-01T00:00:00.000Z`}]})))()}function v({width:e,children:t}){return y.jsx(`div`,{className:`bg-background p-6`,children:y.jsx(`div`,{className:`rounded-xl border bg-card p-4`,style:{width:e,maxWidth:`100%`},children:t})})}var y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{i(),r(),o(),a(),_(),y=t(),b=e=>l(e,{now:m}),x={title:`Concept UI/Evolution/ConceptEvolution`,component:s,parameters:{layout:`fullscreen`}},S={render:()=>y.jsx(v,{width:960,children:y.jsx(s,{model:b(u())})})},C={render:()=>y.jsx(v,{width:360,children:y.jsx(s,{model:b(u())})})},w={render:()=>y.jsx(v,{width:960,children:y.jsx(s,{model:b(f())})})},T={render:()=>y.jsx(v,{width:960,children:y.jsx(s,{model:b(p())})})},E={render:()=>y.jsx(v,{width:960,children:y.jsx(s,{model:b({concept:{id:`c-folder`,domain:`ui`,source:`brand_vocabulary`,definition:`A named container that groups files and other folders.`,createdAt:`2026-05-20T00:00:00.000Z`,terms:[{text:`folder`,locale:`en`,status:`preferred`}]}})})})},D={render:()=>y.jsx(v,{width:`100%`,children:y.jsx(n,{model:b(u())})})},O={render:()=>y.jsx(v,{width:460,children:y.jsx(c,{model:b(f())})})},k=[`RoadmapWide`,`NarrowFold`,`Dense`,`ManyLanguages`,`Sparse`,`RoadmapOnly`,`GraphOnly`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Frame width={960}>
      <ConceptEvolution model={model(richEvolution())} />
    </Frame>
  ),
}`,...S.parameters?.docs?.source},description:{story:'Wide: the horizontal roadmap. The running example — `directory → folder` in\nen, a Norwegian sibling (`mappe`) branching in, German, and French — with the\nshared context track (a locale introduced, a governed change-set) above the\nlanguage lanes, validity bars, and a "now" edge.',...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Frame width={360}>
      <ConceptEvolution model={model(richEvolution())} />
    </Frame>
  ),
}`,...C.parameters?.docs?.source},description:{story:`The SAME model in a narrow container folds to the vertical git-graph — the
renderer is chosen from the container's own width, so the panel adapts whether
it sits in a wide row or a tight desktop pane. No horizontal scroll.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Frame width={960}>
      <ConceptEvolution model={model(denseEvolution())} />
    </Frame>
  ),
}`,...w.parameters?.docs?.source},description:{story:`Dense history: bursts of routine edits collapse into "N changes" clouds while
the milestones that matter — the rename, the change-set, the sibling — stay
discrete. Click a cloud (git-graph) to expand it.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Frame width={960}>
      <ConceptEvolution model={model(manyLanguageEvolution())} />
    </Frame>
  ),
}`,...T.parameters?.docs?.source},description:{story:`Many languages: the focused few render in full; the long tail folds into a
"+N more languages" band — awareness of the rest without drowning the ones you
work in. Expand it to see them all.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Frame width={960}>
      <ConceptEvolution model={model(sparseEvolution())} />
    </Frame>
  ),
}`,...E.parameters?.docs?.source},description:{story:`A brand-new concept: just its genesis, no archaeology required.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Frame width="100%">
      <EvolutionRoadmap model={model(richEvolution())} />
    </Frame>
  ),
}`,...D.parameters?.docs?.source},description:{story:`The horizontal roadmap on its own (forced, regardless of width).`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Frame width={460}>
      <EvolutionGraph model={model(denseEvolution())} />
    </Frame>
  ),
}`,...O.parameters?.docs?.source},description:{story:`The vertical git-graph on its own (forced, regardless of width).`,...O.parameters?.docs?.description}}}})))()}A();export{w as Dense,O as GraphOnly,T as ManyLanguages,C as NarrowFold,D as RoadmapOnly,S as RoadmapWide,E as Sparse,k as __namedExportsOrder,x as default};