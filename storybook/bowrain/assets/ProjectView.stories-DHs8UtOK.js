import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Rt as t,zt as n}from"./iframe-DNEICfOz.js";import{n as r,t as i}from"./runtime-DrI35A4S.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{n as o,r as s}from"./decorators-BF1botQ7.js";import{g as c,r as l}from"./fixtures-DIBkSsuF.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{i(),n(),o(),l(),u=a(),r(),{fn:d}=__STORYBOOK_MODULE_TEST__,f={title:`Pages/Workspace/ProjectView`,component:t,tags:[`autodocs`],decorators:[s,e=>u.jsx(`div`,{style:{maxWidth:960,padding:24},children:u.jsx(e,{})})]},p={args:{project:c,onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d(),onCreateCollection:d(),onEditCollection:d(),onDeleteCollection:d(),onUploadToCollection:d(),onCreateStream:d(),onMergeStream:d(),onDiffStream:d(),onDeleteStream:d()}},m={args:{...p.args,project:{...c,dashboard_visibility:`public`}}},h={args:{project:c,onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d(),page:`https://bowrain.example.com/demo/content?project=proj-1`,onCreateCollection:d(),onEditCollection:d(),onDeleteCollection:d(),onCreateStream:d()}},g={args:{project:{...c,items:[],collections:c.collections?.map(e=>({...e,item_count:0}))},onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d(),onCreateCollection:d(),onCreateStream:d()}},_={args:{project:{...c,collections:c.collections?.slice(0,1)},onOpenFile:d(),onUploadFiles:d(),onRemoveFile:d()}},v=[`Default`,`PublicProject`,`WithDesktopBanner`,`EmptyProject`,`SingleCollection`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    project: sampleProject,
    onOpenFile: fn(),
    onUploadFiles: fn(),
    onRemoveFile: fn(),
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
    page: "https://bowrain.example.com/demo/content?project=proj-1",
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
}`,..._.parameters?.docs?.source}}}})))()}y();export{p as Default,g as EmptyProject,m as PublicProject,_ as SingleCollection,h as WithDesktopBanner,v as __namedExportsOrder,f as default};