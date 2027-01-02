import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{U as n,W as r,t as i}from"./ApiContext-LHvtbNsw.js";import{n as a,t as o}from"./queryClient-z6UaHBEe.js";import{t as s}from"./src-DFLwjS-U.js";import{n as c,t as l}from"./WelcomePage-CX4h2qLA.js";function u(e={}){return{getOnboardingStatus:async()=>({needs_onboarding:!0,email:`ada@example.com`,display_name:`Ada Lovelace`,suggested_slug:`ada`}),checkSlug:async()=>({available:!0}),completeOnboarding:async()=>f,...e}}var d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{a(),r(),s(),c(),d=t(),f={id:`ws-1`,name:`Ada Lovelace`,slug:`ada`,description:``,logo_url:``,type:`personal`,role:`owner`},p=e=>{let t=new o({defaultOptions:{queries:{retry:!1}}});return r=>d.jsx(n,{client:t,children:d.jsx(i,{adapter:u(e),children:d.jsx(r,{})})})},m={title:`Auth/Web/Welcome`,component:l,parameters:{layout:`fullscreen`},args:{onComplete:()=>{}}},h={decorators:[p()]},g={decorators:[p({getCurrentUser:async()=>({id:`u-1`,email:`ada@example.com`,avatar_url:``,terms:{url:`https://example.com/terms`,privacy_url:`https://example.com/privacy`,version:`2 June 2026`,accepted:!1}})})]},_={decorators:[p({checkSlug:async()=>({available:!1,reason:`taken`})})]},v={decorators:[p({checkSlug:async()=>({available:!1,reason:`reserved`})})]},y={decorators:[p({completeOnboarding:async()=>{throw await new Promise(e=>setTimeout(e,300)),Error(`403: {"error":"signups are closed","code":"signups_closed"}`)}})]},b=[`Default`,`WithTerms`,`HandleTaken`,`HandleReserved`,`SubmitFails`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  decorators: [withApi()],
}`,...h.parameters?.docs?.source},description:{story:`Suggested handle pre-filled and available.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  decorators: [
    withApi({
      getCurrentUser: async () => ({
        id: "u-1",
        email: "ada@example.com",
        avatar_url: "",
        terms: {
          url: "https://example.com/terms",
          privacy_url: "https://example.com/privacy",
          version: "2 June 2026",
          accepted: false,
        },
      }),
    }),
  ],
}`,...g.parameters?.docs?.source},description:{story:`A server with terms of service, which the person accepts with the button.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  decorators: [withApi({ checkSlug: async () => ({ available: false, reason: "taken" }) })],
}`,..._.parameters?.docs?.source},description:{story:`The suggested handle collides with an active workspace.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  decorators: [withApi({ checkSlug: async () => ({ available: false, reason: "reserved" }) })],
}`,...v.parameters?.docs?.source},description:{story:`The suggested handle sits inside a recent rename's reservation window.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [
    withApi({
      completeOnboarding: async () => {
        await new Promise((r) => setTimeout(r, 300));
        throw new Error('403: {"error":"signups are closed","code":"signups_closed"}');
      },
    }),
  ],
}`,...y.parameters?.docs?.source},description:{story:`Submit fails server-side (e.g. signups closed) — the error stays on the page.`,...y.parameters?.docs?.description}}}})))()}x();export{h as Default,v as HandleReserved,_ as HandleTaken,y as SubmitFails,g as WithTerms,b as __namedExportsOrder,m as default};