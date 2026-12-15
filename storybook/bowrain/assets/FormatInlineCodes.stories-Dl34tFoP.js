import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-CGQs7z0l.js";import{i as n,t as r}from"./src-DKWL_E8k.js";import{n as i,r as a,t as o}from"./runtime-D5hLt2Oh.js";import{t as s}from"./src-B7SztO59.js";import{t as c}from"./editorText-DxkfO7Mv.js";import{t as l}from"./FormattedSourceDisplay-DvecZW8K.js";import{t as u}from"./FormatVocabularyBadge-BabHljnS.js";import{t as d}from"./SourceCellDisplay-6JIdwMGR.js";import{C as f,D as p,E as m,O as h,T as g,_,a as v,b as y,c as b,k as x,m as S,p as C,v as w,w as T,x as E,y as D}from"./fixtures-DJCHaqF3.js";import{r as O}from"./fixtures-V6k8tp--.js";function k({title:e,children:t}){return(0,j.jsxs)(`div`,{style:{marginBottom:24},children:[(0,j.jsx)(`h3`,{style:{fontSize:11,fontWeight:600,textTransform:`uppercase`,letterSpacing:`0.08em`,color:`var(--sb-color, #888)`,marginBottom:8,borderBottom:`1px solid var(--sb-border, #333)`,paddingBottom:4},children:e}),t]})}function A({label:e,runs:t}){return(0,j.jsxs)(`div`,{style:{marginBottom:16},children:[(0,j.jsx)(`div`,{style:{fontSize:10,color:`#888`,fontWeight:600,marginBottom:4},children:e}),(0,j.jsx)(`div`,{style:{fontSize:14,lineHeight:1.6},children:(0,j.jsx)(l,{runs:t})})]})}var j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{a(),s(),r(),O(),j=t(),M={title:`Editor/Formatting/FormatInlineCodes`,tags:[`autodocs`],parameters:{docs:{description:{component:`Shows how inline codes are rendered in the default formatted view.

