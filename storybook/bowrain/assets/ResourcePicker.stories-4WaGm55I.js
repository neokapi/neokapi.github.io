import{n as e,o as t}from"./rolldown-runtime-ltQkTZr0.js";import{t as n}from"./react-CmFeEs_D.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{a as i,i as ee,n as a,o,r as s,t as c}from"./combobox-9l1-SUbD.js";import{t as l}from"./utils-Cnzn-72d.js";import{c as u,l as d,o as f,s as p}from"./toggle-group-_9eQky37.js";import{t as m}from"./src-Dv-wdcGQ.js";import{n as h,r as g,t as _}from"./runtime-CajTBCH7.js";import{n as v,t as y}from"./createLucideIcon-AUGtot9d.js";import{n as b,t as x}from"./database-D2uEUt_E.js";import{n as S,t as C}from"./file-y09KWQYB.js";import{t as w}from"./label-Cuzw6Vfl.js";import{t as T}from"./input-fWcsgINc.js";var E,D;function O(){return(O=e((()=>{v(),E={name:`folder`,size:24,node:[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,key:`1kt360`}]]},E.node,D=y(E)})))()}function te(e,t){if(!t||!e)return{mode:`named`,name:``};let n=P[t];return e.startsWith(n)?{mode:`named`,name:e.slice(n.length)}:{mode:`file`,name:e}}function k({value:e,onChange:t,resourceKind:n,pathType:r=`file`,role:m,resources:g=[],label:v,placeholder:y,resolvedPath:b,className:x,disabled:S=!1}){let E=te(e,n),[O,k]=A.useState(E.mode);if(!n)return(0,j.jsxs)(`div`,{className:l(`flex flex-col gap-1.5`,x),children:[v&&(0,j.jsx)(w,{children:v}),(0,j.jsxs)(`div`,{className:`flex items-center gap-2`,children:[r===`directory`?(0,j.jsx)(D,{className:`size-4 shrink-0 text-muted-foreground`}):(0,j.jsx)(C,{className:`size-4 shrink-0 text-muted-foreground`}),(0,j.jsx)(T,{value:e,onChange:e=>t(e.target.value),placeholder:y??`Enter file path...`,disabled:S})]}),b&&(0,j.jsx)(`p`,{className:`truncate pl-6 text-xs text-muted-foreground`,children:h(`coFlimTjJXi`,`→ {resolvedPath}`,{},{resolvedPath:b})})]});let F=e=>{t(e?`${P[n]}${e}`:``)},I=e=>{t(e)};return(0,j.jsxs)(`div`,{className:l(`flex flex-col gap-1.5`,x),children:[v&&(0,j.jsx)(w,{children:v}),(0,j.jsxs)(f,{value:O,onValueChange:e=>{k(e),t(``)},children:[(0,j.jsxs)(u,{className:`h-7`,children:[(0,j.jsxs)(d,{value:`named`,className:`gap-1 text-xs`,disabled:S,children:[N[n],M[n]]}),(0,j.jsx)(d,{value:`file`,className:`gap-1 text-xs`,disabled:S,children:h(`eld808BMRkB`,`{=m0} File`,{"=m0":(0,j.jsx)(C,{className:`size-3.5`})})})]}),(0,j.jsx)(p,{value:`named`,children:(0,j.jsxs)(c,{value:E.mode===`named`?E.name:``,onValueChange:e=>F(e??``),children:[(0,j.jsx)(ee,{placeholder:y??`Select ${n}...`,disabled:S}),(0,j.jsx)(a,{children:(0,j.jsxs)(o,{children:[(0,j.jsx)(s,{children:h(`jlOqHxi2Ded`,`No {resourceKind}s found.`,{},{resourceKind:n})}),g.map(e=>(0,j.jsx)(i,{value:e.name,children:(0,j.jsxs)(`div`,{className:`flex flex-col`,children:[(0,j.jsx)(`span`,{children:e.name}),e.entryCount!==void 0&&(0,j.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:h(`2Gewd9jzT1G`,`{r.entryCount.toLocaleString} entries`,{},{"r.entryCount.toLocaleString":e.entryCount.toLocaleString()})})]})},e.name))]})})]})}),(0,j.jsx)(p,{value:`file`,children:(0,j.jsxs)(`div`,{className:`flex items-center gap-2`,children:[r===`directory`?(0,j.jsx)(D,{className:`size-4 shrink-0 text-muted-foreground`}):(0,j.jsx)(C,{className:`size-4 shrink-0 text-muted-foreground`}),(0,j.jsx)(T,{value:E.mode===`file`?E.name:``,onChange:e=>I(e.target.value),placeholder:_(`7VZkcdXWDx7`,`Enter file path...`),disabled:S})]})})]}),b&&(0,j.jsx)(`p`,{className:`truncate text-xs text-muted-foreground`,children:h(`coFlimTjJXi`,`→ {resolvedPath}`,{},{resolvedPath:b})}),m===`output`&&!b&&(0,j.jsx)(`p`,{className:`text-xs text-muted-foreground/60`,children:_(`70W56rUfXDQ`,`Output files are auto-placed in the output directory`)})]})}var A,j,M,N,P;function F(){return(F=e((()=>{g(),m(),A=t(n(),1),b(),S(),O(),j=r(),M={memory:`Named memory`,terms:`Named Terms`,srx:`Named SRX`},N={memory:(0,j.jsx)(x,{className:`size-3.5`}),terms:(0,j.jsx)(x,{className:`size-3.5`}),srx:(0,j.jsx)(C,{className:`size-3.5`})},P={memory:`memory:`,terms:`terms:`,srx:`srx:`}})))()}function I(e){let[t,n]=(0,L.useState)(e.value);return(0,R.jsx)(k,{...e,value:t,onChange:n})}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{g(),L=n(),F(),R=r(),z={title:`Workspace/Resources/ResourcePicker`,component:k,tags:[`autodocs`],decorators:[e=>(0,R.jsx)(`div`,{style:{maxWidth:380,padding:16},children:(0,R.jsx)(e,{})})]},B=[{name:`project-memory`,entryCount:12450},{name:`legacy-tm`,entryCount:85e3},{name:`small-test`,entryCount:120}],V=[{name:`glossary`,entryCount:340},{name:`voice-terms`,entryCount:52}],H=[{name:`custom-rules`},{name:`japanese-rules`}],U={render:()=>(0,R.jsx)(I,{value:``,label:_(`hGtIr4WNCT1`,`Content memory`),resourceKind:`memory`,resources:B})},W={render:()=>(0,R.jsx)(I,{value:`tm:project-memory`,label:_(`hGtIr4WNCT1`,`Content memory`),resourceKind:`memory`,resources:B,resolvedPath:`~/.config/kapi/tm/project-memory.db`})},G={render:()=>(0,R.jsx)(I,{value:`./resources/my-memory.db`,label:_(`hGtIr4WNCT1`,`Content memory`),resourceKind:`memory`,resources:B,resolvedPath:`/home/user/project/resources/my-memory.db`})},K={render:()=>(0,R.jsx)(I,{value:`terms:glossary`,label:_(`5sMZ52nn2ri`,`Terminology`),resourceKind:`terms`,resources:V,resolvedPath:`~/.config/kapi/termbases/glossary.db`})},q={render:()=>(0,R.jsx)(I,{value:``,label:_(`jzCNrFeNL9e`,`Segmentation Rules`),resourceKind:`srx`,resources:H})},J={render:()=>(0,R.jsx)(I,{value:`./scripts/transform.xslt`,label:_(`e5Xo6njfLGQ`,`XSLT Stylesheet`),resolvedPath:`/home/user/project/scripts/transform.xslt`})},Y={render:()=>(0,R.jsx)(I,{value:``,label:_(`be4Ye8uu5Qq`,`Content Memory Directory`),resourceKind:`memory`,pathType:`directory`,resources:B})},X={render:()=>(0,R.jsx)(I,{value:``,label:_(`8qGZcgVhAZG`,`Report Output`),role:`output`,placeholder:_(`8qQapCQHvak`,`Leave empty for auto-placement`)})},Z={render:()=>(0,R.jsx)(I,{value:`tm:project-memory`,label:_(`hGtIr4WNCT1`,`Content memory`),resourceKind:`memory`,resources:B,disabled:!0})},Q=[`Default`,`WithNamedResource`,`WithFilePath`,`TermsKind`,`SrxKind`,`FileOnly`,`DirectoryType`,`OutputRole`,`Disabled`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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