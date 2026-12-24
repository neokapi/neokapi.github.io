import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Od as t,kd as n}from"./iframe-BnuNWS3_.js";import{a as r,i,n as a,t as o}from"./knownLocales-BM9cMJxN.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{t(),r(),a(),n(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Pages/ProjectSettingsPage`,component:i,tags:[`autodocs`],decorators:[o],args:{onUpdate:s(),installedPlugins:[{name:`okapi`,id:`okapi:1.47.0`,version:`2.20.0`,framework_version:`1.47.0`,description:`Okapi Framework bridge — 57+ format filters for document processing`,type:`format`,formats:[`okf_html`,`okf_xml`,`okf_xliff`,`okf_po`,`okf_properties`]},{name:`custom-filter`,id:`custom-filter:1.0.0`,version:`1.2.0`,description:`Custom XML filter for proprietary format`,type:`format`,formats:[`custom_xml`]}]}},l={args:{project:{version:`v1`,name:`Acme App`,plugins:{okapi:{framework_version:`^1.47.0`,format_priority:200}},defaults:{source_language:`en-US`,target_languages:[`fr-FR`,`de-DE`],concurrency:4,parallel_blocks:16,encoding:`UTF-8`,formats:{json:{preset:`i18next`,priority:10},xliff:{preset:`default`,config:{preserveWhitespace:!0}}}}}}},u={args:{project:{version:`v1`,name:`Missing Deps`,plugins:{okapi:{framework_version:`^1.47.0`},"unknown-plugin":{version:`^1.0.0`}},defaults:{source_language:`en-US`,target_languages:[`fr-FR`]}}}},d={args:{project:{version:`v1`,name:`New Project`,defaults:{source_language:`en`}}}},f={args:{installedPlugins:[],project:{version:`v1`,name:`Fresh Install`,defaults:{source_language:`en-US`,target_languages:[`fr-FR`]}}}},p={axes:[{axis:`product`,declarable:!1,refusal:`recipe: "product" is derived from a collection's channel, not declared: remove it from the point or set the collection's channel instead`},{axis:`channel`,declarable:!1,refusal:`recipe: "channel" is derived from a collection's channel, not declared: remove it from the point or set the collection's channel instead`},{axis:`brand`,declarable:!0,used:`northsea`},{axis:`mode`,declarable:!0,values:[`tutorial`,`how-to`,`reference`,`explanation`]}],channels:[`campaign/promo`,`support/docs`],profiles:[`campaign`,`support`],voice_profiles:[`northsea`,`northsea-support`],packs:[`technical-docs`,`friendly-dtc`]},m={version:`v1`,name:`Northsea`,defaults:{source_language:`en-US`,target_languages:[`nb-NO`,`de-DE`],coordinates:{brand:`northsea`,mode:`reference`},voice:{profile:`northsea`},flow:`translate`,exclude:[`**/vendor/**`]},flows:{translate:{steps:[]},review:{steps:[]}}},h={name:`Governed (point, voice, default flow)`,args:{project:m,governance:p}},g={name:`Governed (dark)`,globals:{theme:`dark`},args:{project:m,governance:p}},_=[`WithPlugins`,`MissingPlugin`,`Minimal`,`NoPluginsInstalled`,`Governed`,`GovernedDark`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      version: "v1",
      name: "Acme App",
      plugins: {
        okapi: { framework_version: "^1.47.0", format_priority: 200 },
      },
      defaults: {
        source_language: "en-US",
        target_languages: ["fr-FR", "de-DE"],
        concurrency: 4,
        parallel_blocks: 16,
        encoding: "UTF-8",
        formats: {
          json: { preset: "i18next", priority: 10 },
          xliff: { preset: "default", config: { preserveWhitespace: true } },
        },
      },
    },
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      version: "v1",
      name: "Missing Deps",
      plugins: {
        okapi: { framework_version: "^1.47.0" },
        "unknown-plugin": { version: "^1.0.0" },
      },
      defaults: {
        source_language: "en-US",
        target_languages: ["fr-FR"],
      },
    },
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      version: "v1",
      name: "New Project",
      defaults: {
        source_language: "en",
      },
    },
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    installedPlugins: [],
    project: {
      version: "v1",
      name: "Fresh Install",
      defaults: {
        source_language: "en-US",
        target_languages: ["fr-FR"],
      },
    },
  },
}`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Governed (point, voice, default flow)",
  args: { project: governed, governance },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Governed (dark)",
  globals: { theme: "dark" },
  args: { project: governed, governance },
}`,...g.parameters?.docs?.source}}}})))()}v();export{h as Governed,g as GovernedDark,d as Minimal,u as MissingPlugin,f as NoPluginsInstalled,l as WithPlugins,_ as __namedExportsOrder,c as default};