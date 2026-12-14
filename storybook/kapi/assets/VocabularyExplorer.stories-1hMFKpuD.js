import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{t}from"./jsx-runtime-IuMkZvhw.js";import{n,r,t as i}from"./runtime-BRejtxwN.js";import{t as a}from"./src-DW2g3UEK.js";import{t as o}from"./InlineCodeLegend-Dih-gMc5.js";import{t as s}from"./TagChipComponent-B0DfFnOv.js";import{n as c,t as l}from"./editorText-C48wOugk.js";import{n as u,t as d}from"./FormatVocabularyBadge-D7wxLIlR.js";import{n as f,t as p}from"./VocabularyExplorer-4B0vETnP.js";import{C as m,S as h,T as g,_,a as v,b as y,c as b,d as x,h as S,l as C,m as w,n as T,r as E,s as D,t as O,u as k,w as A,x as j}from"./fixtures-DLatYtNd.js";var M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{r(),f(),a(),u(),c(),b(),M=t(),N={title:`Editor/Terminology/VocabularyExplorer`,tags:[`autodocs`],parameters:{docs:{description:{component:`Interactive explorer for the vocabulary system that drives inline code rendering.

Vocabularies define how each inline code type (bold, links, variables, etc.) looks,
behaves, and is constrained in the translation editor. The same vocabulary drives
consistent behavior across HTML, Markdown, XLIFF, and all other formats.

**Key features:**
- Category-grouped type browser with chip previews
- Constraint indicators (required, no duplicates, fixed position)
- Format-agnostic — HTML \`<b>\` and Markdown \`**\` both map to \`fmt:bold\``}}}},P={render:()=>(0,M.jsxs)(`div`,{style:{maxWidth:480,padding:16},children:[(0,M.jsx)(`h3`,{style:V,children:i(`h3YXKLPC8Xt`,`Vocabulary Explorer`)}),(0,M.jsx)(`p`,{style:H,children:i(`eJs5bqkMpWL`,`Click a category to expand it and see all span types, their chip representations, and editing constraints.`)}),(0,M.jsx)(p,{})]})},F={render:()=>(0,M.jsxs)(`div`,{style:{maxWidth:480,padding:16},children:[(0,M.jsx)(`h3`,{style:V,children:i(`juJdkc2Nfaq`,`Filtered by Document Types`)}),(0,M.jsx)(`p`,{style:H,children:i(`3Msxa7ExHBx`,`When a document only uses certain types, inactive categories are dimmed. This document uses bold, italic, and hyperlinks.`)}),(0,M.jsx)(p,{activeTypes:[`fmt:bold`,`fmt:italic`,`link:hyperlink`]})]})},I={render:()=>(0,M.jsxs)(`div`,{style:{maxWidth:320,padding:16},children:[(0,M.jsx)(`h3`,{style:V,children:i(`aOvDbbDD9Ng`,`Compact Mode`)}),(0,M.jsx)(p,{compact:!0})]})},L={render:()=>{let e=l([T,O,S,w,v,E,x]);return(0,M.jsxs)(`div`,{style:{maxWidth:400,padding:16},children:[(0,M.jsx)(`h3`,{style:V,children:i(`auXz2r3JQoR`,`Inline Code Legend`)}),(0,M.jsx)(`p`,{style:H,children:i(`d5iAZJ2VlQE`,`Shows all inline tag types in the current segment, grouped by category, with constraint indicators.`)}),(0,M.jsx)(o,{spans:e,onClose:()=>{}})]})}},R={render:()=>{let e=[{span_type:`placeholder`,type:`code:variable`,id:`1`,data:`{userName}`,deletable:!1,cloneable:!1,can_reorder:!0},{span_type:`placeholder`,type:`code:placeholder`,id:`2`,data:`{0}`,deletable:!1,cloneable:!1,can_reorder:!0},{span_type:`opening`,type:`code:function`,id:`3`,data:`{count, plural,`,deletable:!1,cloneable:!1,can_reorder:!1},{span_type:`closing`,type:`code:function`,id:`3`,data:`}`,deletable:!1,cloneable:!1,can_reorder:!1},...l([T,O])];return(0,M.jsxs)(`div`,{style:{maxWidth:400,padding:16},children:[(0,M.jsx)(`h3`,{style:V,children:i(`b6Sa2DD2Iz3`,`Code Tokens + Formatting`)}),(0,M.jsx)(`p`,{style:H,children:i(`1rZelXRGhEc`,`A segment mixing code tokens (variables, placeholders, ICU functions) with formatting tags. Note the different constraint levels.`)}),(0,M.jsx)(o,{spans:e,onClose:()=>{}})]})}},z={render:()=>(0,M.jsxs)(`div`,{style:{maxWidth:480,padding:16},children:[(0,M.jsx)(`h3`,{style:V,children:i(`870eL08aeCh`,`Vocabulary Badge`)}),(0,M.jsx)(`p`,{style:H,children:i(`fD5fFAFQHcy`,`Compact inline badge showing which vocabulary categories are active. Typically displayed in the editor card header.`)}),(0,M.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12,marginTop:16},children:[(0,M.jsx)(`div`,{children:n(`4q1mRU6WzPr`,`{=m0}Simple formatting:{/=m0} {=m1}`,{"=m0":(0,M.jsx)(`span`,{style:U,children:`Simple formatting:`}),"=m1":(0,M.jsx)(d,{runs:[T,O,k,C]})})}),(0,M.jsx)(`div`,{children:n(`8fJcbHmYqiR`,`{=m0}Rich content:{/=m0} {=m1}`,{"=m0":(0,M.jsx)(`span`,{style:U,children:`Rich content:`}),"=m1":(0,M.jsx)(d,{runs:_})})}),(0,M.jsx)(`div`,{children:n(`lOIkSXAn4gp`,`{=m0}Code tokens:{/=m0} {=m1}`,{"=m0":(0,M.jsx)(`span`,{style:U,children:`Code tokens:`}),"=m1":(0,M.jsx)(d,{runs:[{ph:{id:`1`,type:`code:variable`,data:`{name}`,equiv:`name`}},{ph:{id:`2`,type:`code:placeholder`,data:`{0}`,equiv:`0`}},T,O]})})})]})]})},B={render:()=>{let e=[{label:`Bold`,spans:l([T,O])},{label:`Italic`,spans:l([k,C])},{label:`Underline`,spans:l([g,A])},{label:`Strikethrough`,spans:l([j,y])},{label:`Superscript`,spans:l([m,h])},{label:`Hyperlink`,spans:l([S,w])},{label:`Inline Code`,spans:l([v,E])},{label:`Line Break`,spans:l([x])},{label:`Image`,spans:l([D])},{label:`Variable`,spans:[{span_type:`placeholder`,type:`code:variable`,id:`1`,data:`{name}`}]},{label:`Placeholder`,spans:[{span_type:`placeholder`,type:`code:placeholder`,id:`1`,data:`{0}`}]},{label:`Function (ICU)`,spans:[{span_type:`opening`,type:`code:function`,id:`1`,data:`{count, plural,`},{span_type:`closing`,type:`code:function`,id:`1`,data:`}`}]}];return(0,M.jsxs)(`div`,{style:{maxWidth:640,padding:16},children:[(0,M.jsx)(`h3`,{style:V,children:i(`7bQIFHKl7z9`,`All Chip Styles`)}),(0,M.jsx)(`p`,{style:H,children:i(`7aX7lCQuZ3t`,`Every vocabulary type rendered as tag chips, with constraint indicators.`)}),(0,M.jsx)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:8,marginTop:16},children:e.map(({label:e,spans:t})=>(0,M.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:8},children:[(0,M.jsx)(`span`,{style:{...U,width:120},children:e}),(0,M.jsx)(`div`,{style:{display:`flex`,gap:4},children:t.map((e,t)=>(0,M.jsx)(s,{spanInfo:e,showConstraints:!0},t))})]},e))})]})}},V={fontSize:14,fontWeight:600,marginBottom:4},H={fontSize:12,color:`#888`,marginBottom:16,lineHeight:1.5},U={fontSize:12,color:`#888`,marginRight:8,display:`inline-block`},W=[`AllVocabularies`,`FilteredByActiveTypes`,`CompactMode`,`InlineCodeLegendPanel`,`CodeTokenLegend`,`VocabularyBadge`,`AllChipStyles`],P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 480,
    padding: 16
  }}>
      <h3 style={titleStyle}>Vocabulary Explorer</h3>
      <p style={descStyle}>
        Click a category to expand it and see all span types, their chip representations, and
        editing constraints.
      </p>
      <VocabularyExplorer />
    </div>
}`,...P.parameters?.docs?.source},description:{story:`Browse all vocabulary categories and their span types.`,...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 480,
    padding: 16
  }}>
      <h3 style={titleStyle}>Filtered by Document Types</h3>
      <p style={descStyle}>
        When a document only uses certain types, inactive categories are dimmed. This document uses
        bold, italic, and hyperlinks.
      </p>
      <VocabularyExplorer activeTypes={["fmt:bold", "fmt:italic", "link:hyperlink"]} />
    </div>
}`,...F.parameters?.docs?.source},description:{story:`Filter mode: only types present in the current document are highlighted.`,...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 320,
    padding: 16
  }}>
      <h3 style={titleStyle}>Compact Mode</h3>
      <VocabularyExplorer compact />
    </div>
}`,...I.parameters?.docs?.source},description:{story:`Compact mode for tighter spaces like sidebars.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => {
    const spans = codeSpans([boldOpen, boldClose, linkOpen, linkClose, codeOpen, codeClose, lineBreak]);
    return <div style={{
      maxWidth: 400,
      padding: 16
    }}>
        <h3 style={titleStyle}>Inline Code Legend</h3>
        <p style={descStyle}>
          Shows all inline tag types in the current segment, grouped by category, with constraint
          indicators.
        </p>
        <InlineCodeLegend spans={spans} onClose={() => {}} />
      </div>;
  }
}`,...L.parameters?.docs?.source},description:{story:`Inline code legend showing tags in the current segment.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => {
    const spans: SpanInfo[] = [{
      span_type: "placeholder",
      type: "code:variable",
      id: "1",
      data: "{userName}",
      deletable: false,
      cloneable: false,
      can_reorder: true
    }, {
      span_type: "placeholder",
      type: "code:placeholder",
      id: "2",
      data: "{0}",
      deletable: false,
      cloneable: false,
      can_reorder: true
    }, {
      span_type: "opening",
      type: "code:function",
      id: "3",
      data: "{count, plural,",
      deletable: false,
      cloneable: false,
      can_reorder: false
    }, {
      span_type: "closing",
      type: "code:function",
      id: "3",
      data: "}",
      deletable: false,
      cloneable: false,
      can_reorder: false
    }, ...codeSpans([boldOpen, boldClose])];
    return <div style={{
      maxWidth: 400,
      padding: 16
    }}>
        <h3 style={titleStyle}>Code Tokens + Formatting</h3>
        <p style={descStyle}>
          A segment mixing code tokens (variables, placeholders, ICU functions) with formatting
          tags. Note the different constraint levels.
        </p>
        <InlineCodeLegend spans={spans} onClose={() => {}} />
      </div>;
  }
}`,...R.parameters?.docs?.source},description:{story:`Legend for a segment with code tokens (variables, placeholders).`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    maxWidth: 480,
    padding: 16
  }}>
      <h3 style={titleStyle}>Vocabulary Badge</h3>
      <p style={descStyle}>
        Compact inline badge showing which vocabulary categories are active. Typically displayed in
        the editor card header.
      </p>
      <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 12,
      marginTop: 16
    }}>
        <div>
          <span style={labelStyle}>Simple formatting:</span>
          <FormatVocabularyBadge runs={[boldOpen, boldClose, italicOpen, italicClose]} />
        </div>
        <div>
          <span style={labelStyle}>Rich content:</span>
          <FormatVocabularyBadge runs={richRuns} />
        </div>
        <div>
          <span style={labelStyle}>Code tokens:</span>
          <FormatVocabularyBadge runs={[{
          ph: {
            id: "1",
            type: "code:variable",
            data: "{name}",
            equiv: "name"
          }
        }, {
          ph: {
            id: "2",
            type: "code:placeholder",
            data: "{0}",
            equiv: "0"
          }
        }, boldOpen, boldClose]} />
        </div>
      </div>
    </div>
}`,...z.parameters?.docs?.source},description:{story:`Format vocabulary badge — compact summary of tag categories.`,...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => {
    const allTypes: Array<{
      label: string;
      spans: SpanInfo[];
    }> = [{
      label: "Bold",
      spans: codeSpans([boldOpen, boldClose])
    }, {
      label: "Italic",
      spans: codeSpans([italicOpen, italicClose])
    }, {
      label: "Underline",
      spans: codeSpans([underlineOpen, underlineClose])
    }, {
      label: "Strikethrough",
      spans: codeSpans([strikeOpen, strikeClose])
    }, {
      label: "Superscript",
      spans: codeSpans([supOpen, supClose])
    }, {
      label: "Hyperlink",
      spans: codeSpans([linkOpen, linkClose])
    }, {
      label: "Inline Code",
      spans: codeSpans([codeOpen, codeClose])
    }, {
      label: "Line Break",
      spans: codeSpans([lineBreak])
    }, {
      label: "Image",
      spans: codeSpans([imgTag])
    }, {
      label: "Variable",
      spans: [{
        span_type: "placeholder",
        type: "code:variable",
        id: "1",
        data: "{name}"
      }]
    }, {
      label: "Placeholder",
      spans: [{
        span_type: "placeholder",
        type: "code:placeholder",
        id: "1",
        data: "{0}"
      }]
    }, {
      label: "Function (ICU)",
      spans: [{
        span_type: "opening",
        type: "code:function",
        id: "1",
        data: "{count, plural,"
      }, {
        span_type: "closing",
        type: "code:function",
        id: "1",
        data: "}"
      }]
    }];
    return <div style={{
      maxWidth: 640,
      padding: 16
    }}>
        <h3 style={titleStyle}>All Chip Styles</h3>
        <p style={descStyle}>
          Every vocabulary type rendered as tag chips, with constraint indicators.
        </p>
        <div style={{
        display: "flex",
        flexDirection: "column",
        gap: 8,
        marginTop: 16
      }}>
          {allTypes.map(({
          label,
          spans
        }) => <div key={label} style={{
          display: "flex",
          alignItems: "center",
          gap: 8
        }}>
              <span style={{
            ...labelStyle,
            width: 120
          }}>{label}</span>
              <div style={{
            display: "flex",
            gap: 4
          }}>
                {spans.map((s, i) => <TagChipComponent key={i} spanInfo={s} showConstraints />)}
              </div>
            </div>)}
        </div>
      </div>;
  }
}`,...B.parameters?.docs?.source},description:{story:`All chip styles across every vocabulary type.`,...B.parameters?.docs?.description}}}})))()}G();export{B as AllChipStyles,P as AllVocabularies,R as CodeTokenLegend,I as CompactMode,F as FilteredByActiveTypes,L as InlineCodeLegendPanel,z as VocabularyBadge,W as __namedExportsOrder,N as default};