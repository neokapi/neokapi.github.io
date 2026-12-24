import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ad as t,Bl as n,Dn as r,Hl as i,Lo as a,Rc as o,Vl as s,Zu as c,fn as l,jd as u,mn as d,oc as f,s as p,sc as m,un as h,yn as g,zc as _}from"./iframe-CDjD7rGH.js";import{n as v,t as y}from"./database-Djmbzv4T.js";import{n as b,t as x}from"./folder-open-Ccph5zl_.js";import{n as S,t as C}from"./inbox-DVFIFD5r.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{t(),i(),_(),b(),m(),v(),S(),p(),w=c(),u(),{fn:T}=__STORYBOOK_MODULE_TEST__,E={title:`Foundations/Layout Components`,tags:[`autodocs`]},D={name:`PageHeader / Basic`,render:()=>w.jsx(g,{title:n(`h2SEFhlozx8`,`Content Memories`)})},O={name:`PageHeader / With Actions`,render:()=>w.jsx(g,{title:n(`iXjykyhq7gU`,`Project Flows`),actions:w.jsxs(w.Fragment,{children:[w.jsx(a,{variant:`outline`,size:`sm`,children:s(`l74qHBNPw3J`,`{=m0} Open File...`,{"=m0":w.jsx(x,{size:12})})}),w.jsx(a,{size:`sm`,children:s(`h8pvGgXA4vX`,`{=m0} New Flow`,{"=m0":w.jsx(o,{size:12})})})]})})},k={name:`PageHeader / With Subtitle`,render:()=>w.jsx(g,{title:n(`77pE8GyQDAW`,`AI Credentials`),subtitle:n(`5qFsAT8uBwj`,`Manage API keys for translation providers`),actions:w.jsx(a,{size:`sm`,children:s(`1Yzt4RJlQZ1`,`{=m0} Add Provider`,{"=m0":w.jsx(o,{size:12})})})})},A={name:`PageHeader / With Back Button`,render:()=>w.jsx(g,{title:n(`cvzZu70ZRh4`,`my-terms`),backButton:w.jsx(a,{variant:`ghost`,size:`icon-xs`,onClick:T(),children:w.jsx(f,{size:16})}),actions:w.jsx(a,{variant:`outline`,size:`sm`,children:n(`ahAQoBTQJwR`,`Export`)})})},j={name:`SectionHeading / Basic`,render:()=>w.jsx(r,{icon:w.jsx(y,{size:14}),children:n(`2INqLDgslXz`,`Languages`)})},M={name:`SectionHeading / With Count`,render:()=>w.jsx(r,{icon:w.jsx(C,{size:14}),count:12,children:n(`exPRu7QUVDY`,`Plugins`)})},N={name:`EmptyState / Basic`,render:()=>w.jsx(`div`,{style:{maxWidth:500},children:w.jsx(h,{title:n(`gLmhL3v1liq`,`No flows yet`),description:n(`pWeSk0iEdY`,`Create a flow to start processing files.`)})})},P={name:`EmptyState / With Icon`,render:()=>w.jsx(`div`,{style:{maxWidth:500},children:w.jsx(h,{icon:w.jsx(y,{size:32}),title:n(`15NSp90k1Zf`,`No content memories`),description:n(`1k9ysOl7gdp`,`Create a content memory to get started.`),action:w.jsx(a,{size:`sm`,children:s(`dNeh03pDNpo`,`{=m0} New memory`,{"=m0":w.jsx(o,{size:12})})})})})},F={name:`EmptyState / With Action`,render:()=>w.jsx(`div`,{style:{maxWidth:500},children:w.jsx(h,{icon:w.jsx(C,{size:32}),title:n(`3say9JD3o4j`,`No projects open`),description:n(`2mg6pGyCpn5`,`Open an existing project or create a new one.`),action:w.jsxs(`div`,{className:`flex gap-2 justify-center`,children:[w.jsx(a,{variant:`outline`,size:`sm`,children:s(`9FClokwbb7d`,`{=m0} Open...`,{"=m0":w.jsx(x,{size:12})})}),w.jsx(a,{size:`sm`,children:s(`8f4cRuI2Or4`,`{=m0} New Project`,{"=m0":w.jsx(o,{size:12})})})]})})})},I={name:`PanelHeader / Basic`,render:()=>w.jsxs(`div`,{className:`w-80 border border-border rounded-lg overflow-hidden`,children:[w.jsx(d,{title:n(`2S3vlhhG18W`,`Configuration`)}),w.jsx(`div`,{className:`p-3 text-xs text-muted-foreground`,children:n(`5WwacDI7US1`,`Panel content here...`)})]})},L={name:`PanelHeader / With Actions`,render:()=>w.jsxs(`div`,{className:`w-80 border border-border rounded-lg overflow-hidden`,children:[w.jsx(d,{title:n(`iDhGwhCTenw`,`Part Inspector`),actions:w.jsx(a,{variant:`ghost`,size:`icon-xs`,onClick:T(),children:w.jsx(f,{size:12})})}),w.jsx(`div`,{className:`p-3 text-xs text-muted-foreground`,children:n(`deyMW4wy53K`,`Inspector content...`)})]})},R={name:`PanelHeader / With Custom Content`,render:()=>w.jsxs(`div`,{className:`w-96 border border-border rounded-lg overflow-hidden`,children:[w.jsx(d,{children:s(`agFnmwoXSZ5`,`{=m0}Preview{/=m0} {=m1}source.json{/=m1}`,{"=m0":w.jsx(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Preview`}),"=m1":w.jsx(`span`,{className:`text-[10px] text-muted-foreground`,children:`source.json`})})}),w.jsx(`div`,{className:`p-3 text-xs text-muted-foreground`,children:n(`684TofziOUx`,`Preview content...`)})]})},z={name:`LoadingSpinner / Sizes`,render:()=>w.jsxs(`div`,{className:`space-y-4 p-4`,children:[w.jsx(l,{size:`sm`,text:`Loading...`}),w.jsx(l,{size:`md`,text:`Loading tools...`}),w.jsx(l,{size:`lg`,text:`Initializing...`})]})},B={name:`LoadingSpinner / No Text`,render:()=>w.jsxs(`div`,{className:`flex gap-6 p-4`,children:[w.jsx(l,{size:`sm`}),w.jsx(l,{size:`md`}),w.jsx(l,{size:`lg`})]})},V=[`PageHeaderBasic`,`PageHeaderWithActions`,`PageHeaderWithSubtitle`,`PageHeaderWithBackButton`,`SectionHeadingBasic`,`SectionHeadingWithCount`,`EmptyStateBasic`,`EmptyStateWithIcon`,`EmptyStateWithAction`,`PanelHeaderBasic`,`PanelHeaderWithActions`,`PanelHeaderWithChildren`,`LoadingSpinnerSizes`,`LoadingSpinnerNoText`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "PageHeader / Basic",
  render: () => <PageHeader title="Content Memories" />,
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "SectionHeading / Basic",
  render: () => <SectionHeading icon={<Database size={14} />}>Languages</SectionHeading>,
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "SectionHeading / With Count",
  render: () => (
    <SectionHeading icon={<Inbox size={14} />} count={12}>
      Plugins
    </SectionHeading>
  ),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "EmptyState / Basic",
  render: () => (
    <div style={{ maxWidth: 500 }}>
      <EmptyState title="No flows yet" description="Create a flow to start processing files." />
    </div>
  ),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "PanelHeader / Basic",
  render: () => (
    <div className="w-80 border border-border rounded-lg overflow-hidden">
      <PanelHeader title="Configuration" />
      <div className="p-3 text-xs text-muted-foreground">Panel content here...</div>
    </div>
  ),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "LoadingSpinner / Sizes",
  render: () => (
    <div className="space-y-4 p-4">
      <LoadingSpinner size="sm" text="Loading..." />
      <LoadingSpinner size="md" text="Loading tools..." />
      <LoadingSpinner size="lg" text="Initializing..." />
    </div>
  ),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "LoadingSpinner / No Text",
  render: () => (
    <div className="flex gap-6 p-4">
      <LoadingSpinner size="sm" />
      <LoadingSpinner size="md" />
      <LoadingSpinner size="lg" />
    </div>
  ),
}`,...B.parameters?.docs?.source}}}})))()}H();export{N as EmptyStateBasic,F as EmptyStateWithAction,P as EmptyStateWithIcon,B as LoadingSpinnerNoText,z as LoadingSpinnerSizes,D as PageHeaderBasic,O as PageHeaderWithActions,A as PageHeaderWithBackButton,k as PageHeaderWithSubtitle,I as PanelHeaderBasic,L as PanelHeaderWithActions,R as PanelHeaderWithChildren,j as SectionHeadingBasic,M as SectionHeadingWithCount,V as __namedExportsOrder,E as default};