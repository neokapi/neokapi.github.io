import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{At as t,kt as n}from"./iframe-CtuTn5SA.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./decorators-DmBtshtj.js";import{i as o,r as s}from"./billingFixtures-YWAq4xge.js";import{a as c,g as l,h as u}from"./fixtures-CkzwnoGv.js";var d,f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{t(),i(),c(),o(),d=r(),f=(e,t,n)=>({user_id:e,workspace_id:`ws-1`,role:n,joined_at:`2026-11-14T09:00:00Z`,user:{id:e,name:t}}),p=f(`u-1`,`Ada Lovelace`,`owner`),m=[p,f(`u-2`,`Sam Okafor`,`admin`),f(`u-3`,`Maria Schmidt`,`member`),f(`u-4`,`Kenji Ito`,`viewer`)],h=e=>a(void 0,{listMembers:async()=>e}),g={title:`Workspace/Access/WorkspaceMembers`,component:n,tags:[`autodocs`],args:{workspace:u},decorators:[e=>d.jsx(`div`,{style:{maxWidth:800,padding:24},children:d.jsx(e,{})})]},_={decorators:[h(m)]},v={decorators:[h([p])]},y={decorators:[a(void 0,{listMembers:async()=>[p,f(`u-2`,`Sam Okafor`,`member`)],billingGetEditors:async()=>s(1,{limit:1})})]},b={decorators:[h(m)],args:{workspace:l}},x={decorators:[h([p,...Array.from({length:40},(e,t)=>f(`m-${t}`,`Person ${t+1}`,`member`))])]},S={decorators:[h([p,f(`u-5`,`Wolfeschlegelsteinhausenbergerdorff `.repeat(4).trim(),`member`),f(`u-0f3a77c1`,``,`member`)])]},C=[`Team`,`OnePerson`,`OneEditor`,`Viewer`,`Many`,`LongContent`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ decorators: [holding(team)] }`,..._.parameters?.docs?.source},description:{story:`An owner changes roles and removes people.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ decorators: [holding([ada])] }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      listMembers: async () => [ada, member("u-2", "Sam Okafor", "member")],
      billingGetEditors: async () => editorSeats(1, { limit: 1 }),
    }),
  ],
}`,...y.parameters?.docs?.source},description:{story:`On Free, the role Owner opens the dialog that hands the workspace over.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  decorators: [holding(team)],
  args: { workspace: viewerWorkspace },
}`,...b.parameters?.docs?.source},description:{story:`A viewer reads the list.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  decorators: [
    holding([
      ada,
      ...Array.from({ length: 40 }, (_, i) => member(\`m-\${i}\`, \`Person \${i + 1}\`, "member")),
    ]),
  ],
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  decorators: [
    holding([
      ada,
      member("u-5", "Wolfeschlegelsteinhausenbergerdorff ".repeat(4).trim(), "member"),
      member("u-0f3a77c1", "", "member"),
    ]),
  ],
}`,...S.parameters?.docs?.source},description:{story:`A name longer than the row, and an account without a name.`,...S.parameters?.docs?.description}}}})))()}w();export{S as LongContent,x as Many,y as OneEditor,v as OnePerson,_ as Team,b as Viewer,C as __namedExportsOrder,g as default};