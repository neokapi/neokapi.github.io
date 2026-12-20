import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./NotificationCenter-Duyld8An.js";import{o,y as s}from"./fixtures-DEsRSFsz.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o(),c=r(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/NotificationCenter`,component:a,tags:[`autodocs`],decorators:[e=>(0,c.jsx)(`div`,{style:{padding:24},children:(0,c.jsx)(e,{})})]},d={args:{notifications:s,unreadCount:2,onMarkRead:l(),onMarkAllRead:l(),onDelete:l(),onNotificationClick:l()}},f={args:{notifications:s.map(e=>({...e,read:!0})),unreadCount:0,onMarkRead:l(),onMarkAllRead:l(),onDelete:l()}},p={args:{notifications:[],unreadCount:0,onMarkRead:l(),onMarkAllRead:l(),onDelete:l()}},m=[`WithUnread`,`AllRead`,`Empty`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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