- **Formatted view** (default): text appears with actual formatting — bold is bold, links are underlined, code is monospace — with faint background tints marking span boundaries.
- **Code view** (opt-in): text shows abstract tag chips like \`[B>] text [/B]\` for advanced users who need to see the raw structure.

HTML and Markdown codes produce identical visual output because both resolve to the same semantic categories (bold, italic, link, code, etc.).`}}}},N={render:()=>(0,j.jsx)(`div`,{style:{maxWidth:640,padding:16},children:(0,j.jsxs)(k,{title:o(`5p05RRlyC1M`,`HTML Codes — Formatted View`),children:[(0,j.jsx)(A,{label:o(`fTWOGsQWdLR`,`Bold`),runs:f}),(0,j.jsx)(A,{label:o(`ekVy9WSrADH`,`Link + Italic`),runs:S}),(0,j.jsx)(A,{label:o(`kBcanP9nxZA`,`Inline Code`),runs:v}),(0,j.jsx)(A,{label:o(`6ujfgFXHUct`,`Line Break`),runs:C})]})})},P={render:()=>(0,j.jsx)(`div`,{style:{maxWidth:640,padding:16},children:(0,j.jsxs)(k,{title:o(`iEKz10dG270`,`Markdown Codes — Formatted View`),children:[(0,j.jsx)(A,{label:o(`49t4pEhyK2i`,`Bold + Italic (** and *)`),runs:_}),(0,j.jsx)(A,{label:o(`2r55lGYKT2r`,"Code + Link (` and []())"),runs:w})]})})},F={render:()=>{let e=(e,t)=>E(`Click `,e[0],`here`,e[1],` to `,t[0],`learn more`,t[1]),t=e(D(`1`,`b`,`<b>`,`</b>`,`b`),D(`2`,`i`,`<i>`,`</i>`,`i`)),n=e(D(`1`,`bold`,`**`,`**`,`b`),D(`2`,`italic`,`*`,`*`,`i`));return(0,j.jsx)(`div`,{style:{maxWidth:640,padding:16},children:(0,j.jsxs)(k,{title:o(`kQ1v5JfcAiv`,`Semantic Equivalence — HTML vs Markdown`),children:[(0,j.jsx)(`p`,{style:{fontSize:12,color:`#999`,marginBottom:16},children:o(`lsGpzSU88Py`,`Same sentence with HTML tags vs Markdown delimiters. Both produce identical visual rendering because they map to the same semantic categories (bold, italic).`)}),(0,j.jsxs)(`div`,{style:{display:`flex`,gap:32},children:[(0,j.jsxs)(`div`,{style:{flex:1},children:[(0,j.jsx)(`div`,{style:{fontSize:10,color:`#888`,fontWeight:600,marginBottom:4},children:i(`knHbn5esZeV`,`HTML ({value})`,{},{value:`<b>, <i>`})}),(0,j.jsx)(`div`,{style:{fontSize:14,lineHeight:1.6},children:(0,j.jsx)(l,{runs:t})})]}),(0,j.jsxs)(`div`,{style:{flex:1},children:[(0,j.jsx)(`div`,{style:{fontSize:10,color:`#888`,fontWeight:600,marginBottom:4},children:o(`knTfi4MVWDo`,`Markdown (**, *)`)}),(0,j.jsx)(`div`,{style:{fontSize:14,lineHeight:1.6},children:(0,j.jsx)(l,{runs:n})})]})]})]})})}},I={render:()=>(0,j.jsx)(`div`,{style:{maxWidth:640,padding:16},children:(0,j.jsxs)(k,{title:o(`iNCHpcGKoM1`,`Code View — Tag Chips (Opt-in)`),children:[(0,j.jsx)(`p`,{style:{fontSize:12,color:`#999`,marginBottom:12},children:o(`eL1kve8fAqd`,`The same content shown with tag chip rendering. This is the advanced view that translators can toggle to when they need to see the raw inline code structure.`)}),(0,j.jsxs)(`div`,{style:{marginBottom:12},children:[(0,j.jsx)(`div`,{style:{fontSize:10,color:`#888`,fontWeight:600,marginBottom:4},children:o(`a1ldoCyZJUz`,`HTML Bold + Link`)}),(0,j.jsx)(`div`,{style:{fontSize:14,lineHeight:1.6},children:(0,j.jsx)(d,{runs:y})})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`div`,{style:{fontSize:10,color:`#888`,fontWeight:600,marginBottom:4},children:o(`ev5rRfKlLlT`,`Markdown Code + Link`)}),(0,j.jsx)(`div`,{style:{fontSize:14,lineHeight:1.6},children:(0,j.jsx)(d,{runs:w})})]})]})})},L={render:()=>{let e=(e,t,n,r=``)=>E(e,t[0],n,t[1],r),t=[{label:`Bold`,runs:e(`This is `,D(`1`,`bold`,`**`,`**`,`b`),`bold text`)},{label:`Italic`,runs:e(`This is `,D(`2`,`italic`,`*`,`*`,`i`),`italic text`)},{label:`Underline`,runs:e(`This is `,[x,h],`underlined text`)},{label:`Strikethrough`,runs:e(`This is `,[g,T],`deleted text`)},{label:`Link`,runs:e(`Visit `,D(`5`,`link`,`[`,`](https://example.com)`,`a`),`our website`,` for more`)},{label:`Code`,runs:e(`Run `,D(`6`,`code`,"`","`",`code`),`kapi init`,` to start`)},{label:`Superscript`,runs:e(`E=mc`,[p,m],`2`)},{label:`Line Break (placeholder)`,runs:E(`First line`,{ph:{id:`9`,type:`br`,data:`<br/>`,equiv:`br`}},`Second line`)},{label:`Image (placeholder)`,runs:E(`See the logo `,b,` below`)}];return(0,j.jsx)(`div`,{style:{maxWidth:640,padding:16},children:(0,j.jsx)(k,{title:o(`gSwr1JsoXub`,`All Semantic Categories`),children:t.map(e=>(0,j.jsxs)(`div`,{style:{marginBottom:12},children:[(0,j.jsx)(`div`,{style:{fontSize:10,color:`#888`,fontWeight:600,marginBottom:4},children:e.label}),(0,j.jsx)(`div`,{style:{fontSize:14,lineHeight:1.6},children:(0,j.jsx)(l,{runs:e.runs})})]},e.label))})})}},R={render:()=>{let[e,t]=D(`1`,`fmt:bold`,`<b>`,`</b>`,`b`),[r,i]=D(`2`,`link:hyperlink`,`<a href="https://example.com">`,`</a>`,`a`),[a,s]=D(`3`,`fmt:code`,`<code>`,`</code>`,`code`),f=E(e,`Download`,t,` the latest `,r,`release`,i,` (`,a,`v`,s,{ph:{id:`4`,type:`code:variable`,data:`{version}`,equiv:`version`,disp:`{version}`}},`).`,{ph:{id:`5`,type:`struct:break`,data:`<br/>`,equiv:`br`}},`Visit the `,r,`docs`,i,` for details.`);return(0,j.jsx)(`div`,{style:{maxWidth:640,padding:16},children:(0,j.jsxs)(k,{title:o(`bq4sVMVmqsN`,`Vocabulary-Driven Experience`),children:[(0,j.jsx)(`p`,{style:{fontSize:12,color:`#999`,marginBottom:16},children:o(`dyFtLKrxm8g`,`The complete translator workflow: vocabulary badge summarizes tag categories at a glance, the formatted view shows text naturally, and the legend explains each tag type with its constraints.`)}),(0,j.jsxs)(`div`,{style:{marginBottom:12},children:[(0,j.jsx)(`div`,{style:{fontSize:10,color:`#888`,fontWeight:600,marginBottom:4},children:o(`jgev2lwVMzt`,`Vocabulary Badge`)}),(0,j.jsx)(u,{runs:f})]}),(0,j.jsxs)(`div`,{style:{marginBottom:12},children:[(0,j.jsx)(`div`,{style:{fontSize:10,color:`#888`,fontWeight:600,marginBottom:4},children:o(`eTrQNDRVq6p`,`Formatted View`)}),(0,j.jsx)(`div`,{style:{fontSize:14,lineHeight:1.6},children:(0,j.jsx)(l,{runs:f})})]}),(0,j.jsxs)(`div`,{style:{marginBottom:12},children:[(0,j.jsx)(`div`,{style:{fontSize:10,color:`#888`,fontWeight:600,marginBottom:4},children:o(`k3FQEl7X09E`,`Code View`)}),(0,j.jsx)(`div`,{style:{fontSize:14,lineHeight:1.6},children:(0,j.jsx)(d,{runs:f})})]}),(0,j.jsxs)(`div`,{children:[(0,j.jsx)(`div`,{style:{fontSize:10,color:`#888`,fontWeight:600,marginBottom:4},children:o(`6vi3TI2Sn4r`,`Inline Code Legend`)}),(0,j.jsx)(n,{spans:c(f),onClose:()=>{}})]})]})})}},z=[`HTMLFormat`,`MarkdownFormat`,`SemanticEquivalence`,`CodeView`,`AllCategories`,`VocabularyDrivenExperience`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 640,
    padding: 16
  }}>
      <Section title="HTML Codes — Formatted View">
        <Comparison label="Bold" runs={simpleBoldRuns} />
        <Comparison label="Link + Italic" runs={linkAndItalicRuns} />
        <Comparison label="Inline Code" runs={codeInlineRuns} />
        <Comparison label="Line Break" runs={lineBreakRuns} />
      </Section>
    </div>
}`,...N.parameters?.docs?.source},description:{story:`HTML inline codes rendered as formatted text with background tints.`,...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 640,
    padding: 16
  }}>
      <Section title="Markdown Codes — Formatted View">
        <Comparison label="Bold + Italic (** and *)" runs={mdFormattingRuns} />
        <Comparison label="Code + Link (\` and []())" runs={mdRichRuns} />
      </Section>
    </div>
}`,...P.parameters?.docs?.source},description:{story:`Markdown inline codes rendered as formatted text — same visual output
as HTML despite different underlying syntax.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => {
    // Same sentence, different underlying markup
    const sentence = (bold: [Run, Run], italic: [Run, Run]) => runsOf("Click ", bold[0], "here", bold[1], " to ", italic[0], "learn more", italic[1]);
    const htmlRuns = sentence(pair("1", "b", "<b>", "</b>", "b"), pair("2", "i", "<i>", "</i>", "i"));
    const mdRuns = sentence(pair("1", "bold", "**", "**", "b"), pair("2", "italic", "*", "*", "i"));
    return <div style={{
      maxWidth: 640,
      padding: 16
    }}>
        <Section title="Semantic Equivalence — HTML vs Markdown">
          <p style={{
          fontSize: 12,
          color: "#999",
          marginBottom: 16
        }}>
            Same sentence with HTML tags vs Markdown delimiters. Both produce identical visual
            rendering because they map to the same semantic categories (bold, italic).
          </p>
          <div style={{
          display: "flex",
          gap: 32
        }}>
            <div style={{
            flex: 1
          }}>
              <div style={{
              fontSize: 10,
              color: "#888",
              fontWeight: 600,
              marginBottom: 4
            }}>
                HTML ({\`<b>, <i>\`})
              </div>
              <div style={{
              fontSize: 14,
              lineHeight: 1.6
            }}>
                <FormattedSourceDisplay runs={htmlRuns} />
              </div>
            </div>
            <div style={{
            flex: 1
          }}>
              <div style={{
              fontSize: 10,
              color: "#888",
              fontWeight: 600,
              marginBottom: 4
            }}>
                Markdown (**, *)
              </div>
              <div style={{
              fontSize: 14,
              lineHeight: 1.6
            }}>
                <FormattedSourceDisplay runs={mdRuns} />
              </div>
            </div>
          </div>
        </Section>
      </div>;
  }
}`,...F.parameters?.docs?.source},description:{story:`Side-by-side comparison showing that HTML and Markdown codes produce
identical visual output when rendered through FormattedSourceDisplay.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 640,
    padding: 16
  }}>
      <Section title="Code View — Tag Chips (Opt-in)">
        <p style={{
        fontSize: 12,
        color: "#999",
        marginBottom: 12
      }}>
          The same content shown with tag chip rendering. This is the advanced view that translators
          can toggle to when they need to see the raw inline code structure.
        </p>
        <div style={{
        marginBottom: 12
      }}>
          <div style={{
          fontSize: 10,
          color: "#888",
          fontWeight: 600,
          marginBottom: 4
        }}>
            HTML Bold + Link
          </div>
          <div style={{
          fontSize: 14,
          lineHeight: 1.6
        }}>
            <SourceCellDisplay runs={richRuns} />
          </div>
        </div>
        <div>
          <div style={{
          fontSize: 10,
          color: "#888",
          fontWeight: 600,
          marginBottom: 4
        }}>
            Markdown Code + Link
          </div>
          <div style={{
          fontSize: 14,
          lineHeight: 1.6
        }}>
            <SourceCellDisplay runs={mdRichRuns} />
          </div>
        </div>
      </Section>
    </div>
}`,...I.parameters?.docs?.source},description:{story:`The same segments shown with tag chips — the opt-in code view
for advanced users who need to see raw inline code structure.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => {
    const wrap = (prefix: string, codes: [Run, Run], inner: string, suffix = "") => runsOf(prefix, codes[0], inner, codes[1], suffix);
    const categories: Array<{
      label: string;
      runs: Run[];
    }> = [{
      label: "Bold",
      runs: wrap("This is ", pair("1", "bold", "**", "**", "b"), "bold text")
    }, {
      label: "Italic",
      runs: wrap("This is ", pair("2", "italic", "*", "*", "i"), "italic text")
    }, {
      label: "Underline",
      runs: wrap("This is ", [underlineOpen, underlineClose], "underlined text")
    }, {
      label: "Strikethrough",
      runs: wrap("This is ", [strikeOpen, strikeClose], "deleted text")
    }, {
      label: "Link",
      runs: wrap("Visit ", pair("5", "link", "[", "](https://example.com)", "a"), "our website", " for more")
    }, {
      label: "Code",
      runs: wrap("Run ", pair("6", "code", "\`", "\`", "code"), "kapi init", " to start")
    }, {
      label: "Superscript",
      runs: wrap("E=mc", [supOpen, supClose], "2")
    }, {
      label: "Line Break (placeholder)",
      runs: runsOf("First line", {
        ph: {
          id: "9",
          type: "br",
          data: "<br/>",
          equiv: "br"
        }
      }, "Second line")
    }, {
      label: "Image (placeholder)",
      runs: runsOf("See the logo ", imgTag, " below")
    }];
    return <div style={{
      maxWidth: 640,
      padding: 16
    }}>
        <Section title="All Semantic Categories">
          {categories.map(cat => <div key={cat.label} style={{
          marginBottom: 12
        }}>
              <div style={{
            fontSize: 10,
            color: "#888",
            fontWeight: 600,
            marginBottom: 4
          }}>
                {cat.label}
              </div>
              <div style={{
            fontSize: 14,
            lineHeight: 1.6
          }}>
                <FormattedSourceDisplay runs={cat.runs} />
              </div>
            </div>)}
        </Section>
      </div>;
  }
}`,...L.parameters?.docs?.source},description:{story:`One example per semantic category showing the formatted rendering.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [boldOpen, boldClose] = pair("1", "fmt:bold", "<b>", "</b>", "b");
    const [linkOpen, linkClose] = pair("2", "link:hyperlink", '<a href="https://example.com">', "</a>", "a");
    const [codeOpen, codeClose] = pair("3", "fmt:code", "<code>", "</code>", "code");
    const version: Run = {
      ph: {
        id: "4",
        type: "code:variable",
        data: "{version}",
        equiv: "version",
        disp: "{version}"
      }
    };
    const lineBreak: Run = {
      ph: {
        id: "5",
        type: "struct:break",
        data: "<br/>",
        equiv: "br"
      }
    };
    const allRuns = runsOf(boldOpen, "Download", boldClose, " the latest ", linkOpen, "release", linkClose, " (", codeOpen, "v", codeClose, version, ").", lineBreak, "Visit the ", linkOpen, "docs", linkClose, " for details.");
    return <div style={{
      maxWidth: 640,
      padding: 16
    }}>
        <Section title="Vocabulary-Driven Experience">
          <p style={{
          fontSize: 12,
          color: "#999",
          marginBottom: 16
        }}>
            The complete translator workflow: vocabulary badge summarizes tag categories at a
            glance, the formatted view shows text naturally, and the legend explains each tag type
            with its constraints.
          </p>

          {/* Badge */}
          <div style={{
          marginBottom: 12
        }}>
            <div style={{
            fontSize: 10,
            color: "#888",
            fontWeight: 600,
            marginBottom: 4
          }}>
              Vocabulary Badge
            </div>
            <FormatVocabularyBadge runs={allRuns} />
          </div>

          {/* Formatted view */}
          <div style={{
          marginBottom: 12
        }}>
            <div style={{
            fontSize: 10,
            color: "#888",
            fontWeight: 600,
            marginBottom: 4
          }}>
              Formatted View
            </div>
            <div style={{
            fontSize: 14,
            lineHeight: 1.6
          }}>
              <FormattedSourceDisplay runs={allRuns} />
            </div>
          </div>

          {/* Code view */}
          <div style={{
          marginBottom: 12
        }}>
            <div style={{
            fontSize: 10,
            color: "#888",
            fontWeight: 600,
            marginBottom: 4
          }}>
              Code View
            </div>
            <div style={{
            fontSize: 14,
            lineHeight: 1.6
          }}>
              <SourceCellDisplay runs={allRuns} />
            </div>
          </div>

          {/* Legend */}
          <div>
            <div style={{
            fontSize: 10,
            color: "#888",
            fontWeight: 600,
            marginBottom: 4
          }}>
              Inline Code Legend
            </div>
            <InlineCodeLegend spans={codeSpans(allRuns)} onClose={() => {}} />
          </div>
        </Section>
      </div>;
  }
}`,...R.parameters?.docs?.source},description:{story:`Full vocabulary-driven experience showing badge, legend, and formatted
rendering working together — the complete translator workflow.`,...R.parameters?.docs?.description}}}})))()}B();export{L as AllCategories,I as CodeView,N as HTMLFormat,P as MarkdownFormat,F as SemanticEquivalence,R as VocabularyDrivenExperience,z as __namedExportsOrder,M as default};