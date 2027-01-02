import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./DeviceVerifyPage-B_f0gvNr.js";var i,a,o,s,c,l;function u(){return(u=e((()=>{n(),i=t(),a={title:`Auth/Web/Device Verify`,component:r,parameters:{layout:`fullscreen`}},o={},s={decorators:[e=>{let t=new URL(window.location.href);return t.searchParams.set(`user_code`,`ABCD-1234`),window.history.replaceState({},``,t.toString()),i.jsx(e,{})}]},c={decorators:[e=>{let t=new URL(window.location.href);return t.searchParams.set(`error`,`Invalid or expired device code`),window.history.replaceState({},``,t.toString()),i.jsx(e,{})}]},l=[`Default`,`WithPrefillCode`,`WithError`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  decorators: [
    (Story) => {
      // Simulate ?user_code=ABCD-1234 in the URL
      const url = new URL(window.location.href);
      url.searchParams.set("user_code", "ABCD-1234");
      window.history.replaceState({}, "", url.toString());
      return <Story />;
    },
  ],
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  decorators: [
    (Story) => {
      const url = new URL(window.location.href);
      url.searchParams.set("error", "Invalid or expired device code");
      window.history.replaceState({}, "", url.toString());
      return <Story />;
    },
  ],
}`,...c.parameters?.docs?.source}}}})))()}u();export{o as Default,c as WithError,s as WithPrefillCode,l as __namedExportsOrder,a as default};