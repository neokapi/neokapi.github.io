import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$r as t,ei as n,n as r}from"./iframe-DaKS_9tJ.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{U as a,W as o,t as s}from"./ApiContext-LHvtbNsw.js";import{n as c,t as l}from"./WelcomePage-DlIoR4nf.js";function u(e={}){return{getOnboardingStatus:async()=>({needs_onboarding:!0,email:`ada@example.com`,display_name:`Ada Lovelace`,suggested_slug:`ada`}),checkSlug:async()=>({available:!0}),completeOnboarding:async()=>f,...e}}var d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),o(),r(),c(),d=i(),f={id:`ws-1`,name:`Ada Lovelace`,slug:`ada`,description:``,logo_url:``,type:`personal`,role:`owner`},p=e=>{let n=new t({defaultOptions:{queries:{retry:!1}}});return t=>d.jsx(a,{client:n,children:d.jsx(s,{adapter:u(e),children:d.jsx(t,{})})})},m={title:`Auth/Web/Welcome`,component:l,parameters:{layout:`fullscreen`},args:{onComplete:()=>{}}},h={decorators:[p()]},g={decorators:[p({checkSlug:async()=>({available:!1,reason:`taken`})})]},_={decorators:[p({checkSlug:async()=>({available:!1,reason:`reserved`})})]},v={decorators:[p({completeOnboarding:async()=>{throw await new Promise(e=>setTimeout(e,300)),Error(`403: {"error":"signups are closed","code":"signups_closed"}`)}})]},y=[`Default`,`HandleTaken`,`HandleReserved`,`SubmitFails`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  decorators: [withApi()],
}`,...h.parameters?.docs?.source},description:{story:`Suggested handle pre-filled and available.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  decorators: [withApi({ checkSlug: async () => ({ available: false, reason: "taken" }) })],
}`,...g.parameters?.docs?.source},description:{story:`The suggested handle collides with an active workspace.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  decorators: [withApi({ checkSlug: async () => ({ available: false, reason: "reserved" }) })],
}`,..._.parameters?.docs?.source},description:{story:`The suggested handle sits inside a recent rename's reservation window.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  decorators: [
    withApi({
      completeOnboarding: async () => {
        await new Promise((r) => setTimeout(r, 300));
        throw new Error('403: {"error":"signups are closed","code":"signups_closed"}');
      },
    }),
  ],
}`,...v.parameters?.docs?.source},description:{story:`Submit fails server-side (e.g. signups closed) — the error stays on the page.`,...v.parameters?.docs?.description}}}})))()}b();export{h as Default,_ as HandleReserved,g as HandleTaken,v as SubmitFails,y as __namedExportsOrder,m as default};