import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Bc as n,Hn as r,Jo as i,Mc as a,Ql as o,Sd as s,Wr as c,Xn as l,Zl as u,Zo as d,ao as f,bc as p,co as m,du as h,ef as g,ei as _,fu as v,io as y,jc as b,jo as ee,kc as x,ll as te,lo as S,lu as C,mr as w,nu as T,on as ne,pr as re,pu as E,ro as D,s as O,tu as k,ul as A,uo as j,uu as M,vc as ie,zc as ae}from"./iframe-CVicZIk_.js";import{n as oe,t as se}from"./download-BkOXX_tm.js";import{i as ce,r as N}from"./DocumentViewer-CUdovOdI.js";import{n as le,t as ue}from"./files-DCxZOrw8.js";import{n as de,t as et}from"./folder-open-x6VqJnJj.js";import{t as P}from"./preview-Bevp19TQ.js";var F,I;function L(){return(L=t((()=>{M(),(F={name:`regex`,size:24,node:[[`path`,{d:`M17 3v10`,key:`15fgeh`}],[`path`,{d:`m12.67 5.5 8.66 5`,key:`1gpheq`}],[`path`,{d:`m12.67 10.5 8.66-5`,key:`1dkfa6`}],[`path`,{d:`M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z`,key:`ja5sk1`}]]}).node,I=C(F)})))()}function R(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function tt(e){let t=/(?!)/,n=``,r=0;for(let i=0;i<e.length;i++){let a=e[i];switch(a){case`*`:{let t=i===0||`/{,`.includes(e[i-1]),a=i;for(;e[i+1]===`*`;)i++;let o=e[i+1];t&&i===a+1&&o===`/`?(n+=`(?:[^/]+/)*`,i++):t&&i===a+1&&(!o||r&&`,}`.includes(o))?n.endsWith(`/`)?n=n.slice(0,-1)+`(?:/.*)?`:n+=`.*`:n+=`[^/]*`;break}case`?`:n+=`[^/]`;break;case`{`:r++,n+=`(?:`;break;case`}`:r?(r--,n+=`)`):n+=`\\}`;break;case`,`:n+=r?`|`:`,`;break;case`[`:{let r=/^\[([!^]?)((?:\\.|[^\]\\])+)\]/su.exec(e.slice(i));if(!r)return t;let a=r[2].replace(/\\(.)/gsu,(e,t)=>`\\u{${t.codePointAt(0).toString(16)}}`);n+=`[${r[1]?`^`:``}${a}]`,i+=r[0].length-1;break}case`\\`:if(++i===e.length)return t;n+=R(e[i]);break;default:n+=R(a)}}if(r)return t;try{return RegExp(`^${n}$`,`su`)}catch{return t}}function z(e,t){if(!e.trim())return[];let n=tt(e.trim());return t.filter(e=>n.test(e))}function B(){return(B=t((()=>{})))()}var V;function H(){return(H=t((()=>{V=[{id:`messages-json`,label:`messages.json`,filename:`messages.json`,blurb:`Nested JSON: structure becomes layers and groups; values are literal text.`,content:`{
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
`}]})))()}function nt(e){return e.replace(/\/+$/,``).split(`/`).pop()||e}function U(e){let t=e.replace(/^\/?project\//,``).replace(/^\/+/,``);return t=t.replace(/\/{2,}/g,`/`)}function rt(e){let t=new Set;for(let n of e){let e=n.split(`/`);for(let n=1;n<e.length;n++)t.add(e.slice(0,n).join(`/`))}return[...t].sort()}function it(e={}){let{sampleIds:t,seedSamples:n=!0}=e,r=G.useRef(0),i=()=>++r.current,[a,o]=G.useState(()=>n?(t?V.filter(e=>t.includes(e.id)):V).map(e=>({path:e.filename,name:nt(e.filename),bytes:K.encode(e.content),origin:`sample`,addedAt:++r.current,changedAt:0})):[]),s=G.useCallback(e=>a.find(t=>t.path===U(e)),[a]),c=G.useCallback((e,t,n=`upload`)=>{let r=U(e);return o(e=>{let a=e.findIndex(e=>e.path===r);if(a>=0){let n=e.slice();return n[a]={...n[a],bytes:t,changedAt:i()},n}return[...e,{path:r,name:nt(r),bytes:t,origin:n,addedAt:i(),changedAt:0}]}),r},[]),l=G.useCallback(e=>{let t=V.find(t=>t.id===e);return t?c(t.filename,K.encode(t.content),`sample`):null},[c]),u=G.useCallback(async e=>{let t=Array.from(e),n=[];for(let e of t){let t=new Uint8Array(await e.arrayBuffer());n.push(c(e.name,t,`upload`))}return n},[c]),d=G.useCallback((e,t)=>{c(e,t,`output`)},[c]),f=G.useCallback(e=>{let t=U(e);o(e=>e.filter(e=>e.path!==t))},[]),p=G.useCallback(e=>{let t=U(e).replace(/\/+$/,``),n=t+`/`;o(e=>e.filter(e=>e.path!==t&&!e.path.startsWith(n)))},[]),m=G.useCallback(()=>{o(e=>e.filter(e=>e.origin!==`output`))},[]),h=G.useMemo(()=>a.map(e=>e.path),[a]),g=G.useMemo(()=>rt(h),[h]);return G.useMemo(()=>({files:a,paths:h,folders:g,get:s,addSample:l,addFile:c,upload:u,setOutput:d,remove:f,removeFolder:p,clearOutputs:m}),[a,h,g,s,l,c,u,d,f,p,m])}function W(e,t){if(e.mode===`glob`){let n=new Set(z(e.pattern??``,t.paths));return t.files.filter(e=>n.has(e.path))}let n=new Set(e.paths);return t.files.filter(e=>n.has(e.path))}function at(e,t){let n=W(e,t);if(e.mode===`glob`){let t=e.pattern?.trim()||`(no pattern)`;return h(`l8T1XGBhRo6`,`{pattern} · {count, plural, one {# match} other {# matches}}`,{pattern:t,count:n.length})}return n.length===0?`No file selected`:n.length===1?n[0].name:h(`eWKF7TAEyGW`,`{count, plural, one {# file} other {# files}}`,{count:n.length})}var G,K;function q(){return(q=t((()=>{E(),G=g(),H(),B(),K=new TextEncoder})))()}function ot(e){let t={name:``,path:``,dirs:[],files:[]};for(let n of e){let e=n.path.split(`/`),r=t;for(let t=0;t<e.length-1;t++){let n=e.slice(0,t+1).join(`/`),i=r.dirs.find(e=>e.path===n);i||(i={name:e[t],path:n,dirs:[],files:[]},r.dirs.push(i)),r=i}r.files.push(n)}let n=e=>{e.dirs.sort((e,t)=>e.name.localeCompare(t.name)),e.files.sort((e,t)=>e.name.localeCompare(t.name)),e.dirs.forEach(n)};return n(t),t}function J(e){return e.files.length+e.dirs.reduce((e,t)=>e+J(t),0)}function st({name:e,title:t,className:n}){let r=e.lastIndexOf(`.`),i=r>0?e.slice(0,r):e,a=r>0?e.slice(r):``;return X.jsxs(`span`,{className:x(`truncate font-mono`,n),title:t??e,children:[i,a&&X.jsx(`span`,{className:`text-muted-foreground/60`,children:a})]})}function ct({library:e,selection:t,onSelectionChange:n,multiple:a=!0,sampleIds:o,onPreview:s,className:f}){let m=Y.useRef(null),[g,y]=Y.useState(new Set),[b,S]=Y.useState(!1),C=Y.useMemo(()=>ot(e.files),[e.files]),T=Y.useMemo(()=>t.mode===`glob`?new Set(z(t.pattern??``,e.paths)):null,[t,e.paths]),E=Y.useMemo(()=>new Set(W(t,e).map(e=>e.path)),[t,e]),D=Y.useMemo(()=>{let t=o??V.map(e=>e.id),n=new Set(e.files.map(e=>e.path));return V.filter(e=>t.includes(e.id)&&!n.has(e.filename))},[o,e.files]),O=t.mode===`glob`;function A(e){if(O)return;if(t.mode===`single`||!a){n({mode:`single`,paths:[e]});return}let r=new Set(t.paths);r.has(e)?r.delete(e):r.add(e),n({mode:`multi`,paths:[...r]})}function j(t,n){let i=g.has(t.path);return X.jsxs(Y.Fragment,{children:[X.jsx(`div`,{className:`flex items-center gap-2 px-2 py-1.5`,style:{paddingLeft:`${n*1.1+.5}rem`},children:v(`7i4VHRLvQ85`,`{=m0} {=m1} {/=m0} {=m2} {=m3}{dir.name}/{/=m3} {=m5}{countFiles} files{/=m5} {=m7} {=m8} {/=m7}`,{"=m1":i?X.jsx(u,{className:`size-3.5`}):X.jsx(k,{className:`size-3.5`}),"=m0":X.jsx(`button`,{className:`text-muted-foreground hover:text-foreground`,onClick:()=>function(e){y(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})}(t.path),"aria-label":i?h(`hATegiHGtOj`,`Expand folder`):h(`8nKQ793QQeJ`,`Collapse folder`),children:i?X.jsx(u,{className:`size-3.5`}):X.jsx(k,{className:`size-3.5`})}),"=m2":X.jsx(et,{className:`size-4 text-muted-foreground`,"aria-hidden":!0}),"=m3":X.jsxs(`span`,{className:`font-mono text-sm font-semibold`,children:[t.name,`/`]}),"=m5":X.jsxs(`span`,{className:`text-xs text-muted-foreground`,children:[J(t),` files`]}),"=m8":X.jsx(r,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)}),"=m7":X.jsx(`span`,{className:`ml-auto`,children:X.jsx(r,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)})})},{"dir.name":t.name,countFiles:J(t)})}),!i&&X.jsxs(X.Fragment,{children:[t.dirs.map(e=>j(e,n+1)),t.files.map(e=>M(e,n+1))]})]},t.path)}function M(t,n){let a=ce(t.name),o=T?.has(t.path)??!1,c=E.has(t.path);return X.jsxs(`div`,{className:x(`group/file flex cursor-pointer items-center gap-2 px-2 py-1.5 text-sm transition-colors hover:bg-muted`,c&&`bg-primary/10 hover:bg-primary/15`,O&&!o&&`opacity-40`),style:{paddingLeft:`${n*1.1+.5}rem`},onClick:()=>s?s(t):A(t.path),children:[!O&&X.jsx(ee,{checked:c,onCheckedChange:()=>A(t.path),onClick:e=>e.stopPropagation(),"aria-label":`Select ${t.name}`}),O&&X.jsx(`span`,{className:x(`size-2 rounded-full border`,o?`border-success bg-success ring-3 ring-success/25`:`border-muted-foreground/50`),"aria-hidden":!0}),X.jsx(N,{filename:t.name,size:15}),X.jsx(st,{name:t.name,title:t.path,className:`min-w-0 flex-1`}),X.jsxs(`span`,{className:`flex shrink-0 items-center gap-2 whitespace-nowrap`,children:[X.jsx(d,{variant:lt[t.origin],className:`text-[0.6rem] uppercase tracking-wide`,children:t.origin}),X.jsx(d,{variant:`outline`,className:x(`border-current/35 text-[0.65rem]`,a.colorClass),children:a.label}),X.jsx(`span`,{className:`w-12 text-right text-xs tabular-nums text-muted-foreground`,children:p(t.bytes.length)}),X.jsxs(`span`,{className:`flex items-center gap-0.5 opacity-0 transition-opacity group-hover/file:opacity-100 data-[selected=true]:opacity-100`,"data-selected":c,onClick:e=>e.stopPropagation(),children:[X.jsx(i,{variant:`ghost`,size:`icon-xs`,title:h(`5Aw6rFSvsnP`,`Download`),"aria-label":`Download ${t.name}`,onClick:()=>ie(t.name,t.bytes),children:X.jsx(se,{})}),X.jsx(r,{mode:`icon`,onDelete:()=>e.remove(t.path)})]})]})]},t.path)}let oe=at(t,e);return X.jsxs(`div`,{className:x(`kapi-reference flex min-w-0 flex-col gap-3 overflow-hidden rounded-lg border border-transparent text-foreground transition-colors`,b&&`border-dashed border-primary bg-primary/5`,f),onDragOver:e=>{e.preventDefault(),S(!0)},onDragLeave:()=>S(!1),onDrop:async function(t){t.preventDefault(),S(!1),t.dataTransfer.files.length&&await e.upload(t.dataTransfer.files)},children:[X.jsxs(`div`,{className:`flex flex-wrap items-center gap-2`,children:[a&&X.jsxs(re,{type:`single`,variant:`outline`,value:O?`glob`:`select`,onValueChange:function(e){e&&n(e===`glob`?{mode:`glob`,paths:[],pattern:t.pattern??`**/*`}:{mode:a?`multi`:`single`,paths:t.paths})},children:[X.jsx(w,{value:`select`,className:`px-3 text-xs`,children:h(`8WSQKgiXYSf`,`Select`)}),X.jsx(w,{value:`glob`,className:`gap-1 px-3 text-xs`,children:v(`iWazRG8N4vD`,`{=m0} Glob`,{"=m0":X.jsx(I,{className:`size-3.5`})})})]}),O&&X.jsx(`div`,{className:`min-w-56 flex-1`,children:X.jsx(l,{value:t.pattern??``,onChange:e=>n({mode:`glob`,paths:[],pattern:e}),placeholder:h(`c1CEtr7sqAZ`,`e.g. **/*.json or *.{json,xliff}`)})}),X.jsx(`span`,{className:`flex-1`}),X.jsx(i,{variant:`outline`,size:`sm`,onClick:()=>m.current?.click(),children:v(`e3ZSBD3EPl0`,`{=m0} Upload`,{"=m0":X.jsx(ae,{})})}),X.jsx(`input`,{ref:m,type:`file`,multiple:!0,hidden:!0,onChange:async t=>{t.target.files?.length&&await e.upload(t.target.files),t.target.value=``}})]}),D.length>0&&X.jsx(`div`,{className:`flex flex-wrap items-center gap-2`,children:v(`7GvYHD3IWbW`,`{=m0}Add a sample:{/=m0} {=m1}`,{"=m0":X.jsx(`span`,{className:`text-xs text-muted-foreground`,children:`Add a sample:`}),"=m1":D.map(t=>X.jsxs(i,{variant:`outline`,size:`xs`,className:`font-mono`,title:t.blurb,onClick:()=>e.addSample(t.id),children:[X.jsx(te,{}),X.jsx(N,{filename:t.filename,size:13}),t.label]},t.id))})}),X.jsx(`div`,{className:`overflow-hidden rounded-lg border bg-card`,children:e.files.length===0?X.jsx(ne,{icon:X.jsx(et,{className:`size-6`}),title:h(`iZTwcbqdZqk`,`No files yet`),description:h(`idJ19yIuf8V`,`Add a sample or drop your own file here.`)}):X.jsx(_,{className:`max-h-80`,children:X.jsxs(`div`,{className:`divide-y divide-border/60`,children:[C.dirs.map(e=>j(e,0)),C.files.map(e=>M(e,0))]})})}),X.jsx(c,{}),X.jsxs(`div`,{className:`flex items-baseline gap-2 text-sm`,children:[X.jsx(`span`,{className:`font-mono text-foreground/80`,children:oe}),O&&t.pattern&&X.jsx(`span`,{className:`text-xs text-muted-foreground`,children:v(`g32ti93Sdcw`,`matching across {library.files.length} files`,{},{"library.files.length":e.files.length})})]})]})}var Y,X,lt;function Z(){return(Z=t((()=>{E(),Y=e(g(),1),T(),o(),oe(),de(),A(),L(),n(),O(),P(),B(),q(),H(),X=s(),lt={sample:`secondary`,upload:`outline`,output:`outline`}})))()}function ut({library:e,selection:t,onSelectionChange:n,multiple:r=!0,sampleIds:a,label:o=`Files`,onPreview:s,className:c}){let[l,u]=Q.useState(!1),[d,p]=Q.useState(t);Q.useEffect(()=>{l&&p(t)},[l]);let g=W(t,e),_=at(t,e),v=g.length===1&&t.mode!==`glob`;return $.jsxs(`div`,{className:x(`kapi-reference flex flex-wrap items-center gap-2 text-foreground`,c),children:[$.jsx(`span`,{className:`text-sm text-muted-foreground`,children:o}),$.jsxs(D,{open:l,onOpenChange:u,children:[$.jsx(j,{asChild:!0,children:$.jsxs(i,{variant:`outline`,size:`sm`,className:`min-w-48 max-w-md justify-start gap-2`,children:[t.mode===`glob`?$.jsx(I,{className:`size-4`}):v?$.jsx(N,{filename:g[0].name,size:15}):$.jsx(ue,{className:`size-4`}),$.jsx(`span`,{className:`flex-1 truncate text-left font-mono text-[0.8rem]`,children:_}),$.jsx(k,{className:`size-3.5 text-muted-foreground`})]})}),$.jsxs(f,{showCloseButton:!1,onOpenAutoFocus:e=>e.preventDefault(),className:`kapi-reference w-[min(60rem,95vw)] max-w-none sm:max-w-none`,children:[$.jsxs(m,{className:`flex-row items-center justify-between gap-4`,children:[$.jsx(S,{children:r?h(`6vdwkGesT4J`,`Choose files`):h(`ftMze2mOwW2`,`Choose a file`)}),$.jsx(y,{asChild:!0,children:$.jsx(i,{variant:`ghost`,size:`icon-sm`,"aria-label":h(`dsWGzdiefM7`,`Close`),className:`text-muted-foreground hover:text-foreground`,children:$.jsx(b,{})})})]}),$.jsx(ct,{library:e,selection:d,onSelectionChange:p,multiple:r,sampleIds:a,onPreview:s}),$.jsxs(`div`,{className:`flex justify-end gap-2`,children:[$.jsx(i,{variant:`outline`,onClick:()=>u(!1),children:h(`hVp3F6mmOo9`,`Cancel`)}),$.jsx(i,{onClick:function(){n(d),u(!1)},children:h(`7nDtHk3P6wf`,`Done`)})]})]})]})]})}var Q,$;function dt(){return(dt=t((()=>{E(),Q=e(g(),1),T(),le(),L(),a(),O(),P(),q(),Z(),$=s()})))()}export{q as a,Z as i,dt as n,W as o,ct as r,it as s,ut as t};