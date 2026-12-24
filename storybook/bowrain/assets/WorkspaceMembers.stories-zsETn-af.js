import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{It as t,Lt as n}from"./iframe-ClDXanvY.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./decorators-BohetjV6.js";import{a as o,v as s,y as c}from"./fixtures-CPmq0omy.js";var l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),i(),o(),l=r(),u=(e,t,n)=>({user_id:e,workspace_id:`ws-1`,role:n,joined_at:`2026-11-14T09:00:00Z`,user:{id:e,name:t}}),d=u(`u-1`,`Ada Lovelace`,`owner`),f=[d,u(`u-2`,`Sam Okafor`,`admin`),u(`u-3`,`Maria Schmidt`,`member`),u(`u-4`,`Kenji Ito`,`viewer`)],p=e=>a(void 0,{listMembers:async()=>e}),m={title:`Workspace/Access/WorkspaceMembers`,component:t,tags:[`autodocs`],args:{workspace:s},decorators:[e=>l.jsx(`div`,{style:{maxWidth:800,padding:24},children:l.jsx(e,{})})]},h={decorators:[p(f)]},g={decorators:[p([d])]},_={decorators:[p(f)],args:{workspace:c}},v={decorators:[p([d,...Array.from({length:40},(e,t)=>u(`m-${t}`,`Person ${t+1}`,`member`))])]},y={decorators:[p([d,u(`u-5`,`Wolfeschlegelsteinhausenbergerdorff `.repeat(4).trim(),`member`),u(`u-0f3a77c1`,``,`member`)])]},b=[`Team`,`OnePerson`,`Viewer`,`Many`,`LongContent`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{ decorators: [holding(team)] }`,...h.parameters?.docs?.source},description:{story:`An owner changes roles and removes people.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{ decorators: [holding([ada])] }`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  decorators: [holding(team)],
  args: { workspace: viewerWorkspace },
}`,..._.parameters?.docs?.source},description:{story:`A viewer reads the list.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  decorators: [
    holding([
      ada,
      ...Array.from({ length: 40 }, (_, i) => member(\`m-\${i}\`, \`Person \${i + 1}\`, "member")),
    ]),
  ],
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [
    holding([
      ada,
      member("u-5", "Wolfeschlegelsteinhausenbergerdorff ".repeat(4).trim(), "member"),
      member("u-0f3a77c1", "", "member"),
    ]),
  ],
}`,...y.parameters?.docs?.source},description:{story:`A name longer than the row, and an account without a name.`,...y.parameters?.docs?.description}}}})))()}x();export{y as LongContent,v as Many,g as OnePerson,h as Team,_ as Viewer,b as __namedExportsOrder,m as default};