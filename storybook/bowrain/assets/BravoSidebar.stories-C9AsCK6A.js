import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{n as i,t as a}from"./useExternalStoreRuntime-BHP6NNeM.js";import{n as o,t as s}from"./bravo-sidebar-DmaXgTn7.js";import{a as c,i as l,n as u,r as d,t as f}from"./fixtures-aui-Bc32hiPZ.js";import{r as p,t as m}from"./fixtures-Cne-lNo5.js";function h({messages:e=[],isRunning:t=!1,children:n}){let r=i({messages:e,isRunning:t,convertMessage:e=>e,onNew:async()=>{},onCancel:async()=>{}});return(0,g.jsx)(g.Fragment,{children:n(r)})}var g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),a(),o(),m(),f(),g=r(),t(),{fn:_}=__STORYBOOK_MODULE_TEST__,v={title:`Bravo/BravoSidebar`,component:s,tags:[`autodocs`],parameters:{layout:`fullscreen`}},y={render:()=>(0,g.jsx)(h,{children:e=>(0,g.jsx)(s,{open:!0,onOpenChange:_(),runtime:e,view:`list`,onBack:_(),conversationListProps:{conversations:p,onSelect:_(),onDelete:_(),onNew:_()}})})},b={render:()=>(0,g.jsx)(h,{messages:d,children:e=>(0,g.jsx)(s,{open:!0,onOpenChange:_(),runtime:e,view:`chat`,onBack:_(),activeTitle:`Translate French files`,mode:`ask`,onModeChange:_(),onShowConfig:_()})})},x={render:()=>(0,g.jsx)(h,{messages:l,isRunning:!0,children:e=>(0,g.jsx)(s,{open:!0,onOpenChange:_(),runtime:e,view:`chat`,onBack:_(),activeTitle:`Translate French files`,mode:`coworker`,onModeChange:_()})})},S={render:()=>(0,g.jsx)(h,{messages:[c,u],children:e=>(0,g.jsx)(s,{open:!0,onOpenChange:_(),runtime:e,view:`chat`,onBack:_(),activeTitle:`Project analysis`,mode:`ask`,onModeChange:_()})})},C={render:()=>(0,g.jsx)(h,{messages:[c],children:e=>(0,g.jsx)(s,{open:!0,onOpenChange:_(),runtime:e,view:`chat`,onBack:_(),activeTitle:`New conversation`,coldStarting:!0})})},w={render:()=>(0,g.jsx)(h,{children:e=>(0,g.jsx)(s,{open:!0,onOpenChange:_(),runtime:e,view:`chat`,onBack:_(),mode:`ask`,onModeChange:_()})})},T=[`ConversationList`,`ActiveChat`,`Streaming`,`RichMarkdown`,`ColdStart`,`Empty`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <MockRuntimeWrapper>
      {(runtime) => (
        <BravoSidebar
          open
          onOpenChange={fn()}
          runtime={runtime}
          view="list"
          onBack={fn()}
          conversationListProps={{
            conversations: sampleConversations,
            onSelect: fn(),
            onDelete: fn(),
            onNew: fn(),
          }}
        />
      )}
    </MockRuntimeWrapper>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <MockRuntimeWrapper messages={sampleAuiMessages}>
      {(runtime) => (
        <BravoSidebar
          open
          onOpenChange={fn()}
          runtime={runtime}
          view="chat"
          onBack={fn()}
          activeTitle="Translate French files"
          mode="ask"
          onModeChange={fn()}
          onShowConfig={fn()}
        />
      )}
    </MockRuntimeWrapper>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <MockRuntimeWrapper messages={sampleAuiStreamingMessages} isRunning>
      {(runtime) => (
        <BravoSidebar
          open
          onOpenChange={fn()}
          runtime={runtime}
          view="chat"
          onBack={fn()}
          activeTitle="Translate French files"
          mode="coworker"
          onModeChange={fn()}
        />
      )}
    </MockRuntimeWrapper>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <MockRuntimeWrapper messages={[sampleAuiUserMessage, sampleAuiMarkdownMessage]}>
      {(runtime) => (
        <BravoSidebar
          open
          onOpenChange={fn()}
          runtime={runtime}
          view="chat"
          onBack={fn()}
          activeTitle="Project analysis"
          mode="ask"
          onModeChange={fn()}
        />
      )}
    </MockRuntimeWrapper>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <MockRuntimeWrapper messages={[sampleAuiUserMessage]}>
      {(runtime) => (
        <BravoSidebar
          open
          onOpenChange={fn()}
          runtime={runtime}
          view="chat"
          onBack={fn()}
          activeTitle="New conversation"
          coldStarting
        />
      )}
    </MockRuntimeWrapper>
  ),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <MockRuntimeWrapper>
      {(runtime) => (
        <BravoSidebar
          open
          onOpenChange={fn()}
          runtime={runtime}
          view="chat"
          onBack={fn()}
          mode="ask"
          onModeChange={fn()}
        />
      )}
    </MockRuntimeWrapper>
  ),
}`,...w.parameters?.docs?.source}}}})))()}E();export{b as ActiveChat,C as ColdStart,y as ConversationList,w as Empty,S as RichMarkdown,x as Streaming,T as __namedExportsOrder,v as default};