import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{$o as n,Hc as r,Nc as i,Pc as a,Sr as o,Vc as s,Xn as c,Zo as l,_c as u,_u as d,ao as f,au as p,co as m,dl as h,fl as g,gu as _,hu as v,io as ee,ir as y,iu as b,jc as x,jo as te,lo as S,mu as C,ou as w,pu as T,qr as ne,ri as re,ro as E,ru as ie,s as D,uo as ae,vn as oe,xr as se,yc as ce}from"./iframe-IqKtXUds.js";import{t as O}from"./react-DhWBMtWe.js";import{t as k}from"./jsx-runtime-IuMkZvhw.js";import{n as le,t as ue}from"./download-BgsUMcVl.js";import{a as A,o as de}from"./FilePreview-BU0bITAf.js";import{n as j,t as M}from"./files-D5MQd-zF.js";import{n as fe,t as pe}from"./folder-open-D7CxFroF.js";import{t as me}from"./preview-Bz7z0vBg.js";var N,P;function F(){return(F=e((()=>{C(),N={name:`regex`,size:24,node:[[`path`,{d:`M17 3v10`,key:`15fgeh`}],[`path`,{d:`m12.67 5.5 8.66 5`,key:`1gpheq`}],[`path`,{d:`m12.67 10.5 8.66-5`,key:`1dkfa6`}],[`path`,{d:`M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z`,key:`ja5sk1`}]]},N.node,P=T(N)})))()}function I(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function he(e){let t=/(?!)/,n=``,r=0;for(let i=0;i<e.length;i++){let a=e[i];switch(a){case`*`:{let t=i===0||`/{,`.includes(e[i-1]),a=i;for(;e[i+1]===`*`;)i++;let o=e[i+1];t&&i===a+1&&o===`/`?(n+=`(?:[^/]+/)*`,i++):t&&i===a+1&&(!o||r&&`,}`.includes(o))?n.endsWith(`/`)?n=n.slice(0,-1)+`(?:/.*)?`:n+=`.*`:n+=`[^/]*`;break}case`?`:n+=`[^/]`;break;case`{`:r++,n+=`(?:`;break;case`}`:r?(r--,n+=`)`):n+=`\\}`;break;case`,`:n+=r?`|`:`,`;break;case`[`:{let r=/^\[([!^]?)((?:\\.|[^\]\\])+)\]/su.exec(e.slice(i));if(!r)return t;let a=r[2].replace(/\\(.)/gsu,(e,t)=>`\\u{${t.codePointAt(0).toString(16)}}`);n+=`[${r[1]?`^`:``}${a}]`,i+=r[0].length-1;break}case`\\`:if(++i===e.length)return t;n+=I(e[i]);break;default:n+=I(a)}}if(r)return t;try{return RegExp(`^${n}$`,`su`)}catch{return t}}function L(e,t){if(!e.trim())return[];let n=he(e.trim());return t.filter(e=>n.test(e))}function R(){return(R=e((()=>{})))()}var z;function B(){return(B=e((()=>{z=[{id:`messages-json`,label:`messages.json`,filename:`messages.json`,blurb:`Nested JSON: structure becomes layers and groups; values are literal text.`,content:`{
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
`}]})))()}function ge(e){return e.replace(/\/+$/,``).split(`/`).pop()||e}function V(e){let t=e.replace(/^\/?project\//,``).replace(/^\/+/,``);return t=t.replace(/\/{2,}/g,`/`)}function _e(e){let t=new Set;for(let n of e){let e=n.split(`/`);for(let n=1;n<e.length;n++)t.add(e.slice(0,n).join(`/`))}return[...t].sort()}function ve(e={}){let{sampleIds:t,seedSamples:n=!0}=e,r=(0,U.useRef)(0),i=()=>++r.current,[a,o]=(0,U.useState)(()=>n?(t?z.filter(e=>t.includes(e.id)):z).map(e=>({path:e.filename,name:ge(e.filename),bytes:W.encode(e.content),origin:`sample`,addedAt:++r.current,changedAt:0})):[]),s=(0,U.useCallback)(e=>a.find(t=>t.path===V(e)),[a]),c=(0,U.useCallback)((e,t,n=`upload`)=>{let r=V(e);return o(e=>{let a=e.findIndex(e=>e.path===r);if(a>=0){let n=e.slice();return n[a]={...n[a],bytes:t,changedAt:i()},n}return[...e,{path:r,name:ge(r),bytes:t,origin:n,addedAt:i(),changedAt:0}]}),r},[]),l=(0,U.useCallback)(e=>{let t=z.find(t=>t.id===e);return t?c(t.filename,W.encode(t.content),`sample`):null},[c]),u=(0,U.useCallback)(async e=>{let t=Array.from(e),n=[];for(let e of t){let t=new Uint8Array(await e.arrayBuffer());n.push(c(e.name,t,`upload`))}return n},[c]),d=(0,U.useCallback)((e,t)=>{c(e,t,`output`)},[c]),f=(0,U.useCallback)(e=>{let t=V(e);o(e=>e.filter(e=>e.path!==t))},[]),p=(0,U.useCallback)(e=>{let t=V(e).replace(/\/+$/,``),n=t+`/`;o(e=>e.filter(e=>e.path!==t&&!e.path.startsWith(n)))},[]),m=(0,U.useCallback)(()=>{o(e=>e.filter(e=>e.origin!==`output`))},[]),h=(0,U.useMemo)(()=>a.map(e=>e.path),[a]),g=(0,U.useMemo)(()=>_e(h),[h]);return(0,U.useMemo)(()=>({files:a,paths:h,folders:g,get:s,addSample:l,addFile:c,upload:u,setOutput:d,remove:f,removeFolder:p,clearOutputs:m}),[a,h,g,s,l,c,u,d,f,p,m])}function H(e,t){if(e.mode===`glob`){let n=new Set(L(e.pattern??``,t.paths));return t.files.filter(e=>n.has(e.path))}let n=new Set(e.paths);return t.files.filter(e=>n.has(e.path))}function ye(e,t){let n=H(e,t);if(e.mode===`glob`){let t=e.pattern?.trim()||`(no pattern)`;return v(`l8T1XGBhRo6`,`{pattern} · {count, plural, one {# match} other {# matches}}`,{pattern:t,count:n.length})}return n.length===0?`No file selected`:n.length===1?n[0].name:v(`eWKF7TAEyGW`,`{count, plural, one {# file} other {# files}}`,{count:n.length})}var U,W;function G(){return(G=e((()=>{d(),U=O(),B(),R(),W=new TextEncoder})))()}function be(e){let t={name:``,path:``,dirs:[],files:[]};for(let n of e){let e=n.path.split(`/`),r=t;for(let t=0;t<e.length-1;t++){let n=e.slice(0,t+1).join(`/`),i=r.dirs.find(e=>e.path===n);i||(i={name:e[t],path:n,dirs:[],files:[]},r.dirs.push(i)),r=i}r.files.push(n)}let n=e=>{e.dirs.sort((e,t)=>e.name.localeCompare(t.name)),e.files.sort((e,t)=>e.name.localeCompare(t.name)),e.dirs.forEach(n)};return n(t),t}function K(e){return e.files.length+e.dirs.reduce((e,t)=>e+K(t),0)}function xe({name:e,title:t,className:n}){let r=e.lastIndexOf(`.`),i=r>0?e.slice(0,r):e,a=r>0?e.slice(r):``;return(0,Y.jsxs)(`span`,{className:x(`truncate font-mono`,n),title:t??e,children:[i,a&&(0,Y.jsx)(`span`,{className:`text-muted-foreground/60`,children:a})]})}function q({library:e,selection:t,onSelectionChange:r,multiple:i=!0,sampleIds:a,onPreview:d,className:f}){let m=(0,J.useRef)(null),[g,ee]=(0,J.useState)(new Set),[b,S]=(0,J.useState)(!1),C=(0,J.useMemo)(()=>be(e.files),[e.files]),w=(0,J.useMemo)(()=>t.mode===`glob`?new Set(L(t.pattern??``,e.paths)):null,[t,e.paths]),T=(0,J.useMemo)(()=>new Set(H(t,e).map(e=>e.path)),[t,e]),E=(0,J.useMemo)(()=>{let t=a??z.map(e=>e.id),n=new Set(e.files.map(e=>e.path));return z.filter(e=>t.includes(e.id)&&!n.has(e.filename))},[a,e.files]),D=t.mode===`glob`;function ae(e){e&&r(e===`glob`?{mode:`glob`,paths:[],pattern:t.pattern??`**/*`}:{mode:i?`multi`:`single`,paths:t.paths})}function O(e){if(D)return;if(t.mode===`single`||!i){r({mode:`single`,paths:[e]});return}let n=new Set(t.paths);n.has(e)?n.delete(e):n.add(e),r({mode:`multi`,paths:[...n]})}function k(e){ee(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})}async function le(t){t.preventDefault(),S(!1),t.dataTransfer.files.length&&await e.upload(t.dataTransfer.files)}function j(t,n){let r=g.has(t.path);return(0,Y.jsxs)(J.Fragment,{children:[(0,Y.jsx)(`div`,{className:`flex items-center gap-2 px-2 py-1.5`,style:{paddingLeft:`${n*1.1+.5}rem`},children:_(`7i4VHRLvQ85`,`{=m0} {=m1} {/=m0} {=m2} {=m3}{dir.name}/{/=m3} {=m5}{countFiles} files{/=m5} {=m7} {=m8} {/=m7}`,{"=m1":r?(0,Y.jsx)(ie,{className:`size-3.5`}):(0,Y.jsx)(p,{className:`size-3.5`}),"=m0":(0,Y.jsx)(`button`,{className:`text-muted-foreground hover:text-foreground`,onClick:()=>k(t.path),"aria-label":r?v(`hATegiHGtOj`,`Expand folder`):v(`8nKQ793QQeJ`,`Collapse folder`),children:r?(0,Y.jsx)(ie,{className:`size-3.5`}):(0,Y.jsx)(p,{className:`size-3.5`})}),"=m2":(0,Y.jsx)(pe,{className:`size-4 text-muted-foreground`,"aria-hidden":!0}),"=m3":(0,Y.jsxs)(`span`,{className:`font-mono text-sm font-semibold`,children:[t.name,`/`]}),"=m5":(0,Y.jsxs)(`span`,{className:`text-xs text-muted-foreground`,children:[K(t),` files`]}),"=m8":(0,Y.jsx)(c,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)}),"=m7":(0,Y.jsx)(`span`,{className:`ml-auto`,children:(0,Y.jsx)(c,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)})})},{"dir.name":t.name,countFiles:K(t)})}),!r&&(0,Y.jsxs)(Y.Fragment,{children:[t.dirs.map(e=>j(e,n+1)),t.files.map(e=>M(e,n+1))]})]},t.path)}function M(t,r){let i=de(t.name),a=w?.has(t.path)??!1,o=T.has(t.path);return(0,Y.jsxs)(`div`,{className:x(`group/file flex cursor-pointer items-center gap-2 px-2 py-1.5 text-sm transition-colors hover:bg-muted`,o&&`bg-primary/10 hover:bg-primary/15`,D&&!a&&`opacity-40`),style:{paddingLeft:`${r*1.1+.5}rem`},onClick:()=>d?d(t):O(t.path),children:[!D&&(0,Y.jsx)(te,{checked:o,onCheckedChange:()=>O(t.path),onClick:e=>e.stopPropagation(),"aria-label":`Select ${t.name}`}),D&&(0,Y.jsx)(`span`,{className:x(`size-2 rounded-full border`,a?`border-success bg-success ring-3 ring-success/25`:`border-muted-foreground/50`),"aria-hidden":!0}),(0,Y.jsx)(A,{filename:t.name,size:15}),(0,Y.jsx)(xe,{name:t.name,title:t.path,className:`min-w-0 flex-1`}),(0,Y.jsxs)(`span`,{className:`flex shrink-0 items-center gap-2 whitespace-nowrap`,children:[(0,Y.jsx)(n,{variant:Se[t.origin],className:`text-[0.6rem] uppercase tracking-wide`,children:t.origin}),(0,Y.jsx)(n,{variant:`outline`,className:x(`border-current/35 text-[0.65rem]`,i.colorClass),children:i.label}),(0,Y.jsx)(`span`,{className:`w-12 text-right text-xs tabular-nums text-muted-foreground`,children:ce(t.bytes.length)}),(0,Y.jsxs)(`span`,{className:`flex items-center gap-0.5 opacity-0 transition-opacity group-hover/file:opacity-100 data-[selected=true]:opacity-100`,"data-selected":o,onClick:e=>e.stopPropagation(),children:[(0,Y.jsx)(l,{variant:`ghost`,size:`icon-xs`,title:v(`5Aw6rFSvsnP`,`Download`),"aria-label":`Download ${t.name}`,onClick:()=>u(t.name,t.bytes),children:(0,Y.jsx)(ue,{})}),(0,Y.jsx)(c,{mode:`icon`,onDelete:()=>e.remove(t.path)})]})]})]},t.path)}let fe=ye(t,e);return(0,Y.jsxs)(`div`,{className:x(`kapi-reference flex min-w-0 flex-col gap-3 overflow-hidden rounded-lg border border-transparent text-foreground transition-colors`,b&&`border-dashed border-primary bg-primary/5`,f),onDragOver:e=>{e.preventDefault(),S(!0)},onDragLeave:()=>S(!1),onDrop:le,children:[(0,Y.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[i&&(0,Y.jsxs)(se,{type:`single`,variant:`outline`,value:D?`glob`:`select`,onValueChange:ae,children:[(0,Y.jsx)(o,{value:`select`,className:`px-3 text-xs`,children:v(`8WSQKgiXYSf`,`Select`)}),(0,Y.jsx)(o,{value:`glob`,className:`gap-1 px-3 text-xs`,children:_(`iWazRG8N4vD`,`{=m0} Glob`,{"=m0":(0,Y.jsx)(P,{className:`size-3.5`})})})]}),D&&(0,Y.jsx)(`div`,{className:`min-w-56 flex-1`,children:(0,Y.jsx)(y,{value:t.pattern??``,onChange:e=>r({mode:`glob`,paths:[],pattern:e}),placeholder:v(`c1CEtr7sqAZ`,`e.g. **/*.json or *.{json,xliff}`)})}),(0,Y.jsx)(`span`,{className:`flex-1`}),(0,Y.jsx)(l,{variant:`outline`,size:`sm`,onClick:()=>m.current?.click(),children:_(`e3ZSBD3EPl0`,`{=m0} Upload`,{"=m0":(0,Y.jsx)(s,{})})}),(0,Y.jsx)(`input`,{ref:m,type:`file`,multiple:!0,hidden:!0,onChange:async t=>{t.target.files?.length&&await e.upload(t.target.files),t.target.value=``}})]}),E.length>0&&(0,Y.jsx)(`div`,{className:`flex flex-wrap items-center gap-2`,children:_(`7GvYHD3IWbW`,`{=m0}Add a sample:{/=m0} {=m1}`,{"=m0":(0,Y.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:`Add a sample:`}),"=m1":E.map(t=>(0,Y.jsxs)(l,{variant:`outline`,size:`xs`,className:`font-mono`,title:t.blurb,onClick:()=>e.addSample(t.id),children:[(0,Y.jsx)(h,{}),(0,Y.jsx)(A,{filename:t.filename,size:13}),t.label]},t.id))})}),(0,Y.jsx)(`div`,{className:`overflow-hidden rounded-lg border bg-card`,children:e.files.length===0?(0,Y.jsx)(oe,{icon:(0,Y.jsx)(pe,{className:`size-6`}),title:v(`iZTwcbqdZqk`,`No files yet`),description:v(`idJ19yIuf8V`,`Add a sample or drop your own file here.`)}):(0,Y.jsx)(re,{className:`max-h-80`,children:(0,Y.jsxs)(`div`,{className:`divide-y divide-border/60`,children:[C.dirs.map(e=>j(e,0)),C.files.map(e=>M(e,0))]})})}),(0,Y.jsx)(ne,{}),(0,Y.jsxs)(`div`,{className:`flex items-baseline gap-2 text-sm`,children:[(0,Y.jsx)(`span`,{className:`font-mono text-foreground/80`,children:fe}),D&&t.pattern&&(0,Y.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:_(`g32ti93Sdcw`,`matching across {library.files.length} files`,{},{"library.files.length":e.files.length})})]})]})}var J,Y,Se;function X(){return(X=e((()=>{d(),J=t(O(),1),w(),b(),le(),fe(),g(),F(),r(),D(),me(),R(),G(),B(),Y=k(),Se={sample:`secondary`,upload:`outline`,output:`outline`},q.__docgenInfo={description:``,methods:[],displayName:`FileExplorer`,props:{library:{required:!0,tsType:{name:`FileLibrary`},description:``},selection:{required:!0,tsType:{name:`FileSelection`},description:``},onSelectionChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(sel: FileSelection) => void`,signature:{arguments:[{type:{name:`FileSelection`},name:`sel`}],return:{name:`void`}}},description:``},multiple:{required:!1,tsType:{name:`boolean`},description:`Allow multi-select + glob selection (default true).`,defaultValue:{value:`true`,computed:!1}},sampleIds:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Samples offered in the "add" shelf (default: all).`},onPreview:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(file: LibFile) => void`,signature:{arguments:[{type:{name:`LibFile`},name:`file`}],return:{name:`void`}}},description:`Preview a file (e.g. open it in the output viewer).`},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}function Ce({library:e,selection:t,onSelectionChange:n,multiple:r=!0,sampleIds:a,label:o=`Files`,onPreview:s,className:c}){let[u,d]=(0,Z.useState)(!1),[h,g]=(0,Z.useState)(t);(0,Z.useEffect)(()=>{u&&g(t)},[u]);function _(){n(h),d(!1)}let y=H(t,e),b=ye(t,e),te=y.length===1&&t.mode!==`glob`;return(0,Q.jsxs)(`div`,{className:x(`kapi-reference flex flex-wrap items-center gap-2 text-foreground`,c),children:[(0,Q.jsx)(`span`,{className:`text-sm text-muted-foreground`,children:o}),(0,Q.jsxs)(E,{open:u,onOpenChange:d,children:[(0,Q.jsx)(ae,{asChild:!0,children:(0,Q.jsxs)(l,{variant:`outline`,size:`sm`,className:`min-w-48 max-w-md justify-start gap-2`,children:[t.mode===`glob`?(0,Q.jsx)(P,{className:`size-4`}):te?(0,Q.jsx)(A,{filename:y[0].name,size:15}):(0,Q.jsx)(M,{className:`size-4`}),(0,Q.jsx)(`span`,{className:`flex-1 truncate text-left font-mono text-[0.8rem]`,children:b}),(0,Q.jsx)(p,{className:`size-3.5 text-muted-foreground`})]})}),(0,Q.jsxs)(f,{showCloseButton:!1,onOpenAutoFocus:e=>e.preventDefault(),className:`kapi-reference w-[min(60rem,95vw)] max-w-none sm:max-w-none`,children:[(0,Q.jsxs)(m,{className:`flex-row items-center justify-between gap-4`,children:[(0,Q.jsx)(S,{children:r?v(`6vdwkGesT4J`,`Choose files`):v(`ftMze2mOwW2`,`Choose a file`)}),(0,Q.jsx)(ee,{asChild:!0,children:(0,Q.jsx)(l,{variant:`ghost`,size:`icon-sm`,"aria-label":v(`dsWGzdiefM7`,`Close`),className:`text-muted-foreground hover:text-foreground`,children:(0,Q.jsx)(i,{})})})]}),(0,Q.jsx)(q,{library:e,selection:h,onSelectionChange:g,multiple:r,sampleIds:a,onPreview:s}),(0,Q.jsxs)(`div`,{className:`flex justify-end gap-2`,children:[(0,Q.jsx)(l,{variant:`outline`,onClick:()=>d(!1),children:v(`hVp3F6mmOo9`,`Cancel`)}),(0,Q.jsx)(l,{onClick:_,children:v(`7nDtHk3P6wf`,`Done`)})]})]})]})]})}var Z,Q;function $(){return($=e((()=>{d(),Z=t(O(),1),w(),j(),F(),a(),D(),me(),G(),X(),Q=k(),Ce.__docgenInfo={description:``,methods:[],displayName:`FileSelectorField`,props:{library:{required:!0,tsType:{name:`FileLibrary`},description:``},selection:{required:!0,tsType:{name:`FileSelection`},description:``},onSelectionChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(sel: FileSelection) => void`,signature:{arguments:[{type:{name:`FileSelection`},name:`sel`}],return:{name:`void`}}},description:``},multiple:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},sampleIds:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:``},label:{required:!1,tsType:{name:`string`},description:`Field label, e.g. "Input file" / "Input files".`,defaultValue:{value:`"Files"`,computed:!1}},onPreview:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(file: LibFile) => void`,signature:{arguments:[{type:{name:`LibFile`},name:`file`}],return:{name:`void`}}},description:``},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{G as a,z as c,X as i,B as l,$ as n,H as o,q as r,ve as s,Ce as t};