import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Yl as t,Zl as n,_n as r,_o as i,bn as a,gn as o,od as s,vn as c,vo as l,yn as u}from"./iframe-DEpPbw7w.js";var d,f,p,m,h,g;function _(){return(_=e((()=>{n(),c(),a(),l(),d=s(),f={title:`Patterns/PageContainer`,component:o,parameters:{docs:{description:{component:`The column a page sits in. A page names its width once, by its shape, and
the container centres it with the shared side padding.`}},layout:`fullscreen`}},p=[`narrow`,`standard`,`wide`],m={render:()=>d.jsx(`div`,{className:`min-h-screen bg-background text-foreground`,children:p.map(e=>d.jsx(o,{width:e,children:d.jsx(`div`,{className:`rounded-md border border-dashed p-4 text-sm text-muted-foreground`,children:e})},e))})},h={render:()=>d.jsx(`div`,{className:`min-h-screen bg-background text-foreground`,children:d.jsxs(o,{width:`standard`,children:[d.jsx(u,{title:t(`k03pySaAMNm`,`Project settings`)}),d.jsxs(`div`,{className:`divide-y`,children:[d.jsx(r,{label:t(`eh6T2O3ORrv`,`Source language`),htmlFor:`src`,children:d.jsx(i,{id:`src`,defaultValue:`English`})}),d.jsx(r,{label:t(`dPJu4ZrtQs`,`Default encoding`),help:`Used when a file does not declare one.`,children:d.jsx(i,{defaultValue:`Auto-detect`})})]})]})})},g=[`Widths`,`SettingsPage`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="min-h-screen bg-background text-foreground">
      {WIDTHS.map((w) => (
        <PageContainer key={w} width={w}>
          <div className="rounded-md border border-dashed p-4 text-sm text-muted-foreground">
            {w}
          </div>
        </PageContainer>
      ))}
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:`The three bounded widths, one above the other, on a wide window.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="min-h-screen bg-background text-foreground">
      <PageContainer width="standard">
        <PageHeader title="Project settings" />
        <div className="divide-y">
          <SettingsRow label="Source language" htmlFor="src">
            <Input id="src" defaultValue="English" />
          </SettingsRow>
          <SettingsRow label="Default encoding" help="Used when a file does not declare one.">
            <Input defaultValue="Auto-detect" />
          </SettingsRow>
        </div>
      </PageContainer>
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`A settings page: labels on the left, controls filling the column.`,...h.parameters?.docs?.description}}}})))()}_();export{h as SettingsPage,m as Widths,g as __namedExportsOrder,f as default};