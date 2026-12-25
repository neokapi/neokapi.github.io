import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Cc as n,Gl as r,Jl as i,Jo as a,Jr as o,Kd as s,Kl as c,Kn as l,Mc as u,Xo as d,_r as f,ao as p,au as m,co as h,er as g,fc as ee,ii as _,io as te,iu as v,jc as ne,jo as re,lo as y,md as b,nl as ie,nu as ae,ql as x,ro as S,ru as C,s as w,tl as oe,tu as T,uc as se,un as ce,uo as E,vr as D,wc as O,xc as k}from"./iframe-UgzfbQMv.js";import{n as A,t as le}from"./download-Bb5yHBel.js";import{i as ue,r as j}from"./DocumentViewer-BTujNWeQ.js";import{n as de,t as et}from"./files-Co2FKe_G.js";import{n as tt,t as M}from"./folder-open--M_0jzSL.js";import{t as N}from"./preview-CM-LdZ47.js";var P,F;function I(){return(I=t((()=>{ae(),(P={name:`regex`,size:24,node:[[`path`,{d:`M17 3v10`,key:`15fgeh`}],[`path`,{d:`m12.67 5.5 8.66 5`,key:`1gpheq`}],[`path`,{d:`m12.67 10.5 8.66-5`,key:`1dkfa6`}],[`path`,{d:`M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2z`,key:`ja5sk1`}]]}).node,F=T(P)})))()}function L(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function nt(e){let t=/(?!)/,n=``,r=0;for(let i=0;i<e.length;i++){let a=e[i];switch(a){case`*`:{let t=i===0||`/{,`.includes(e[i-1]),a=i;for(;e[i+1]===`*`;)i++;let o=e[i+1];t&&i===a+1&&o===`/`?(n+=`(?:[^/]+/)*`,i++):t&&i===a+1&&(!o||r&&`,}`.includes(o))?n.endsWith(`/`)?n=n.slice(0,-1)+`(?:/.*)?`:n+=`.*`:n+=`[^/]*`;break}case`?`:n+=`[^/]`;break;case`{`:r++,n+=`(?:`;break;case`}`:r?(r--,n+=`)`):n+=`\\}`;break;case`,`:n+=r?`|`:`,`;break;case`[`:{let r=/^\[([!^]?)((?:\\.|[^\]\\])+)\]/su.exec(e.slice(i));if(!r)return t;let a=r[2].replace(/\\(.)/gsu,(e,t)=>`\\u{${t.codePointAt(0).toString(16)}}`);n+=`[${r[1]?`^`:``}${a}]`,i+=r[0].length-1;break}case`\\`:if(++i===e.length)return t;n+=L(e[i]);break;default:n+=L(a)}}if(r)return t;try{return RegExp(`^${n}$`,`su`)}catch{return t}}function R(e,t){if(!e.trim())return[];let n=nt(e.trim());return t.filter(e=>n.test(e))}function z(){return(z=t((()=>{})))()}var B;function V(){return(V=t((()=>{B=[{id:`messages-json`,label:`messages.json`,filename:`messages.json`,blurb:`Nested JSON: structure becomes layers and groups; values are literal text.`,content:`{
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
`}]})))()}function rt(e){return e.replace(/\/+$/,``).split(`/`).pop()||e}function H(e){let t=e.replace(/^\/?project\//,``).replace(/^\/+/,``);return t=t.replace(/\/{2,}/g,`/`)}function it(e){let t=new Set;for(let n of e){let e=n.split(`/`);for(let n=1;n<e.length;n++)t.add(e.slice(0,n).join(`/`))}return[...t].sort()}function at(e={}){let{sampleIds:t,seedSamples:n=!0}=e,r=W.useRef(0),i=()=>++r.current,[a,o]=W.useState(()=>n?(t?B.filter(e=>t.includes(e.id)):B).map(e=>({path:e.filename,name:rt(e.filename),bytes:G.encode(e.content),origin:`sample`,addedAt:++r.current,changedAt:0})):[]),s=W.useCallback(e=>a.find(t=>t.path===H(e)),[a]),c=W.useCallback((e,t,n=`upload`)=>{let r=H(e);return o(e=>{let a=e.findIndex(e=>e.path===r);if(a>=0){let n=e.slice();return n[a]={...n[a],bytes:t,changedAt:i()},n}return[...e,{path:r,name:rt(r),bytes:t,origin:n,addedAt:i(),changedAt:0}]}),r},[]),l=W.useCallback(e=>{let t=B.find(t=>t.id===e);return t?c(t.filename,G.encode(t.content),`sample`):null},[c]),u=W.useCallback(async e=>{let t=Array.from(e),n=[];for(let e of t){let t=new Uint8Array(await e.arrayBuffer());n.push(c(e.name,t,`upload`))}return n},[c]),d=W.useCallback((e,t)=>{c(e,t,`output`)},[c]),f=W.useCallback(e=>{let t=H(e);o(e=>e.filter(e=>e.path!==t))},[]),p=W.useCallback(e=>{let t=H(e).replace(/\/+$/,``),n=t+`/`;o(e=>e.filter(e=>e.path!==t&&!e.path.startsWith(n)))},[]),m=W.useCallback(()=>{o(e=>e.filter(e=>e.origin!==`output`))},[]),h=W.useMemo(()=>a.map(e=>e.path),[a]),g=W.useMemo(()=>it(h),[h]);return W.useMemo(()=>({files:a,paths:h,folders:g,get:s,addSample:l,addFile:c,upload:u,setOutput:d,remove:f,removeFolder:p,clearOutputs:m}),[a,h,g,s,l,c,u,d,f,p,m])}function U(e,t){if(e.mode===`glob`){let n=new Set(R(e.pattern??``,t.paths));return t.files.filter(e=>n.has(e.path))}let n=new Set(e.paths);return t.files.filter(e=>n.has(e.path))}function ot(e,t){let n=U(e,t);if(e.mode===`glob`){let t=e.pattern?.trim()||`(no pattern)`;return C(`l8T1XGBhRo6`,`{pattern} · {count, plural, one {# match} other {# matches}}`,{pattern:t,count:n.length})}return n.length===0?`No file selected`:n.length===1?n[0].name:C(`eWKF7TAEyGW`,`{count, plural, one {# file} other {# files}}`,{count:n.length})}var W,G;function K(){return(K=t((()=>{m(),W=s(),V(),z(),G=new TextEncoder})))()}function st(e){let t={name:``,path:``,dirs:[],files:[]};for(let n of e){let e=n.path.split(`/`),r=t;for(let t=0;t<e.length-1;t++){let n=e.slice(0,t+1).join(`/`),i=r.dirs.find(e=>e.path===n);i||(i={name:e[t],path:n,dirs:[],files:[]},r.dirs.push(i)),r=i}r.files.push(n)}let n=e=>{e.dirs.sort((e,t)=>e.name.localeCompare(t.name)),e.files.sort((e,t)=>e.name.localeCompare(t.name)),e.dirs.forEach(n)};return n(t),t}function q(e){return e.files.length+e.dirs.reduce((e,t)=>e+q(t),0)}function ct({name:e,title:t,className:n}){let r=e.lastIndexOf(`.`),i=r>0?e.slice(0,r):e,a=r>0?e.slice(r):``;return Y.jsxs(`span`,{className:k(`truncate font-mono`,n),title:t??e,children:[i,a&&Y.jsx(`span`,{className:`text-muted-foreground/60`,children:a})]})}function lt({library:e,selection:t,onSelectionChange:n,multiple:i=!0,sampleIds:s,onPreview:c,className:u}){let p=J.useRef(null),[m,h]=J.useState(new Set),[te,y]=J.useState(!1),b=J.useMemo(()=>st(e.files),[e.files]),ie=J.useMemo(()=>t.mode===`glob`?new Set(R(t.pattern??``,e.paths)):null,[t,e.paths]),ae=J.useMemo(()=>new Set(U(t,e).map(e=>e.path)),[t,e]),S=J.useMemo(()=>{let t=s??B.map(e=>e.id),n=new Set(e.files.map(e=>e.path));return B.filter(e=>t.includes(e.id)&&!n.has(e.filename))},[s,e.files]),w=t.mode===`glob`;function T(e){if(w)return;if(t.mode===`single`||!i){n({mode:`single`,paths:[e]});return}let r=new Set(t.paths);r.has(e)?r.delete(e):r.add(e),n({mode:`multi`,paths:[...r]})}function E(t,n){let i=m.has(t.path);return Y.jsxs(J.Fragment,{children:[Y.jsx(`div`,{className:`flex items-center gap-2 px-2 py-1.5`,style:{paddingLeft:`${n*1.1+.5}rem`},children:v(`7i4VHRLvQ85`,`{=m0} {=m1} {/=m0} {=m2} {=m3}{dir.name}/{/=m3} {=m5}{countFiles} files{/=m5} {=m7} {=m8} {/=m7}`,{"=m1":i?Y.jsx(r,{className:`size-3.5`}):Y.jsx(x,{className:`size-3.5`}),"=m0":Y.jsx(`button`,{className:`text-muted-foreground hover:text-foreground`,onClick:()=>function(e){h(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})}(t.path),"aria-label":i?C(`hATegiHGtOj`,`Expand folder`):C(`8nKQ793QQeJ`,`Collapse folder`),children:i?Y.jsx(r,{className:`size-3.5`}):Y.jsx(x,{className:`size-3.5`})}),"=m2":Y.jsx(M,{className:`size-4 text-muted-foreground`,"aria-hidden":!0}),"=m3":Y.jsxs(`span`,{className:`font-mono text-sm font-semibold`,children:[t.name,`/`]}),"=m5":Y.jsxs(`span`,{className:`text-xs text-muted-foreground`,children:[q(t),` files`]}),"=m8":Y.jsx(l,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)}),"=m7":Y.jsx(`span`,{className:`ml-auto`,children:Y.jsx(l,{mode:`icon`,onDelete:()=>e.removeFolder(t.path)})})},{"dir.name":t.name,countFiles:q(t)})}),!i&&Y.jsxs(Y.Fragment,{children:[t.dirs.map(e=>E(e,n+1)),t.files.map(e=>O(e,n+1))]})]},t.path)}function O(t,n){let r=ue(t.name),i=ie?.has(t.path)??!1,o=ae.has(t.path);return Y.jsxs(`div`,{className:k(`group/file flex cursor-pointer items-center gap-2 px-2 py-1.5 text-sm transition-colors hover:bg-muted`,o&&`bg-primary/10 hover:bg-primary/15`,w&&!i&&`opacity-40`),style:{paddingLeft:`${n*1.1+.5}rem`},onClick:()=>c?c(t):T(t.path),children:[!w&&Y.jsx(re,{checked:o,onCheckedChange:()=>T(t.path),onClick:e=>e.stopPropagation(),"aria-label":`Select ${t.name}`}),w&&Y.jsx(`span`,{className:k(`size-2 rounded-full border`,i?`border-success bg-success ring-3 ring-success/25`:`border-muted-foreground/50`),"aria-hidden":!0}),Y.jsx(j,{filename:t.name,size:15}),Y.jsx(ct,{name:t.name,title:t.path,className:`min-w-0 flex-1`}),Y.jsxs(`span`,{className:`flex shrink-0 items-center gap-2 whitespace-nowrap`,children:[Y.jsx(d,{variant:ut[t.origin],className:`text-[0.6rem] uppercase tracking-wide`,children:t.origin}),Y.jsx(d,{variant:`outline`,className:k(`border-current/35 text-[0.65rem]`,r.colorClass),children:r.label}),Y.jsx(`span`,{className:`w-12 text-right text-xs tabular-nums text-muted-foreground`,children:ee(t.bytes.length)}),Y.jsxs(`span`,{className:`flex items-center gap-0.5 opacity-0 transition-opacity group-hover/file:opacity-100 data-[selected=true]:opacity-100`,"data-selected":o,onClick:e=>e.stopPropagation(),children:[Y.jsx(a,{variant:`ghost`,size:`icon-xs`,title:C(`5Aw6rFSvsnP`,`Download`),"aria-label":`Download ${t.name}`,onClick:()=>se(t.name,t.bytes),children:Y.jsx(le,{})}),Y.jsx(l,{mode:`icon`,onDelete:()=>e.remove(t.path)})]})]})]},t.path)}let A=ot(t,e);return Y.jsxs(`div`,{className:k(`kapi-reference flex min-w-0 flex-col gap-3 overflow-hidden rounded-lg border border-transparent text-foreground transition-colors`,te&&`border-dashed border-primary bg-primary/5`,u),onDragOver:e=>{e.preventDefault(),y(!0)},onDragLeave:()=>y(!1),onDrop:async function(t){t.preventDefault(),y(!1),t.dataTransfer.files.length&&await e.upload(t.dataTransfer.files)},children:[Y.jsxs(`div`,{className:`flex flex-wrap items-center gap-2`,children:[i&&Y.jsxs(f,{type:`single`,variant:`outline`,value:w?`glob`:`select`,onValueChange:function(e){e&&n(e===`glob`?{mode:`glob`,paths:[],pattern:t.pattern??`**/*`}:{mode:i?`multi`:`single`,paths:t.paths})},children:[Y.jsx(D,{value:`select`,className:`px-3 text-xs`,children:C(`8WSQKgiXYSf`,`Select`)}),Y.jsx(D,{value:`glob`,className:`gap-1 px-3 text-xs`,children:v(`iWazRG8N4vD`,`{=m0} Glob`,{"=m0":Y.jsx(F,{className:`size-3.5`})})})]}),w&&Y.jsx(`div`,{className:`min-w-56 flex-1`,children:Y.jsx(g,{value:t.pattern??``,onChange:e=>n({mode:`glob`,paths:[],pattern:e}),placeholder:C(`c1CEtr7sqAZ`,`e.g. **/*.json or *.{json,xliff}`)})}),Y.jsx(`span`,{className:`flex-1`}),Y.jsx(a,{variant:`outline`,size:`sm`,onClick:()=>p.current?.click(),children:v(`e3ZSBD3EPl0`,`{=m0} Upload`,{"=m0":Y.jsx(ne,{})})}),Y.jsx(`input`,{ref:p,type:`file`,multiple:!0,hidden:!0,onChange:async t=>{t.target.files?.length&&await e.upload(t.target.files),t.target.value=``}})]}),S.length>0&&Y.jsx(`div`,{className:`flex flex-wrap items-center gap-2`,children:v(`7GvYHD3IWbW`,`{=m0}Add a sample:{/=m0} {=m1}`,{"=m0":Y.jsx(`span`,{className:`text-xs text-muted-foreground`,children:`Add a sample:`}),"=m1":S.map(t=>Y.jsxs(a,{variant:`outline`,size:`xs`,className:`font-mono`,title:t.blurb,onClick:()=>e.addSample(t.id),children:[Y.jsx(oe,{}),Y.jsx(j,{filename:t.filename,size:13}),t.label]},t.id))})}),Y.jsx(`div`,{className:`overflow-hidden rounded-lg border bg-card`,children:e.files.length===0?Y.jsx(ce,{icon:Y.jsx(M,{className:`size-6`}),title:C(`iZTwcbqdZqk`,`No files yet`),description:C(`idJ19yIuf8V`,`Add a sample or drop your own file here.`)}):Y.jsx(_,{className:`max-h-80`,children:Y.jsxs(`div`,{className:`divide-y divide-border/60`,children:[b.dirs.map(e=>E(e,0)),b.files.map(e=>O(e,0))]})})}),Y.jsx(o,{}),Y.jsxs(`div`,{className:`flex items-baseline gap-2 text-sm`,children:[Y.jsx(`span`,{className:`font-mono text-foreground/80`,children:A}),w&&t.pattern&&Y.jsx(`span`,{className:`text-xs text-muted-foreground`,children:v(`g32ti93Sdcw`,`matching across {library.files.length} files`,{},{"library.files.length":e.files.length})})]})]})}var J,Y,ut;function X(){return(X=t((()=>{m(),J=e(s(),1),i(),c(),A(),tt(),ie(),I(),u(),w(),N(),z(),K(),V(),Y=b(),ut={sample:`secondary`,upload:`outline`,output:`outline`}})))()}function dt({library:e,selection:t,onSelectionChange:r,multiple:i=!0,sampleIds:o,label:s=`Files`,onPreview:c,className:l}){let[u,d]=Z.useState(!1),[f,m]=Z.useState(t);Z.useEffect(()=>{u&&m(t)},[u]);let g=U(t,e),ee=ot(t,e),_=g.length===1&&t.mode!==`glob`;return Q.jsxs(`div`,{className:k(`kapi-reference flex flex-wrap items-center gap-2 text-foreground`,l),children:[Q.jsx(`span`,{className:`text-sm text-muted-foreground`,children:s}),Q.jsxs(S,{open:u,onOpenChange:d,children:[Q.jsx(E,{asChild:!0,children:Q.jsxs(a,{variant:`outline`,size:`sm`,className:`min-w-48 max-w-md justify-start gap-2`,children:[t.mode===`glob`?Q.jsx(F,{className:`size-4`}):_?Q.jsx(j,{filename:g[0].name,size:15}):Q.jsx(et,{className:`size-4`}),Q.jsx(`span`,{className:`flex-1 truncate text-left font-mono text-[0.8rem]`,children:ee}),Q.jsx(x,{className:`size-3.5 text-muted-foreground`})]})}),Q.jsxs(p,{showCloseButton:!1,onOpenAutoFocus:e=>e.preventDefault(),className:`kapi-reference w-[min(60rem,95vw)] max-w-none sm:max-w-none`,children:[Q.jsxs(h,{className:`flex-row items-center justify-between gap-4`,children:[Q.jsx(y,{children:i?C(`6vdwkGesT4J`,`Choose files`):C(`ftMze2mOwW2`,`Choose a file`)}),Q.jsx(te,{asChild:!0,children:Q.jsx(a,{variant:`ghost`,size:`icon-sm`,"aria-label":C(`dsWGzdiefM7`,`Close`),className:`text-muted-foreground hover:text-foreground`,children:Q.jsx(n,{})})})]}),Q.jsx(lt,{library:e,selection:f,onSelectionChange:m,multiple:i,sampleIds:o,onPreview:c}),Q.jsxs(`div`,{className:`flex justify-end gap-2`,children:[Q.jsx(a,{variant:`outline`,onClick:()=>d(!1),children:C(`hVp3F6mmOo9`,`Cancel`)}),Q.jsx(a,{onClick:function(){r(f),d(!1)},children:C(`7nDtHk3P6wf`,`Done`)})]})]})]})]})}var Z,Q;function $(){return($=t((()=>{m(),Z=e(s(),1),i(),de(),I(),O(),w(),N(),K(),X(),Q=b()})))()}export{K as a,X as i,$ as n,U as o,lt as r,at as s,dt as t};