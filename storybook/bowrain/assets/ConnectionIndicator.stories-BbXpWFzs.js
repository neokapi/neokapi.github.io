import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-CGQs7z0l.js";import{n,t as r}from"./ConnectionIndicator-CD-UeUtn.js";var i,a,o,s,c,l,u,d;function f(){return(f=e((()=>{n(),i=t(),{fn:a}=__STORYBOOK_MODULE_TEST__,o={title:`Components/ConnectionIndicator`,component:r,tags:[`autodocs`],decorators:[e=>(0,i.jsx)(`div`,{style:{display:`flex`,alignItems:`center`,gap:12,padding:24},children:(0,i.jsx)(e,{})})]},s={args:{connectionState:`connected`}},c={args:{connectionState:`offline`,onRetryConnection:a()}},l={args:{connectionState:`reconnecting`,onRetryConnection:a()}},u={args:{}},d=[`Connected`,`Offline`,`Reconnecting`,`NoConnectivitySeam`],s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    connectionState: "connected"
  }
}`,...s.parameters?.docs?.source},description:{story:`The ordinary state: a connected app says nothing about its connection.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    connectionState: "offline",
    onRetryConnection: fn()
  }
}`,...c.parameters?.docs?.source},description:{story:`Offline, with Retry for a host that can attempt a reconnection now.`,...c.parameters?.docs?.description}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    connectionState: "reconnecting",
    onRetryConnection: fn()
  }
}`,...l.parameters?.docs?.source},description:{story:`An attempt is in flight, either on the backoff or because Retry was pressed.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...u.parameters?.docs?.source},description:{story:`On the web there is no working copy, so the seam reports nothing.`,...u.parameters?.docs?.description}}}})))()}f();export{s as Connected,u as NoConnectivitySeam,c as Offline,l as Reconnecting,d as __namedExportsOrder,o as default};