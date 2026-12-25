import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./StreamSelector-BSaCBQ88.js";import{a as o,f as s,i as c,o as l}from"./fixtures-DD80zcmc.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),o(),u=r(),t(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Streams/StreamSelector`,component:a,tags:[`autodocs`],decorators:[e=>u.jsx(`div`,{style:{padding:24},children:u.jsx(e,{})})]},p={args:{streams:s,activeStream:l,onStreamChange:d(),onCreateStream:d(),onEditStream:d(),onMergeStream:d(),onDiffStream:d(),onDeleteStream:d()}},m={args:{streams:s,activeStream:c,onStreamChange:d(),onCreateStream:d(),onEditStream:d(),onMergeStream:d(),onDiffStream:d(),onDeleteStream:d()}},h={args:{streams:s,activeStream:l,defaultStream:`main`,onStreamChange:d(),onCreateStream:d()}},g={args:{streams:s,activeStream:c,defaultStream:`feature/translations`,onStreamChange:d(),onCreateStream:d(),onEditStream:d(),onMergeStream:d(),onDiffStream:d(),onDeleteStream:d()}},_={args:{streams:s,activeStream:c,defaultStream:`main`,onStreamChange:d(),onCreateStream:d(),onEditStream:d(),onMergeStream:d(),onDiffStream:d(),onDeleteStream:d()}},v=[`OnMain`,`OnFeatureBranch`,`DefaultStreamMain`,`DefaultStreamNonMain`,`ActiveDiffersFromDefault`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    streams: sampleStreams,
    activeStream: mainStream,
    onStreamChange: fn(),
    onCreateStream: fn(),
    onEditStream: fn(),
    onMergeStream: fn(),
    onDiffStream: fn(),
    onDeleteStream: fn(),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    streams: sampleStreams,
    activeStream: featureStream,
    onStreamChange: fn(),
    onCreateStream: fn(),
    onEditStream: fn(),
    onMergeStream: fn(),
    onDiffStream: fn(),
    onDeleteStream: fn(),
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    streams: sampleStreams,
    activeStream: mainStream,
    defaultStream: "main",
    onStreamChange: fn(),
    onCreateStream: fn(),
  },
}`,...h.parameters?.docs?.source},description:{story:`Default stream is "main" (typical case).`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    streams: sampleStreams,
    activeStream: featureStream,
    defaultStream: "feature/translations",
    onStreamChange: fn(),
    onCreateStream: fn(),
    onEditStream: fn(),
    onMergeStream: fn(),
    onDiffStream: fn(),
    onDeleteStream: fn(),
  },
}`,...g.parameters?.docs?.source},description:{story:`Default stream is a non-main stream (e.g., first push was to "feature/translations").`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    streams: sampleStreams,
    activeStream: featureStream,
    defaultStream: "main",
    onStreamChange: fn(),
    onCreateStream: fn(),
    onEditStream: fn(),
    onMergeStream: fn(),
    onDiffStream: fn(),
    onDeleteStream: fn(),
  },
}`,..._.parameters?.docs?.source},description:{story:`Active stream differs from the default — both badges visible.`,..._.parameters?.docs?.description}}}})))()}y();export{_ as ActiveDiffersFromDefault,h as DefaultStreamMain,g as DefaultStreamNonMain,m as OnFeatureBranch,p as OnMain,v as __namedExportsOrder,f as default};