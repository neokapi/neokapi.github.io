import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./WorkspaceMembers-3wtNldbp.js";import{n as i,t as a}from"./decorators-WSaCF705.js";import{a as o,g as s,h as c}from"./fixtures-CkzwnoGv.js";var l,u,d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),i(),o(),l=t(),u=(e,t,n)=>({user_id:e,workspace_id:`ws-1`,role:n,joined_at:`2026-11-14T09:00:00Z`,user:{id:e,name:t}}),d=u(`u-1`,`Ada Lovelace`,`owner`),f=[d,u(`u-2`,`Sam Okafor`,`admin`),u(`u-3`,`Maria Schmidt`,`member`),u(`u-4`,`Kenji Ito`,`viewer`)],p=e=>a(void 0,{listMembers:async()=>e}),m={title:`Workspace/Access/WorkspaceMembers`,component:r,tags:[`autodocs`],args:{workspace:c},decorators:[e=>l.jsx(`div`,{style:{maxWidth:800,padding:24},children:l.jsx(e,{})})]},h={decorators:[p(f)]},g={decorators:[p([d])]},_={decorators:[a(void 0,{listMembers:async()=>[d,u(`u-2`,`Sam Okafor`,`member`)],getWorkspacePermissions:async()=>({permissions:[],languages:[],suggests_voices:!1,read_only:{reason:`trial_ended`,message:``}})})]},v={decorators:[p(f)],args:{workspace:s}},y={decorators:[p([d,...Array.from({length:40},(e,t)=>u(`m-${t}`,`Person ${t+1}`,`member`))])]},b={decorators:[p([d,u(`u-5`,`Wolfeschlegelsteinhausenbergerdorff `.repeat(4).trim(),`member`),u(`u-0f3a77c1`,``,`member`)])]},x=[`Team`,`OnePerson`,`ReadOnly`,`Viewer`,`Many`,`LongContent`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ decorators: [holding(team)] }`,...h.parameters?.docs?.source},description:{story:`An owner changes roles and removes people.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ decorators: [holding([ada])] }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      listMembers: async () => [ada, member("u-2", "Sam Okafor", "member")],
      getWorkspacePermissions: async () => ({
        permissions: [],
        languages: [],
        suggests_voices: false,
        read_only: { reason: "trial_ended", message: "" },
      }),
    }),
  ],
}`,..._.parameters?.docs?.source},description:{story:`In a read-only workspace, the role Owner opens the dialog that hands it over.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  decorators: [holding(team)],
  args: { workspace: viewerWorkspace },
}`,...v.parameters?.docs?.source},description:{story:`A viewer reads the list.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [
    holding([
      ada,
      ...Array.from({ length: 40 }, (_, i) => member(\`m-\${i}\`, \`Person \${i + 1}\`, "member")),
    ]),
  ],
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  decorators: [
    holding([
      ada,
      member("u-5", "Wolfeschlegelsteinhausenbergerdorff ".repeat(4).trim(), "member"),
      member("u-0f3a77c1", "", "member"),
    ]),
  ],
}`,...b.parameters?.docs?.source},description:{story:`A name longer than the row, and an account without a name.`,...b.parameters?.docs?.description}}}})))()}S();export{b as LongContent,y as Many,g as OnePerson,_ as ReadOnly,h as Team,v as Viewer,x as __namedExportsOrder,m as default};