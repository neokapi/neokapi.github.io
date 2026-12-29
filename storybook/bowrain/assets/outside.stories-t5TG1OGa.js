import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n,t as r}from"./AppPage-DdixGTMx.js";var i,a,o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i={title:`Pages/Before a workspace`,component:r,render:t,parameters:{layout:`fullscreen`}},a={args:{path:`/join/a-code`}},o={args:{path:`/claim/a-token`}},s={args:{path:`/device/verify?user_code=ABCD-EFGH`}},c={args:{path:`/device/authorized`}},l={args:{path:`/github/setup?installation_id=1`,api:{listInstallationRepos:async()=>[{full_name:`acme/website`,default_branch:`main`,private:!1}],detectInstallationRepo:async()=>({monorepo_markers:[],signals:[{id:`locale-dir`,label:`locale catalogs`,dir:`src/locales`,files:2}],proposed_patterns:`src/locales/**/*.json`,match_count:2,match_preview:[`src/locales/en.json`,`src/locales/fr.json`],truncated:!1})}}},u={args:{path:`/welcome`}},d={args:{path:`/account/confirm-email?token=a-token`}},f={args:{path:`/pricing`}},p={args:{path:`/`,api:{listWorkspaces:async()=>[]}}},m=[`Join`,`Claim`,`DeviceVerify`,`DeviceAuthorized`,`GithubSetup`,`Welcome`,`ConfirmEmail`,`Pricing`,`NoWorkspace`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{ args: { path: "/join/a-code" } }`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: { path: "/claim/a-token" } }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { path: "/device/verify?user_code=ABCD-EFGH" } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { path: "/device/authorized" } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/github/setup?installation_id=1",
    api: {
      listInstallationRepos: async () => [
        { full_name: "acme/website", default_branch: "main", private: false },
      ],
      detectInstallationRepo: async () => ({
        monorepo_markers: [],
        signals: [{ id: "locale-dir", label: "locale catalogs", dir: "src/locales", files: 2 }],
        proposed_patterns: "src/locales/**/*.json",
        match_count: 2,
        match_preview: ["src/locales/en.json", "src/locales/fr.json"],
        truncated: false,
      }),
    },
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ args: { path: "/welcome" } }`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ args: { path: "/account/confirm-email?token=a-token" } }`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { path: "/pricing" } }`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { path: "/", api: { listWorkspaces: async () => [] } } }`,...p.parameters?.docs?.source}}}})))()}h();export{o as Claim,d as ConfirmEmail,c as DeviceAuthorized,s as DeviceVerify,l as GithubSetup,a as Join,p as NoWorkspace,f as Pricing,u as Welcome,m as __namedExportsOrder,i as default};