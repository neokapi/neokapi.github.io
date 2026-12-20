import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";import{i as n,t as r}from"./src-IciugILY.js";import{r as i,t as a}from"./runtime-CAmW7vUW.js";import{l as o}from"./MemoryGroupedEntry-B1xLArEh.js";import{t as s}from"./src-C3bN-6cA.js";import{t as c}from"./editorText-vZP4wCRE.js";import{t as l}from"./FormattedSourceDisplay-SJClkyBM.js";import{t as u}from"./FormatVocabularyBadge-BUXSnfpy.js";import{t as d}from"./SourceCellDisplay-DrozMu9d.js";import{x as f,y as p}from"./fixtures-C94StJfK.js";import{r as m}from"./fixtures-qQgCLBga.js";function h(e,t){return f(`Click `,e[0],`here`,e[1],` to `,t[0],`learn more`,t[1])}function g(e,t,n,r){return[{pcOpen:{id:e,type:t,subType:r,data:`<pc id="${e}" dataRefStart="${n}">`,equiv:r}},{pcClose:{id:e,type:t,subType:r,data:`</pc>`,equiv:r}}]}function _(e,t,n,r){return f(e[0],`Important:`,e[1],` Use `,t[0],`kapi init`,t[1],` to get started.`,n,`See the `,r[0],`docs`,r[1],` for more.`)}function v({format:e,description:t,nativeExample:n,runs:r}){return(0,y.jsxs)(`div`,{style:L,children:[(0,y.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,marginBottom:8},children:[(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`div`,{style:{fontSize:13,fontWeight:600},children:e}),(0,y.jsx)(`div`,{style:{fontSize:10,color:`#888`},children:t})]}),(0,y.jsx)(u,{runs:r})]}),(0,y.jsx)(`div`,{style:{fontSize:10,fontFamily:`monospace`,color:`#888`,marginBottom:8,padding:`4px 8px`,backgroundColor:`rgba(128,128,128,0.08)`,borderRadius:4,whiteSpace:`pre-wrap`},children:n}),(0,y.jsxs)(`div`,{style:{marginBottom:6},children:[(0,y.jsx)(`div`,{style:I,children:a(`gFw4w4yjlB0`,`Formatted view (what translators see)`)}),(0,y.jsx)(`div`,{style:{fontSize:14,lineHeight:1.6},children:(0,y.jsx)(l,{runs:r})})]}),(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`div`,{style:I,children:a(`onxIll9BNc`,`Tag chip view (advanced)`)}),(0,y.jsx)(`div`,{style:{fontSize:14,lineHeight:1.6},children:(0,y.jsx)(d,{runs:r})})]})]})}var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{i(),r(),s(),m(),y=t(),b=h(p(`1`,`fmt:bold`,`<b class="cta">`,`</b>`,`b`),p(`2`,`link:hyperlink`,`<a href="https://docs.example.com">`,`</a>`,`a`)),x=h(p(`1`,`fmt:bold`,`**`,`**`,`b`),p(`2`,`link:hyperlink`,`[`,`](https://docs.example.com)`,`a`)),S=h(g(`1`,`fmt:bold`,`d1`,`xlf:b`),g(`2`,`link:hyperlink`,`d2`,`xlf:a`)),C=_(p(`1`,`fmt:bold`,`<strong>`,`</strong>`,`strong`),p(`2`,`fmt:code`,`<code>`,`</code>`,`code`),{ph:{id:`3`,type:`struct:break`,data:`<br/>`,equiv:`br`}},p(`4`,`link:hyperlink`,`<a href="/docs">`,`</a>`,`a`)),w=_(p(`1`,`fmt:bold`,`**`,`**`,`b`),p(`2`,`fmt:code`,"`","`",`code`),{ph:{id:`3`,type:`struct:break`,data:`  
`,equiv:`br`}},p(`4`,`link:hyperlink`,`[`,`](/docs)`,`a`)),[T,E]=p(`3`,`fmt:bold`,`<b>`,`</b>`,`b`),D=f(`Hello `,{ph:{id:`1`,type:`code:variable`,data:`{userName}`,equiv:`userName`,disp:`{userName}`}},`, you have `,{ph:{id:`2`,type:`code:placeholder`,data:`{count}`,equiv:`count`,disp:`{count}`}},` new `,T,`messages`,E,`.`),O=c(D),k={title:`Editor/Formatting/FormatAwareEditing`,tags:[`autodocs`],parameters:{docs:{description:{component:'Demonstrates format-aware editing powered by vocabularies.\n\nThe same text appears identically in the editor regardless of whether it\ncame from an HTML file, a Markdown document, or an XLIFF exchange file.\nThis is because all three formats map to the same vocabulary types:\n\n- HTML `<b>` = Markdown `**` = XLIFF `<pc dataRefStart="d1">` → **fmt:bold**\n- HTML `<a>` = Markdown `[]()` = XLIFF `<pc dataRefStart="d2">` → **link:hyperlink**\n\nTranslators see the same visual experience regardless of the source format.'}}}},A={render:()=>(0,y.jsxs)(`div`,{style:{maxWidth:700,padding:16},children:[(0,y.jsx)(`h3`,{style:P,children:a(`eCIhoakVr8y`,`Cross-Format Consistency`)}),(0,y.jsx)(`p`,{style:F,children:a(`cJ7Jsp5h7mS`,`The same sentence extracted from HTML, Markdown, and XLIFF files. Despite completely different native syntax, the translator sees identical visual output because all three map to the same vocabulary types.`)}),(0,y.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:16},children:[(0,y.jsx)(v,{format:`HTML`,description:a(`fOk9bLqgFaf`,`.html file`),nativeExample:`Click <b class="cta">here</b> to <a href="https://docs.example.com">learn more</a>`,runs:b}),(0,y.jsx)(v,{format:`Markdown`,description:a(`hPKRw9Udoaf`,`.md file`),nativeExample:`Click **here** to [learn more](https://docs.example.com)`,runs:x}),(0,y.jsx)(v,{format:`XLIFF 2.0`,description:a(`fwbGK5ToCrI`,`.xlf file`),nativeExample:`Click <pc id="1" dataRefStart="d1">here</pc> to <pc id="2" dataRefStart="d2">learn more</pc>`,runs:S})]})]})},j={render:()=>(0,y.jsxs)(`div`,{style:{maxWidth:700,padding:16},children:[(0,y.jsx)(`h3`,{style:P,children:a(`cbLfUGSv65I`,`Rich Content: HTML vs Markdown`)}),(0,y.jsx)(`p`,{style:F,children:a(`byYMqzG2uqA`,`A more complex segment with bold, code, line break, and link. Both formats produce identical editor output.`)}),(0,y.jsxs)(`div`,{style:{display:`flex`,gap:16},children:[(0,y.jsx)(`div`,{style:{flex:1},children:(0,y.jsx)(v,{format:`HTML`,description:a(`69AY8jbm2Mo`,`<strong>, <code>, <br/>, <a>`),nativeExample:`<strong>Important:</strong> Use <code>kapi init</code> to get started.<br/>See the <a href="/docs">docs</a>.`,runs:C})}),(0,y.jsx)(`div`,{style:{flex:1},children:(0,y.jsx)(v,{format:`Markdown`,description:a(`dUbihAwIrj5`,"**, `, newline, []()"),nativeExample:"**Important:** Use `kapi init` to get started.  \nSee the [docs](/docs).",runs:w})})]})]})},M={render:()=>(0,y.jsxs)(`div`,{style:{maxWidth:700,padding:16},children:[(0,y.jsx)(`h3`,{style:P,children:a(`lKX4aiQszqs`,`Variables and Placeholders`)}),(0,y.jsx)(`p`,{style:F,children:a(`7uzqxXneAot`,`i18n message formats embed variables and placeholders that must be preserved during translation. The vocabulary system marks these as non-deletable and non-cloneable, protecting them from accidental changes.`)}),(0,y.jsx)(v,{format:`JSON i18n`,description:a(`bI4v7tNoDSE`,`ICU message format variables`),nativeExample:`{ "greeting": "Hello {userName}, you have {count} new <b>messages</b>." }`,runs:D}),(0,y.jsxs)(`div`,{style:{marginTop:16},children:[(0,y.jsx)(`div`,{style:I,children:a(`h4H8nrkzf9N`,`Tag palette (with constraint indicators)`)}),(0,y.jsx)(o,{sourceSpans:O,onInsert:()=>{},showCategoryGroups:!0})]}),(0,y.jsxs)(`div`,{style:{marginTop:16},children:[(0,y.jsx)(`div`,{style:I,children:a(`i5Ub8XcHkLB`,`Inline code legend`)}),(0,y.jsx)(n,{spans:O,onClose:()=>{}})]})]})},N={render:()=>{let e=[...c(C),{span_type:`placeholder`,type:`code:variable`,id:`5`,data:`{version}`,display_text:`{version}`,deletable:!1,cloneable:!1}];return(0,y.jsxs)(`div`,{style:{maxWidth:640,padding:16},children:[(0,y.jsx)(`h3`,{style:P,children:a(`dkl8OdxKvRJ`,`Tag Palette with Category Groups`)}),(0,y.jsx)(`p`,{style:F,children:a(`e9X90utcfSe`,`When a segment contains tags from multiple vocabulary categories, the palette shows category separators for clarity.`)}),(0,y.jsx)(o,{sourceSpans:e,onInsert:()=>{},showCategoryGroups:!0})]})}},P={fontSize:14,fontWeight:600,marginBottom:4},F={fontSize:12,color:`#888`,marginBottom:16,lineHeight:1.5},I={fontSize:10,fontWeight:600,color:`#888`,textTransform:`uppercase`,letterSpacing:`0.05em`,marginBottom:4},L={padding:16,borderRadius:8,border:`1px solid rgba(128,128,128,0.2)`,backgroundColor:`rgba(128,128,128,0.03)`},R=[`CrossFormatConsistency`,`RichContentAcrossFormats`,`CodeTokensAndVariables`,`TagPaletteWithCategories`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ maxWidth: 700, padding: 16 }}>
      <h3 style={titleStyle}>Cross-Format Consistency</h3>
      <p style={descStyle}>
        The same sentence extracted from HTML, Markdown, and XLIFF files. Despite completely
        different native syntax, the translator sees identical visual output because all three map
        to the same vocabulary types.
      </p>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <FormatCard
          format="HTML"
          description=".html file"
          nativeExample={
            'Click <b class="cta">here</b> to <a href="https://docs.example.com">learn more</a>'
          }
          runs={htmlRuns}
        />
        <FormatCard
          format="Markdown"
          description=".md file"
          nativeExample="Click **here** to [learn more](https://docs.example.com)"
          runs={markdownRuns}
        />
        <FormatCard
          format="XLIFF 2.0"
          description=".xlf file"
          nativeExample={
            'Click <pc id="1" dataRefStart="d1">here</pc> to <pc id="2" dataRefStart="d2">learn more</pc>'
          }
          runs={xliffRuns}
        />
      </div>
    </div>
  ),
}`,...A.parameters?.docs?.source},description:{story:`Same sentence from three different formats renders identically.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ maxWidth: 700, padding: 16 }}>
      <h3 style={titleStyle}>Rich Content: HTML vs Markdown</h3>
      <p style={descStyle}>
        A more complex segment with bold, code, line break, and link. Both formats produce identical
        editor output.
      </p>
      <div style={{ display: "flex", gap: 16 }}>
        <div style={{ flex: 1 }}>
          <FormatCard
            format="HTML"
            description="<strong>, <code>, <br/>, <a>"
            nativeExample={
              '<strong>Important:</strong> Use <code>kapi init</code> to get started.<br/>See the <a href="/docs">docs</a>.'
            }
            runs={htmlRichRuns}
          />
        </div>
        <div style={{ flex: 1 }}>
          <FormatCard
            format="Markdown"
            description="**, \`, newline, []()"
            nativeExample={
              "**Important:** Use \`kapi init\` to get started.  \\nSee the [docs](/docs)."
            }
            runs={mdRichRuns}
          />
        </div>
      </div>
    </div>
  ),
}`,...j.parameters?.docs?.source},description:{story:`Rich content with multiple tag types showing consistent treatment.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ maxWidth: 700, padding: 16 }}>
      <h3 style={titleStyle}>Variables and Placeholders</h3>
      <p style={descStyle}>
        i18n message formats embed variables and placeholders that must be preserved during
        translation. The vocabulary system marks these as non-deletable and non-cloneable,
        protecting them from accidental changes.
      </p>
      <FormatCard
        format="JSON i18n"
        description="ICU message format variables"
        nativeExample={'{ "greeting": "Hello {userName}, you have {count} new <b>messages</b>." }'}
        runs={i18nRuns}
      />
      <div style={{ marginTop: 16 }}>
        <div style={sectionLabel}>Tag palette (with constraint indicators)</div>
        <TagPalette sourceSpans={i18nSpans} onInsert={() => {}} showCategoryGroups />
      </div>
      <div style={{ marginTop: 16 }}>
        <div style={sectionLabel}>Inline code legend</div>
        <InlineCodeLegend spans={i18nSpans} onClose={() => {}} />
      </div>
    </div>
  ),
}`,...M.parameters?.docs?.source},description:{story:`Code tokens from i18n message formats (ICU, printf, etc.).`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => {
    const mixedSpans: SpanInfo[] = [
      ...codeSpans(htmlRichRuns),
      {
        span_type: "placeholder",
        type: "code:variable",
        id: "5",
        data: "{version}",
        display_text: "{version}",
        deletable: false,
        cloneable: false,
      },
    ];

    return (
      <div style={{ maxWidth: 640, padding: 16 }}>
        <h3 style={titleStyle}>Tag Palette with Category Groups</h3>
        <p style={descStyle}>
          When a segment contains tags from multiple vocabulary categories, the palette shows
          category separators for clarity.
        </p>
        <TagPalette sourceSpans={mixedSpans} onInsert={() => {}} showCategoryGroups />
      </div>
    );
  },
}`,...N.parameters?.docs?.source},description:{story:`Tag palette with category separators for mixed-category spans.`,...N.parameters?.docs?.description}}}})))()}z();export{M as CodeTokensAndVariables,A as CrossFormatConsistency,j as RichContentAcrossFormats,N as TagPaletteWithCategories,R as __namedExportsOrder,k as default};