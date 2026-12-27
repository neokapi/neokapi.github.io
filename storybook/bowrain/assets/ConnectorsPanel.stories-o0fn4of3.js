import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ct as t,wt as n}from"./iframe-CiUXht0k.js";import{n as r,t as i}from"./decorators-Z8AsoS5y.js";var a,o,s,c;function l(){return(l=e((()=>{n(),r(),a={title:`Components/ConnectorsPanel`,component:t,args:{title:`Docs site · Connections`,workspaceSlug:`acme`,projectId:`proj-1`},decorators:[i(void 0,{listConnectors:async()=>[{id:`gh-site`,name:`acme/site`,category:`code`,type:`forge`,config:{repo:`https://github.com/acme/site.git`,branch:`main`}},{id:`wp-blog`,name:`Blog`,category:`cms`,type:`wordpress`}]})]},o={},s={decorators:[i(void 0,{listConnectors:async()=>[{id:`wp-blog`,name:`Blog`,category:`cms`,type:`wordpress`,config:{url:`https://blog.example.com`,username:`ada`,password:``},needs_secrets:[`password`]},{id:`figma`,name:`Product design`,category:`design`,type:`figma`}]})]},c=[`WithRepositoryConnection`,`NeedsItsPasswordAgain`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source},description:{story:`A repository connection carries the pull request comment setting.`,...o.parameters?.docs?.description}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:`The server can't open the stored password, so the connector needs it again.`,...s.parameters?.docs?.description}}}})))()}l();export{s as NeedsItsPasswordAgain,o as WithRepositoryConnection,c as __namedExportsOrder,a as default};