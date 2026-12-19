import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Kd as t,pd as n,qd as r}from"./iframe-CB6hGZgO.js";import{n as i,t as a}from"./WorkspaceProjectRow-B8esRjcb.js";import{c as o,u as s}from"./standings-BfLGVzcS.js";var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{t(),i(),s(),c=n(),r(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/WorkspaceProjectRow`,component:a,tags:[`autodocs`],args:{onOpenCheckout:l(),onOpenContext:l(),onRemove:l()},decorators:[e=>(0,c.jsx)(`div`,{className:`mx-auto max-w-4xl p-6`,children:(0,c.jsx)(e,{})})]},d={theme:`dark`},f={args:{project:{key:`prj_kapimart`,name:`KapiMart`,last_active:`2026-09-21T08:05:00Z`,checkouts:[{path:`/fakehome/src/kapimart`,recipe:`/fakehome/src/kapimart/kapi.yaml`,missing:!1}]}}},p={args:{project:{key:`prj_kapimart`,name:`KapiMart`,last_active:`2026-09-21T08:05:00Z`,checkouts:[{path:`/fakehome/src/kapimart`,recipe:`/fakehome/src/kapimart/kapi.yaml`,missing:!1},{path:`/fakehome/src/kapimart-release`,recipe:`/fakehome/src/kapimart-release/kapi.yaml`,missing:!1}]}}},m={args:{project:{key:`prj_handbook`,name:`Old Handbook`,last_active:`2026-08-02T11:00:00Z`,checkouts:[{path:`/fakehome/projects/handbook`,recipe:`/fakehome/projects/handbook/kapi.yaml`,missing:!0}]}}},h={args:{project:{key:`prj_fieldguide`,name:`Field Guide`,last_active:`2026-09-10T16:45:00Z`,checkouts:[]}}},g={args:{project:o[0]}},_={args:g.args,globals:d},v={args:{project:o[1]}},y={args:{project:o[2]}},b={args:{project:{...o[3],context_files:{files:[`kapi/terms.yaml`],command:`kapi store import`,message:"this project has context files (kapi/terms.yaml) that are not imported into its store yet. Nothing in them applies until `kapi store import` imports them"}}}},x={args:b.args,globals:d},S=[`OneCheckout`,`SeveralCheckouts`,`MissingCheckout`,`NoCheckoutHere`,`WithContext`,`WithContextDark`,`SharedThroughGit`,`OnVenue`,`UnreadContextFiles`,`UnreadContextFilesDark`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      key: "prj_kapimart",
      name: "KapiMart",
      last_active: "2026-09-21T08:05:00Z",
      checkouts: [
        {
          path: "/fakehome/src/kapimart",
          recipe: "/fakehome/src/kapimart/kapi.yaml",
          missing: false,
        },
      ],
    },
  },
}`,...f.parameters?.docs?.source},description:{story:`One checkout: Open opens it, and its path is the tooltip on the name.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      key: "prj_kapimart",
      name: "KapiMart",
      last_active: "2026-09-21T08:05:00Z",
      checkouts: [
        {
          path: "/fakehome/src/kapimart",
          recipe: "/fakehome/src/kapimart/kapi.yaml",
          missing: false,
        },
        {
          path: "/fakehome/src/kapimart-release",
          recipe: "/fakehome/src/kapimart-release/kapi.yaml",
          missing: false,
        },
      ],
    },
  },
}`,...p.parameters?.docs?.source},description:{story:`Several worktrees of one repository: Open opens the first, the menu holds the other.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      key: "prj_handbook",
      name: "Old Handbook",
      last_active: "2026-08-02T11:00:00Z",
      checkouts: [
        {
          path: "/fakehome/projects/handbook",
          recipe: "/fakehome/projects/handbook/kapi.yaml",
          missing: true,
        },
      ],
    },
  },
}`,...m.parameters?.docs?.source},description:{story:`The folder went away. The project and its context stay, and it opens on its context.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      key: "prj_fieldguide",
      name: "Field Guide",
      last_active: "2026-09-10T16:45:00Z",
      checkouts: [],
    },
  },
}`,...h.parameters?.docs?.source},description:{story:`Registered from another machine: the context opens without the files.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { project: SEVERAL_ROWS[0] },
}`,...g.parameters?.docs?.source},description:{story:`The columns: the voice, the rules in force, how far the context reaches, and when.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ args: WithContext.args, globals: dark }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { project: SEVERAL_ROWS[1] },
}`,...v.parameters?.docs?.source},description:{story:`A project shared through git, with two worktrees here.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { project: SEVERAL_ROWS[2] },
}`,...y.parameters?.docs?.source},description:{story:`A project connected to a Bowrain server, with no checkout here and no voice bound.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      ...SEVERAL_ROWS[3],
      context_files: {
        files: ["kapi/terms.yaml"],
        command: "kapi store import",
        message:
          "this project has context files (kapi/terms.yaml) that are not imported into its store yet. Nothing in them applies until \`kapi store import\` imports them",
      },
    },
  },
}`,...b.parameters?.docs?.source},description:{story:`A checkout holding context files its store has never read.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: UnreadContextFiles.args, globals: dark }`,...x.parameters?.docs?.source}}}})))()}C();export{m as MissingCheckout,h as NoCheckoutHere,y as OnVenue,f as OneCheckout,p as SeveralCheckouts,v as SharedThroughGit,b as UnreadContextFiles,x as UnreadContextFilesDark,g as WithContext,_ as WithContextDark,S as __namedExportsOrder,u as default};