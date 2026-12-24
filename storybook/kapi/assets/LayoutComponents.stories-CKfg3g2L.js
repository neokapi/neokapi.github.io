import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$d as t,Cc as n,Dn as r,Fn as i,Qd as a,Qo as o,Sc as s,Sn as c,au as l,bn as u,el as d,gn as f,iu as p,ou as m,s as h,tl as g,vn as _,yd as v}from"./iframe-CUUKQz-0.js";import{n as y,t as b}from"./database-3Qd3UbQn.js";import{n as x,t as S}from"./folder-open-DqYeANFX.js";import{n as C,t as w}from"./inbox-DTXZied5.js";var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{a(),m(),g(),x(),n(),y(),C(),h(),T=v(),t(),{fn:E}=__STORYBOOK_MODULE_TEST__,D={title:`Foundations/Layout Components`,tags:[`autodocs`]},O={name:`PageHeader / Basic`,render:()=>T.jsx(r,{title:p(`h2SEFhlozx8`,`Content Memories`)})},k={name:`PageHeader / With Actions`,render:()=>T.jsx(r,{title:p(`iXjykyhq7gU`,`Project Flows`),actions:T.jsxs(T.Fragment,{children:[T.jsx(o,{variant:`outline`,size:`sm`,children:l(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":T.jsx(S,{size:12})})}),T.jsx(o,{size:`sm`,children:l(`h8pvGgXA4vX`,`{=m0} New Flow`,{"=m0":T.jsx(d,{size:12})})})]})})},A={name:`PageHeader / With Subtitle`,render:()=>T.jsx(r,{title:p(`77pE8GyQDAW`,`AI Credentials`),subtitle:p(`5qFsAT8uBwj`,`Manage API keys for translation providers`),actions:T.jsx(o,{size:`sm`,children:l(`1Yzt4RJlQZ1`,`{=m0} Add Provider`,{"=m0":T.jsx(d,{size:12})})})})},j={name:`PageHeader / With Back Button`,render:()=>T.jsx(r,{title:p(`cvzZu70ZRh4`,`my-terms`),backButton:T.jsx(o,{variant:`ghost`,size:`icon-xs`,onClick:E(),children:T.jsx(s,{size:16})}),actions:T.jsx(o,{variant:`outline`,size:`sm`,children:p(`ahAQoBTQJwR`,`Export`)})})},M={name:`SectionHeading / Basic`,render:()=>T.jsx(i,{icon:T.jsx(b,{size:14}),children:p(`2INqLDgslXz`,`Languages`)})},N={name:`SectionHeading / With Count`,render:()=>T.jsx(i,{icon:T.jsx(w,{size:14}),count:12,children:p(`exPRu7QUVDY`,`Plugins`)})},P={name:`EmptyState / Basic`,render:()=>T.jsx(`div`,{style:{maxWidth:500},children:T.jsx(_,{title:p(`gLmhL3v1liq`,`No flows yet`),description:p(`pWeSk0iEdY`,`Create a flow to start processing files.`)})})},F={name:`EmptyState / With Icon`,render:()=>T.jsx(`div`,{style:{maxWidth:500},children:T.jsx(_,{icon:T.jsx(b,{size:32}),title:p(`15NSp90k1Zf`,`No content memories`),description:p(`1k9ysOl7gdp`,`Create a content memory to get started.`),action:T.jsx(o,{size:`sm`,children:l(`dNeh03pDNpo`,`{=m0} New memory`,{"=m0":T.jsx(d,{size:12})})})})})},I={name:`EmptyState / With Action`,render:()=>T.jsx(`div`,{style:{maxWidth:500},children:T.jsx(_,{icon:T.jsx(w,{size:32}),title:p(`3say9JD3o4j`,`No projects open`),description:p(`2mg6pGyCpn5`,`Open an existing project or create a new one.`),action:T.jsxs(`div`,{className:`flex gap-2 justify-center`,children:[T.jsx(o,{variant:`outline`,size:`sm`,children:l(`9FClokwbb7d`,`{=m0} Open...`,{"=m0":T.jsx(S,{size:12})})}),T.jsx(o,{size:`sm`,children:l(`8f4cRuI2Or4`,`{=m0} New Project`,{"=m0":T.jsx(d,{size:12})})})]})})})},L={name:`SkeletonCard / Default`,render:()=>T.jsxs(`div`,{className:`grid grid-cols-2 gap-3`,style:{maxWidth:500},children:[T.jsx(f,{}),T.jsx(f,{}),T.jsx(f,{})]})},R={name:`SkeletonCard / Line Variants`,render:()=>T.jsxs(`div`,{className:`space-y-3`,style:{maxWidth:300},children:[T.jsx(f,{lines:2}),T.jsx(f,{lines:3}),T.jsx(f,{lines:5})]})},z={name:`PanelHeader / Basic`,render:()=>T.jsxs(`div`,{className:`w-80 border border-border rounded-lg overflow-hidden`,children:[T.jsx(c,{title:p(`2S3vlhhG18W`,`Configuration`)}),T.jsx(`div`,{className:`p-3 text-xs text-muted-foreground`,children:p(`5WwacDI7US1`,`Panel content here...`)})]})},B={name:`PanelHeader / With Actions`,render:()=>T.jsxs(`div`,{className:`w-80 border border-border rounded-lg overflow-hidden`,children:[T.jsx(c,{title:p(`iDhGwhCTenw`,`Part Inspector`),actions:T.jsx(o,{variant:`ghost`,size:`icon-xs`,onClick:E(),children:T.jsx(s,{size:12})})}),T.jsx(`div`,{className:`p-3 text-xs text-muted-foreground`,children:p(`deyMW4wy53K`,`Inspector content...`)})]})},V={name:`PanelHeader / With Custom Content`,render:()=>T.jsxs(`div`,{className:`w-96 border border-border rounded-lg overflow-hidden`,children:[T.jsx(c,{children:l(`agFnmwoXSZ5`,`{=m0}Preview{/=m0} {=m1}source.json{/=m1}`,{"=m0":T.jsx(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Preview`}),"=m1":T.jsx(`span`,{className:`text-[10px] text-muted-foreground`,children:`source.json`})})}),T.jsx(`div`,{className:`p-3 text-xs text-muted-foreground`,children:p(`684TofziOUx`,`Preview content...`)})]})},H={name:`LoadingSpinner / Sizes`,render:()=>T.jsxs(`div`,{className:`space-y-4 p-4`,children:[T.jsx(u,{size:`sm`,text:`Loading...`}),T.jsx(u,{size:`md`,text:`Loading tools...`}),T.jsx(u,{size:`lg`,text:`Initializing...`})]})},U={name:`LoadingSpinner / No Text`,render:()=>T.jsxs(`div`,{className:`flex gap-6 p-4`,children:[T.jsx(u,{size:`sm`}),T.jsx(u,{size:`md`}),T.jsx(u,{size:`lg`})]})},W=[`PageHeaderBasic`,`PageHeaderWithActions`,`PageHeaderWithSubtitle`,`PageHeaderWithBackButton`,`SectionHeadingBasic`,`SectionHeadingWithCount`,`EmptyStateBasic`,`EmptyStateWithIcon`,`EmptyStateWithAction`,`SkeletonCardDefault`,`SkeletonCardVariants`,`PanelHeaderBasic`,`PanelHeaderWithActions`,`PanelHeaderWithChildren`,`LoadingSpinnerSizes`,`LoadingSpinnerNoText`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "PageHeader / Basic",
  render: () => <PageHeader title="Content Memories" />,
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "PageHeader / With Actions",
  render: () => (
    <PageHeader
      title="Project Flows"
      actions={
        <>
          <Button variant="outline" size="sm">
            <FolderOpen size={12} /> Open File...
          </Button>
          <Button size="sm">
            <Plus size={12} /> New Flow
          </Button>
        </>
      }
    />
  ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "PageHeader / With Subtitle",
  render: () => (
    <PageHeader
      title="AI Credentials"
      subtitle="Manage API keys for translation providers"
      actions={
        <Button size="sm">
          <Plus size={12} /> Add Provider
        </Button>
      }
    />
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "PageHeader / With Back Button",
  render: () => (
    <PageHeader
      title="my-terms"
      backButton={
        <Button variant="ghost" size="icon-xs" onClick={fn()}>
          <X size={16} />
        </Button>
      }
      actions={
        <Button variant="outline" size="sm">
          Export
        </Button>
      }
    />
  ),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "SectionHeading / Basic",
  render: () => <SectionHeading icon={<Database size={14} />}>Languages</SectionHeading>,
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "SectionHeading / With Count",
  render: () => (
    <SectionHeading icon={<Inbox size={14} />} count={12}>
      Plugins
    </SectionHeading>
  ),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "EmptyState / Basic",
  render: () => (
    <div style={{ maxWidth: 500 }}>
      <EmptyState title="No flows yet" description="Create a flow to start processing files." />
    </div>
  ),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "EmptyState / With Icon",
  render: () => (
    <div style={{ maxWidth: 500 }}>
      <EmptyState
        icon={<Database size={32} />}
        title="No content memories"
        description="Create a content memory to get started."
        action={
          <Button size="sm">
            <Plus size={12} /> New memory
          </Button>
        }
      />
    </div>
  ),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "EmptyState / With Action",
  render: () => (
    <div style={{ maxWidth: 500 }}>
      <EmptyState
        icon={<Inbox size={32} />}
        title="No projects open"
        description="Open an existing project or create a new one."
        action={
          <div className="flex gap-2 justify-center">
            <Button variant="outline" size="sm">
              <FolderOpen size={12} /> Open...
            </Button>
            <Button size="sm">
              <Plus size={12} /> New Project
            </Button>
          </div>
        }
      />
    </div>
  ),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: "SkeletonCard / Default",
  render: () => (
    <div className="grid grid-cols-2 gap-3" style={{ maxWidth: 500 }}>
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
    </div>
  ),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: "SkeletonCard / Line Variants",
  render: () => (
    <div className="space-y-3" style={{ maxWidth: 300 }}>
      <SkeletonCard lines={2} />
      <SkeletonCard lines={3} />
      <SkeletonCard lines={5} />
    </div>
  ),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "PanelHeader / Basic",
  render: () => (
    <div className="w-80 border border-border rounded-lg overflow-hidden">
      <PanelHeader title="Configuration" />
      <div className="p-3 text-xs text-muted-foreground">Panel content here...</div>
    </div>
  ),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "PanelHeader / With Actions",
  render: () => (
    <div className="w-80 border border-border rounded-lg overflow-hidden">
      <PanelHeader
        title="Part Inspector"
        actions={
          <Button variant="ghost" size="icon-xs" onClick={fn()}>
            <X size={12} />
          </Button>
        }
      />
      <div className="p-3 text-xs text-muted-foreground">Inspector content...</div>
    </div>
  ),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: "PanelHeader / With Custom Content",
  render: () => (
    <div className="w-96 border border-border rounded-lg overflow-hidden">
      <PanelHeader>
        <span className="text-xs font-semibold text-muted-foreground">Preview</span>
        <span className="text-[10px] text-muted-foreground">source.json</span>
      </PanelHeader>
      <div className="p-3 text-xs text-muted-foreground">Preview content...</div>
    </div>
  ),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "LoadingSpinner / Sizes",
  render: () => (
    <div className="space-y-4 p-4">
      <LoadingSpinner size="sm" text="Loading..." />
      <LoadingSpinner size="md" text="Loading tools..." />
      <LoadingSpinner size="lg" text="Initializing..." />
    </div>
  ),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: "LoadingSpinner / No Text",
  render: () => (
    <div className="flex gap-6 p-4">
      <LoadingSpinner size="sm" />
      <LoadingSpinner size="md" />
      <LoadingSpinner size="lg" />
    </div>
  ),
}`,...U.parameters?.docs?.source}}}})))()}G();export{P as EmptyStateBasic,I as EmptyStateWithAction,F as EmptyStateWithIcon,U as LoadingSpinnerNoText,H as LoadingSpinnerSizes,O as PageHeaderBasic,k as PageHeaderWithActions,j as PageHeaderWithBackButton,A as PageHeaderWithSubtitle,z as PanelHeaderBasic,B as PanelHeaderWithActions,V as PanelHeaderWithChildren,M as SectionHeadingBasic,N as SectionHeadingWithCount,L as SkeletonCardDefault,R as SkeletonCardVariants,W as __namedExportsOrder,D as default};