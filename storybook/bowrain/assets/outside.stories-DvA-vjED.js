import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,r as n,t as r}from"./AppPage-UAq_ZFdN.js";var i,a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i={title:`Pages/Before a workspace`,component:r,render:t,parameters:{layout:`fullscreen`}},a={args:{path:`/join/a-code`}},o={args:{path:`/claim/a-token`}},s={args:{path:`/device/verify?user_code=ABCD-EFGH`}},c={args:{path:`/device/authorized`}},l={args:{path:`/github/setup?installation_id=1`,api:{listInstallationRepos:async()=>[{full_name:`acme/website`,default_branch:`main`,private:!1}],detectInstallationRepo:async()=>({monorepo_markers:[],signals:[{id:`locale-dir`,label:`locale catalogs`,dir:`src/locales`,files:2}],proposed_patterns:`src/locales/**/*.json`,match_count:2,match_preview:[`src/locales/en.json`,`src/locales/fr.json`],truncated:!1})}}},u={args:{path:`/welcome`}},d={args:{path:`/acme`,api:{getCurrentUser:async()=>({id:`u-1`,email:`dana@example.com`,avatar_url:``,onboarded_at:`2026-06-01T00:00:00Z`,terms:{url:`https://example.com/terms`,privacy_url:`https://example.com/privacy`,version:`2 June 2026`,accepted:!1}})}}},f={args:{path:`/account/confirm-email?token=a-token`}},p={own:{id:`w-1`,slug:`dana`,name:`Dana`,fate:`deleted`,other_members:0,subscribed:!0,api_token:!1},shared:{id:`w-2`,slug:`acme`,name:`Acme`,fate:`left`,other_members:4,subscribed:!1,api_token:!0},owned:{id:`w-3`,slug:`fernwell`,name:`Fernwell`,fate:`blocks`,other_members:2,subscribed:!1,api_token:!1}},m=(...e)=>({getAccountDeletion:async()=>({email:`dana@example.com`,workspaces:e,sign_in_stays:!1})}),h={args:{path:`/account/delete`,api:m(p.own,p.shared)}},g={args:{path:`/account/delete`,api:m(p.owned,p.shared)}},_={args:{path:`/account/delete?problem=failed`,api:m()}},v={args:{path:`/account/deleted`}},y={args:{path:`/account/session-ended?return=%2Facme%2Fuser-settings`}},b={args:{path:`/pricing`}},x={args:{path:`/`,api:{listWorkspaces:async()=>[]}}},S=[`Join`,`Claim`,`DeviceVerify`,`DeviceAuthorized`,`GithubSetup`,`Welcome`,`AcceptTerms`,`ConfirmEmail`,`DeleteAccount`,`DeleteAccountBlocked`,`DeleteAccountFailed`,`AccountDeleted`,`SessionEnded`,`Pricing`,`NoWorkspace`],a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{ args: { path: "/join/a-code" } }`,...a.parameters?.docs?.source}}},o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{ args: { path: "/claim/a-token" } }`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{ args: { path: "/device/verify?user_code=ABCD-EFGH" } }`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{ args: { path: "/device/authorized" } }`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ args: { path: "/welcome" } }`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    path: "/acme",
    api: {
      getCurrentUser: async () => ({
        id: "u-1",
        email: "dana@example.com",
        avatar_url: "",
        onboarded_at: "2026-06-01T00:00:00Z",
        terms: {
          url: "https://example.com/terms",
          privacy_url: "https://example.com/privacy",
          version: "2 June 2026",
          accepted: false,
        },
      }),
    },
  },
}`,...d.parameters?.docs?.source},description:{story:`Somebody who came with an invitation, or whose account is older than the terms.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ args: { path: "/account/confirm-email?token=a-token" } }`,...f.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { path: "/account/delete", api: deletionOf(workspaces.own, workspaces.shared) },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { path: "/account/delete", api: deletionOf(workspaces.owned, workspaces.shared) },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { path: "/account/delete?problem=failed", api: deletionOf() },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{ args: { path: "/account/deleted" } }`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: { path: "/account/session-ended?return=%2Facme%2Fuser-settings" },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: { path: "/pricing" } }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { path: "/", api: { listWorkspaces: async () => [] } } }`,...x.parameters?.docs?.source}}}})))()}C();export{d as AcceptTerms,v as AccountDeleted,o as Claim,f as ConfirmEmail,h as DeleteAccount,g as DeleteAccountBlocked,_ as DeleteAccountFailed,c as DeviceAuthorized,s as DeviceVerify,l as GithubSetup,a as Join,x as NoWorkspace,b as Pricing,y as SessionEnded,u as Welcome,S as __namedExportsOrder,i as default};