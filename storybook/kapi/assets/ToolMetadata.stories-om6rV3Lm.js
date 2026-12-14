import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{hu as t,lt as n,mu as r,pu as i,s as a}from"./iframe-BOsKRsOt.js";import{t as o}from"./react-DhWBMtWe.js";import{t as s}from"./jsx-runtime-IuMkZvhw.js";import{r as c,s as l}from"./reference-data-CxcpdvsJ.js";function u({schema:e,description:t}){let[a,o]=(0,d.useState)({}),s=e.toolMeta;return(0,f.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`1fr 1fr`,gap:24,maxWidth:900},children:[(0,f.jsxs)(`div`,{children:[t&&(0,f.jsx)(`p`,{className:`text-sm text-muted-foreground mb-4`,children:t}),s&&(0,f.jsxs)(`div`,{className:`rounded-lg border p-4 mb-4 space-y-2`,children:[(0,f.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,f.jsx)(`span`,{className:`text-sm font-semibold`,children:s.displayName||e.title}),typeof s.category==`string`?(0,f.jsx)(`span`,{className:`rounded-full bg-primary/10 text-primary px-2 py-0.5 text-xs`,children:s.category}):null]}),typeof s.description==`string`?(0,f.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:s.description}):null,(0,f.jsxs)(`div`,{className:`flex flex-wrap gap-2 text-xs`,children:[s.inputs?.map(e=>(0,f.jsx)(`span`,{className:`rounded bg-muted px-1.5 py-0.5`,children:r(`bgkzEvISpfP`,`in: {i}`,{},{i:e})},e)),s.outputs?.map(e=>(0,f.jsx)(`span`,{className:`rounded bg-muted px-1.5 py-0.5`,children:r(`99BinUUlmS4`,`out: {o}`,{},{o:e})},e)),s.tags?.map(e=>(0,f.jsx)(`span`,{className:`rounded bg-muted px-1.5 py-0.5`,children:r(`bmYBRHsxscS`,`#{t}`,{},{t:e})},e)),s.requires?.map(e=>(0,f.jsx)(`span`,{className:`rounded bg-destructive/10 text-destructive px-1.5 py-0.5`,children:r(`2tzw4eAEl1R`,`requires: {r}`,{},{r:e})},e))]})]}),(0,f.jsx)(n,{schema:e,values:a,onChange:o})]}),(0,f.jsxs)(`div`,{style:{minWidth:0},children:[(0,f.jsx)(`h4`,{className:`text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2`,children:i(`5G3MvwsjtXI`,`Tool Metadata`)}),(0,f.jsx)(`pre`,{className:`rounded bg-muted p-3 text-xs text-muted-foreground overflow-auto max-h-40`,children:JSON.stringify(s||{},null,2)}),(0,f.jsx)(`h4`,{className:`text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-4 mb-2`,children:i(`ibnlvuTUBbm`,`Schema`)}),(0,f.jsx)(`pre`,{className:`rounded bg-muted p-3 text-xs text-muted-foreground overflow-auto max-h-60`,children:JSON.stringify(e,null,2)})]})]})}var d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{t(),d=o(),a(),c(),f=s(),p={title:`Formats & Tools/Schema/Tool Metadata`,component:u,tags:[`autodocs`],parameters:{layout:`padded`}},m={name:`toolMeta — ID, Category, I/O, Tags`,args:{description:"The `toolMeta` block identifies a tool: its display name, category (translate, validate, transform, etc.), input/output part types, tags, and required context (e.g., needs target-language).",schema:{title:`Word Count`,type:`object`,toolMeta:{id:`word-count`,displayName:`Word Count`,description:`Count translatable words and segments for cost estimation`,category:`analysis`,inputs:[`block`],outputs:[`block`],tags:[`analysis`,`statistics`],requires:[`source-language`]},properties:{countWhitespace:{type:`boolean`,title:`Count Whitespace`,default:!1},includeProtected:{type:`boolean`,title:`Include Protected Content`,default:!1}}}}},h={name:`Real Example: Built-in pseudo-translate`,args:{description:`A real built-in tool schema from the neokapi Go codebase.`,schema:l.builtIn.find(e=>e[`x-name`]===`pseudo-translate`)??{title:`pseudo-translate (not found)`,type:`object`,properties:{}}}},g={name:`Real Example: Okapi Bridge search-and-replace`,args:{description:`A real Okapi bridge tool schema with toolMeta derived from step-metadata.json.`,schema:l.bridge.find(e=>e[`x-name`]===`search-and-replace`)??{title:`search-and-replace (not found)`,type:`object`,properties:{}}}},_={name:`Categories — How Tools Are Classified`,args:{description:`Tools are classified by category: translate, validate, transform, enrich, convert, pipeline, analysis. The ToolBrowser groups tools by category with distinct colors and icons.`,schema:{title:`Category Examples`,description:`The toolMeta.category field determines grouping and visual treatment in the tool browser.`,type:`object`,properties:{}}}},v=[`ToolIdentification`,`RealBuiltInTool`,`RealBridgeTool`,`ToolCategories`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: "toolMeta — ID, Category, I/O, Tags",
  args: {
    description: "The \`toolMeta\` block identifies a tool: its display name, category (translate, validate, transform, etc.), input/output part types, tags, and required context (e.g., needs target-language).",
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
        requires: ["source-language"]
      },
      properties: {
        countWhitespace: {
          type: "boolean",
          title: "Count Whitespace",
          default: false
        },
        includeProtected: {
          type: "boolean",
          title: "Include Protected Content",
          default: false
        }
      }
    } as unknown as ComponentSchema
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  name: "Real Example: Built-in pseudo-translate",
  args: {
    description: "A real built-in tool schema from the neokapi Go codebase.",
    schema: (toolSchemas.builtIn.find(t => t["x-name"] === "pseudo-translate") ?? {
      title: "pseudo-translate (not found)",
      type: "object",
      properties: {}
    }) as unknown as ComponentSchema
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: "Real Example: Okapi Bridge search-and-replace",
  args: {
    description: "A real Okapi bridge tool schema with toolMeta derived from step-metadata.json.",
    schema: (toolSchemas.bridge.find(t => t["x-name"] === "search-and-replace") ?? {
      title: "search-and-replace (not found)",
      type: "object",
      properties: {}
    }) as unknown as ComponentSchema
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: "Categories — How Tools Are Classified",
  args: {
    description: "Tools are classified by category: translate, validate, transform, enrich, convert, pipeline, analysis. The ToolBrowser groups tools by category with distinct colors and icons.",
    schema: {
      title: "Category Examples",
      description: "The toolMeta.category field determines grouping and visual treatment in the tool browser.",
      type: "object",
      properties: {}
    }
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{g as RealBridgeTool,h as RealBuiltInTool,_ as ToolCategories,m as ToolIdentification,v as __namedExportsOrder,p as default};