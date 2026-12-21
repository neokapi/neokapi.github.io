import{n as e,o as t}from"./rolldown-runtime-ltQkTZr0.js";import{t as n}from"./react-DpqZJlYD.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{a as i,i as ee,n as a,o,r as s,t as c}from"./combobox-DHIAzG_x.js";import{t as l}from"./utils-CT2t8S0x.js";import{c as u,l as d,o as f,s as p}from"./toggle-group-CF8RpI92.js";import{t as m}from"./src-Cdl647iM.js";import{n as h,r as g,t as _}from"./runtime-DFkbU9j6.js";import{n as v,t as y}from"./createLucideIcon-DziZdpFe.js";import{n as b,t as x}from"./database-Bk5SASO2.js";import{n as S,t as C}from"./file-CwNXi5_f.js";import{t as w}from"./label-DaKYYZuI.js";import{t as T}from"./input-DQHFvKhc.js";var E,D;function O(){return(O=e((()=>{v(),(E={name:`folder`,size:24,node:[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,key:`1kt360`}]]}).node,D=y(E)})))()}function te(e,t){if(!t||!e)return{mode:`named`,name:``};let n=P[t];return e.startsWith(n)?{mode:`named`,name:e.slice(n.length)}:{mode:`file`,name:e}}function k({value:e,onChange:t,resourceKind:n,pathType:r=`file`,role:m,resources:g=[],label:v,placeholder:y,resolvedPath:b,className:x,disabled:S=!1}){let E=te(e,n),[O,k]=A.useState(E.mode);if(!n)return j.jsxs(`div`,{className:l(`flex flex-col gap-1.5`,x),children:[v&&j.jsx(w,{children:v}),j.jsxs(`div`,{className:`flex items-center gap-2`,children:[r===`directory`?j.jsx(D,{className:`size-4 shrink-0 text-muted-foreground`}):j.jsx(C,{className:`size-4 shrink-0 text-muted-foreground`}),j.jsx(T,{value:e,onChange:e=>t(e.target.value),placeholder:y??`Enter file path...`,disabled:S})]}),b&&j.jsx(`p`,{className:`truncate pl-6 text-xs text-muted-foreground`,children:h(`coFlimTjJXi`,`→ {resolvedPath}`,{},{resolvedPath:b})})]});let F=e=>{t(e?`${P[n]}${e}`:``)},I=e=>{t(e)};return j.jsxs(`div`,{className:l(`flex flex-col gap-1.5`,x),children:[v&&j.jsx(w,{children:v}),j.jsxs(f,{value:O,onValueChange:e=>{k(e),t(``)},children:[j.jsxs(u,{className:`h-7`,children:[j.jsxs(d,{value:`named`,className:`gap-1 text-xs`,disabled:S,children:[N[n],M[n]]}),j.jsx(d,{value:`file`,className:`gap-1 text-xs`,disabled:S,children:h(`eld808BMRkB`,`{=m0} File`,{"=m0":j.jsx(C,{className:`size-3.5`})})})]}),j.jsx(p,{value:`named`,children:j.jsxs(c,{value:E.mode===`named`?E.name:``,onValueChange:e=>F(e??``),children:[j.jsx(ee,{placeholder:y??`Select ${n}...`,disabled:S}),j.jsx(a,{children:j.jsxs(o,{children:[j.jsx(s,{children:h(`jlOqHxi2Ded`,`No {resourceKind}s found.`,{},{resourceKind:n})}),g.map(e=>j.jsx(i,{value:e.name,children:j.jsxs(`div`,{className:`flex flex-col`,children:[j.jsx(`span`,{children:e.name}),e.entryCount!==void 0&&j.jsx(`span`,{className:`text-xs text-muted-foreground`,children:h(`2Gewd9jzT1G`,`{r.entryCount.toLocaleString} entries`,{},{"r.entryCount.toLocaleString":e.entryCount.toLocaleString()})})]})},e.name))]})})]})}),j.jsx(p,{value:`file`,children:j.jsxs(`div`,{className:`flex items-center gap-2`,children:[r===`directory`?j.jsx(D,{className:`size-4 shrink-0 text-muted-foreground`}):j.jsx(C,{className:`size-4 shrink-0 text-muted-foreground`}),j.jsx(T,{value:E.mode===`file`?E.name:``,onChange:e=>I(e.target.value),placeholder:_(`7VZkcdXWDx7`,`Enter file path...`),disabled:S})]})})]}),b&&j.jsx(`p`,{className:`truncate text-xs text-muted-foreground`,children:h(`coFlimTjJXi`,`→ {resolvedPath}`,{},{resolvedPath:b})}),m===`output`&&!b&&j.jsx(`p`,{className:`text-xs text-muted-foreground/60`,children:_(`70W56rUfXDQ`,`Output files are auto-placed in the output directory`)})]})}var A,j,M,N,P;function F(){return(F=e((()=>{g(),m(),A=t(n(),1),b(),S(),O(),j=r(),M={memory:`Named memory`,terms:`Named Terms`,srx:`Named SRX`},N={memory:j.jsx(x,{className:`size-3.5`}),terms:j.jsx(x,{className:`size-3.5`}),srx:j.jsx(C,{className:`size-3.5`})},P={memory:`memory:`,terms:`terms:`,srx:`srx:`}})))()}function I(e){let[t,n]=L.useState(e.value);return R.jsx(k,{...e,value:t,onChange:n})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{g(),L=n(),F(),R=r(),z={title:`Workspace/Resources/ResourcePicker`,component:k,tags:[`autodocs`],decorators:[e=>R.jsx(`div`,{style:{maxWidth:380,padding:16},children:R.jsx(e,{})})]},B=[{name:`project-memory`,entryCount:12450},{name:`legacy-tm`,entryCount:85e3},{name:`small-test`,entryCount:120}],V=[{name:`glossary`,entryCount:340},{name:`voice-terms`,entryCount:52}],H=[{name:`custom-rules`},{name:`japanese-rules`}],U={render:()=>R.jsx(I,{value:``,label:_(`hGtIr4WNCT1`,`Content memory`),resourceKind:`memory`,resources:B})},W={render:()=>R.jsx(I,{value:`tm:project-memory`,label:_(`hGtIr4WNCT1`,`Content memory`),resourceKind:`memory`,resources:B,resolvedPath:`~/.config/kapi/tm/project-memory.db`})},G={render:()=>R.jsx(I,{value:`./resources/my-memory.db`,label:_(`hGtIr4WNCT1`,`Content memory`),resourceKind:`memory`,resources:B,resolvedPath:`/home/user/project/resources/my-memory.db`})},K={render:()=>R.jsx(I,{value:`terms:glossary`,label:_(`5sMZ52nn2ri`,`Terminology`),resourceKind:`terms`,resources:V,resolvedPath:`~/.config/kapi/termbases/glossary.db`})},q={render:()=>R.jsx(I,{value:``,label:_(`jzCNrFeNL9e`,`Segmentation Rules`),resourceKind:`srx`,resources:H})},J={render:()=>R.jsx(I,{value:`./scripts/transform.xslt`,label:_(`e5Xo6njfLGQ`,`XSLT Stylesheet`),resolvedPath:`/home/user/project/scripts/transform.xslt`})},Y={render:()=>R.jsx(I,{value:``,label:_(`be4Ye8uu5Qq`,`Content Memory Directory`),resourceKind:`memory`,pathType:`directory`,resources:B})},X={render:()=>R.jsx(I,{value:``,label:_(`8qGZcgVhAZG`,`Report Output`),role:`output`,placeholder:_(`8qQapCQHvak`,`Leave empty for auto-placement`)})},Z={render:()=>R.jsx(I,{value:`tm:project-memory`,label:_(`hGtIr4WNCT1`,`Content memory`),resourceKind:`memory`,resources:B,disabled:!0})},Q=[`Default`,`WithNamedResource`,`WithFilePath`,`TermsKind`,`SrxKind`,`FileOnly`,`DirectoryType`,`OutputRole`,`Disabled`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StatefulPicker
      value=""
      label="Content memory"
      resourceKind="memory"
      resources={sampleMemories}
    />
  ),
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StatefulPicker
      value="tm:project-memory"
      label="Content memory"
      resourceKind="memory"
      resources={sampleMemories}
      resolvedPath="~/.config/kapi/tm/project-memory.db"
    />
  ),
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StatefulPicker
      value="./resources/my-memory.db"
      label="Content memory"
      resourceKind="memory"
      resources={sampleMemories}
      resolvedPath="/home/user/project/resources/my-memory.db"
    />
  ),
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StatefulPicker
      value="terms:glossary"
      label="Terminology"
      resourceKind="terms"
      resources={sampleTerms}
      resolvedPath="~/.config/kapi/termbases/glossary.db"
    />
  ),
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StatefulPicker value="" label="Segmentation Rules" resourceKind="srx" resources={sampleSRX} />
  ),
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StatefulPicker
      value="./scripts/transform.xslt"
      label="XSLT Stylesheet"
      resolvedPath="/home/user/project/scripts/transform.xslt"
    />
  ),
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StatefulPicker
      value=""
      label="Content Memory Directory"
      resourceKind="memory"
      pathType="directory"
      resources={sampleMemories}
    />
  ),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StatefulPicker
      value=""
      label="Report Output"
      role="output"
      placeholder="Leave empty for auto-placement"
    />
  ),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <StatefulPicker
      value="tm:project-memory"
      label="Content memory"
      resourceKind="memory"
      resources={sampleMemories}
      disabled
    />
  ),
}`,...Z.parameters?.docs?.source}}}})))()}$();export{U as Default,Y as DirectoryType,Z as Disabled,J as FileOnly,X as OutputRole,q as SrxKind,K as TermsKind,G as WithFilePath,W as WithNamedResource,Q as __namedExportsOrder,z as default};