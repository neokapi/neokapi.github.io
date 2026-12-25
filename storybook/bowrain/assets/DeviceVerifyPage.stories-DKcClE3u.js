import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t}from"./iframe-CbB8VVJT.js";import{t as n}from"./jsx-runtime-tLXMZmm6.js";import{r,t as i}from"./runtime-DV-aikmF.js";import{S as a}from"./flow-editor-BRCDFAaM.js";import{t as o}from"./label-C__BUZfP.js";import{t as s}from"./button-DbB3gZmL.js";import{a as c,n as l,t as u}from"./card-Dfkpifhu.js";import{t as d}from"./input-fk9lQ0zZ.js";import{t as f}from"./ErrorNotice-CXPlQpAW.js";function p(){let e=new URLSearchParams(window.location.search),t=e.get(`user_code`)??``,n=e.get(`error`)??``;return m.jsxs(`div`,{className:`flex min-h-screen flex-col items-center justify-center p-4`,children:[m.jsx(`p`,{className:`mb-6 text-sm font-medium text-muted-foreground`,children:i(`kRX7UmqEDiR`,`Bowrain`)}),m.jsx(`div`,{className:`w-full max-w-md`,children:m.jsxs(u,{children:[m.jsxs(c,{className:`text-center space-y-1 pb-2`,children:[m.jsx(`div`,{className:`mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10`,children:m.jsx(a,{className:`h-6 w-6 text-primary`})}),m.jsx(`h1`,{className:`text-2xl font-semibold tracking-tight`,children:i(`FtC8XQrvYb`,`Authorize Device`)}),m.jsx(`p`,{className:`text-sm text-muted-foreground`,children:i(`5ap959T6aqC`,`Enter the code shown in your terminal`)})]}),m.jsxs(l,{children:[n&&m.jsx(f,{error:n,variant:`panel`,className:`mb-4`}),m.jsxs(`form`,{method:`POST`,action:`/api/v1/auth/device/verify`,className:`flex flex-col gap-4`,children:[m.jsxs(`div`,{className:`space-y-2`,children:[m.jsx(o,{htmlFor:`user_code`,children:i(`drzSRNAlW28`,`Device Code`)}),m.jsx(d,{id:`user_code`,name:`user_code`,placeholder:i(`inTjd5hAkXJ`,`xxxx-xxxx`),defaultValue:t,required:!0,autoFocus:!0,autoComplete:`off`,className:`text-center font-mono text-lg tracking-[0.15em]`})]}),m.jsx(s,{type:`submit`,size:`lg`,className:`w-full`,children:i(`gbF5m9RFeTc`,`Authorize`)})]})]})]})})]})}var m;function h(){return(h=e((()=>{r(),t(),m=n()})))()}var g,_,v,y,b,x;function S(){return(S=e((()=>{h(),g=n(),_={title:`Auth/Web/Device Verify`,component:p,parameters:{layout:`fullscreen`}},v={},y={decorators:[e=>{let t=new URL(window.location.href);return t.searchParams.set(`user_code`,`ABCD-1234`),window.history.replaceState({},``,t.toString()),g.jsx(e,{})}]},b={decorators:[e=>{let t=new URL(window.location.href);return t.searchParams.set(`error`,`Invalid or expired device code`),window.history.replaceState({},``,t.toString()),g.jsx(e,{})}]},x=[`Default`,`WithPrefillCode`,`WithError`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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