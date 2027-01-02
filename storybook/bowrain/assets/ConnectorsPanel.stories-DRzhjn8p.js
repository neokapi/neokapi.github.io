import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./ConnectorsPanel-PhSiKiLt.js";import{n as r,t as i}from"./decorators-WSaCF705.js";var a,o,s,c,l;function u(){return(u=e((()=>{t(),r(),a={title:`Components/ConnectorsPanel`,component:n,args:{title:`Docs site · Connections`,workspaceSlug:`acme`,projectId:`proj-1`},decorators:[i(void 0,{listConnectors:async()=>[{id:`gh-site`,name:`acme/site`,category:`code`,type:`forge`,config:{repo:`https://github.com/acme/site.git`,branch:`main`}},{id:`wp-blog`,name:`Blog`,category:`cms`,type:`wordpress`}]})]},o={},s={decorators:[i(void 0,{listConnectors:async()=>[{id:`gh-site`,name:`acme/site`,category:`code`,type:`forge`}],getConnectorStatuses:async(e,t)=>({statuses:Object.fromEntries(t.map(e=>[e,{connectorId:e,lastSync:`2026-12-28T09:30:00Z`,itemCount:212,fileCount:212,wordCount:0,pendingPull:0,pendingPush:0,errors:[],filesNotRead:212}])),unknown:[]})})]},c={decorators:[i(void 0,{listConnectors:async()=>[{id:`wp-blog`,name:`Blog`,category:`cms`,type:`wordpress`,config:{url:`https://blog.example.com`,username:`ada`,password:``},needs_secrets:[`password`]},{id:`figma`,name:`Product design`,category:`design`,type:`figma`}]})]},l=[`WithRepositoryConnection`,`WithFilesNotRead`,`NeedsItsPasswordAgain`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source},description:{story:`A repository connection carries the pull request comment setting.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      listConnectors: async () => [
        { id: "gh-site", name: "acme/site", category: "code", type: "forge" },
      ],
      getConnectorStatuses: async (_ws, ids) => ({
        statuses: Object.fromEntries(
          ids.map((id) => [
            id,
            {
              connectorId: id,
              lastSync: "2026-12-28T09:30:00Z",
              itemCount: 212,
              fileCount: 212,
              wordCount: 0,
              pendingPull: 0,
              pendingPush: 0,
              errors: [],
              filesNotRead: 212,
            },
          ]),
        ),
        unknown: [],
      }),
    }),
  ],
}`,...s.parameters?.docs?.source},description:{story:`A first import is not read for names and terms until a person starts it.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      listConnectors: async () => [
        {
          id: "wp-blog",
          name: "Blog",
          category: "cms",
          type: "wordpress",
          config: { url: "https://blog.example.com", username: "ada", password: "" },
          needs_secrets: ["password"],
        },
        { id: "figma", name: "Product design", category: "design", type: "figma" },
      ],
    }),
  ],
}`,...c.parameters?.docs?.source},description:{story:`The server can't open the stored password, so the connector needs it again.`,...c.parameters?.docs?.description}}}})))()}u();export{c as NeedsItsPasswordAgain,s as WithFilesNotRead,o as WithRepositoryConnection,l as __namedExportsOrder,a as default};