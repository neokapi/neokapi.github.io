import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Au as n,Co as r,Dl as i,Dr as a,Du as o,El as s,Er as c,Eu as l,Fc as u,Go as d,Jc as f,Kc as p,Lc as m,Ou as h,So as g,Yc as _,Yn as v,_f as y,_o as b,cs as x,ds as S,hu as C,ku as w,lr as ee,mu as te,nl as ne,pi as re,ri as ie,rl as ae,s as T,tr as E,vo as D,vu as O,wo as k,yo as A,yu as j,zd as M}from"./iframe-D16PtjR0.js";import{n as N,t as oe}from"./download-H7CRRstS.js";import{i as se,r as P}from"./DocumentViewer-D0JD6jh9.js";import{n as ce,t as le}from"./files-BXMnrdsU.js";import{n as ue,t as de}from"./folder-open-CvJWjI7m.js";import{t as et}from"./preview-CsIpE69_.js";var tt,F;function I(){return(I=t((()=>{o(),(tt={name:`regex`,size:24,node:[[`path`,{d:`M17 3v10`,key:`15fgeh`}],[`path`,{d:`m12.67 5.5 8.66 5`,key:`1gpheq`}],[`path`,{d:`m12.67 10.5 8.66-5`,key:`1dkfa6`}],[`path`,{d:`M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z`,key:`ja5sk1`}]]}).node,F=l(tt)})))()}function L(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function nt(e){let t=/(?!)/,n=``,r=0;for(let i=0;i<e.length;i++){let a=e[i];switch(a){case`*`:{let t=i===0||`/{,`.includes(e[i-1]),a=i;for(;e[i+1]===`*`;)i++;let o=e[i+1];t&&i===a+1&&o===`/`?(n+=`(?:[^/]+/)*`,i++):t&&i===a+1&&(!o||r&&`,}`.includes(o))?n.endsWith(`/`)?n=n.slice(0,-1)+`(?:/.*)?`:n+=`.*`:n+=`[^/]*`;break}case`?`:n+=`[^/]`;break;case`{`:r++,n+=`(?:`;break;case`}`:r?(r--,n+=`)`):n+=`\\}`;break;case`,`:n+=r?`|`:`,`;break;case`[`:{let r=/^\[([!^]?)((?:\\.|[^\]\\])+)\]/su.exec(e.slice(i));if(!r)return t;let a=r[2].replace(/\\(.)/gsu,(e,t)=>`\\u{${t.codePointAt(0).toString(16)}}`);n+=`[${r[1]?`^`:``}${a}]`,i+=r[0].length-1;break}case`\\`:if(++i===e.length)return t;n+=L(e[i]);break;default:n+=L(a)}}if(r)return t;try{return RegExp(`^${n}$`,`su`)}catch{return t}}function R(e,t){if(!e.trim())return[];let n=nt(e.trim());return t.filter(e=>n.test(e))}function z(){return(z=t((()=>{})))()}var B;function V(){return(V=t((()=>{B=[{id:`messages-json`,label:`messages.json`,filename:`messages.json`,blurb:`Nested JSON: structure becomes layers and groups; values are literal text.`,content:`{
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
`},{id:`support-reply`,label:`support-reply.json`,filename:`support-reply.json`,blurb:`A support reply with a brand name (Acme Corp) and a person name (Jane Doe), both good targets for redaction, plus US spelling (color) that a search-replace normaliser can settle to British English before translation.`,content:`{
  "subject": "Your Acme Corp order",
  "body": "Hi, we love the color of your order. Jane Doe will follow up tomorrow.",
  "footer": "Thanks for choosing Acme Corp"
}
`},{id:`greeting-xcstrings`,label:`Localizable.xcstrings`,filename:`Localizable.xcstrings`,blurb:`An Apple string catalog: one file contains every language of a string. Each French entry becomes a Block with the English source and its French edition, so the content model shows the pair directly.`,content:`{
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
`}]})))()}function H(e){return e.replace(/\/+$/,``).split(`/`).pop()||e}function U(e){let t=e.replace(/^\/?project\//,``).replace(/^\/+/,``);return t=t.replace(/\/{2,}/g,`/`)}function rt(e){let t=new Set;for(let n of e){let e=n.split(`/`);for(let n=1;n<e.length;n++)t.add(e.slice(0,n).join(`/`))}return[...t].sort()}function it(e={}){let{sampleIds:t,seedSamples:n=!0}=e,r=G.useRef(0),i=()=>++r.current,[a,o]=G.useState(()=>n?(t?B.filter(e=>t.includes(e.id)):B).map(e=>({path:e.filename,name:H(e.filename),bytes:K.encode(e.content),origin:`sample`,addedAt:++r.current,changedAt:0})):[]),s=G.useCallback(e=>a.find(t=>t.path===U(e)),[a]),c=G.useCallback((e,t,n=`upload`)=>{let r=U(e);return o(e=>{let a=e.findIndex(e=>e.path===r);if(a>=0){let n=e.slice();return n[a]={...n[a],bytes:t,changedAt:i()},n}return[...e,{path:r,name:H(r),bytes:t,origin:n,addedAt:i(),changedAt:0}]}),r},[]),l=G.useCallback(e=>{let t=B.find(t=>t.id===e);return t?c(t.filename,K.encode(t.content),`sample`):null},[c]),u=G.useCallback(async e=>{let t=Array.from(e),n=[];for(let e of t){let t=new Uint8Array(await e.arrayBuffer());n.push(c(e.name,t,`upload`))}return n},[c]),d=G.useCallback((e,t)=>{c(e,t,`output`)},[c]),f=G.useCallback(e=>{let t=U(e);o(e=>e.filter(e=>e.path!==t))},[]),p=G.useCallback(e=>{let t=U(e).replace(/\/+$/,``),n=t+`/`;o(e=>e.filter(e=>e.path!==t&&!e.path.startsWith(n)))},[]),m=G.useCallback(()=>{o(e=>e.filter(e=>e.origin!==`output`))},[]),h=G.useMemo(()=>a.map(e=>e.path),[a]),g=G.useMemo(()=>rt(h),[h]);return G.useMemo(()=>({files:a,paths:h,folders:g,get:s,addSample:l,addFile:c,upload:u,setOutput:d,remove:f,removeFolder:p,clearOutputs:m}),[a,h,g,s,l,c,u,d,f,p,m])}function W(e,t){if(e.mode===`glob`){let n=new Set(R(e.pattern??``,t.paths));return t.files.filter(e=>n.has(e.path))}let n=new Set(e.paths);return t.files.filter(e=>n.has(e.path))}function at(e,t){let n=W(e,t);if(e.mode===`glob`){let t=e.pattern?.trim()||`(no pattern)`;return h(`l8T1XGBhRo6`,`{pattern} · {count, plural, one {# match} other {# matches}}`,{pattern:t,count:n.length})}return n.length===0?`No file selected`:n.length===1?n[0].name:h(`eWKF7TAEyGW`,`{count, plural, one {# file} other {# files}}`,{count:n.length})}var G,K;function q(){return(q=t((()=>{n(),G=y(),V(),z(),K=new TextEncoder})))()}function ot(e){let t={name:``,path:``,dirs:[],files:[]};for(let n of e){let e=n.path.split(`/`),r=t;for(let t=0;t<e.length-1;t++){let n=e.slice(0,t+1).join(`/`),i=r.dirs.find(e=>e.path===n);i||(i={name:e[t],path:n,dirs:[],files:[]},r.dirs.push(i)),r=i}r.files.push(n)}let n=e=>{e.dirs.sort((e,t)=>e.name.localeCompare(t.name)),e.files.sort((e,t)=>e.name.localeCompare(t.name)),e.dirs.forEach(n)};return n(t),t}function J(e){return e.files.length+e.dirs.reduce((e,t)=>e+J(t),0)}function st({name:e,title:t,className:n}){let r=e.lastIndexOf(`.`),i=r>0?e.slice(0,r):e,a=r>0?e.slice(r):``;return X.jsxs(`span`,{className:p(`truncate font-mono`,n),title:t??e,children:[i,a&&X.jsx(`span`,{className:`text-muted-foreground/60`,children:a})]})}function ct({library:e,selection:t,onSelectionChange:n,multiple:r=!0,sampleIds:i,onPreview:o,className:l}){let f=Y.useRef(null),[g,_]=Y.useState(new Set),[y,b]=Y.useState(!1),C=Y.useMemo(()=>ot(e.files),[e.files]),ae=Y.useMemo(()=>t.mode===`glob`?new Set(R(t.pattern??``,e.paths)):null,[t,e.paths]),T=Y.useMemo(()=>new Set(W(t,e).map(e=>e.path)),[t,e]),D=Y.useMemo(()=>{let t=i??B.map(e=>e.id),n=new Set(e.files.map(e=>e.path));return B.filter(e=>t.includes(e.id)&&!n.has(e.filename))},[i,e.files]),k=t.mode===`glob`;function A(e){if(k)return;if(t.mode===`single`||!r){n({mode:`single`,paths:[e]});return}let i=new Set(t.paths);i.has(e)?i.delete(e):i.add(e),n({mode:`multi`,paths:[...i]})}function j(t,n){let r=g.has(t.path);return X.jsxs(Y.Fragment,{children:[X.jsx(`div`,{className:`flex items-center gap-2 px-2 py-1.5`,style:{paddingLeft:`${n*1.1+.5}rem`},children:w(`7i4VHRLvQ85`,`{=m0} {=m1} {/=m0} {=m2} {=m3}{dir.name}/{/=m3} {=m5}{countFiles} files{/=m5} {=m7} {=m8} {/=m7}`,{"=m1":r?X.jsx(te,{className:`size-3.5`}):X.jsx(O,{className:`size-3.5`}),"=m0":X.jsx(`button`,{className:`text-muted-foreground hover:text-foreground`,onClick:()=>function(e){_(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})}(t.path),"aria-label":r?h(`hATegiHGtOj`,`Expand folder`):h(`8nKQ793QQeJ`,`Collapse folder`),children:r?X.jsx(te,{className:`size-3.5`}):X.jsx(O,{className:`size-3.5`})}),"=m2":X.jsx(de,{className:`size-4 text-muted-foreground`,"aria-hidden":!0}),"=m3":X.jsxs(`span`,{className:`font-mono text-sm font-semibold`,children:[t.name,`/`]}),"=m5":X.jsxs(`span`,{className:`text-xs text-muted-foreground`,children:[J(t),` files`]}),"=m8":X.jsx(E,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)}),"=m7":X.jsx(`span`,{className:`ml-auto`,children:X.jsx(E,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)})})},{"dir.name":t.name,countFiles:J(t)})}),!r&&X.jsxs(X.Fragment,{children:[t.dirs.map(e=>j(e,n+1)),t.files.map(e=>M(e,n+1))]})]},t.path)}function M(t,n){let r=se(t.name),i=ae?.has(t.path)??!1,a=T.has(t.path);return X.jsxs(`div`,{className:p(`group/file flex cursor-pointer items-center gap-2 px-2 py-1.5 text-sm transition-colors hover:bg-muted`,a&&`bg-primary/10 hover:bg-primary/15`,k&&!i&&`opacity-40`),style:{paddingLeft:`${n*1.1+.5}rem`},onClick:()=>o?o(t):A(t.path),children:[!k&&X.jsx(d,{checked:a,onCheckedChange:()=>A(t.path),onClick:e=>e.stopPropagation(),"aria-label":`Select ${t.name}`}),k&&X.jsx(`span`,{className:p(`size-2 rounded-full border`,i?`border-success bg-success ring-3 ring-success/25`:`border-muted-foreground/50`),"aria-hidden":!0}),X.jsx(P,{filename:t.name,size:15}),X.jsx(st,{name:t.name,title:t.path,className:`min-w-0 flex-1`}),X.jsxs(`span`,{className:`flex shrink-0 items-center gap-2 whitespace-nowrap`,children:[X.jsx(S,{variant:lt[t.origin],className:`text-[0.6rem] uppercase tracking-wide`,children:t.origin}),X.jsx(S,{variant:`outline`,className:p(`border-current/35 text-[0.65rem]`,r.colorClass),children:r.label}),X.jsx(`span`,{className:`w-12 text-right text-xs tabular-nums text-muted-foreground`,children:m(t.bytes.length)}),X.jsxs(`span`,{className:`flex items-center gap-0.5 opacity-0 transition-opacity group-hover/file:opacity-100 data-[selected=true]:opacity-100`,"data-selected":a,onClick:e=>e.stopPropagation(),children:[X.jsx(x,{variant:`ghost`,size:`icon-xs`,title:h(`5Aw6rFSvsnP`,`Download`),"aria-label":`Download ${t.name}`,onClick:()=>u(t.name,t.bytes),children:X.jsx(oe,{})}),X.jsx(E,{mode:`icon`,onDelete:()=>e.remove(t.path)})]})]})]},t.path)}let N=at(t,e);return X.jsxs(`div`,{className:p(`kapi-reference flex min-w-0 flex-col gap-3 overflow-hidden rounded-lg border border-transparent text-foreground transition-colors`,y&&`border-dashed border-primary bg-primary/5`,l),onDragOver:e=>{e.preventDefault(),b(!0)},onDragLeave:()=>b(!1),onDrop:async function(t){t.preventDefault(),b(!1),t.dataTransfer.files.length&&await e.upload(t.dataTransfer.files)},children:[X.jsxs(`div`,{className:`flex flex-wrap items-center gap-2`,children:[r&&X.jsxs(c,{type:`single`,variant:`outline`,value:k?`glob`:`select`,onValueChange:function(e){e&&n(e===`glob`?{mode:`glob`,paths:[],pattern:t.pattern??`**/*`}:{mode:r?`multi`:`single`,paths:t.paths})},children:[X.jsx(a,{value:`select`,className:`px-3 text-xs`,children:h(`8WSQKgiXYSf`,`Select`)}),X.jsx(a,{value:`glob`,className:`gap-1 px-3 text-xs`,children:w(`iWazRG8N4vD`,`{=m0} Glob`,{"=m0":X.jsx(F,{className:`size-3.5`})})})]}),k&&X.jsx(`div`,{className:`min-w-56 flex-1`,children:X.jsx(ee,{value:t.pattern??``,onChange:e=>n({mode:`glob`,paths:[],pattern:e}),placeholder:h(`c1CEtr7sqAZ`,`e.g. **/*.json or *.{json,xliff}`)})}),X.jsx(`span`,{className:`flex-1`}),X.jsx(x,{variant:`outline`,size:`sm`,onClick:()=>f.current?.click(),children:w(`e3ZSBD3EPl0`,`{=m0} Upload`,{"=m0":X.jsx(ne,{})})}),X.jsx(`input`,{ref:f,type:`file`,multiple:!0,hidden:!0,onChange:async t=>{t.target.files?.length&&await e.upload(t.target.files),t.target.value=``}})]}),D.length>0&&X.jsx(`div`,{className:`flex flex-wrap items-center gap-2`,children:w(`7GvYHD3IWbW`,`{=m0}Add a sample:{/=m0} {=m1}`,{"=m0":X.jsx(`span`,{className:`text-xs text-muted-foreground`,children:`Add a sample:`}),"=m1":D.map(t=>X.jsxs(x,{variant:`outline`,size:`xs`,className:`font-mono`,title:t.blurb,onClick:()=>e.addSample(t.id),children:[X.jsx(s,{}),X.jsx(P,{filename:t.filename,size:13}),t.label]},t.id))})}),X.jsx(`div`,{className:`overflow-hidden rounded-lg border bg-card`,children:e.files.length===0?X.jsx(v,{icon:X.jsx(de,{className:`size-6`}),title:h(`iZTwcbqdZqk`,`No files yet`),description:h(`idJ19yIuf8V`,`Add a sample or drop your own file here.`)}):X.jsx(re,{className:`max-h-80`,children:X.jsxs(`div`,{className:`divide-y divide-border/60`,children:[C.dirs.map(e=>j(e,0)),C.files.map(e=>M(e,0))]})})}),X.jsx(ie,{}),X.jsxs(`div`,{className:`flex items-baseline gap-2 text-sm`,children:[X.jsx(`span`,{className:`font-mono text-foreground/80`,children:N}),k&&t.pattern&&X.jsx(`span`,{className:`text-xs text-muted-foreground`,children:w(`g32ti93Sdcw`,`matching across {library.files.length} files`,{},{"library.files.length":e.files.length})})]})]})}var Y,X,lt;function Z(){return(Z=t((()=>{n(),Y=e(y(),1),j(),C(),N(),ue(),i(),I(),ae(),T(),et(),z(),q(),V(),X=M(),lt={sample:`secondary`,upload:`outline`,output:`outline`}})))()}function ut({library:e,selection:t,onSelectionChange:n,multiple:i=!0,sampleIds:a,label:o=`Files`,onPreview:s,className:c}){let[l,u]=Q.useState(!1),[d,m]=Q.useState(t);Q.useEffect(()=>{l&&m(t)},[l]);let _=W(t,e),v=at(t,e),y=_.length===1&&t.mode!==`glob`;return $.jsxs(`div`,{className:p(`kapi-reference flex flex-wrap items-center gap-2 text-foreground`,c),children:[$.jsx(`span`,{className:`text-sm text-muted-foreground`,children:o}),$.jsxs(b,{open:l,onOpenChange:u,children:[$.jsx(k,{asChild:!0,children:$.jsxs(x,{variant:`outline`,size:`sm`,className:`min-w-48 max-w-md justify-start gap-2`,children:[t.mode===`glob`?$.jsx(F,{className:`size-4`}):y?$.jsx(P,{filename:_[0].name,size:15}):$.jsx(le,{className:`size-4`}),$.jsx(`span`,{className:`flex-1 truncate text-left font-mono text-[0.8rem]`,children:v}),$.jsx(O,{className:`size-3.5 text-muted-foreground`})]})}),$.jsxs(A,{showCloseButton:!1,onOpenAutoFocus:e=>e.preventDefault(),className:`kapi-reference w-[min(60rem,95vw)] max-w-none sm:max-w-none`,children:[$.jsxs(g,{className:`flex-row items-center justify-between gap-4`,children:[$.jsx(r,{children:i?h(`6vdwkGesT4J`,`Choose files`):h(`ftMze2mOwW2`,`Choose a file`)}),$.jsx(D,{asChild:!0,children:$.jsx(x,{variant:`ghost`,size:`icon-sm`,"aria-label":h(`dsWGzdiefM7`,`Close`),className:`text-muted-foreground hover:text-foreground`,children:$.jsx(f,{})})})]}),$.jsx(ct,{library:e,selection:d,onSelectionChange:m,multiple:i,sampleIds:a,onPreview:s}),$.jsxs(`div`,{className:`flex justify-end gap-2`,children:[$.jsx(x,{variant:`outline`,onClick:()=>u(!1),children:h(`hVp3F6mmOo9`,`Cancel`)}),$.jsx(x,{onClick:function(){n(d),u(!1)},children:h(`7nDtHk3P6wf`,`Done`)})]})]})]})]})}var Q,$;function dt(){return(dt=t((()=>{n(),Q=e(y(),1),j(),ce(),I(),_(),T(),et(),q(),Z(),$=M()})))()}export{q as a,Z as i,dt as n,W as o,ct as r,it as s,ut as t};