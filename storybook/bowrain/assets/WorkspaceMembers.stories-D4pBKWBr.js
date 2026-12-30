import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{bn as t,yn as n}from"./iframe-DM-JqM5u.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{i,r as a}from"./billingFixtures-2JiMrMHE.js";import{n as o,t as s}from"./decorators-tEkwHJ9M.js";import{a as c,g as l,h as u}from"./fixtures-CkzwnoGv.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{t(),o(),c(),i(),d=r(),f=(e,t,n)=>({user_id:e,workspace_id:`ws-1`,role:n,joined_at:`2026-11-14T09:00:00Z`,user:{id:e,name:t}}),p=f(`u-1`,`Ada Lovelace`,`owner`),m=[p,f(`u-2`,`Sam Okafor`,`admin`),f(`u-3`,`Maria Schmidt`,`member`),f(`u-4`,`Kenji Ito`,`viewer`)],h=e=>s(void 0,{listMembers:async()=>e}),g={title:`Workspace/Access/WorkspaceMembers`,component:n,tags:[`autodocs`],args:{workspace:u},decorators:[e=>d.jsx(`div`,{style:{maxWidth:800,padding:24},children:d.jsx(e,{})})]},_={decorators:[h(m)]},v={decorators:[h([p])]},y={decorators:[s(void 0,{listMembers:async()=>[p,f(`u-2`,`Sam Okafor`,`member`)],billingGetEditors:async()=>a(1),getWorkspacePermissions:async()=>({permissions:[],languages:[],suggests_voices:!1,read_only:{reason:`trial_ended`,message:``}})})]},b={decorators:[s(void 0,{listMembers:async()=>[p,f(`u-2`,`Sam Okafor`,`admin`)],billingGetEditors:async()=>a(2,{paidSeats:1}),getWorkspacePermissions:async()=>({permissions:[],languages:[],suggests_voices:!1,read_only:{reason:`too_many_editors`,message:``,editors:2,seats:1}})})]},x={decorators:[h(m)],args:{workspace:l}},S={decorators:[h([p,...Array.from({length:40},(e,t)=>f(`m-${t}`,`Person ${t+1}`,`member`))])]},C={decorators:[h([p,f(`u-5`,`Wolfeschlegelsteinhausenbergerdorff `.repeat(4).trim(),`member`),f(`u-0f3a77c1`,``,`member`)])]},w=[`Team`,`OnePerson`,`ReadOnly`,`TooManyEditors`,`Viewer`,`Many`,`LongContent`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ decorators: [holding(team)] }`,..._.parameters?.docs?.source},description:{story:`An owner changes roles and removes people.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ decorators: [holding([ada])] }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      listMembers: async () => [ada, member("u-2", "Sam Okafor", "member")],
      billingGetEditors: async () => editorSeats(1),
      getWorkspacePermissions: async () => ({
        permissions: [],
        languages: [],
        suggests_voices: false,
        read_only: { reason: "trial_ended", message: "" },
      }),
    }),
  ],
}`,...y.parameters?.docs?.source},description:{story:`In a read-only workspace, the role Owner opens the dialog that hands it over.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      listMembers: async () => [ada, member("u-2", "Sam Okafor", "admin")],
      billingGetEditors: async () => editorSeats(2, { paidSeats: 1 }),
      getWorkspacePermissions: async () => ({
        permissions: [],
        languages: [],
        suggests_voices: false,
        read_only: { reason: "too_many_editors", message: "", editors: 2, seats: 1 },
      }),
    }),
  ],
}`,...b.parameters?.docs?.source},description:{story:`With more editors than paid seats, the owner changes roles and removes people.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  decorators: [holding(team)],
  args: { workspace: viewerWorkspace },
}`,...x.parameters?.docs?.source},description:{story:`A viewer reads the list.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  decorators: [
    holding([
      ada,
      ...Array.from({ length: 40 }, (_, i) => member(\`m-\${i}\`, \`Person \${i + 1}\`, "member")),
    ]),
  ],
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  decorators: [
    holding([
      ada,
      member("u-5", "Wolfeschlegelsteinhausenbergerdorff ".repeat(4).trim(), "member"),
      member("u-0f3a77c1", "", "member"),
    ]),
  ],
}`,...C.parameters?.docs?.source},description:{story:`A name longer than the row, and an account without a name.`,...C.parameters?.docs?.description}}}})))()}T();export{C as LongContent,S as Many,v as OnePerson,y as ReadOnly,_ as Team,b as TooManyEditors,x as Viewer,w as __namedExportsOrder,g as default};