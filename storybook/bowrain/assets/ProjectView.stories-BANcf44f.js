import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./ProjectView-DV_ab0GE.js";import{g as o,r as s}from"./fixtures-D-RHRfdb.js";import{n as c,r as l}from"./decorators-ZIFby5yk.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),c(),s(),u=r(),t(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Pages/Workspace/ProjectView`,component:a,tags:[`autodocs`],decorators:[l,e=>(0,u.jsx)(`div`,{style:{maxWidth:960,padding:24},children:(0,u.jsx)(e,{})})]},p={args:{project:o,onBack:d(),onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d(),onOpenMemory:d(),onOpenTerms:d(),onEditProject:d(),onArchiveProject:d(),onManageMembers:d(),onOpenSettings:d(),onCreateCollection:d(),onEditCollection:d(),onDeleteCollection:d(),onUploadToCollection:d(),onCreateStream:d(),onMergeStream:d(),onDiffStream:d(),onDeleteStream:d()}},m={args:{...p.args,project:{...o,dashboard_visibility:`public`}}},h={args:{project:o,onBack:d(),onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d(),onOpenMemory:d(),onOpenTerms:d(),serverMode:{serverURL:`https://bowrain.example.com`,workspaceSlug:`demo`},onCreateCollection:d(),onEditCollection:d(),onDeleteCollection:d(),onCreateStream:d()}},g={args:{project:{...o,items:[],collections:o.collections?.map(e=>({...e,item_count:0}))},onBack:d(),onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d(),onCreateCollection:d(),onCreateStream:d()}},_={args:{project:{...o,collections:o.collections?.slice(0,1)},onBack:d(),onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d()}},v=[`Default`,`PublicOnPulse`,`WithServerMode`,`EmptyProject`,`SingleCollection`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    project: sampleProject,
    onBack: fn(),
    onOpenFile: fn(),
    onUploadFiles: fn(),
    onRemoveFile: fn(),
    onOpenMemory: fn(),
    onOpenTerms: fn(),
    onEditProject: fn(),
    onArchiveProject: fn(),
    onManageMembers: fn(),
    onOpenSettings: fn(),
    onCreateCollection: fn(),
    onEditCollection: fn(),
    onDeleteCollection: fn(),
    onUploadToCollection: fn(),
    onCreateStream: fn(),
    onMergeStream: fn(),
    onDiffStream: fn(),
    onDeleteStream: fn(),
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    project: { ...sampleProject, dashboard_visibility: "public" },
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    project: sampleProject,
    onBack: fn(),
    onOpenFile: fn(),
    onUploadFiles: fn(),
    onRemoveFile: fn(),
    onOpenMemory: fn(),
    onOpenTerms: fn(),
    serverMode: { serverURL: "https://bowrain.example.com", workspaceSlug: "demo" },
    onCreateCollection: fn(),
    onEditCollection: fn(),
    onDeleteCollection: fn(),
    onCreateStream: fn(),
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      ...sampleProject,
      items: [],
      collections: sampleProject.collections?.map((c) => ({ ...c, item_count: 0 })),
    },
    onBack: fn(),
    onOpenFile: fn(),
    onUploadFiles: fn(),
    onRemoveFile: fn(),
    onCreateCollection: fn(),
    onCreateStream: fn(),
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      ...sampleProject,
      collections: sampleProject.collections?.slice(0, 1),
    },
    onBack: fn(),
    onOpenFile: fn(),
    onUploadFiles: fn(),
    onRemoveFile: fn(),
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{p as Default,g as EmptyProject,m as PublicOnPulse,_ as SingleCollection,h as WithServerMode,v as __namedExportsOrder,f as default};