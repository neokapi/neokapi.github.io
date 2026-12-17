import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{n as i,t as a}from"./DocumentPreview-xXnNCQWy.js";import{d as o,r as s}from"./fixtures-D4_juJ5V.js";import{n as c,r as l,t as u}from"./decorators-BwHJpvlZ.js";var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),s(),c(),d=r(),t(),{fn:f}=__STORYBOOK_MODULE_TEST__,p={title:`Editor/Formatting/DocumentPreview`,component:a,tags:[`autodocs`],decorators:[l,e=>(0,d.jsx)(`div`,{style:{width:`100%`,height:500},children:(0,d.jsx)(e,{})})],args:{projectId:`proj-demo-1`,itemName:`messages.json`,targetLocale:`fr-FR`,onBlockSelect:f(),blocks:o}},m={},h={args:{selectedBlockId:`blk-2`}},g={args:{previewContentMode:`source`,selectedBlockId:`blk-1`}},_={args:{previewContentMode:`target`,selectedBlockId:`blk-1`}},v={args:{previewContentMode:`pseudo`,selectedBlockId:`blk-1`}},y={args:{selectedBlockId:`blk-2`,spacerHeight:400,onSpacerPosition:f(),onContentHeight:f()},decorators:[l,e=>(0,d.jsx)(`div`,{style:{width:`100%`,height:`auto`,minHeight:600},children:(0,d.jsx)(e,{})})]},b={args:{selectedBlockId:`blk-1`},decorators:[u(o,{renderDocumentPreview:async()=>`<!DOCTYPE html><html><body><div data-kat-preview="generic" style="font-family: monospace; font-size: 13px;"><p><kat-block id="blk-1">Welcome to Neokapi</kat-block></p></div></body></html>`})]},x=[`Default`,`WithSelectedBlock`,`SourceMode`,`TargetMode`,`PseudoMode`,`InlineMode`,`ContentModelFallback`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source},description:{story:`Default preview — source content mode, no block selected`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    selectedBlockId: "blk-2",
  },
}`,...h.parameters?.docs?.source},description:{story:`Preview with a selected block highlighted`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    previewContentMode: "source",
    selectedBlockId: "blk-1",
  },
}`,...g.parameters?.docs?.source},description:{story:`Controlled source mode via prop`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    previewContentMode: "target",
    selectedBlockId: "blk-1",
  },
}`,..._.parameters?.docs?.source},description:{story:`Controlled target mode via prop`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    previewContentMode: "pseudo",
    selectedBlockId: "blk-1",
  },
}`,...v.parameters?.docs?.source},description:{story:`Pseudo mode — source text rendered with accent mapping, no server action needed`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    selectedBlockId: "blk-2",
    spacerHeight: 400,
    onSpacerPosition: fn(),
    onContentHeight: fn(),
  },
  decorators: [
    withProviders,
    (Story) => (
      <div style={{ width: "100%", height: "auto", minHeight: 600 }}>
        <Story />
      </div>
    ),
  ],
}`,...y.parameters?.docs?.source},description:{story:`Inline mode with spacer height — used inside VisualEditorLayout`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { selectedBlockId: "blk-1" },
  decorators: [
    createProvidersDecorator(sampleBlocks, {
      renderDocumentPreview: async () =>
        '<!DOCTYPE html><html><body><div data-kat-preview="generic" style="font-family: monospace; font-size: 13px;"><p><kat-block id="blk-1">Welcome to Neokapi</kat-block></p></div></body></html>',
    }),
  ],
}`,...b.parameters?.docs?.source},description:{story:`No reader supplied a preview for the item, so the server answers with its
fallback listing of blocks. The preview reads that marker and renders the
content model itself instead of framing the listing in an iframe.`,...b.parameters?.docs?.description}}}})))()}S();export{b as ContentModelFallback,m as Default,y as InlineMode,v as PseudoMode,g as SourceMode,_ as TargetMode,h as WithSelectedBlock,x as __namedExportsOrder,p as default};