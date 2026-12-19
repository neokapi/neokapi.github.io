import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";import{r as n,t as r}from"./runtime-CajTBCH7.js";import{S as i}from"./flow-editor-DiVNtt-6.js";import{t as a}from"./label-Cuzw6Vfl.js";import{t as o}from"./button-sDHuxbY7.js";import{o as s,r as c,t as l}from"./card-Dw_GsATe.js";import{t as u}from"./input-fWcsgINc.js";import{t as d}from"./ErrorNotice-CoVA14ZO.js";import{t as f}from"./src-DEOQ-uD8.js";function p(){let e=new URLSearchParams(window.location.search),t=e.get(`user_code`)??``,n=e.get(`error`)??``;return(0,m.jsxs)(`div`,{className:`flex min-h-screen flex-col items-center justify-center p-4`,children:[(0,m.jsx)(`p`,{className:`mb-6 text-sm font-medium text-muted-foreground`,children:r(`kRX7UmqEDiR`,`Bowrain`)}),(0,m.jsx)(`div`,{className:`w-full max-w-md`,children:(0,m.jsxs)(l,{children:[(0,m.jsxs)(s,{className:`text-center space-y-1 pb-2`,children:[(0,m.jsx)(`div`,{className:`mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10`,children:(0,m.jsx)(i,{className:`h-6 w-6 text-primary`})}),(0,m.jsx)(`h1`,{className:`text-2xl font-semibold tracking-tight`,children:r(`FtC8XQrvYb`,`Authorize Device`)}),(0,m.jsx)(`p`,{className:`text-sm text-muted-foreground`,children:r(`5ap959T6aqC`,`Enter the code shown in your terminal`)})]}),(0,m.jsxs)(c,{children:[n&&(0,m.jsx)(d,{error:n,variant:`panel`,className:`mb-4`}),(0,m.jsxs)(`form`,{method:`POST`,action:`/api/v1/auth/device/verify`,className:`flex flex-col gap-4`,children:[(0,m.jsxs)(`div`,{className:`space-y-2`,children:[(0,m.jsx)(a,{htmlFor:`user_code`,children:r(`drzSRNAlW28`,`Device Code`)}),(0,m.jsx)(u,{id:`user_code`,name:`user_code`,placeholder:r(`inTjd5hAkXJ`,`xxxx-xxxx`),defaultValue:t,required:!0,autoFocus:!0,autoComplete:`off`,className:`text-center font-mono text-lg tracking-[0.15em]`})]}),(0,m.jsx)(o,{type:`submit`,size:`lg`,className:`w-full`,children:r(`gbF5m9RFeTc`,`Authorize`)})]})]})]})})]})}var m;function h(){return(h=e((()=>{n(),f(),m=t()})))()}var g,_,v,y,b,x;function S(){return(S=e((()=>{h(),g=t(),_={title:`Auth/Web/Device Verify`,component:p,parameters:{layout:`fullscreen`}},v={},y={decorators:[e=>{let t=new URL(window.location.href);return t.searchParams.set(`user_code`,`ABCD-1234`),window.history.replaceState({},``,t.toString()),(0,g.jsx)(e,{})}]},b={decorators:[e=>{let t=new URL(window.location.href);return t.searchParams.set(`error`,`Invalid or expired device code`),window.history.replaceState({},``,t.toString()),(0,g.jsx)(e,{})}]},x=[`Default`,`WithPrefillCode`,`WithError`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [
    (Story) => {
      // Simulate ?user_code=ABCD-1234 in the URL
      const url = new URL(window.location.href);
      url.searchParams.set("user_code", "ABCD-1234");
      window.history.replaceState({}, "", url.toString());
      return <Story />;
    },
  ],
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  decorators: [
    (Story) => {
      const url = new URL(window.location.href);
      url.searchParams.set("error", "Invalid or expired device code");
      window.history.replaceState({}, "", url.toString());
      return <Story />;
    },
  ],
}`,...b.parameters?.docs?.source}}}})))()}S();export{v as Default,b as WithError,y as WithPrefillCode,x as __namedExportsOrder,_ as default};