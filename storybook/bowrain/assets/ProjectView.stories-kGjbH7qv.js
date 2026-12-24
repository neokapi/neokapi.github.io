import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./ProjectView-CbS6q-Me.js";import{n as o,r as s}from"./decorators-D2LinoGx.js";import{g as c,r as l}from"./fixtures-BeV_8PD9.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),o(),l(),u=r(),t(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Pages/Workspace/ProjectView`,component:a,tags:[`autodocs`],decorators:[s,e=>u.jsx(`div`,{style:{maxWidth:960,padding:24},children:u.jsx(e,{})})]},p={args:{project:c,onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d(),onEditProject:d(),onArchiveProject:d(),onManageMembers:d(),onOpenSettings:d(),onCreateCollection:d(),onEditCollection:d(),onDeleteCollection:d(),onUploadToCollection:d(),onCreateStream:d(),onMergeStream:d(),onDiffStream:d(),onDeleteStream:d()}},m={args:{...p.args,project:{...c,dashboard_visibility:`public`}}},h={args:{project:c,onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d(),serverMode:{serverURL:`https://bowrain.example.com`,workspaceSlug:`demo`},onCreateCollection:d(),onEditCollection:d(),onDeleteCollection:d(),onCreateStream:d()}},g={args:{project:{...c,items:[],collections:c.collections?.map(e=>({...e,item_count:0}))},onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d(),onCreateCollection:d(),onCreateStream:d()}},_={args:{project:{...c,collections:c.collections?.slice(0,1)},onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d()}},v=[`Default`,`PublicProject`,`WithServerMode`,`EmptyProject`,`SingleCollection`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    project: sampleProject,
    onOpenFile: fn(),
    onUploadFiles: fn(),
    onRemoveFile: fn(),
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
    onOpenFile: fn(),
    onUploadFiles: fn(),
    onRemoveFile: fn(),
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
    onOpenFile: fn(),
    onUploadFiles: fn(),
    onRemoveFile: fn(),
  },
}`,..._.parameters?.docs?.source}}}})))()}y();export{p as Default,g as EmptyProject,m as PublicProject,_ as SingleCollection,h as WithServerMode,v as __namedExportsOrder,f as default};