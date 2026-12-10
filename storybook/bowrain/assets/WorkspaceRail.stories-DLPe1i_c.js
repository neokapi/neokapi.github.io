import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{cr as t,lr as n}from"./iframe-BZ5atES7.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{C as i,d as a,o,w as s}from"./fixtures-DEsRSFsz.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),o(),c=r(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Layout/WorkspaceRail`,component:t,tags:[`autodocs`],decorators:[e=>(0,c.jsx)(`div`,{style:{height:400},children:(0,c.jsx)(e,{})})]},d={args:{workspaces:[s,a],activeWorkspace:s,onSelectWorkspace:l(),onCreateWorkspace:l(),user:i,onAvatarClick:l()}},f={args:{workspaces:[a],activeWorkspace:a,onSelectWorkspace:l(),onCreateWorkspace:l(),user:i}},p={args:{workspaces:[s],activeWorkspace:s,onSelectWorkspace:l(),onCreateWorkspace:l(),user:null}},m=[`Default`,`SingleWorkspace`,`NoUser`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    workspaces: [sampleWorkspace, personalWorkspace],
    activeWorkspace: sampleWorkspace,
    onSelectWorkspace: fn(),
    onCreateWorkspace: fn(),
    user: sampleUser,
    onAvatarClick: fn()
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    workspaces: [personalWorkspace],
    activeWorkspace: personalWorkspace,
    onSelectWorkspace: fn(),
    onCreateWorkspace: fn(),
    user: sampleUser
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    workspaces: [sampleWorkspace],
    activeWorkspace: sampleWorkspace,
    onSelectWorkspace: fn(),
    onCreateWorkspace: fn(),
    user: null
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{d as Default,p as NoUser,f as SingleWorkspace,m as __namedExportsOrder,u as default};