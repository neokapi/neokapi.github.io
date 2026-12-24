import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./NotificationCenter-BTgGXoDy.js";import{a as o,m as s}from"./fixtures-CPmq0omy.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{n(),i(),o(),c=r(),t(),{fn:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/NotificationCenter`,component:a,tags:[`autodocs`],decorators:[e=>c.jsx(`div`,{style:{padding:24},children:c.jsx(e,{})})]},d={args:{notifications:s,unreadCount:2,onMarkRead:l(),onMarkAllRead:l(),onDelete:l(),onNotificationClick:l()}},f={args:{notifications:s.map(e=>({...e,read:!0})),unreadCount:0,onMarkRead:l(),onMarkAllRead:l(),onDelete:l()}},p={args:{notifications:[],unreadCount:0,onMarkRead:l(),onMarkAllRead:l(),onDelete:l()}},m=[`WithUnread`,`AllRead`,`Empty`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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