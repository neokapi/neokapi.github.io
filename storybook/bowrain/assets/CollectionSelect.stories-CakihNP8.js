import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-D_lY8FQD.js";import{t as n}from"./jsx-runtime-tLXMZmm6.js";import{n as r,t as i}from"./CollectionSelect-BK79qv-z.js";var a,o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{a=t(),r(),o=n(),s=(e,t,n,r={})=>({id:e,project_id:`p1`,name:t,kind:`uploaded`,item_label:`file`,is_default:!1,item_count:n,created_at:``,updated_at:``,...r}),c={title:`Components/CollectionSelect`,component:i,tags:[`autodocs`],args:{onCreate:()=>{},onEdit:()=>{},onDelete:()=>{}},render:function(e){let[t,n]=a.useState(e.value);return o.jsx(i,{...e,value:t,onChange:n})}},l=s(`c0`,`Default`,2,{is_default:!0}),u={args:{collections:[l,...[`app`,`docs`,`emails`].map((e,t)=>s(`b${t}`,`bowrain-${e}`,12*(t+1),{kind:`connected`,coordinates:{product:`bowrain`,channel:e}})),...[`cli`,`desktop`].map((e,t)=>s(`n${t}`,`neokapi-${e}`,7*(t+1),{coordinates:{product:`neokapi`,channel:e}}))]}},d={args:{collections:[l,s(`c1`,`Marketing pages for the spring launch`,40)],value:`c1`}},f={args:{collections:[l]}},p=[`Grouped`,`Picked`,`None`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    collections: [
      rest,
      ...["app", "docs", "emails"].map((channel, i) =>
        collection(\`b\${i}\`, \`bowrain-\${channel}\`, 12 * (i + 1), {
          kind: "connected",
          coordinates: { product: "bowrain", channel },
        }),
      ),
      ...["cli", "desktop"].map((channel, i) =>
        collection(\`n\${i}\`, \`neokapi-\${channel}\`, 7 * (i + 1), {
          coordinates: { product: "neokapi", channel },
        }),
      ),
    ],
  },
}`,...u.parameters?.docs?.source},description:{story:`The recipe says which product each collection belongs to, and the list groups them by it.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    collections: [rest, collection("c1", "Marketing pages for the spring launch", 40)],
    value: "c1",
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { collections: [rest] } }`,...f.parameters?.docs?.source},description:{story:`A project without a collection offers to make one.`,...f.parameters?.docs?.description}}}})))()}m();export{u as Grouped,f as None,d as Picked,p as __namedExportsOrder,c as default};