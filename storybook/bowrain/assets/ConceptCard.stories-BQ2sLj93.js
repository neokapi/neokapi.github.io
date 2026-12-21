import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-DuX8jhpC.js";import{n as r,t as i}from"./ConceptCard-BlWezw1G.js";var a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),r(),t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={id:`c1`,project_id:`proj-1`,domain:`e-commerce`,definition:`A temporary container where customers collect products before purchasing.`,source:`terminology`,terms:[{text:`shopping cart`,locale:`en-US`,status:`preferred`},{text:`panier`,locale:`fr-FR`,status:`preferred`},{text:`Warenkorb`,locale:`de-DE`,status:`preferred`},{text:`ショッピングカート`,locale:`ja-JP`,status:`preferred`}],properties:{},created_at:`2026-03-15T10:00:00Z`,updated_at:`2026-03-20T14:30:00Z`},s={id:`c2`,project_id:``,domain:`legal`,definition:`A legally binding agreement between two or more parties.`,source:`terminology`,terms:[{text:`contract`,locale:`en-US`,status:`preferred`},{text:`agreement`,locale:`en-US`,status:`admitted`,note:`informal`},{text:`contrat`,locale:`fr-FR`,status:`preferred`},{text:`accord`,locale:`fr-FR`,status:`deprecated`,note:`use contrat instead`},{text:`Vertrag`,locale:`de-DE`,status:`approved`}],properties:{},created_at:`2026-02-10T10:00:00Z`,updated_at:`2026-02-10T10:00:00Z`},c={title:`Resource Browser/ConceptCard`,component:i,tags:[`autodocs`],args:{onToggleSelect:a(),onEdit:a(),onDelete:a(),onDeleteConfirm:a(),onDeleteCancel:a()},parameters:{docs:{description:{component:`Terms concept card with reference language term, target translations, domain badge, and hover actions. Built on shadcn Card/Badge/Button.`}}}},l={args:{concept:o,referenceLocale:`en-US`}},u={args:{concept:o,referenceLocale:`en-US`,selected:!0}},d={name:`Multiple Statuses`,args:{concept:s,referenceLocale:`en-US`}},f={name:`No Reference Locale (first term)`,args:{concept:o}},p={name:`Delete Confirmation`,args:{concept:o,referenceLocale:`en-US`,deleteConfirm:!0}},m=[`Default`,`Selected`,`MultipleStatuses`,`NoReferenceLocale`,`DeleteConfirm`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    concept: sampleConcept,
    referenceLocale: "en-US",
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    concept: sampleConcept,
    referenceLocale: "en-US",
    selected: true,
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "Multiple Statuses",
  args: {
    concept: multiStatusConcept,
    referenceLocale: "en-US",
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  name: "No Reference Locale (first term)",
  args: {
    concept: sampleConcept,
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "Delete Confirmation",
  args: {
    concept: sampleConcept,
    referenceLocale: "en-US",
    deleteConfirm: true,
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{l as Default,p as DeleteConfirm,d as MultipleStatuses,f as NoReferenceLocale,u as Selected,m as __namedExportsOrder,c as default};