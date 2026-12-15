import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{$o as n,Bc as r,Mc as i,Sr as a,Xn as o,Zo as s,_c as c,ao as l,co as u,du as d,fu as f,hc as p,hu as m,io as h,ir as g,iu as _,jc as v,jo as ee,kc as y,ll as te,lo as b,mu as x,nu as S,pu as C,qr as ne,ri as re,ro as ie,ru as w,s as T,tu as ae,ul as E,uo as oe,vn as se,xr as ce,zc as le}from"./iframe-ByZk6BUp.js";import{t as D}from"./react-DhWBMtWe.js";import{t as O}from"./jsx-runtime-IuMkZvhw.js";import{n as k,t as ue}from"./download-BwqS3I64.js";import{a as A,o as de}from"./FilePreview-DN9jk-Fa.js";import{n as j,t as M}from"./files-DxfJSSSj.js";import{n as N,t as P}from"./folder-open-BecFMnU0.js";import{t as F}from"./preview-DXbAZ8sD.js";var I,L;function R(){return(R=e((()=>{f(),I={name:`regex`,size:24,node:[[`path`,{d:`M17 3v10`,key:`15fgeh`}],[`path`,{d:`m12.67 5.5 8.66 5`,key:`1gpheq`}],[`path`,{d:`m12.67 10.5 8.66-5`,key:`1dkfa6`}],[`path`,{d:`M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z`,key:`ja5sk1`}]]},I.node,L=d(I)})))()}function fe(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function pe(e){let t=/(?!)/,n=``,r=0;for(let i=0;i<e.length;i++){let a=e[i];switch(a){case`*`:{let t=i===0||`/{,`.includes(e[i-1]),a=i;for(;e[i+1]===`*`;)i++;let o=e[i+1];t&&i===a+1&&o===`/`?(n+=`(?:[^/]+/)*`,i++):t&&i===a+1&&(!o||r&&`,}`.includes(o))?n.endsWith(`/`)?n=n.slice(0,-1)+`(?:/.*)?`:n+=`.*`:n+=`[^/]*`;break}case`?`:n+=`[^/]`;break;case`{`:r++,n+=`(?:`;break;case`}`:r?(r--,n+=`)`):n+=`\\}`;break;case`,`:n+=r?`|`:`,`;break;case`[`:{let r=/^\[([!^]?)((?:\\.|[^\]\\])+)\]/su.exec(e.slice(i));if(!r)return t;let a=r[2].replace(/\\(.)/gsu,(e,t)=>`\\u{${t.codePointAt(0).toString(16)}}`);n+=`[${r[1]?`^`:``}${a}]`,i+=r[0].length-1;break}case`\\`:if(++i===e.length)return t;n+=fe(e[i]);break;default:n+=fe(a)}}if(r)return t;try{return RegExp(`^${n}$`,`su`)}catch{return t}}function me(e,t){if(!e.trim())return[];let n=pe(e.trim());return t.filter(e=>n.test(e))}function z(){return(z=e((()=>{})))()}var B;function V(){return(V=e((()=>{B=[{id:`messages-json`,label:`messages.json`,filename:`messages.json`,blurb:`Nested JSON: structure becomes layers and groups; values are literal text.`,content:`{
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
`}]})))()}function he(e){return e.replace(/\/+$/,``).split(`/`).pop()||e}function H(e){let t=e.replace(/^\/?project\//,``).replace(/^\/+/,``);return t=t.replace(/\/{2,}/g,`/`)}function ge(e){let t=new Set;for(let n of e){let e=n.split(`/`);for(let n=1;n<e.length;n++)t.add(e.slice(0,n).join(`/`))}return[...t].sort()}function _e(e={}){let{sampleIds:t,seedSamples:n=!0}=e,r=(0,W.useRef)(0),i=()=>++r.current,[a,o]=(0,W.useState)(()=>n?(t?B.filter(e=>t.includes(e.id)):B).map(e=>({path:e.filename,name:he(e.filename),bytes:G.encode(e.content),origin:`sample`,addedAt:++r.current,changedAt:0})):[]),s=(0,W.useCallback)(e=>a.find(t=>t.path===H(e)),[a]),c=(0,W.useCallback)((e,t,n=`upload`)=>{let r=H(e);return o(e=>{let a=e.findIndex(e=>e.path===r);if(a>=0){let n=e.slice();return n[a]={...n[a],bytes:t,changedAt:i()},n}return[...e,{path:r,name:he(r),bytes:t,origin:n,addedAt:i(),changedAt:0}]}),r},[]),l=(0,W.useCallback)(e=>{let t=B.find(t=>t.id===e);return t?c(t.filename,G.encode(t.content),`sample`):null},[c]),u=(0,W.useCallback)(async e=>{let t=Array.from(e),n=[];for(let e of t){let t=new Uint8Array(await e.arrayBuffer());n.push(c(e.name,t,`upload`))}return n},[c]),d=(0,W.useCallback)((e,t)=>{c(e,t,`output`)},[c]),f=(0,W.useCallback)(e=>{let t=H(e);o(e=>e.filter(e=>e.path!==t))},[]),p=(0,W.useCallback)(e=>{let t=H(e).replace(/\/+$/,``),n=t+`/`;o(e=>e.filter(e=>e.path!==t&&!e.path.startsWith(n)))},[]),m=(0,W.useCallback)(()=>{o(e=>e.filter(e=>e.origin!==`output`))},[]),h=(0,W.useMemo)(()=>a.map(e=>e.path),[a]),g=(0,W.useMemo)(()=>ge(h),[h]);return(0,W.useMemo)(()=>({files:a,paths:h,folders:g,get:s,addSample:l,addFile:c,upload:u,setOutput:d,remove:f,removeFolder:p,clearOutputs:m}),[a,h,g,s,l,c,u,d,f,p,m])}function U(e,t){if(e.mode===`glob`){let n=new Set(me(e.pattern??``,t.paths));return t.files.filter(e=>n.has(e.path))}let n=new Set(e.paths);return t.files.filter(e=>n.has(e.path))}function ve(e,t){let n=U(e,t);if(e.mode===`glob`){let t=e.pattern?.trim()||`(no pattern)`;return C(`l8T1XGBhRo6`,`{pattern} · {count, plural, one {# match} other {# matches}}`,{pattern:t,count:n.length})}return n.length===0?`No file selected`:n.length===1?n[0].name:C(`eWKF7TAEyGW`,`{count, plural, one {# file} other {# files}}`,{count:n.length})}var W,G;function K(){return(K=e((()=>{m(),W=D(),V(),z(),G=new TextEncoder})))()}function ye(e){let t={name:``,path:``,dirs:[],files:[]};for(let n of e){let e=n.path.split(`/`),r=t;for(let t=0;t<e.length-1;t++){let n=e.slice(0,t+1).join(`/`),i=r.dirs.find(e=>e.path===n);i||(i={name:e[t],path:n,dirs:[],files:[]},r.dirs.push(i)),r=i}r.files.push(n)}let n=e=>{e.dirs.sort((e,t)=>e.name.localeCompare(t.name)),e.files.sort((e,t)=>e.name.localeCompare(t.name)),e.dirs.forEach(n)};return n(t),t}function q(e){return e.files.length+e.dirs.reduce((e,t)=>e+q(t),0)}function be({name:e,title:t,className:n}){let r=e.lastIndexOf(`.`),i=r>0?e.slice(0,r):e,a=r>0?e.slice(r):``;return(0,X.jsxs)(`span`,{className:y(`truncate font-mono`,n),title:t??e,children:[i,a&&(0,X.jsx)(`span`,{className:`text-muted-foreground/60`,children:a})]})}function J({library:e,selection:t,onSelectionChange:r,multiple:i=!0,sampleIds:l,onPreview:u,className:d}){let f=(0,Y.useRef)(null),[m,h]=(0,Y.useState)(new Set),[_,v]=(0,Y.useState)(!1),b=(0,Y.useMemo)(()=>ye(e.files),[e.files]),S=(0,Y.useMemo)(()=>t.mode===`glob`?new Set(me(t.pattern??``,e.paths)):null,[t,e.paths]),ie=(0,Y.useMemo)(()=>new Set(U(t,e).map(e=>e.path)),[t,e]),T=(0,Y.useMemo)(()=>{let t=l??B.map(e=>e.id),n=new Set(e.files.map(e=>e.path));return B.filter(e=>t.includes(e.id)&&!n.has(e.filename))},[l,e.files]),E=t.mode===`glob`;function oe(e){e&&r(e===`glob`?{mode:`glob`,paths:[],pattern:t.pattern??`**/*`}:{mode:i?`multi`:`single`,paths:t.paths})}function D(e){if(E)return;if(t.mode===`single`||!i){r({mode:`single`,paths:[e]});return}let n=new Set(t.paths);n.has(e)?n.delete(e):n.add(e),r({mode:`multi`,paths:[...n]})}function O(e){h(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})}async function k(t){t.preventDefault(),v(!1),t.dataTransfer.files.length&&await e.upload(t.dataTransfer.files)}function j(t,n){let r=m.has(t.path);return(0,X.jsxs)(Y.Fragment,{children:[(0,X.jsx)(`div`,{className:`flex items-center gap-2 px-2 py-1.5`,style:{paddingLeft:`${n*1.1+.5}rem`},children:x(`7i4VHRLvQ85`,`{=m0} {=m1} {/=m0} {=m2} {=m3}{dir.name}/{/=m3} {=m5}{countFiles} files{/=m5} {=m7} {=m8} {/=m7}`,{"=m1":r?(0,X.jsx)(ae,{className:`size-3.5`}):(0,X.jsx)(w,{className:`size-3.5`}),"=m0":(0,X.jsx)(`button`,{className:`text-muted-foreground hover:text-foreground`,onClick:()=>O(t.path),"aria-label":r?C(`hATegiHGtOj`,`Expand folder`):C(`8nKQ793QQeJ`,`Collapse folder`),children:r?(0,X.jsx)(ae,{className:`size-3.5`}):(0,X.jsx)(w,{className:`size-3.5`})}),"=m2":(0,X.jsx)(P,{className:`size-4 text-muted-foreground`,"aria-hidden":!0}),"=m3":(0,X.jsxs)(`span`,{className:`font-mono text-sm font-semibold`,children:[t.name,`/`]}),"=m5":(0,X.jsxs)(`span`,{className:`text-xs text-muted-foreground`,children:[q(t),` files`]}),"=m8":(0,X.jsx)(o,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)}),"=m7":(0,X.jsx)(`span`,{className:`ml-auto`,children:(0,X.jsx)(o,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)})})},{"dir.name":t.name,countFiles:q(t)})}),!r&&(0,X.jsxs)(X.Fragment,{children:[t.dirs.map(e=>j(e,n+1)),t.files.map(e=>M(e,n+1))]})]},t.path)}function M(t,r){let i=de(t.name),a=S?.has(t.path)??!1,l=ie.has(t.path);return(0,X.jsxs)(`div`,{className:y(`group/file flex cursor-pointer items-center gap-2 px-2 py-1.5 text-sm transition-colors hover:bg-muted`,l&&`bg-primary/10 hover:bg-primary/15`,E&&!a&&`opacity-40`),style:{paddingLeft:`${r*1.1+.5}rem`},onClick:()=>u?u(t):D(t.path),children:[!E&&(0,X.jsx)(ee,{checked:l,onCheckedChange:()=>D(t.path),onClick:e=>e.stopPropagation(),"aria-label":`Select ${t.name}`}),E&&(0,X.jsx)(`span`,{className:y(`size-2 rounded-full border`,a?`border-success bg-success ring-3 ring-success/25`:`border-muted-foreground/50`),"aria-hidden":!0}),(0,X.jsx)(A,{filename:t.name,size:15}),(0,X.jsx)(be,{name:t.name,title:t.path,className:`min-w-0 flex-1`}),(0,X.jsxs)(`span`,{className:`flex shrink-0 items-center gap-2 whitespace-nowrap`,children:[(0,X.jsx)(n,{variant:xe[t.origin],className:`text-[0.6rem] uppercase tracking-wide`,children:t.origin}),(0,X.jsx)(n,{variant:`outline`,className:y(`border-current/35 text-[0.65rem]`,i.colorClass),children:i.label}),(0,X.jsx)(`span`,{className:`w-12 text-right text-xs tabular-nums text-muted-foreground`,children:c(t.bytes.length)}),(0,X.jsxs)(`span`,{className:`flex items-center gap-0.5 opacity-0 transition-opacity group-hover/file:opacity-100 data-[selected=true]:opacity-100`,"data-selected":l,onClick:e=>e.stopPropagation(),children:[(0,X.jsx)(s,{variant:`ghost`,size:`icon-xs`,title:C(`5Aw6rFSvsnP`,`Download`),"aria-label":`Download ${t.name}`,onClick:()=>p(t.name,t.bytes),children:(0,X.jsx)(ue,{})}),(0,X.jsx)(o,{mode:`icon`,onDelete:()=>e.remove(t.path)})]})]})]},t.path)}let N=ve(t,e);return(0,X.jsxs)(`div`,{className:y(`kapi-reference flex min-w-0 flex-col gap-3 overflow-hidden rounded-lg border border-transparent text-foreground transition-colors`,_&&`border-dashed border-primary bg-primary/5`,d),onDragOver:e=>{e.preventDefault(),v(!0)},onDragLeave:()=>v(!1),onDrop:k,children:[(0,X.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[i&&(0,X.jsxs)(ce,{type:`single`,variant:`outline`,value:E?`glob`:`select`,onValueChange:oe,children:[(0,X.jsx)(a,{value:`select`,className:`px-3 text-xs`,children:C(`8WSQKgiXYSf`,`Select`)}),(0,X.jsx)(a,{value:`glob`,className:`gap-1 px-3 text-xs`,children:x(`iWazRG8N4vD`,`{=m0} Glob`,{"=m0":(0,X.jsx)(L,{className:`size-3.5`})})})]}),E&&(0,X.jsx)(`div`,{className:`min-w-56 flex-1`,children:(0,X.jsx)(g,{value:t.pattern??``,onChange:e=>r({mode:`glob`,paths:[],pattern:e}),placeholder:C(`c1CEtr7sqAZ`,`e.g. **/*.json or *.{json,xliff}`)})}),(0,X.jsx)(`span`,{className:`flex-1`}),(0,X.jsx)(s,{variant:`outline`,size:`sm`,onClick:()=>f.current?.click(),children:x(`e3ZSBD3EPl0`,`{=m0} Upload`,{"=m0":(0,X.jsx)(le,{})})}),(0,X.jsx)(`input`,{ref:f,type:`file`,multiple:!0,hidden:!0,onChange:async t=>{t.target.files?.length&&await e.upload(t.target.files),t.target.value=``}})]}),T.length>0&&(0,X.jsx)(`div`,{className:`flex flex-wrap items-center gap-2`,children:x(`7GvYHD3IWbW`,`{=m0}Add a sample:{/=m0} {=m1}`,{"=m0":(0,X.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:`Add a sample:`}),"=m1":T.map(t=>(0,X.jsxs)(s,{variant:`outline`,size:`xs`,className:`font-mono`,title:t.blurb,onClick:()=>e.addSample(t.id),children:[(0,X.jsx)(te,{}),(0,X.jsx)(A,{filename:t.filename,size:13}),t.label]},t.id))})}),(0,X.jsx)(`div`,{className:`overflow-hidden rounded-lg border bg-card`,children:e.files.length===0?(0,X.jsx)(se,{icon:(0,X.jsx)(P,{className:`size-6`}),title:C(`iZTwcbqdZqk`,`No files yet`),description:C(`idJ19yIuf8V`,`Add a sample or drop your own file here.`)}):(0,X.jsx)(re,{className:`max-h-80`,children:(0,X.jsxs)(`div`,{className:`divide-y divide-border/60`,children:[b.dirs.map(e=>j(e,0)),b.files.map(e=>M(e,0))]})})}),(0,X.jsx)(ne,{}),(0,X.jsxs)(`div`,{className:`flex items-baseline gap-2 text-sm`,children:[(0,X.jsx)(`span`,{className:`font-mono text-foreground/80`,children:N}),E&&t.pattern&&(0,X.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:x(`g32ti93Sdcw`,`matching across {library.files.length} files`,{},{"library.files.length":e.files.length})})]})]})}var Y,X,xe;function Z(){return(Z=e((()=>{m(),Y=t(D(),1),_(),S(),k(),N(),E(),R(),r(),T(),F(),z(),K(),V(),X=O(),xe={sample:`secondary`,upload:`outline`,output:`outline`},J.__docgenInfo={description:``,methods:[],displayName:`FileExplorer`,props:{library:{required:!0,tsType:{name:`FileLibrary`},description:``},selection:{required:!0,tsType:{name:`FileSelection`},description:``},onSelectionChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(sel: FileSelection) => void`,signature:{arguments:[{type:{name:`FileSelection`},name:`sel`}],return:{name:`void`}}},description:``},multiple:{required:!1,tsType:{name:`boolean`},description:`Allow multi-select + glob selection (default true).`,defaultValue:{value:`true`,computed:!1}},sampleIds:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Samples offered in the "add" shelf (default: all).`},onPreview:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(file: LibFile) => void`,signature:{arguments:[{type:{name:`LibFile`},name:`file`}],return:{name:`void`}}},description:`Preview a file (e.g. open it in the output viewer).`},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}function Se({library:e,selection:t,onSelectionChange:n,multiple:r=!0,sampleIds:i,label:a=`Files`,onPreview:o,className:c}){let[d,f]=(0,Q.useState)(!1),[p,m]=(0,Q.useState)(t);(0,Q.useEffect)(()=>{d&&m(t)},[d]);function g(){n(p),f(!1)}let _=U(t,e),ee=ve(t,e),te=_.length===1&&t.mode!==`glob`;return(0,$.jsxs)(`div`,{className:y(`kapi-reference flex flex-wrap items-center gap-2 text-foreground`,c),children:[(0,$.jsx)(`span`,{className:`text-sm text-muted-foreground`,children:a}),(0,$.jsxs)(ie,{open:d,onOpenChange:f,children:[(0,$.jsx)(oe,{asChild:!0,children:(0,$.jsxs)(s,{variant:`outline`,size:`sm`,className:`min-w-48 max-w-md justify-start gap-2`,children:[t.mode===`glob`?(0,$.jsx)(L,{className:`size-4`}):te?(0,$.jsx)(A,{filename:_[0].name,size:15}):(0,$.jsx)(M,{className:`size-4`}),(0,$.jsx)(`span`,{className:`flex-1 truncate text-left font-mono text-[0.8rem]`,children:ee}),(0,$.jsx)(w,{className:`size-3.5 text-muted-foreground`})]})}),(0,$.jsxs)(l,{showCloseButton:!1,onOpenAutoFocus:e=>e.preventDefault(),className:`kapi-reference w-[min(60rem,95vw)] max-w-none sm:max-w-none`,children:[(0,$.jsxs)(u,{className:`flex-row items-center justify-between gap-4`,children:[(0,$.jsx)(b,{children:r?C(`6vdwkGesT4J`,`Choose files`):C(`ftMze2mOwW2`,`Choose a file`)}),(0,$.jsx)(h,{asChild:!0,children:(0,$.jsx)(s,{variant:`ghost`,size:`icon-sm`,"aria-label":C(`dsWGzdiefM7`,`Close`),className:`text-muted-foreground hover:text-foreground`,children:(0,$.jsx)(v,{})})})]}),(0,$.jsx)(J,{library:e,selection:p,onSelectionChange:m,multiple:r,sampleIds:i,onPreview:o}),(0,$.jsxs)(`div`,{className:`flex justify-end gap-2`,children:[(0,$.jsx)(s,{variant:`outline`,onClick:()=>f(!1),children:C(`hVp3F6mmOo9`,`Cancel`)}),(0,$.jsx)(s,{onClick:g,children:C(`7nDtHk3P6wf`,`Done`)})]})]})]})]})}var Q,$;function Ce(){return(Ce=e((()=>{m(),Q=t(D(),1),_(),j(),R(),i(),T(),F(),K(),Z(),$=O(),Se.__docgenInfo={description:``,methods:[],displayName:`FileSelectorField`,props:{library:{required:!0,tsType:{name:`FileLibrary`},description:``},selection:{required:!0,tsType:{name:`FileSelection`},description:``},onSelectionChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(sel: FileSelection) => void`,signature:{arguments:[{type:{name:`FileSelection`},name:`sel`}],return:{name:`void`}}},description:``},multiple:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`true`,computed:!1}},sampleIds:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:``},label:{required:!1,tsType:{name:`string`},description:`Field label, e.g. "Input file" / "Input files".`,defaultValue:{value:`"Files"`,computed:!1}},onPreview:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(file: LibFile) => void`,signature:{arguments:[{type:{name:`LibFile`},name:`file`}],return:{name:`void`}}},description:``},className:{required:!1,tsType:{name:`string`},description:``}}}})))()}export{K as a,B as c,Z as i,V as l,Ce as n,U as o,J as r,_e as s,Se as t};