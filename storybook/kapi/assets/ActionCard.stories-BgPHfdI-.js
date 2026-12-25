import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$c as t,Bn as n,Fc as r,Il as i,Ll as a,Mc as o,Nc as s,Pc as c,Qc as l,Rl as u,Vn as d,Xo as f,Zo as p,du as m,fu as h,uu as g,xd as _,zl as v}from"./iframe-CC7v4mhm.js";import{i as y,n as b,r as x,t as S}from"./folder-output-VlE20bVY.js";import{n as C,t as w}from"./sparkles-rdSdGC9S.js";var T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{h(),d(),p(),a(),b(),y(),C(),v(),r(),s(),t(),T=_(),E={title:`Foundations/ActionCard`,component:n,tags:[`autodocs`],parameters:{docs:{description:{component:`Clickable card for templates, presets, and quick actions. Supports icon, title, description, badge, loading, and highlighted states.`}}}},D={name:`Template Card`,render:()=>T.jsxs(`div`,{className:`max-w-lg space-y-3`,children:[T.jsx(n,{icon:T.jsx(`div`,{className:`flex items-center gap-1.5`,children:m(`lndJoIiNaa9`,`{=m0} {=m1}→{/=m1} {=m2}`,{"=m0":T.jsx(i,{size:20}),"=m1":T.jsx(`span`,{className:`text-xs text-muted-foreground`,children:`→`}),"=m2":T.jsx(S,{size:20})})}),title:g(`8nvlAqDzD8U`,`Input → Output`),description:g(`8A9vrFOxloE`,`Source files in ./input/, translations written to ./output/{lang}/.`),onClick:()=>{}}),T.jsx(n,{icon:T.jsx(x,{size:20}),title:g(`7NqxxwF98qs`,`Start empty`),description:g(`eLxgFsVw4s`,`Blank project — configure everything yourself.`),onClick:()=>{}})]})},O={name:`Preset Cards (with highlighted)`,render:()=>T.jsxs(`div`,{className:`max-w-lg space-y-3`,children:[T.jsx(n,{icon:T.jsx(w,{size:20}),title:g(`gVabye6XhkL`,`nextjs`),description:g(`gkBvhEDb8h6`,`Next.js App Router with next-intl`),badge:T.jsx(f,{variant:`secondary`,className:`text-[10px]`,children:g(`4LUvYBCjHoB`,`detected`)}),highlighted:!0,onClick:()=>{}}),T.jsx(n,{icon:T.jsx(w,{size:20}),title:g(`2xuyowPVZbQ`,`react-intl`),description:g(`bhgLtkyzWV8`,`React with react-intl (FormatJS)`),onClick:()=>{}}),T.jsx(n,{icon:T.jsx(w,{size:20}),title:g(`8vznr7wJctv`,`angular`),description:g(`l03Z4ScuCBh`,`Angular with @angular/localize`),onClick:()=>{}})]})},k={name:`Quick Action Grid`,render:()=>T.jsxs(`div`,{className:`grid max-w-2xl grid-cols-2 gap-3 lg:grid-cols-4`,children:[T.jsx(n,{icon:T.jsx(u,{size:16}),title:g(`B2su46P9CQ`,`Content`),description:g(`e0G01j5is2f`,`2 collections, 4 patterns`),onClick:()=>{}}),T.jsx(n,{icon:T.jsx(c,{size:16}),title:g(`8Q73zPUTyvO`,`Flows`),description:g(`6voKTO4CTDy`,`3 flows defined`),onClick:()=>{}}),T.jsx(n,{icon:T.jsx(o,{size:16}),title:g(`ZHkhP5WUi2`,`Tools`),description:g(`fV7c2tQCXBq`,`Run individual tools`),onClick:()=>{}}),T.jsx(n,{icon:T.jsx(l,{size:16}),title:g(`cnwBxHTI0zE`,`Settings`),description:g(`4dOfM1yrSMW`,`Languages, plugins`),onClick:()=>{}})]})},A={name:`Loading State`,args:{icon:T.jsx(w,{size:20}),title:`Applying preset...`,description:`Setting up project configuration.`,loading:!0,onClick:()=>{}}},j={name:`Disabled State`,args:{icon:T.jsx(x,{size:20}),title:`Unavailable`,description:`This option is not available.`,disabled:!0,onClick:()=>{}}},M=[`Template`,`PresetCards`,`QuickActions`,`Loading`,`Disabled`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  name: "Template Card",
  render: () => (
    <div className="max-w-lg space-y-3">
      <ActionCard
        icon={
          <div className="flex items-center gap-1.5">
            <FolderInput size={20} />
            <span className="text-xs text-muted-foreground">&rarr;</span>
            <FolderOutput size={20} />
          </div>
        }
        title="Input → Output"
        description="Source files in ./input/, translations written to ./output/{lang}/."
        onClick={() => {}}
      />
      <ActionCard
        icon={<FileBox size={20} />}
        title="Start empty"
        description="Blank project — configure everything yourself."
        onClick={() => {}}
      />
    </div>
  ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "Preset Cards (with highlighted)",
  render: () => (
    <div className="max-w-lg space-y-3">
      <ActionCard
        icon={<Sparkles size={20} />}
        title="nextjs"
        description="Next.js App Router with next-intl"
        badge={
          <Badge variant="secondary" className="text-[10px]">
            detected
          </Badge>
        }
        highlighted
        onClick={() => {}}
      />
      <ActionCard
        icon={<Sparkles size={20} />}
        title="react-intl"
        description="React with react-intl (FormatJS)"
        onClick={() => {}}
      />
      <ActionCard
        icon={<Sparkles size={20} />}
        title="angular"
        description="Angular with @angular/localize"
        onClick={() => {}}
      />
    </div>
  ),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "Quick Action Grid",
  render: () => (
    <div className="grid max-w-2xl grid-cols-2 gap-3 lg:grid-cols-4">
      <ActionCard
        icon={<FileText size={16} />}
        title="Content"
        description="2 collections, 4 patterns"
        onClick={() => {}}
      />
      <ActionCard
        icon={<Workflow size={16} />}
        title="Flows"
        description="3 flows defined"
        onClick={() => {}}
      />
      <ActionCard
        icon={<Wrench size={16} />}
        title="Tools"
        description="Run individual tools"
        onClick={() => {}}
      />
      <ActionCard
        icon={<Settings2 size={16} />}
        title="Settings"
        description="Languages, plugins"
        onClick={() => {}}
      />
    </div>
  ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "Loading State",
  args: {
    icon: <Sparkles size={20} />,
    title: "Applying preset...",
    description: "Setting up project configuration.",
    loading: true,
    onClick: () => {},
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "Disabled State",
  args: {
    icon: <FileBox size={20} />,
    title: "Unavailable",
    description: "This option is not available.",
    disabled: true,
    onClick: () => {},
  },
}`,...j.parameters?.docs?.source}}}})))()}N();export{j as Disabled,A as Loading,O as PresetCards,k as QuickActions,D as Template,M as __namedExportsOrder,E as default};