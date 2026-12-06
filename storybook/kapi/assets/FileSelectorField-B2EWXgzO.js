import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{t as n}from"./react-BWPDF9mI.js";import{t as r}from"./jsx-runtime-BB9-612F.js";import{n as i,r as a,t as o}from"./runtime-CcgD8te0.js";import{n as s,t as c}from"./createLucideIcon-DK16hiEy.js";import{n as l,t as u}from"./chevron-down-BdRXVNq8.js";import{n as d,t as f}from"./chevron-right-BNZ_ZMXg.js";import{n as p,t as m}from"./download-DCdTT1Q0.js";import{t as h}from"./src-CbNxpPYS.js";import{a as g,o as ee}from"./FilePreview-SV-7RdCI.js";import{n as _,t as v}from"./files-CPwTOFRj.js";import{n as te,t as y}from"./folder-open-CCBrhzIs.js";import{n as ne,t as re}from"./plus-CRd3n_z-.js";import{n as b,t as ie}from"./upload-D6uO4lvC.js";import{n as x,t as S}from"./x-BolKH8IQ.js";import{t as C}from"./utils-Ccf_wyc1.js";import{_ as ae,d as oe,n as w,t as se,y as ce}from"./toggle-group-BrddXHun.js";import{t as le}from"./checkbox-B_0rCl19.js";import{t as ue}from"./scroll-area-CrDT7GX7.js";import{t as de}from"./badge-D_OhySta.js";import{t as T}from"./button-BBBA_4_G.js";import{c as E,n as fe,o as pe,r as D,s as O,t as me}from"./dialog-B7SQVzH3.js";import{r as he}from"./target-path-input-DPrL4rVI.js";import{t as k}from"./confirm-delete-button-Bkh74zbN.js";import{t as ge}from"./EmptyState-BdSgKjEX.js";import{t as A}from"./preview-CIzzByzd.js";var j,M;function N(){return(N=e((()=>{s(),j={name:`regex`,size:24,node:[[`path`,{d:`M17 3v10`,key:`15fgeh`}],[`path`,{d:`m12.67 5.5 8.66 5`,key:`1gpheq`}],[`path`,{d:`m12.67 10.5 8.66-5`,key:`1dkfa6`}],[`path`,{d:`M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2z`,key:`swwfx4`}]]},j.node,M=c(j)})))()}function P(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function _e(e){let t=/(?!)/,n=``,r=0;for(let i=0;i<e.length;i++){let a=e[i];switch(a){case`*`:{let t=i===0||`/{,`.includes(e[i-1]),a=i;for(;e[i+1]===`*`;)i++;let o=e[i+1];t&&i===a+1&&o===`/`?(n+=`(?:[^/]+/)*`,i++):t&&i===a+1&&(!o||r&&`,}`.includes(o))?n.endsWith(`/`)?n=n.slice(0,-1)+`(?:/.*)?`:n+=`.*`:n+=`[^/]*`;break}case`?`:n+=`[^/]`;break;case`{`:r++,n+=`(?:`;break;case`}`:r?(r--,n+=`)`):n+=`\\}`;break;case`,`:n+=r?`|`:`,`;break;case`[`:{let r=/^\[([!^]?)((?:\\.|[^\]\\])+)\]/su.exec(e.slice(i));if(!r)return t;let a=r[2].replace(/\\(.)/gsu,(e,t)=>`\\u{${t.codePointAt(0).toString(16)}}`);n+=`[${r[1]?`^`:``}${a}]`,i+=r[0].length-1;break}case`\\`:if(++i===e.length)return t;n+=P(e[i]);break;default:n+=P(a)}}if(r)return t;try{return RegExp(`^${n}$`,`su`)}catch{return t}}function F(e,t){if(!e.trim())return[];let n=_e(e.trim());return t.filter(e=>n.test(e))}function I(){return(I=e((()=>{})))()}var L;function R(){return(R=e((()=>{L=[{id:`messages-json`,label:`messages.json`,filename:`messages.json`,blurb:`Nested JSON: structure becomes layers and groups; values are literal text.`,content:`{
  "greeting": "Hello, {name}!",
  "cart": {
    "empty": "Your cart is empty",
    "checkout": "Proceed to checkout"
  },
  "farewell": "See you tomorrow"
}
`},{id:`page-html`,label:`page.html`,filename:`page.html`,blurb:`HTML: inline tags (<strong>, <a>, <img>) become paired codes inside a block's runs, and a <table> becomes table-cell blocks. The preview reconstructs the grid and inline formatting from the content model.`,content:`<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Welcome</title>
  </head>
  <body>
    <h1>Welcome aboard</h1>
    <p>Thanks for trying <strong>kapi</strong>. Read the <a href="/docs">documentation</a>.</p>
    <p><img src="/img/logo.png" alt="kapi logo" /></p>
    <table>
      <tr><th>Plan</th><th>Price</th></tr>
      <tr><td>Free</td><td>$0</td></tr>
      <tr><td>Pro</td><td>$9</td></tr>
    </table>
  </body>
</html>
`},{id:`app-properties`,label:`app.properties`,filename:`app.properties`,blurb:`Java properties: comments become non-translatable Data between Blocks.`,content:`# Application strings
# Shown on first launch
app.title = Welcome aboard
app.greeting = Hello, World!

# Shopping cart
cart.empty = Your cart is empty
cart.checkout = Proceed to checkout
`},{id:`app-xliff`,label:`app.xliff`,filename:`app.xliff`,blurb:`XLIFF 2.x: a bilingual exchange format with explicit source (and target) segments.`,content:`<?xml version="1.0" encoding="UTF-8"?>
<xliff xmlns="urn:oasis:names:tc:xliff:document:2.2" version="2.2" srcLang="en" trgLang="fr">
  <file id="app.json" original="app.json">
    <unit id="greeting"><segment><source>Hello, World!</source></segment></unit>
    <unit id="farewell"><segment><source>See you tomorrow</source></segment></unit>
    <unit id="cart.empty"><segment><source>Your cart is empty</source></segment></unit>
  </file>
</xliff>
`},{id:`article-md`,label:`article.md`,filename:`article.md`,blurb:`Markdown: headings, a list, inline styling, an image, a GFM table, and a fenced code block. Convert it to HTML or AsciiDoc to watch the table and inline formatting survive the format crossing.`,content:`# Release notes

The **2.0** release adds format-aware conversion. See the [docs](/docs) for details.

![Conversion overview](/img/convert.png)

## Highlights

- Convert between formats
- Preserve structure and inline styling
- Keep code blocks intact

## Format support

| Format   | Read | Write |
| -------- | ---- | ----- |
| Markdown | yes  | yes   |
| HTML     | yes  | yes   |
| AsciiDoc | yes  | yes   |

\`\`\`go
fmt.Println("hello, world")
\`\`\`
`},{id:`report-doclang`,label:`report.dclg.xml`,filename:`report.dclg.xml`,blurb:`DocLang: a structured document with roles, a table, and geometry. Convert it to markdown/html to see the structure re-expressed.`,content:`<?xml version="1.0" encoding="UTF-8"?>
<doclang xmlns="https://www.doclang.ai/ns/v0" version="0.6">
  <heading level="1">Quarterly Report</heading>
  <text>Revenue grew across <bold>every</bold> region this quarter.</text>
  <table>
    <ched/>Region<ched/>Revenue<nl/>
    <fcel/>North<fcel/>1200<nl/>
    <fcel/>South<fcel/>980<nl/>
  </table>
</doclang>
`},{id:`support-reply`,label:`support-reply.json`,filename:`support-reply.json`,blurb:`A support reply carrying a brand name (Acme Corp) and a person name (Jane Doe), both good targets for redaction, plus US spelling (color) that a search-replace normaliser can settle to British English before translation.`,content:`{
  "subject": "Your Acme Corp order",
  "body": "Hi, we love the color of your order. Jane Doe will follow up tomorrow.",
  "footer": "Thanks for choosing Acme Corp"
}
`},{id:`greeting-xcstrings`,label:`Localizable.xcstrings`,filename:`Localizable.xcstrings`,blurb:`An Apple string catalog: one file carries every language of a string. Each French entry becomes a Block holding the English source and its French edition, so the content model shows the pair directly.`,content:`{
  "sourceLanguage": "en",
  "strings": {
    "greeting": {
      "localizations": {
        "en": { "stringUnit": { "state": "translated", "value": "Hello, World!" } },
        "fr": { "stringUnit": { "state": "translated", "value": "Bonjour, le monde !" } }
      }
    },
    "farewell": {
      "localizations": {
        "en": { "stringUnit": { "state": "translated", "value": "See you tomorrow" } },
        "fr": { "stringUnit": { "state": "translated", "value": "À demain" } }
      }
    },
    "cart.empty": {
      "localizations": {
        "en": { "stringUnit": { "state": "translated", "value": "Your cart is empty" } },
        "fr": { "stringUnit": { "state": "translated", "value": "Votre panier est vide" } }
      }
    }
  },
  "version": "1.0"
}
`},{id:`checkout-messageformat`,label:`checkout.mf`,filename:`checkout.mf`,blurb:`Checkout messages with a named placeholder and plural branches.`,content:`Hello, {name}!
{count, plural, =0 {Your cart is empty} one {# item is ready for checkout} other {# items are ready for checkout}}
Review your order before continuing.
`},{id:`checkout-checks`,label:`checkout-checks.mf`,filename:`checkout-checks.mf`,blurb:`The checkout messages with a repeated word and a double space for the hygiene checks.`,content:`Hello, {name}!
{count, plural, =0 {Your cart is empty} one {# item is ready for checkout} other {# items are ready for checkout}}
Review your your order  before continuing.
`}]})))()}function z(e){return e.replace(/\/+$/,``).split(`/`).pop()||e}function B(e){let t=e.replace(/^\/?project\//,``).replace(/^\/+/,``);return t=t.replace(/\/{2,}/g,`/`),t}function ve(e){let t=new Set;for(let n of e){let e=n.split(`/`);for(let n=1;n<e.length;n++)t.add(e.slice(0,n).join(`/`))}return[...t].sort()}function ye(e={}){let{sampleIds:t,seedSamples:n=!0}=e,r=(0,U.useRef)(0),i=()=>++r.current,[a,o]=(0,U.useState)(()=>n?(t?L.filter(e=>t.includes(e.id)):L).map(e=>({path:e.filename,name:z(e.filename),bytes:W.encode(e.content),origin:`sample`,addedAt:++r.current,changedAt:0})):[]),s=(0,U.useCallback)(e=>a.find(t=>t.path===B(e)),[a]),c=(0,U.useCallback)((e,t,n=`upload`)=>{let r=B(e);return o(e=>{let a=e.findIndex(e=>e.path===r);if(a>=0){let n=e.slice();return n[a]={...n[a],bytes:t,changedAt:i()},n}return[...e,{path:r,name:z(r),bytes:t,origin:n,addedAt:i(),changedAt:0}]}),r},[]),l=(0,U.useCallback)(e=>{let t=L.find(t=>t.id===e);return t?c(t.filename,W.encode(t.content),`sample`):null},[c]),u=(0,U.useCallback)(async e=>{let t=Array.from(e),n=[];for(let e of t){let t=new Uint8Array(await e.arrayBuffer());n.push(c(e.name,t,`upload`))}return n},[c]),d=(0,U.useCallback)((e,t)=>{c(e,t,`output`)},[c]),f=(0,U.useCallback)(e=>{let t=B(e);o(e=>e.filter(e=>e.path!==t))},[]),p=(0,U.useCallback)(e=>{let t=B(e).replace(/\/+$/,``),n=t+`/`;o(e=>e.filter(e=>e.path!==t&&!e.path.startsWith(n)))},[]),m=(0,U.useCallback)(()=>{o(e=>e.filter(e=>e.origin!==`output`))},[]),h=(0,U.useMemo)(()=>a.map(e=>e.path),[a]),g=(0,U.useMemo)(()=>ve(h),[h]);return(0,U.useMemo)(()=>({files:a,paths:h,folders:g,get:s,addSample:l,addFile:c,upload:u,setOutput:d,remove:f,removeFolder:p,clearOutputs:m}),[a,h,g,s,l,c,u,d,f,p,m])}function V(e,t){if(e.mode===`glob`){let n=new Set(F(e.pattern??``,t.paths));return t.files.filter(e=>n.has(e.path))}let n=new Set(e.paths);return t.files.filter(e=>n.has(e.path))}function H(e,t){let n=V(e,t);return e.mode===`glob`?`${e.pattern?.trim()||`(no pattern)`} · ${n.length} match${n.length===1?``:`es`}`:n.length===0?`No file selected`:n.length===1?n[0].name:`${n.length} files`}var U,W;function G(){return(G=e((()=>{U=n(),R(),I(),W=new TextEncoder})))()}function be(e){let t={name:``,path:``,dirs:[],files:[]};for(let n of e){let e=n.path.split(`/`),r=t;for(let t=0;t<e.length-1;t++){let n=e.slice(0,t+1).join(`/`),i=r.dirs.find(e=>e.path===n);i||(i={name:e[t],path:n,dirs:[],files:[]},r.dirs.push(i)),r=i}r.files.push(n)}let n=e=>{e.dirs.sort((e,t)=>e.name.localeCompare(t.name)),e.files.sort((e,t)=>e.name.localeCompare(t.name)),e.dirs.forEach(n)};return n(t),t}function K(e){return e.files.length+e.dirs.reduce((e,t)=>e+K(t),0)}function xe({name:e,title:t,className:n}){let r=e.lastIndexOf(`.`),i=r>0?e.slice(0,r):e,a=r>0?e.slice(r):``;return(0,Y.jsxs)(`span`,{className:C(`truncate font-mono`,n),title:t??e,children:[i,a&&(0,Y.jsx)(`span`,{className:`text-muted-foreground/60`,children:a})]})}function q({library:e,selection:t,onSelectionChange:n,multiple:r=!0,sampleIds:a,onPreview:s,className:c}){let l=(0,J.useRef)(null),[d,p]=(0,J.useState)(new Set),[h,_]=(0,J.useState)(!1),v=(0,J.useMemo)(()=>be(e.files),[e.files]),te=(0,J.useMemo)(()=>t.mode===`glob`?new Set(F(t.pattern??``,e.paths)):null,[t,e.paths]),ne=(0,J.useMemo)(()=>new Set(V(t,e).map(e=>e.path)),[t,e]),b=(0,J.useMemo)(()=>{let t=a??L.map(e=>e.id),n=new Set(e.files.map(e=>e.path));return L.filter(e=>t.includes(e.id)&&!n.has(e.filename))},[a,e.files]),x=t.mode===`glob`;function S(e){e&&n(e===`glob`?{mode:`glob`,paths:[],pattern:t.pattern??`**/*`}:{mode:r?`multi`:`single`,paths:t.paths})}function E(e){if(x)return;if(t.mode===`single`||!r){n({mode:`single`,paths:[e]});return}let i=new Set(t.paths);i.has(e)?i.delete(e):i.add(e),n({mode:`multi`,paths:[...i]})}function fe(e){p(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})}async function pe(t){t.preventDefault(),_(!1),t.dataTransfer.files.length&&await e.upload(t.dataTransfer.files)}function D(t,n){let r=d.has(t.path);return(0,Y.jsxs)(J.Fragment,{children:[(0,Y.jsx)(`div`,{className:`flex items-center gap-2 px-2 py-1.5`,style:{paddingLeft:`${n*1.1+.5}rem`},children:i(`7i4VHRLvQ85`,`{=m0} {=m1} {/=m0} {=m2} {=m3}{dir.name}/{/=m3} {=m5}{countFiles} files{/=m5} {=m7} {=m8} {/=m7}`,{"=m1":r?(0,Y.jsx)(f,{className:`size-3.5`}):(0,Y.jsx)(u,{className:`size-3.5`}),"=m0":(0,Y.jsx)(`button`,{className:`text-muted-foreground hover:text-foreground`,onClick:()=>fe(t.path),"aria-label":r?o(`hATegiHGtOj`,`Expand folder`):o(`8nKQ793QQeJ`,`Collapse folder`),children:r?(0,Y.jsx)(f,{className:`size-3.5`}):(0,Y.jsx)(u,{className:`size-3.5`})}),"=m2":(0,Y.jsx)(y,{className:`size-4 text-muted-foreground`,"aria-hidden":!0}),"=m3":(0,Y.jsxs)(`span`,{className:`font-mono text-sm font-semibold`,children:[t.name,`/`]}),"=m5":(0,Y.jsxs)(`span`,{className:`text-xs text-muted-foreground`,children:[K(t),` files`]}),"=m8":(0,Y.jsx)(k,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)}),"=m7":(0,Y.jsx)(`span`,{className:`ml-auto`,children:(0,Y.jsx)(k,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)})})},{"dir.name":t.name,countFiles:K(t)})}),!r&&(0,Y.jsxs)(Y.Fragment,{children:[t.dirs.map(e=>D(e,n+1)),t.files.map(e=>O(e,n+1))]})]},t.path)}function O(t,n){let r=ee(t.name),i=te?.has(t.path)??!1,a=ne.has(t.path);return(0,Y.jsxs)(`div`,{className:C(`group/file flex cursor-pointer items-center gap-2 px-2 py-1.5 text-sm transition-colors hover:bg-muted`,a&&`bg-primary/10 hover:bg-primary/15`,x&&!i&&`opacity-40`),style:{paddingLeft:`${n*1.1+.5}rem`},onClick:()=>s?s(t):E(t.path),children:[!x&&(0,Y.jsx)(le,{checked:a,onCheckedChange:()=>E(t.path),onClick:e=>e.stopPropagation(),"aria-label":`Select ${t.name}`}),x&&(0,Y.jsx)(`span`,{className:C(`size-2 rounded-full border`,i?`border-success bg-success ring-3 ring-success/25`:`border-muted-foreground/50`),"aria-hidden":!0}),(0,Y.jsx)(g,{filename:t.name,size:15}),(0,Y.jsx)(xe,{name:t.name,title:t.path,className:`min-w-0 flex-1`}),(0,Y.jsxs)(`span`,{className:`flex shrink-0 items-center gap-2 whitespace-nowrap`,children:[(0,Y.jsx)(de,{variant:X[t.origin],className:`text-[0.6rem] uppercase tracking-wide`,children:t.origin}),(0,Y.jsx)(de,{variant:`outline`,className:C(`border-current/35 text-[0.65rem]`,r.colorClass),children:r.label}),(0,Y.jsx)(`span`,{className:`w-12 text-right text-xs tabular-nums text-muted-foreground`,children:ce(t.bytes.length)}),(0,Y.jsxs)(`span`,{className:`flex items-center gap-0.5 opacity-0 transition-opacity group-hover/file:opacity-100 data-[selected=true]:opacity-100`,"data-selected":a,onClick:e=>e.stopPropagation(),children:[(0,Y.jsx)(T,{variant:`ghost`,size:`icon-xs`,title:o(`5Aw6rFSvsnP`,`Download`),"aria-label":`Download ${t.name}`,onClick:()=>ae(t.name,t.bytes),children:(0,Y.jsx)(m,{})}),(0,Y.jsx)(k,{mode:`icon`,onDelete:()=>e.remove(t.path)})]})]})]},t.path)}let me=H(t,e);return(0,Y.jsxs)(`div`,{className:C(`kapi-reference flex min-w-0 flex-col gap-3 overflow-hidden rounded-lg border border-transparent text-foreground transition-colors`,h&&`border-dashed border-primary bg-primary/5`,c),onDragOver:e=>{e.preventDefault(),_(!0)},onDragLeave:()=>_(!1),onDrop:pe,children:[(0,Y.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[r&&(0,Y.jsxs)(se,{type:`single`,variant:`outline`,value:x?`glob`:`select`,onValueChange:S,children:[(0,Y.jsx)(w,{value:`select`,className:`px-3 text-xs`,children:o(`8WSQKgiXYSf`,`Select`)}),(0,Y.jsx)(w,{value:`glob`,className:`gap-1 px-3 text-xs`,children:i(`iWazRG8N4vD`,`{=m0} Glob`,{"=m0":(0,Y.jsx)(M,{className:`size-3.5`})})})]}),x&&(0,Y.jsx)(`div`,{className:`min-w-56 flex-1`,children:(0,Y.jsx)(he,{value:t.pattern??``,onChange:e=>n({mode:`glob`,paths:[],pattern:e}),placeholder:o(`c1CEtr7sqAZ`,`e.g. **/*.json or *.{json,xliff}`)})}),(0,Y.jsx)(`span`,{className:`flex-1`}),(0,Y.jsx)(T,{variant:`outline`,size:`sm`,onClick:()=>l.current?.click(),children:i(`e3ZSBD3EPl0`,`{=m0} Upload`,{"=m0":(0,Y.jsx)(ie,{})})}),(0,Y.jsx)(`input`,{ref:l,type:`file`,multiple:!0,hidden:!0,onChange:async t=>{t.target.files?.length&&await e.upload(t.target.files),t.target.value=``}})]}),b.length>0&&(0,Y.jsx)(`div`,{className:`flex flex-wrap items-center gap-2`,children:i(`7GvYHD3IWbW`,`{=m0}Add a sample:{/=m0} {=m1}`,{"=m0":(0,Y.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:`Add a sample:`}),"=m1":b.map(t=>(0,Y.jsxs)(T,{variant:`outline`,size:`xs`,className:`font-mono`,title:t.blurb,onClick:()=>e.addSample(t.id),children:[(0,Y.jsx)(re,{}),(0,Y.jsx)(g,{filename:t.filename,size:13}),t.label]},t.id))})}),(0,Y.jsx)(`div`,{className:`overflow-hidden rounded-lg border bg-card`,children:e.files.length===0?(0,Y.jsx)(ge,{icon:(0,Y.jsx)(y,{className:`size-6`}),title:o(`iZTwcbqdZqk`,`No files yet`),description:o(`idJ19yIuf8V`,`Add a sample or drop your own file here.`)}):(0,Y.jsx)(ue,{className:`max-h-80`,children:(0,Y.jsxs)(`div`,{className:`divide-y divide-border/60`,children:[v.dirs.map(e=>D(e,0)),v.files.map(e=>O(e,0))]})})}),(0,Y.jsx)(oe,{}),(0,Y.jsxs)(`div`,{className:`flex items-baseline gap-2 text-sm`,children:[(0,Y.jsx)(`span`,{className:`font-mono text-foreground/80`,children:me}),x&&t.pattern&&(0,Y.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:i(`g32ti93Sdcw`,`matching across {library.files.length} files`,{},{"library.files.length":e.files.length})})]})]})}var J,Y,X;function Z(){return(Z=e((()=>{a(),J=t(n(),1),l(),d(),p(),te(),ne(),N(),b(),h(),A(),I(),G(),R(),Y=r(),X={sample:`secondary`,upload:`outline`,output:`outline`},q.__docgenInfo={description:``,methods:[],displayName:`FileExplorer`,props:{library:{required:!0,tsType:{name:`FileLibrary`},description:``},selection:{required:!0,tsType:{name:`FileSelection`},description:``},onSelectionChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(sel: FileSelection) => void`,signature:{arguments:[{type:{name:`FileSelection`},name:`sel`}],return:{name:`void`}}},description:``},multiple:{required:!1,tsType:{name:`boolean`},description:`Allow multi-select + glob selection (default true).`,defaultValue:{value:`true`,computed:!1}},sampleIds:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Samples offered in the "add" shelf (default: all).`},onPreview:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(file: LibFile) => void`,signature:{arguments:[{type:{name:`LibFile`},name:`file`}],return:{name:`void`}}},description:`Preview a file (e.g. open it in the output viewer).`},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}function Se({library:e,selection:t,onSelectionChange:n,multiple:r=!0,sampleIds:i,label:a=`Files`,onPreview:s,className:c}){let[l,d]=(0,Q.useState)(!1),[f,p]=(0,Q.useState)(t);(0,Q.useEffect)(()=>{l&&p(t)},[l]);function m(){n(f),d(!1)}let h=V(t,e),ee=H(t,e),_=h.length===1&&t.mode!==`glob`;return(0,$.jsxs)(`div`,{className:C(`kapi-reference flex flex-wrap items-center gap-2 text-foreground`,c),children:[(0,$.jsx)(`span`,{className:`text-sm text-muted-foreground`,children:a}),(0,$.jsxs)(me,{open:l,onOpenChange:d,children:[(0,$.jsx)(E,{asChild:!0,children:(0,$.jsxs)(T,{variant:`outline`,size:`sm`,className:`min-w-48 max-w-md justify-start gap-2`,children:[t.mode===`glob`?(0,$.jsx)(M,{className:`size-4`}):_?(0,$.jsx)(g,{filename:h[0].name,size:15}):(0,$.jsx)(v,{className:`size-4`}),(0,$.jsx)(`span`,{className:`flex-1 truncate text-left font-mono text-[0.8rem]`,children:ee}),(0,$.jsx)(u,{className:`size-3.5 text-muted-foreground`})]})}),(0,$.jsxs)(D,{showCloseButton:!1,onOpenAutoFocus:e=>e.preventDefault(),className:`kapi-reference w-[min(60rem,95vw)] max-w-none sm:max-w-none`,children:[(0,$.jsxs)(pe,{className:`flex-row items-center justify-between gap-4`,children:[(0,$.jsx)(O,{children:r?o(`6vdwkGesT4J`,`Choose files`):o(`ftMze2mOwW2`,`Choose a file`)}),(0,$.jsx)(fe,{asChild:!0,children:(0,$.jsx)(T,{variant:`ghost`,size:`icon-sm`,"aria-label":o(`dsWGzdiefM7`,`Close`),className:`text-muted-foreground hover:text-foreground`,children:(0,$.jsx)(S,{})})})]}),(0,$.jsx)(q,{library:e,selection:f,onSelectionChange:p,multiple:r,sampleIds:i,onPreview:s}),(0,$.jsxs)(`div`,{className:`flex justify-end gap-2`,children:[(0,$.jsx)(T,{variant:`outline`,onClick:()=>d(!1),children:o(`hVp3F6mmOo9`,`Cancel`)}),(0,$.jsx)(T,{onClick:m,children:o(`7nDtHk3P6wf`,`Done`)})]})]})]})]})}var Q,$;function Ce(){return(Ce=e((()=>{a(),Q=t(n(),1),l(),_(),N(),x(),h(),A(),G(),Z(),$=r(),Se.__docgenInfo={description:``,methods:[],displayName:`FileSelectorField`,props:{library:{required:!0,tsType:{name:`FileLibrary`},description:``},selection:{required:!0,tsType:{name:`FileSelection`},description:``},onSelectionChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(sel: FileSelection) => void`,signature:{arguments:[{type:{name:`FileSelection`},name:`sel`}],return:{name:`void`}}},description:``},multiple:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},sampleIds:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:``},label:{required:!1,tsType:{name:`string`},description:`Field label, e.g. "Input file" / "Input files".`,defaultValue:{value:`"Files"`,computed:!1}},onPreview:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(file: LibFile) => void`,signature:{arguments:[{type:{name:`LibFile`},name:`file`}],return:{name:`void`}}},description:``},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{G as a,L as c,Z as i,R as l,Ce as n,V as o,q as r,ye as s,Se as t};