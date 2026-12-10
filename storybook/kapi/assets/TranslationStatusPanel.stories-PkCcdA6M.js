import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{c as t,l as n}from"./iframe-Cbf0ksHv.js";import{t as r}from"./react-DhWBMtWe.js";import{n as i,t as a}from"./useQuery-58zq5ek_.js";import{t as o}from"./jsx-runtime-IuMkZvhw.js";import{n as s,r as c,t as l}from"./runtime-86joB-ox.js";import{t as u}from"./src-BLmQ4ANO.js";import{n as d,t as f}from"./loader-circle-B7IrLQcl.js";import{n as p,t as m}from"./refresh-cw-B30zEd3G.js";import{t as h}from"./error-notice-Btedze20.js";import{t as g}from"./button-BB8tgoY8.js";import{n as _,t as v}from"./card-km33KdYc.js";import{r as y,t as b}from"./useApi-50EGSBpp.js";import{n as x,t as S}from"./queryKeys-XDY-3g7d.js";function C({tabID:e,status:t}){let r=n(),[a,o]=(0,E.useState)(null),[s,c]=(0,E.useState)(!1),[u,d]=(0,E.useState)(null),p=i({queryKey:x.projectStatus(e),queryFn:()=>b.getProjectStatus(e),enabled:!t}),_=t??p.data??null,v=a??(t?null:p.error),y=(0,E.useCallback)(()=>{r.invalidateQueries({queryKey:x.projectStatus(e)})},[r,e]),S=(0,E.useCallback)(async()=>{c(!0),o(null);try{let t=await b.runExtract(e);t&&d(t.log),y()}catch(e){o(e)}finally{c(!1)}},[e,y]);if(v&&!_)return(0,D.jsx)(`div`,{className:`p-4`,"data-slot":`translation-status-error`,children:(0,D.jsx)(h,{error:v,title:l(`7isz1FNLUFH`,`Failed to load translation status`),variant:`panel`})});if(!_)return(0,D.jsx)(`div`,{className:`p-4 text-sm text-muted-foreground`,"data-slot":`translation-status-loading`,children:l(`4U5GOyUtrBp`,`Loading translation status…`)});let C=_.collections.length>0;return(0,D.jsxs)(`div`,{className:`space-y-3`,"data-slot":`translation-status-panel`,children:[(0,D.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,D.jsx)(`div`,{className:`text-xs text-muted-foreground`,children:u&&!s&&l(`wdQZ9jWK6x`,`The last read is listed below.`)}),C&&(0,D.jsxs)(g,{variant:`outline`,size:`xs`,onClick:()=>void S(),disabled:s,"data-slot":`translation-status-reextract`,"aria-label":l(`kyOH9fUQ2hh`,`Read every file again`),children:[s?(0,D.jsx)(f,{size:12,className:`animate-spin`}):(0,D.jsx)(m,{size:12}),s?l(`ippA9X7nZQn`,`Reading files…`):l(`8dSdA16nTpH`,`Read files again`)]})]}),v?(0,D.jsx)(h,{error:v,title:l(`c5uwqEKINlX`,`Could not read the project's files`),variant:`inline`}):null,_.collections.length===0&&(0,D.jsx)(`div`,{className:`p-4 text-sm text-muted-foreground`,children:l(`cY9Do052r2c`,`No content collections defined in this project.`)}),_.collections.map(e=>(0,D.jsx)(w,{collection:e},e.name)),u&&(0,D.jsx)(`pre`,{className:`max-h-48 overflow-auto rounded-md border border-border bg-muted/30 p-3 font-mono text-[11px] text-muted-foreground`,"data-slot":`translation-status-log`,children:u.trim()})]})}function w({collection:e}){return(0,D.jsx)(v,{children:(0,D.jsxs)(_,{className:`space-y-3 p-4`,children:[(0,D.jsxs)(`header`,{className:`flex items-baseline justify-between gap-2`,children:[(0,D.jsx)(`h3`,{className:`text-sm font-medium`,children:e.name}),typeof e.blockCount==`number`&&(0,D.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:s(`8b7DHqyXJm5`,`{collection.blockCount} blocks`,{},{"collection.blockCount":e.blockCount})})]}),(0,D.jsx)(T,{collection:e})]})})}function T({collection:e}){let t=e.coverage??{},n=Array.from(new Set([...e.targetLanguages,...Object.keys(t)])).sort();return n.length===0?(0,D.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:l(`eS4pkmVtraG`,`No target languages declared.`)}):(0,D.jsx)(`ul`,{className:`space-y-1.5`,"data-slot":`locale-coverage`,children:n.map(n=>{let r=t[n]??0,i=e.blockCount??0,a=i>0?r/i*100:0,o=r===0?`empty`:a>=100?`complete`:`partial`;return(0,D.jsxs)(`li`,{className:`flex items-center gap-2 text-xs`,"data-locale":n,children:[(0,D.jsx)(`span`,{className:`w-10 font-mono uppercase`,children:n}),(0,D.jsx)(`div`,{className:`flex-1 overflow-hidden rounded-full bg-muted`,children:(0,D.jsx)(`div`,{className:o===`complete`?`h-1.5 bg-primary`:o===`partial`?`h-1.5 bg-primary/60`:`h-1.5 bg-muted-foreground/20`,style:{width:`${Math.min(100,Math.max(0,a))}%`},"data-state":o})}),(0,D.jsx)(`span`,{className:`w-24 shrink-0 text-right tabular-nums text-muted-foreground`,children:i===0?l(`5F4pm00UY7l`,`pending`):r===0?l(`jpJATMbgVHZ`,`not translated`):r===i?l(`2k0jTk14ZWV`,`{translated}/{total} · complete`,{translated:r,total:i}):`${r}/${i}`})]},n)})})}var E,D;function O(){return(O=e((()=>{c(),E=r(),a(),t(),u(),d(),p(),y(),S(),D=o(),C.__docgenInfo={description:`Renders the translation-state panel for a kapi project: one
section per Collection, with target locales and (once the
blockstore session wiring lands in kapi-desktop) per-locale
coverage bars. Currently driven by the recipe's declared target
languages only — coverage data becomes available after the
blockstore integration step.`,methods:[],displayName:`TranslationStatusPanel`,props:{tabID:{required:!0,tsType:{name:`string`},description:``},status:{required:!1,tsType:{name:`ProjectStatus`},description:`Pre-loaded status for Storybook — skips the Wails call.`}}}})))()}var k,A,j,M,N,P,F;function I(){return(I=e((()=>{O(),k=o(),A={title:`Project/TranslationStatusPanel`,component:C,parameters:{layout:`padded`},decorators:[e=>(0,k.jsx)(`div`,{style:{maxWidth:640},children:(0,k.jsx)(e,{})})]},j={projectPath:`/Users/dev/app/kapi.yaml`,projectName:`My App`,collections:[{name:`ui`,blockCount:1007,coverage:{fr:987,ja:1007},targetLanguages:[`fr`,`de`,`ja`]},{name:`marketing`,blockCount:42,coverage:{},targetLanguages:[`fr`,`de`]},{name:`docs`,targetLanguages:[`fr`,`de`]}]},M={args:{tabID:`storybook`,status:j}},N={args:{tabID:`storybook`,status:{projectPath:`/Users/dev/app/kapi.yaml`,projectName:`Polyglot`,collections:[{name:`ui`,blockCount:250,coverage:{fr:250,de:250,ja:250},targetLanguages:[`fr`,`de`,`ja`]}]}}},P={args:{tabID:`storybook`,status:{projectPath:`/Users/dev/app/kapi.yaml`,projectName:`New Project`,collections:[]}}},F=[`Default`,`AllComplete`,`Empty`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    tabID: "storybook",
    status: mixedStatus
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    tabID: "storybook",
    status: {
      projectPath: "/Users/dev/app/kapi.yaml",
      projectName: "Polyglot",
      collections: [{
        name: "ui",
        blockCount: 250,
        coverage: {
          fr: 250,
          de: 250,
          ja: 250
        },
        targetLanguages: ["fr", "de", "ja"]
      }]
    }
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    tabID: "storybook",
    status: {
      projectPath: "/Users/dev/app/kapi.yaml",
      projectName: "New Project",
      collections: []
    }
  }
}`,...P.parameters?.docs?.source}}}})))()}I();export{N as AllComplete,M as Default,P as Empty,F as __namedExportsOrder,A as default};