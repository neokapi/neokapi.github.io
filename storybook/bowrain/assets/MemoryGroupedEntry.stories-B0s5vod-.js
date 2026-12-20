import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./MemoryGroupedEntry-B1xLArEh.js";function o(e,t){return{locale:e,text:t,runs:[{text:t}]}}var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),s=r(),t(),{fn:c}=__STORYBOOK_MODULE_TEST__,l=new Date().toISOString(),u={id:`tm-basic`,project_id:`webapp`,hint_src_lang:`en-US`,variants:{"en-US":o(`en-US`,`The client library handles token refresh and session management.`),"fr-FR":o(`fr-FR`,`La bibliothèque cliente gère le renouvellement des jetons et la gestion des sessions.`),"de-DE":o(`de-DE`,`Die Client-Bibliothek übernimmt die Token-Erneuerung und Sitzungsverwaltung.`),"ja-JP":o(`ja-JP`,`クライアントライブラリはトークンの更新とセッション管理を自動的に処理します。`)},created_at:l,updated_at:l},d={id:`tm-single`,project_id:``,hint_src_lang:`en-US`,variants:{"en-US":o(`en-US`,`This action cannot be undone.`),"fr-FR":o(`fr-FR`,`Cette action ne peut pas être annulée.`)},created_at:l,updated_at:l},f={...u,id:`tm-many`,variants:{...u.variants,"it-IT":o(`it-IT`,`Il client gestisce...`),"pt-BR":o(`pt-BR`,`O cliente gerencia...`),"ar-SA":o(`ar-SA`,`مكتبة العميل...`),"ko-KR":o(`ko-KR`,`클라이언트 라이브러리...`),"zh-CN":o(`zh-CN`,`客户端库...`),"sv-SE":o(`sv-SE`,`Klientbiblioteket...`),"nb-NO":o(`nb-NO`,`Klientbiblioteket...`),"es-ES":o(`es-ES`,`La biblioteca cliente...`),"nl-NL":o(`nl-NL`,`De clientbibliotheek...`),"pl-PL":o(`pl-PL`,`Biblioteka klienta...`)}},p={title:`Resource Browser/MemoryGroupedEntry`,component:a,tags:[`autodocs`],decorators:[e=>(0,s.jsx)(`div`,{style:{maxWidth:700,padding:16},children:(0,s.jsx)(e,{})})],parameters:{docs:{description:{component:`Expandable card for a multilingual content-memory entry. The hint_src_lang variant is shown as the header; every other variant is rendered beneath.`}}}},m={args:{entry:u,selected:!1,onToggleSelect:c(),onEditVariant:c(),onDelete:c()}},h={args:{entry:u,selected:!0,onToggleSelect:c(),onEditVariant:c(),onDelete:c()}},g={args:{entry:d,selected:!1,onToggleSelect:c(),onEditVariant:c(),onDelete:c()}},_={args:{entry:u,selected:!1,visibleLocales:[`fr-FR`,`de-DE`],onToggleSelect:c(),onEditVariant:c(),onDelete:c()}},v={args:{entry:u,selected:!1,visibleLocales:[`fr-FR`],onToggleSelect:c(),onEditVariant:c(),onDelete:c()}},y={args:{entry:f,selected:!1,onToggleSelect:c(),onEditVariant:c(),onDelete:c()}},b={render:()=>(0,s.jsxs)(`div`,{className:`space-y-2`,children:[(0,s.jsx)(a,{entry:u,selected:!1,onToggleSelect:c(),onEditVariant:c(),onDelete:c()}),(0,s.jsx)(a,{entry:d,selected:!0,onToggleSelect:c(),onEditVariant:c(),onDelete:c()})]})},x=[`AutoExpanded`,`Selected`,`SingleTranslation`,`FilteredByLocale`,`SingleLocaleFilter`,`ManyTargetsCollapsed`,`MultipleEntries`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    entry: basicEntry,
    selected: false,
    onToggleSelect: fn(),
    onEditVariant: fn(),
    onDelete: fn(),
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    entry: basicEntry,
    selected: true,
    onToggleSelect: fn(),
    onEditVariant: fn(),
    onDelete: fn(),
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    entry: singleTarget,
    selected: false,
    onToggleSelect: fn(),
    onEditVariant: fn(),
    onDelete: fn(),
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    entry: basicEntry,
    selected: false,
    visibleLocales: ["fr-FR", "de-DE"],
    onToggleSelect: fn(),
    onEditVariant: fn(),
    onDelete: fn(),
  },
}`,..._.parameters?.docs?.source},description:{story:`Only shows variants for the specified locales; count shows "visible/total".`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    entry: basicEntry,
    selected: false,
    visibleLocales: ["fr-FR"],
    onToggleSelect: fn(),
    onEditVariant: fn(),
    onDelete: fn(),
  },
}`,...v.parameters?.docs?.source},description:{story:`Single locale filter — only French.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    entry: manyTargets,
    selected: false,
    onToggleSelect: fn(),
    onEditVariant: fn(),
    onDelete: fn(),
  },
}`,...y.parameters?.docs?.source},description:{story:`Entries with 10+ non-source variants stay collapsed by default.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="space-y-2">
      <MemoryGroupedEntry
        entry={basicEntry}
        selected={false}
        onToggleSelect={fn()}
        onEditVariant={fn()}
        onDelete={fn()}
      />
      <MemoryGroupedEntry
        entry={singleTarget}
        selected={true}
        onToggleSelect={fn()}
        onEditVariant={fn()}
        onDelete={fn()}
      />
    </div>
  ),
}`,...b.parameters?.docs?.source}}}})))()}S();export{m as AutoExpanded,_ as FilteredByLocale,y as ManyTargetsCollapsed,b as MultipleEntries,h as Selected,v as SingleLocaleFilter,g as SingleTranslation,x as __namedExportsOrder,p as default};