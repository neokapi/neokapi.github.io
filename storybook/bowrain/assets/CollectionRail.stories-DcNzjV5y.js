import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./CollectionRail-DXJQxy_6.js";function o(e){return{id:`c`,project_id:`p1`,name:`collection`,kind:`connected`,item_label:`file`,is_default:!1,editable:!1,item_count:0,created_at:`2026-01-01T00:00:00Z`,updated_at:`2026-01-01T00:00:00Z`,...e}}function s(e,t,n){return o({id:`${e}-${t}`,name:`${e}-${t}`,coordinates:{product:e,channel:t},item_count:n})}var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),c=r(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Workspace/Collections/CollectionRail`,component:a,parameters:{layout:`centered`},decorators:[e=>c.jsx(`div`,{className:`w-64 rounded-lg border border-border bg-card p-3`,children:c.jsx(e,{})})],args:{onSelectCollection:l(),onCreateCollection:l(),onEditCollection:l(),onDeleteCollection:l()}},d={args:{activeCollectionId:`bowrain-app`,collections:[s(`neokapi`,`cli`,42),s(`neokapi`,`engine`,18),s(`neokapi`,`desktop`,88),s(`neokapi`,`docs`,62),s(`bowrain`,`app`,297),s(`bowrain`,`ctrl`,21),s(`bowrain`,`docs`,113),s(`bowrain`,`email`,12),s(`bowrain`,`landing`,18)]}},f={args:{activeCollectionId:`c2`,collections:[o({id:`c1`,name:`Marketing pages`,kind:`uploaded`,editable:!0,item_count:12}),o({id:`c2`,name:`Product strings`,kind:`uploaded`,editable:!0,item_count:340})]}},p={args:{activeCollectionId:null,collections:[o({id:`default`,name:`default`,is_default:!0,item_count:7}),s(`bowrain`,`app`,297),s(`bowrain`,`docs`,113),o({id:`u1`,name:`Uploads`,kind:`uploaded`,editable:!0,item_count:4})]}},m=[`TwoProducts`,`NoCoordinates`,`WithDefaultAndUngrouped`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    activeCollectionId: "bowrain-app",
    collections: [
      surface("neokapi", "cli", 42),
      surface("neokapi", "engine", 18),
      surface("neokapi", "desktop", 88),
      surface("neokapi", "docs", 62),
      surface("bowrain", "app", 297),
      surface("bowrain", "ctrl", 21),
      surface("bowrain", "docs", 113),
      surface("bowrain", "email", 12),
      surface("bowrain", "landing", 18),
    ],
  },
}`,...d.parameters?.docs?.source},description:{story:`A project shaped like this repository's own: two products, a surface each for
the app, the docs, the emails and the rest. The rail groups by the coordinate
the recipe declares, so the products read as products rather than as twelve
unrelated names.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    activeCollectionId: "c2",
    collections: [
      collection({
        id: "c1",
        name: "Marketing pages",
        kind: "uploaded",
        editable: true,
        item_count: 12,
      }),
      collection({
        id: "c2",
        name: "Product strings",
        kind: "uploaded",
        editable: true,
        item_count: 340,
      }),
    ],
  },
}`,...f.parameters?.docs?.source},description:{story:`A project whose collections declare no point: a flat list, no headers.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    activeCollectionId: null,
    collections: [
      collection({ id: "default", name: "default", is_default: true, item_count: 7 }),
      surface("bowrain", "app", 297),
      surface("bowrain", "docs", 113),
      collection({ id: "u1", name: "Uploads", kind: "uploaded", editable: true, item_count: 4 }),
    ],
  },
}`,...p.parameters?.docs?.source},description:{story:`Nothing picked shows every item. The default collection holds the files in no other one.`,...p.parameters?.docs?.description}}}})))()}h();export{f as NoCoordinates,d as TwoProducts,p as WithDefaultAndUngrouped,m as __namedExportsOrder,u as default};