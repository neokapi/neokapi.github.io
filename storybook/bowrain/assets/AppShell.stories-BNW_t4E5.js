import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./react-CmFeEs_D.js";import{t as i}from"./jsx-runtime-mpJRzLmx.js";import{r as a,t as o}from"./runtime-CajTBCH7.js";import{n as s,t as c}from"./AppShell-CZ4FisvP.js";import{n as l,t as u}from"./ThemeContext-CPQLe0fW.js";import{a as d,n as f,o as p,t as m}from"./WorkspaceContext-CzPx4gZg.js";import{n as h,t as g}from"./mock-adapter-CP4JDXXF.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),a(),_=r(),s(),l(),p(),f(),h(),v=i(),t(),{fn:y}=__STORYBOOK_MODULE_TEST__,b={id:`ws-1`,name:`Demo Workspace`,slug:`demo`,description:``,logo_url:``,type:`personal`,role:`owner`},x={id:`ws-2`,name:`Acme Corp`,slug:`acme`,description:``,logo_url:``,type:`team`,role:`editor`},S={id:`proj-1`,name:`Marketing Website`,default_source_language:`en-US`,target_languages:[`fr-FR`,`de-DE`,`ja-JP`,`es-ES`],workspace_id:`ws-1`,items:[{id:`itm-lnd`,name:`landing.html`,format:`html`,type:`file`,size:12e3,block_count:48,word_count:1320},{id:`itm-abt`,name:`about.json`,format:`json`,type:`file`,size:4200,block_count:22,word_count:280},{id:`itm-faq`,name:`faq.md`,format:`md`,type:`file`,size:8e3,block_count:35,word_count:620},{id:`itm-prc`,name:`pricing.xliff`,format:`xliff`,type:`file`,size:6e3,block_count:18,word_count:190}],streams:[{name:`main`,parent:``,base_cursor:0,archived:!1,visibility:`public`,description:``,created_at:`2025-12-01T10:00:00Z`,created_by:`user-1`},{name:`q1-campaign`,parent:`main`,base_cursor:5,archived:!1,visibility:`public`,description:`Q1 campaign`,created_at:`2026-02-01T10:00:00Z`,created_by:`user-1`},{name:`review/alice`,parent:`main`,base_cursor:3,archived:!1,visibility:`shared`,description:`Alice's review`,created_at:`2026-03-01T10:00:00Z`,created_by:`user-2`,shared_with:[`user-1`]}],created_at:`2025-12-01T10:00:00Z`,modified_at:`2026-03-13T09:15:00Z`},C={title:`Components/AppShell`,component:c,tags:[`autodocs`],decorators:[e=>(0,v.jsx)(u,{children:(0,v.jsx)(d,{adapter:g(),children:(0,v.jsx)(m,{initialWorkspace:b,children:(0,v.jsx)(`div`,{style:{width:`100vw`,height:`100vh`,overflow:`hidden`},children:(0,v.jsx)(e,{})})})})})],parameters:{layout:`fullscreen`}},w={render:()=>{let[e,t]=(0,_.useState)(!1),[n,r]=(0,_.useState)(`translate`);return(0,v.jsx)(c,{workspaces:[b,x],activeWorkspace:b,onSelectWorkspace:()=>{},onCreateWorkspace:()=>{},activeView:n,onViewChange:r,user:{id:`u-1`,email:`user@example.com`,name:`Demo User`,avatar_url:``},onSignOut:()=>{},collapsed:e,onCollapsedChange:t,sidebarContext:{level:`workspace`,activeView:n},children:(0,v.jsx)(`div`,{className:`flex items-center justify-center h-full text-muted-foreground`,children:o(`7lKVo63UXgo`,`Workspace Home — Projects Dashboard`)})})}},T={render:()=>{let[e,t]=(0,_.useState)(!1),n={level:`project`,project:S,activeStream:`main`,activeProjectView:`overview`,onOpenOverview:y(),onOpenLanguages:y(),onOpenRules:y(),onOpenFile:y(),onStreamChange:y(),onCreateStream:y(),onOpenAutomations:y()};return(0,v.jsx)(c,{workspaces:[b,x],activeWorkspace:b,onSelectWorkspace:()=>{},activeView:`translate`,onViewChange:()=>{},user:{id:`u-1`,email:`user@example.com`,name:`Demo User`,avatar_url:``},collapsed:e,onCollapsedChange:t,sidebarContext:n,breadcrumbs:[{label:b.name,onClick:y()},{label:`Projects`,onClick:y()},{label:S.name}],children:(0,v.jsx)(`div`,{className:`flex items-center justify-center h-full text-muted-foreground`,children:o(`hzhbnbcovId`,`Project Detail — File list and upload area`)})})}},E={render:()=>{let[e,t]=(0,_.useState)(!1),n={level:`project`,project:S,activeStream:`main`,activeProjectView:`automations`,onOpenOverview:y(),onOpenLanguages:y(),onOpenRules:y(),onOpenFile:y(),onStreamChange:y(),onOpenAutomations:y()};return(0,v.jsx)(c,{workspaces:[b,x],activeWorkspace:b,onSelectWorkspace:()=>{},activeView:`translate`,onViewChange:()=>{},user:{id:`u-1`,email:`user@example.com`,name:`Demo User`,avatar_url:``},collapsed:e,onCollapsedChange:t,sidebarContext:n,breadcrumbs:[{label:b.name,onClick:y()},{label:`Projects`,onClick:y()},{label:S.name}],children:(0,v.jsx)(`div`,{className:`flex items-center justify-center h-full text-muted-foreground`,children:o(`4AANNw9dM59`,`Project Automations`)})})}},D={render:()=>{let[e,t]=(0,_.useState)(!1),n={level:`project`,project:S,activeStream:`main`,activeProjectView:`languages`,onOpenOverview:y(),onOpenLanguages:y(),onOpenRules:y(),onOpenFile:y(),onStreamChange:y(),onOpenAutomations:y()};return(0,v.jsx)(c,{workspaces:[b,x],activeWorkspace:b,onSelectWorkspace:()=>{},activeView:`translate`,onViewChange:()=>{},user:{id:`u-1`,email:`user@example.com`,name:`Demo User`,avatar_url:``},collapsed:e,onCollapsedChange:t,sidebarContext:n,breadcrumbs:[{label:b.name,onClick:y()},{label:`Projects`,onClick:y()},{label:S.name}],children:(0,v.jsx)(`div`,{className:`flex items-center justify-center h-full text-muted-foreground`,children:o(`3NYEx5howrj`,`Translation Editor — about.json (fr-FR)`)})})}},O={render:()=>{let[e,t]=(0,_.useState)(!0),n={level:`project`,project:S,activeStream:`main`,activeProjectView:`languages`,onOpenOverview:y(),onOpenLanguages:y(),onOpenRules:y(),onOpenFile:y(),onStreamChange:y()};return(0,v.jsx)(c,{workspaces:[b],activeWorkspace:b,onSelectWorkspace:()=>{},activeView:`translate`,onViewChange:()=>{},user:null,collapsed:e,onCollapsedChange:t,sidebarContext:n,breadcrumbs:[{label:b.name,onClick:y()},{label:`Projects`,onClick:y()},{label:S.name}],children:(0,v.jsx)(`div`,{className:`flex items-center justify-center h-full text-muted-foreground`,children:o(`lqJYJSwVpSZ`,`Collapsed sidebar — project mode`)})})}},k={render:()=>{let[e,t]=(0,_.useState)(!0),[n,r]=(0,_.useState)(`translate`);return(0,v.jsx)(c,{workspaces:[b],activeWorkspace:b,onSelectWorkspace:()=>{},activeView:n,onViewChange:r,user:null,collapsed:e,onCollapsedChange:t,children:(0,v.jsx)(`div`,{className:`flex items-center justify-center h-full text-muted-foreground`,children:o(`l2D6BL1Xoup`,`Collapsed sidebar — workspace mode`)})})}},A=[`WorkspaceLevel`,`ProjectLevel`,`AutomationsLevel`,`EditorLevel`,`ProjectCollapsed`,`WorkspaceCollapsed`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [collapsed, setCollapsed] = useState(false);
    const [view, setView] = useState("translate");
    return (
      <AppShell
        workspaces={[mockWorkspace, secondWorkspace]}
        activeWorkspace={mockWorkspace}
        onSelectWorkspace={() => {}}
        onCreateWorkspace={() => {}}
        activeView={view}
        onViewChange={setView}
        user={{ id: "u-1", email: "user@example.com", name: "Demo User", avatar_url: "" }}
        onSignOut={() => {}}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        sidebarContext={{ level: "workspace", activeView: view as "translate" }}
      >
        <div className="flex items-center justify-center h-full text-muted-foreground">
          Workspace Home — Projects Dashboard
        </div>
      </AppShell>
    );
  },
}`,...w.parameters?.docs?.source},description:{story:`Workspace-level: default flat navigation with Projects, Voice, Terms, etc.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [collapsed, setCollapsed] = useState(false);
    const ctx: SidebarContext = {
      level: "project",
      project: sampleProject,
      activeStream: "main",
      activeProjectView: "overview",
      onOpenOverview: fn(),
      onOpenLanguages: fn(),
      onOpenRules: fn(),
      onOpenFile: fn(),
      onStreamChange: fn(),
      onCreateStream: fn(),
      onOpenAutomations: fn(),
    };
    return (
      <AppShell
        workspaces={[mockWorkspace, secondWorkspace]}
        activeWorkspace={mockWorkspace}
        onSelectWorkspace={() => {}}
        activeView="translate"
        onViewChange={() => {}}
        user={{ id: "u-1", email: "user@example.com", name: "Demo User", avatar_url: "" }}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        sidebarContext={ctx}
        breadcrumbs={[
          { label: mockWorkspace.name, onClick: fn() },
          { label: "Projects", onClick: fn() },
          { label: sampleProject.name },
        ]}
      >
        <div className="flex items-center justify-center h-full text-muted-foreground">
          Project Detail — File list and upload area
        </div>
      </AppShell>
    );
  },
}`,...T.parameters?.docs?.source},description:{story:`Project-level: sidebar shows Dashboard (active) and Automations.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [collapsed, setCollapsed] = useState(false);
    const ctx: SidebarContext = {
      level: "project",
      project: sampleProject,
      activeStream: "main",
      activeProjectView: "automations",
      onOpenOverview: fn(),
      onOpenLanguages: fn(),
      onOpenRules: fn(),
      onOpenFile: fn(),
      onStreamChange: fn(),
      onOpenAutomations: fn(),
    };
    return (
      <AppShell
        workspaces={[mockWorkspace, secondWorkspace]}
        activeWorkspace={mockWorkspace}
        onSelectWorkspace={() => {}}
        activeView="translate"
        onViewChange={() => {}}
        user={{ id: "u-1", email: "user@example.com", name: "Demo User", avatar_url: "" }}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        sidebarContext={ctx}
        breadcrumbs={[
          { label: mockWorkspace.name, onClick: fn() },
          { label: "Projects", onClick: fn() },
          { label: sampleProject.name },
        ]}
      >
        <div className="flex items-center justify-center h-full text-muted-foreground">
          Project Automations
        </div>
      </AppShell>
    );
  },
}`,...E.parameters?.docs?.source},description:{story:`Automations page: sidebar highlights Automations, Home shows project name.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [collapsed, setCollapsed] = useState(false);
    const ctx: SidebarContext = {
      level: "project",
      project: sampleProject,
      activeStream: "main",
      activeProjectView: "languages",
      onOpenOverview: fn(),
      onOpenLanguages: fn(),
      onOpenRules: fn(),
      onOpenFile: fn(),
      onStreamChange: fn(),
      onOpenAutomations: fn(),
    };
    return (
      <AppShell
        workspaces={[mockWorkspace, secondWorkspace]}
        activeWorkspace={mockWorkspace}
        onSelectWorkspace={() => {}}
        activeView="translate"
        onViewChange={() => {}}
        user={{ id: "u-1", email: "user@example.com", name: "Demo User", avatar_url: "" }}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        sidebarContext={ctx}
        breadcrumbs={[
          { label: mockWorkspace.name, onClick: fn() },
          { label: "Projects", onClick: fn() },
          { label: sampleProject.name },
        ]}
      >
        <div className="flex items-center justify-center h-full text-muted-foreground">
          Translation Editor — about.json (fr-FR)
        </div>
      </AppShell>
    );
  },
}`,...D.parameters?.docs?.source},description:{story:`Editor-level: sidebar shows Dashboard and Automations, Home shows project name.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [collapsed, setCollapsed] = useState(true);
    const ctx: SidebarContext = {
      level: "project",
      project: sampleProject,
      activeStream: "main",
      activeProjectView: "languages",
      onOpenOverview: fn(),
      onOpenLanguages: fn(),
      onOpenRules: fn(),
      onOpenFile: fn(),
      onStreamChange: fn(),
    };
    return (
      <AppShell
        workspaces={[mockWorkspace]}
        activeWorkspace={mockWorkspace}
        onSelectWorkspace={() => {}}
        activeView="translate"
        onViewChange={() => {}}
        user={null}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        sidebarContext={ctx}
        breadcrumbs={[
          { label: mockWorkspace.name, onClick: fn() },
          { label: "Projects", onClick: fn() },
          { label: sampleProject.name },
        ]}
      >
        <div className="flex items-center justify-center h-full text-muted-foreground">
          Collapsed sidebar — project mode
        </div>
      </AppShell>
    );
  },
}`,...O.parameters?.docs?.source},description:{story:`Project-level with sidebar collapsed to icon mode.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [collapsed, setCollapsed] = useState(true);
    const [view, setView] = useState("translate");
    return (
      <AppShell
        workspaces={[mockWorkspace]}
        activeWorkspace={mockWorkspace}
        onSelectWorkspace={() => {}}
        activeView={view}
        onViewChange={setView}
        user={null}
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
      >
        <div className="flex items-center justify-center h-full text-muted-foreground">
          Collapsed sidebar — workspace mode
        </div>
      </AppShell>
    );
  },
}`,...k.parameters?.docs?.source},description:{story:`Workspace-level collapsed.`,...k.parameters?.docs?.description}}}})))()}j();export{E as AutomationsLevel,D as EditorLevel,O as ProjectCollapsed,T as ProjectLevel,k as WorkspaceCollapsed,w as WorkspaceLevel,A as __namedExportsOrder,C as default};