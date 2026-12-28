import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{gr as t,hr as n}from"./iframe-Bg4cs_WG.js";import{n as r,t as i}from"./runtime-BJFAgf8r.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{a as o,f as s}from"./fixtures-CkzwnoGv.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{i(),t(),o(),c=a(),r(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/NotificationCenter`,component:n,tags:[`autodocs`],decorators:[e=>c.jsx(`div`,{style:{padding:24},children:c.jsx(e,{})})]},d={args:{notifications:s,unreadCount:2,onMarkRead:l(),onMarkAllRead:l(),onDelete:l(),onNotificationClick:l()}},f={args:{notifications:s.map(e=>({...e,read:!0})),unreadCount:0,onMarkRead:l(),onMarkAllRead:l(),onDelete:l()}},p={args:{notifications:[],unreadCount:0,onMarkRead:l(),onMarkAllRead:l(),onDelete:l()}},m=[`WithUnread`,`AllRead`,`Empty`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    notifications: sampleNotifications,
    unreadCount: 2,
    onMarkRead: fn(),
    onMarkAllRead: fn(),
    onDelete: fn(),
    onNotificationClick: fn(),
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    notifications: sampleNotifications.map((n) => ({ ...n, read: true })),
    unreadCount: 0,
    onMarkRead: fn(),
    onMarkAllRead: fn(),
    onDelete: fn(),
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    notifications: [],
    unreadCount: 0,
    onMarkRead: fn(),
    onMarkAllRead: fn(),
    onDelete: fn(),
  },
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as AllRead,p as Empty,d as WithUnread,m as __namedExportsOrder,u as default};