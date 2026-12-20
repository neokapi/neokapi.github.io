import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gd as t,Kd as n,pd as r,qd as i}from"./iframe-CQGD10J9.js";import{a,o}from"./ConceptDashboard-DbYZT6gF.js";import{n as s,t as c}from"./fixtures-B7M89Tzf.js";import{n as l,t as u}from"./demo-panels-CxSp4odc.js";function d({source:e,slots:t,start:n=`checkout`}){let[r,i]=(0,f.useState)(n);return(0,p.jsx)(`div`,{className:`mx-auto max-w-5xl p-6`,children:(0,p.jsx)(a,{conceptId:r,source:e,slots:t,onNavigate:i,onBack:m(),onEdit:m()})})}var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),f=t(),o(),c(),l(),p=r(),i(),{fn:m}=__STORYBOOK_MODULE_TEST__,h=s(),g=s({rich:!1,editable:!1}),_={title:`Concept UI/ConceptView`,component:a,parameters:{layout:`fullscreen`}},v={render:()=>(0,p.jsx)(d,{source:h})},y={render:()=>(0,p.jsx)(d,{source:h,slots:u})},b={render:()=>(0,p.jsx)(d,{source:g,slots:{geography:u.geography,relations:u.relations,timeline:u.timeline,constraints:u.constraints}})},x=[`Scaffold`,`WithDemoPanels`,`CoreOnly`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <ViewHarness source={richSource} />,
}`,...v.parameters?.docs?.source},description:{story:`The shell with no slots filled — header plus labelled placeholders.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <ViewHarness source={richSource} slots={demoSlots} />,
}`,...y.parameters?.docs?.source},description:{story:`The shell with the illustrative demo panels — geography, the local relations
widget (collapsing groups, navigation), the timeline, constraints, plus the
optional observations and comments.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ViewHarness
      source={coreSource}
      slots={{
        geography: demoSlots.geography,
        relations: demoSlots.relations,
        timeline: demoSlots.timeline,
        constraints: demoSlots.constraints,
      }}
    />
  ),
}`,...b.parameters?.docs?.source},description:{story:`A core-only source (local terms): no markets/observations/comments/timeline
and no edit affordance. The demo panels degrade — geography is derived from
validity tags, the timeline is synthesised from timestamps.`,...b.parameters?.docs?.description}}}})))()}S();export{b as CoreOnly,v as Scaffold,y as WithDemoPanels,x as __namedExportsOrder,_ as default};