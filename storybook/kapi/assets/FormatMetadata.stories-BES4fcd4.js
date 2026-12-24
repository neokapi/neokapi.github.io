import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Rd as t,Yl as n,Zl as r,od as i}from"./iframe-DEpPbw7w.js";import{n as a,r as o}from"./reference-data-B3aM5dUk.js";import{a as s,r as c}from"./schema-story-A8jD3QIk.js";function l({schema:e,description:t}){let[r,i]=u.useState({});return d.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:24,maxWidth:900},children:[d.jsxs(`div`,{children:[t&&d.jsx(`p`,{className:`text-sm text-muted-foreground mb-4`,children:t}),d.jsx(c,{schema:e,values:r,onChange:i,title:e.title})]}),d.jsxs(`div`,{style:{minWidth:0},children:[d.jsx(`h4`,{className:`text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2`,children:n(`51l0ukckLDv`,`formatMeta`)}),d.jsx(`pre`,{className:`rounded bg-muted p-3 text-xs text-muted-foreground overflow-auto max-h-40`,children:JSON.stringify(e.formatMeta||{},null,2)}),d.jsx(`h4`,{className:`text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-4 mb-2`,children:n(`1X52QQQOkdP`,`Values`)}),d.jsx(`pre`,{className:`rounded bg-muted p-3 text-xs text-muted-foreground overflow-auto max-h-40`,children:JSON.stringify(r,null,2)})]})]})}var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{r(),u=t(),o(),s(),d=i(),f={title:`Formats & Tools/Schema/Format Metadata`,component:l,tags:[`autodocs`],parameters:{layout:`padded`}},p={name:`formatMeta — Format ID, Extensions, MIME Types`,args:{description:"The `formatMeta` block identifies a format: its ID, supported file extensions, and MIME types. A format configuration surface renders these as badges above the form.",schema:{title:`JSON Format`,description:`Configuration for the JSON file format reader/writer`,type:`object`,formatMeta:{id:`json`,extensions:[`.json`,`.jsonc`,`.json5`],mimeTypes:[`application/json`]},properties:{extract_all_pairs:{type:`boolean`,title:`Extract All Pairs`,default:!0}}}}},m={name:`Real Example: Built-in JSON Schema`,args:{description:`A real built-in format schema generated from the neokapi Go codebase. Shows how the actual schema renders.`,schema:a.builtIn.find(e=>e[`x-name`]===`json`)??{title:`JSON (not found)`,type:`object`,properties:{}}}},h={name:`Real Example: Okapi Bridge HTML Schema`,args:{description:`A real Okapi bridge format schema with formatMeta, ui:widget hints, and complex nested properties.`,schema:a.bridge.find(e=>e[`x-name`]===`okf_html`)??{title:`HTML (not found)`,type:`object`,properties:{}}}},g={name:`$ref + $defs — Schema References`,args:{description:"Properties can use `$ref` to reference shared definitions in `$defs`. The SchemaForm resolves these at render time. This is common in Okapi bridge schemas where multiple properties share the same structure.",schema:{title:`Schema with $defs`,type:`object`,$defs:{ruleEntry:{type:`object`,properties:{pattern:{type:`string`,title:`Pattern`},action:{type:`string`,title:`Action`,enum:[`extract`,`skip`,`protect`]}}}},properties:{extraction_rules:{title:`Extraction Rules`,$ref:`#/$defs/ruleEntry`},protectionRules:{title:`Protection Rules`,$ref:`#/$defs/ruleEntry`}}}}},_=[`FormatIdentification`,`RealBuiltInFormat`,`RealBridgeFormat`,`RefResolution`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: "formatMeta — Format ID, Extensions, MIME Types",
  args: {
    description:
      "The \`formatMeta\` block identifies a format: its ID, supported file extensions, and MIME types. A format configuration surface renders these as badges above the form.",
    schema: {
      title: "JSON Format",
      description: "Configuration for the JSON file format reader/writer",
      type: "object",
      formatMeta: {
        id: "json",
        extensions: [".json", ".jsonc", ".json5"],
        mimeTypes: ["application/json"],
      },
      properties: {
        extract_all_pairs: { type: "boolean", title: "Extract All Pairs", default: true },
      },
    },
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "Real Example: Built-in JSON Schema",
  args: {
    description:
      "A real built-in format schema generated from the neokapi Go codebase. Shows how the actual schema renders.",
    schema: (formatSchemas.builtIn.find((f) => f["x-name"] === "json") ?? {
      title: "JSON (not found)",
      type: "object",
      properties: {},
    }) as unknown as ComponentSchema,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Real Example: Okapi Bridge HTML Schema",
  args: {
    description:
      "A real Okapi bridge format schema with formatMeta, ui:widget hints, and complex nested properties.",
    schema: (formatSchemas.bridge.find((f) => f["x-name"] === "okf_html") ?? {
      title: "HTML (not found)",
      type: "object",
      properties: {},
    }) as unknown as ComponentSchema,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "$ref + $defs — Schema References",
  args: {
    description:
      "Properties can use \`$ref\` to reference shared definitions in \`$defs\`. The SchemaForm resolves these at render time. This is common in Okapi bridge schemas where multiple properties share the same structure.",
    schema: {
      title: "Schema with $defs",
      type: "object",
      $defs: {
        ruleEntry: {
          type: "object",
          properties: {
            pattern: { type: "string", title: "Pattern" },
            action: { type: "string", title: "Action", enum: ["extract", "skip", "protect"] },
          },
        },
      },
      properties: {
        extraction_rules: { title: "Extraction Rules", $ref: "#/$defs/ruleEntry" },
        protectionRules: { title: "Protection Rules", $ref: "#/$defs/ruleEntry" },
      },
    } as unknown as ComponentSchema,
  },
}`,...g.parameters?.docs?.source}}}})))()}v();export{p as FormatIdentification,h as RealBridgeFormat,m as RealBuiltInFormat,g as RefResolution,_ as __namedExportsOrder,f as default};