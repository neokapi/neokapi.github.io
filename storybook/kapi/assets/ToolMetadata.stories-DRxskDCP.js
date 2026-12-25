import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Wd as t,at as n,fd as r,nu as i,ru as a,s as o,tu as s}from"./iframe-Bqz6lfI4.js";import{r as c,s as l}from"./reference-data-CbO1PkzH.js";function u({schema:e,description:t}){let[r,a]=d.useState({}),o=e.toolMeta;return f.jsxs(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:24,maxWidth:900},children:[f.jsxs(`div`,{children:[t&&f.jsx(`p`,{className:`text-sm text-muted-foreground mb-4`,children:t}),o&&f.jsxs(`div`,{className:`rounded-lg border p-4 mb-4 space-y-2`,children:[f.jsxs(`div`,{className:`flex items-center gap-2`,children:[f.jsx(`span`,{className:`text-sm font-semibold`,children:o.displayName||e.title}),typeof o.category==`string`?f.jsx(`span`,{className:`rounded-full bg-primary/10 text-primary px-2 py-0.5 text-xs`,children:o.category}):null]}),typeof o.description==`string`?f.jsx(`p`,{className:`text-sm text-muted-foreground`,children:o.description}):null,f.jsxs(`div`,{className:`flex flex-wrap gap-2 text-xs`,children:[o.inputs?.map(e=>f.jsx(`span`,{className:`rounded bg-muted px-1.5 py-0.5`,children:i(`bgkzEvISpfP`,`in: {i}`,{},{i:e})},e)),o.outputs?.map(e=>f.jsx(`span`,{className:`rounded bg-muted px-1.5 py-0.5`,children:i(`99BinUUlmS4`,`out: {o}`,{},{o:e})},e)),o.tags?.map(e=>f.jsx(`span`,{className:`rounded bg-muted px-1.5 py-0.5`,children:i(`bmYBRHsxscS`,`#{t}`,{},{t:e})},e)),o.requires?.map(e=>f.jsx(`span`,{className:`rounded bg-destructive/10 text-destructive px-1.5 py-0.5`,children:i(`2tzw4eAEl1R`,`requires: {r}`,{},{r:e})},e))]})]}),f.jsx(n,{schema:e,values:r,onChange:a})]}),f.jsxs(`div`,{style:{minWidth:0},children:[f.jsx(`h4`,{className:`text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2`,children:s(`5G3MvwsjtXI`,`Tool Metadata`)}),f.jsx(`pre`,{className:`rounded bg-muted p-3 text-xs text-muted-foreground overflow-auto max-h-40`,children:JSON.stringify(o||{},null,2)}),f.jsx(`h4`,{className:`text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-4 mb-2`,children:s(`ibnlvuTUBbm`,`Schema`)}),f.jsx(`pre`,{className:`rounded bg-muted p-3 text-xs text-muted-foreground overflow-auto max-h-60`,children:JSON.stringify(e,null,2)})]})]})}var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{a(),d=t(),o(),c(),f=r(),p={title:`Formats & Tools/Schema/Tool Metadata`,component:u,tags:[`autodocs`],parameters:{layout:`padded`}},m={name:`toolMeta — ID, Category, I/O, Tags`,args:{description:"The `toolMeta` block identifies a tool: its display name, category (translate, validate, transform, etc.), input/output part types, tags, and required context (e.g., needs target-language).",schema:{title:`Word Count`,type:`object`,toolMeta:{id:`word-count`,displayName:`Word Count`,description:`Count translatable words and segments for cost estimation`,category:`analysis`,inputs:[`block`],outputs:[`block`],tags:[`analysis`,`statistics`],requires:[`source-language`]},properties:{countWhitespace:{type:`boolean`,title:`Count Whitespace`,default:!1},includeProtected:{type:`boolean`,title:`Include Protected Content`,default:!1}}}}},h={name:`Real Example: Built-in pseudo-translate`,args:{description:`A real built-in tool schema from the neokapi Go codebase.`,schema:l.builtIn.find(e=>e[`x-name`]===`pseudo-translate`)??{title:`pseudo-translate (not found)`,type:`object`,properties:{}}}},g={name:`Real Example: Okapi Bridge search-and-replace`,args:{description:`A real Okapi bridge tool schema with toolMeta derived from step-metadata.json.`,schema:l.bridge.find(e=>e[`x-name`]===`search-and-replace`)??{title:`search-and-replace (not found)`,type:`object`,properties:{}}}},_={name:`Categories — How Tools Are Classified`,args:{description:`Tools are classified by category: translate, validate, transform, enrich, convert, pipeline, analysis. The ToolBrowser groups tools by category with distinct colors and icons.`,schema:{title:`Category Examples`,description:`The toolMeta.category field determines grouping and visual treatment in the tool browser.`,type:`object`,properties:{}}}},v=[`ToolIdentification`,`RealBuiltInTool`,`RealBridgeTool`,`ToolCategories`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "toolMeta — ID, Category, I/O, Tags",
  args: {
    description:
      "The \`toolMeta\` block identifies a tool: its display name, category (translate, validate, transform, etc.), input/output part types, tags, and required context (e.g., needs target-language).",
    schema: {
      title: "Word Count",
      type: "object",
      toolMeta: {
        id: "word-count",
        displayName: "Word Count",
        description: "Count translatable words and segments for cost estimation",
        category: "analysis",
        inputs: ["block"],
        outputs: ["block"],
        tags: ["analysis", "statistics"],
        requires: ["source-language"],
      },
      properties: {
        countWhitespace: { type: "boolean", title: "Count Whitespace", default: false },
        includeProtected: { type: "boolean", title: "Include Protected Content", default: false },
      },
    } as unknown as ComponentSchema,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Real Example: Built-in pseudo-translate",
  args: {
    description: "A real built-in tool schema from the neokapi Go codebase.",
    schema: (toolSchemas.builtIn.find((t) => t["x-name"] === "pseudo-translate") ?? {
      title: "pseudo-translate (not found)",
      type: "object",
      properties: {},
    }) as unknown as ComponentSchema,
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Real Example: Okapi Bridge search-and-replace",
  args: {
    description: "A real Okapi bridge tool schema with toolMeta derived from step-metadata.json.",
    schema: (toolSchemas.bridge.find((t) => t["x-name"] === "search-and-replace") ?? {
      title: "search-and-replace (not found)",
      type: "object",
      properties: {},
    }) as unknown as ComponentSchema,
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Categories — How Tools Are Classified",
  args: {
    description:
      "Tools are classified by category: translate, validate, transform, enrich, convert, pipeline, analysis. The ToolBrowser groups tools by category with distinct colors and icons.",
    schema: {
      title: "Category Examples",
      description:
        "The toolMeta.category field determines grouping and visual treatment in the tool browser.",
      type: "object",
      properties: {},
    },
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{g as RealBridgeTool,h as RealBuiltInTool,_ as ToolCategories,m as ToolIdentification,v as __namedExportsOrder,p as default};