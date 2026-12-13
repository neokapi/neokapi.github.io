import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{t}from"./react-DhWBMtWe.js";import{t as n}from"./jsx-runtime-IuMkZvhw.js";import{r,t as i}from"./runtime-BCN6YbA7.js";import{o as a,s as o,t as s}from"./src-BvlVVeJN.js";import{W as c,l,o as u,s as d,t as f}from"./src-CVqKVZck.js";import{t as p}from"./button-BB8tgoY8.js";import{a as m,r as h}from"./MemoryGroupedEntry-B5JJFco8.js";import{t as g}from"./InlineCodeEditor-BueSwVFd.js";import{t as _}from"./PluralTargetEditor-BrbtP5d-.js";import{a as v,n as y,o as b,r as x,s as S,t as C}from"./PlaceholderText-DRatyxnY.js";function w(e){let t=e?.[0];return t&&t.path.length===1?t:void 0}function T(e){let t=w(e);return t?.kind===`plural`?t:void 0}function E(e,t){return(e.structures??[]).length>0||!t?{kind:`as-read`}:t.kind===`select`?{kind:`draft`,structure:`select`,pivot:t.pivot??``,seed:e.text,cases:Object.keys(t.branches)}:{kind:`draft`,structure:`plural`,pivot:t.pivot??``,seed:e.text}}function D(e){let t=``;for(let[n,r]of Object.entries(e))t+=`<x id="${n}"/>`,r.kind===`paired`&&(t+=`<x id="/${n}"/>`);return o(t,e).spans}function O(e){let t=(0,H.useRef)(new Map),n=(0,H.useRef)(null);return(0,H.useImperativeHandle)(e,()=>({insertText:e=>{let r=n.current??t.current.keys().next().value;r!==void 0&&t.current.get(r)?.insertText(e)}}),[]),e=>({handleRef:n=>{n?t.current.set(e,n):t.current.delete(e)},onFocusCapture:()=>{n.current=e}})}function k({content:e,locale:t,reference:n,onChange:r,onSubmit:i,onCancel:a,autoFocus:o=!1,compact:s,handleRef:c,"data-slot":u}){let[d,f]=(0,H.useState)(()=>E(e,w(n?.structures))),p=O(c),m=(0,H.useRef)(null),h=(0,H.useMemo)(()=>({...n?.codes,...e.codes}),[n?.codes,e.codes]),g=!!n&&(n.structures??[]).length===0,_=(0,H.useMemo)(()=>g?l(n?.codes??{}):[],[g,n?.codes]),y=T(e.structures),b=(0,H.useRef)(d);b.current=d;let x=e=>t=>{b.current===e&&r(t)},S=e=>y?{runs:v(e,h)}:{text:e},C=t=>{m.current=t,f({kind:`flat`,text:t}),r(!y&&t===e.text?[]:[S(t)])};if(d.kind===`draft`)return(0,U.jsx)(M,{structure:d.structure,cases:d.cases,answers:w(n?.structures)?.branches??(n?{other:n.text}:void 0),pivot:d.pivot,seed:d.seed,locale:t,codes:h,bind:p,onChange:x(d),onFlatten:g?C:void 0,dataSlot:u});let D=e.structures??[];if(d.kind===`as-read`&&D.length>0)return(0,U.jsxs)(`div`,{className:`space-y-3`,"data-slot":u,"data-edition-editor":`branches`,children:[y&&g&&(0,U.jsx)(j,{pivot:y.pivot??``,onFlatten:()=>C(y.branches.other??``)}),(0,U.jsx)(R,{content:e,structures:D,bind:p,onChange:x(d)})]});let k=d.kind===`flat`?d.text:e.text;return(0,U.jsxs)(`div`,{className:`space-y-2`,children:[_.length>0&&(0,U.jsx)(A,{pivots:_,onMake:e=>f({kind:`draft`,structure:`plural`,pivot:e,seed:m.current??k})}),(0,U.jsx)(P,{text:k,codes:h,locale:t,reference:n,bind:p,onText:t=>{m.current=t,x(d)(!y&&t===e.text?[]:[S(t)])},onSubmit:i,onCancel:a,autoFocus:o,compact:s,dataSlot:u},d.kind===`flat`?`flat:${d.text}`:`read`)]})}function A({pivots:e,onMake:t}){let[n,r]=(0,H.useState)(e[0]);return(0,U.jsxs)(`div`,{className:`flex items-center gap-2 text-xs`,"data-testid":`mode-header-flat`,children:[(0,U.jsx)(`span`,{className:`text-muted-foreground`,children:i(`brBIMqBJhqg`,`Pivot:`)}),(0,U.jsx)(`select`,{className:`h-7 rounded-md border bg-background px-2 font-mono text-xs`,value:n,onChange:e=>r(e.target.value),"aria-label":i(`ke1IvPWghKC`,`Plural pivot variable`),children:e.map(e=>(0,U.jsx)(`option`,{value:e,children:e},e))}),(0,U.jsx)(p,{type:`button`,variant:`outline`,size:`xs`,onClick:()=>t(n),"data-testid":`upgrade-to-plural`,children:i(`3tXBgD6ayDg`,`Make plural…`)})]})}function j({structure:e=`plural`,pivot:t,onFlatten:n}){return(0,U.jsxs)(`div`,{className:`flex items-center gap-3 text-xs`,"data-testid":`mode-header-plural`,children:[(0,U.jsxs)(`span`,{className:`text-muted-foreground`,children:[e===`select`?i(`4EI9BSxS0Tq`,`Cases of`):i(`9LS8ciAEoo0`,`Plural pivot:`),` `,(0,U.jsx)(`span`,{className:`font-mono`,children:t})]}),(0,U.jsx)(`div`,{className:`flex-1`}),n&&(0,U.jsx)(p,{type:`button`,variant:`ghost`,size:`xs`,onClick:n,"aria-label":i(`jLmg3DTsSTt`,`Collapse plural target to flat text`),"data-testid":`flatten-plural`,children:i(`c0UkS95hUD5`,`Flatten back`)})]})}function M({structure:e,cases:t,answers:n,pivot:r,seed:i,locale:a,codes:s,bind:c,onChange:l,onFlatten:u,dataSlot:f}){let p=(0,H.useMemo)(()=>e===`select`?[...t??[]].sort((e,t)=>Number(e===`other`)-Number(t===`other`)):d(a),[e,t,a]),m=(0,H.useRef)(i?{other:i}:{}),h=(0,H.useMemo)(()=>{let e={};for(let t of p){let r=n?.[t]??n?.other;e[t]=r===void 0?D(s):o(r,s).spans}return e},[p,n,s]),g=!!u,_=()=>{let t=Object.values(m.current).some(e=>e),n=e===`select`?S(r,m.current,s):b(r,m.current,s);l(t||g?[n]:[])};return(0,H.useEffect)(()=>{g&&_()},[]),(0,U.jsxs)(`div`,{className:`space-y-2`,"data-slot":f,"data-edition-editor":e,children:[(0,U.jsx)(j,{structure:e,pivot:r,onFlatten:u?()=>u(m.current.other??``):void 0}),p.map(t=>(0,U.jsx)(N,{name:t,text:m.current[t]??``,codes:s,palette:h[t],locale:a,bind:c,slot:e===`select`?`edition-editor-select-case`:`edition-editor-plural-form`,onText:e=>{m.current={...m.current,[t]:e},_()}},t))]})}function N({name:e,text:t,codes:n,palette:r,locale:i,bind:s,slot:c,onText:l}){let[u]=(0,H.useState)(()=>o(t,n)),{handleRef:d,onFocusCapture:f}=s(`${c}:${e}`);return(0,U.jsxs)(`div`,{className:`flex gap-3`,"data-slot":c,"data-form":e,onFocusCapture:f,children:[(0,U.jsx)(`span`,{className:`mt-2 w-16 shrink-0 text-right text-xs text-muted-foreground`,translate:`no`,children:e}),(0,U.jsx)(`div`,{className:`min-w-0 flex-1 rounded-md text-sm`,style:{"--bg-tertiary":`var(--background)`},children:(0,U.jsx)(g,{initialCodedText:u.codedText,initialSpans:u.spans,sourceSpans:r,onChange:(e,t)=>l(a(e,t)),onSave:()=>{},onCancel:()=>{},compact:!0,locale:i,handleRef:d,autoFocus:!1})})]})}function P({text:e,codes:t,locale:n,reference:r,bind:i,onText:s,onSubmit:c,onCancel:l,autoFocus:u,compact:d,dataSlot:f}){let p=(0,H.useMemo)(()=>o(e,t),[e,t]),m=(0,H.useMemo)(()=>r?o(r.text,r.codes??{}).spans:p.spans,[r,p.spans]),{handleRef:h,onFocusCapture:_}=i(`flat`);return(0,U.jsx)(`div`,{"data-slot":f,"data-edition-editor":`flat`,style:{"--bg-tertiary":`var(--background)`},className:`rounded-md text-sm`,onFocusCapture:_,children:(0,U.jsx)(g,{initialCodedText:p.codedText,initialSpans:p.spans,sourceSpans:m,onChange:(e,t)=>s(a(e,t)),onSave:()=>c?.(),onCancel:()=>l?.(),compact:d,locale:n,handleRef:h,autoFocus:u})})}function F(e,t){let n=e.kind===`select`?{select:t}:{plural:t};return[...e.path,n]}function I(e,t){let{codedText:n,spans:r}=o(e,t);return h(n,r)}function L({form:e,field:t,runs:n,bind:r,onEdit:i}){let[a]=(0,H.useState)(()=>m(n)),{handleRef:o,onFocusCapture:s}=r(t);return(0,U.jsx)(`div`,{"data-slot":`edition-editor-plural-form`,"data-form":e,style:{"--bg-tertiary":`var(--background)`},className:`rounded-md text-sm`,onFocusCapture:s,children:(0,U.jsx)(g,{initialCodedText:a.codedText,initialSpans:a.spans,sourceSpans:a.spans,onChange:(e,t)=>i(h(e,t)),onSave:()=>{},onCancel:()=>{},compact:!0,handleRef:o,autoFocus:!1})})}function R({content:e,structures:t,bind:n,onChange:r}){let i=(0,H.useMemo)(()=>{let e=new Map;for(let n of t)for(let[t,r]of Object.entries(n.branches)){let i=F(n,t);e.set(JSON.stringify(i),{path:i,text:r})}return e},[t]),a=(0,H.useMemo)(()=>new Set(t.filter(e=>e.path.length>1).map(e=>JSON.stringify(e.path.slice(0,-1)))),[t]),o=e=>t=>a.has(JSON.stringify(F(e,t))),s=(0,H.useRef)(new Map),c=()=>{let e=[];for(let[t,n]of s.current){let r=i.get(t);r&&r.text!==n&&e.push({path:r.path,text:n})}r(e)},l=(e,t)=>{s.current.set(JSON.stringify(e),t),c()};return(0,U.jsx)(U.Fragment,{children:t.map((t,r)=>t.kind===`plural`?(0,U.jsx)(z,{structure:t,codes:e.codes??{},bind:n,held:o(t),onBranch:(e,n)=>l(F(t,e),n)},r):(0,U.jsx)(V,{structure:t,codes:e.codes??{},bind:n,held:o(t),onBranch:(e,n)=>l(F(t,e),n)},r))})}function z({structure:e,codes:t,bind:n,held:r,onBranch:o}){let s=(0,H.useMemo)(()=>W.filter(t=>t in e.branches),[e.branches]),[l,d]=(0,H.useState)(()=>{let n={};for(let r of s)n[r]=I(e.branches[r],t);return[{plural:{pivot:e.pivot??``,forms:n}}]}),f=(0,H.useMemo)(()=>({editions:c(s.flatMap(n=>I(e.branches[n],t))),placeholders:[]}),[s,e.branches,t]);return(0,U.jsxs)(`div`,{className:`space-y-1`,"data-slot":`edition-editor-plural`,children:[(0,U.jsx)(`p`,{className:`text-[11px] text-muted-foreground`,children:e.pivot?i(`icOo0N4AEyQ`,`Plural forms of {pivot}`,{pivot:e.pivot}):i(`7bpzjKxSHiT`,`Plural forms`)}),(0,U.jsx)(_,{block:f,target:l,forms:s,fixedStructure:!0,renderForm:(i,a,o)=>r(i)?(0,U.jsx)(B,{text:e.branches[i],codes:t,slot:`edition-editor-plural-form`,name:i}):(0,U.jsx)(L,{form:i,field:`${JSON.stringify(e.path)}:${i}`,runs:a,bind:n,onEdit:o}),onChange:e=>{if(d(e),!u(e))return;let t=e[0].plural;for(let e of s){if(r(e))continue;let n=t.forms[e]??[],i=m(n);o(e,a(i.codedText,i.spans))}}})]})}function B({text:e,codes:t,slot:n,name:r}){return(0,U.jsxs)(`div`,{className:`min-w-0 flex-1 space-y-0.5`,"data-slot":n,"data-form":r,"data-held":``,children:[(0,U.jsx)(C,{text:e,codes:t,className:`text-sm text-muted-foreground`}),(0,U.jsx)(`p`,{className:`text-[11px] text-muted-foreground`,children:i(`3VWJIGuj2pM`,`Edit its forms below.`)})]})}function V({structure:e,codes:t,bind:n,held:r,onBranch:s}){let c=(0,H.useMemo)(()=>Object.keys(e.branches).sort(),[e.branches]);return(0,U.jsxs)(`div`,{className:`space-y-2`,"data-slot":`edition-editor-select`,children:[(0,U.jsx)(`p`,{className:`text-[11px] text-muted-foreground`,children:e.pivot?i(`lYacCI3E2TE`,`Cases of {pivot}`,{pivot:e.pivot}):i(`fKgysSvF4WB`,`Cases`)}),c.map(i=>{if(r(i))return(0,U.jsxs)(`div`,{className:`flex gap-3`,children:[(0,U.jsx)(`span`,{className:`mt-0.5 w-20 shrink-0 text-right text-xs text-muted-foreground`,translate:`no`,children:i}),(0,U.jsx)(B,{text:e.branches[i],codes:t,slot:`edition-editor-select-case`,name:i})]},i);let{codedText:c,spans:l}=o(e.branches[i],t),{handleRef:u,onFocusCapture:d}=n(`${JSON.stringify(e.path)}:${i}`);return(0,U.jsxs)(`label`,{className:`flex gap-3`,onFocusCapture:d,children:[(0,U.jsx)(`span`,{className:`mt-2 w-20 shrink-0 text-right text-xs text-muted-foreground`,translate:`no`,children:i}),(0,U.jsx)(`div`,{className:`min-w-0 flex-1`,children:(0,U.jsx)(g,{initialCodedText:c,initialSpans:l,sourceSpans:l,onChange:(e,t)=>s(i,a(e,t)),onSave:()=>{},onCancel:()=>{},compact:!0,handleRef:u,autoFocus:!1})})]},i)})]})}var H,U,W;function G(){return(G=e((()=>{r(),H=t(),s(),f(),x(),y(),U=n(),W=[`zero`,`one`,`two`,`few`,`many`,`other`],k.__docgenInfo={description:`The editor of one edition, over the change contract's read.

Flat content (text with inline codes) is edited in the inline-code editor,
each code a chip that keeps its place, its type and its constraints; the
text goes back as the read's own placeholder form, so a code the edit kept
is the code the edition holds. A plural or select is edited a branch at a
time, each changed branch an edit of its own addressed by the path the read
lists, so the structure is never rewritten as text.

A translation's structure follows its source. Where the source is a plural,
a translation that is not one yet (the first translation) is written in the
plural categories of its own language, on the source's pivot. Where the
source is flat, Make plural writes the translation as a plural on one of
the source's placeholders, and Flatten back undoes that. A change of
structure is one edit carrying the whole edition as runs.

The editor is uncontrolled: a host that wants it to start over (a revert, a
new revision) gives it a new React key.`,methods:[],displayName:`EditionEditor`,props:{content:{required:!0,tsType:{name:`EditionContent`},description:`The edition as the change service read it.`},locale:{required:!1,tsType:{name:`string`},description:`The language the edition is written in, for the editor's direction and its plural forms.`},reference:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ text: string; codes?: Codes; structures?: StructureRead[] }`,signature:{properties:[{key:`text`,value:{name:`string`,required:!0}},{key:`codes`,value:{name:`Readonly`,elements:[{name:`Record`,elements:[{name:`string`},{name:`CodeRead`}],raw:`Record<string, CodeRead>`}],raw:`Readonly<Record<string, CodeRead>>`,required:!1}},{key:`structures`,value:{name:`Array`,elements:[{name:`StructureRead`}],raw:`StructureRead[]`,required:!1}}]}},description:`The content a translation answers to (its source), whose codes the tag
palette offers and the validation bar holds the edit to, and whose
plurals decide how a translation is written. Absent for the source
itself, whose structure is not changed here.`},onChange:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(edits: EditionEdit[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`union`,raw:`| {
    /** The plural form or select case, by path; absent for the whole edition. */
    path?: RunPath;
    /** The new content in placeholder form. */
    text: string;
    runs?: never;
  }
| {
    path?: never;
    text?: never;
    /** The whole edition as runs: codes named by id and type, never data. */
    runs: ChangeRun[];
  }`,elements:[{name:`signature`,type:`object`,raw:`{
  /** The plural form or select case, by path; absent for the whole edition. */
  path?: RunPath;
  /** The new content in placeholder form. */
  text: string;
  runs?: never;
}`,signature:{properties:[{key:`path`,value:{name:`Array`,elements:[{name:`union`,raw:`| number
| {
  /** a plural form: zero, one, two, few, many, other, or =N */
  plural: PluralForm;
  select?: never;
}
| {
  /** a select case */
  select: string;
  plural?: never;
}`,elements:[{name:`number`},{name:`signature`,type:`object`,raw:`{
  /** a plural form: zero, one, two, few, many, other, or =N */
  plural: PluralForm;
  select?: never;
}`,signature:{properties:[{key:`plural`,value:{name:`union`,raw:'"zero" | "one" | "two" | "few" | "many" | "other" | `=${number}`',elements:[{name:`literal`,value:`"zero"`},{name:`literal`,value:`"one"`},{name:`literal`,value:`"two"`},{name:`literal`,value:`"few"`},{name:`literal`,value:`"many"`},{name:`literal`,value:`"other"`},{name:`literal`,value:"`=${number}`"}],required:!0},description:`a plural form: zero, one, two, few, many, other, or =N`},{key:`select`,value:{name:`never`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{
  /** a select case */
  select: string;
  plural?: never;
}`,signature:{properties:[{key:`select`,value:{name:`string`,required:!0},description:`a select case`},{key:`plural`,value:{name:`never`,required:!1}}]}}]}],raw:`PathStep[]`,required:!1},description:`The plural form or select case, by path; absent for the whole edition.`},{key:`text`,value:{name:`string`,required:!0},description:`The new content in placeholder form.`},{key:`runs`,value:{name:`never`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{
  path?: never;
  text?: never;
  /** The whole edition as runs: codes named by id and type, never data. */
  runs: ChangeRun[];
}`,signature:{properties:[{key:`path`,value:{name:`never`,required:!1}},{key:`text`,value:{name:`never`,required:!1}},{key:`runs`,value:{name:`Array`,elements:[{name:`union`,raw:`| {
  /** text */
  text: string;
  /** the text is not for translation, such as a command in a code span */
  noTranslate?: boolean;
  ph?: never;
  pcOpen?: never;
  pcClose?: never;
  sub?: never;
  plural?: never;
  select?: never;
}
| {
  ph: InlineCode;
  text?: never;
  noTranslate?: never;
  pcOpen?: never;
  pcClose?: never;
  sub?: never;
  plural?: never;
  select?: never;
}
| {
  pcOpen: InlineCode;
  text?: never;
  noTranslate?: never;
  ph?: never;
  pcClose?: never;
  sub?: never;
  plural?: never;
  select?: never;
}
| {
  pcClose: ClosingCode;
  text?: never;
  noTranslate?: never;
  ph?: never;
  pcOpen?: never;
  sub?: never;
  plural?: never;
  select?: never;
}
| {
  sub: SubblockCode;
  text?: never;
  noTranslate?: never;
  ph?: never;
  pcOpen?: never;
  pcClose?: never;
  plural?: never;
  select?: never;
}
| {
  plural: PluralBranches;
  text?: never;
  noTranslate?: never;
  ph?: never;
  pcOpen?: never;
  pcClose?: never;
  sub?: never;
  select?: never;
}
| {
  select: SelectBranches;
  text?: never;
  noTranslate?: never;
  ph?: never;
  pcOpen?: never;
  pcClose?: never;
  sub?: never;
  plural?: never;
}`,elements:[{name:`signature`,type:`object`,raw:`{
  /** text */
  text: string;
  /** the text is not for translation, such as a command in a code span */
  noTranslate?: boolean;
  ph?: never;
  pcOpen?: never;
  pcClose?: never;
  sub?: never;
  plural?: never;
  select?: never;
}`,signature:{properties:[{key:`text`,value:{name:`string`,required:!0},description:`text`},{key:`noTranslate`,value:{name:`boolean`,required:!1},description:`the text is not for translation, such as a command in a code span`},{key:`ph`,value:{name:`never`,required:!1}},{key:`pcOpen`,value:{name:`never`,required:!1}},{key:`pcClose`,value:{name:`never`,required:!1}},{key:`sub`,value:{name:`never`,required:!1}},{key:`plural`,value:{name:`never`,required:!1}},{key:`select`,value:{name:`never`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{
  ph: InlineCode;
  text?: never;
  noTranslate?: never;
  pcOpen?: never;
  pcClose?: never;
  sub?: never;
  plural?: never;
  select?: never;
}`,signature:{properties:[{key:`ph`,value:{name:`InlineCode`,required:!0}},{key:`text`,value:{name:`never`,required:!1}},{key:`noTranslate`,value:{name:`never`,required:!1}},{key:`pcOpen`,value:{name:`never`,required:!1}},{key:`pcClose`,value:{name:`never`,required:!1}},{key:`sub`,value:{name:`never`,required:!1}},{key:`plural`,value:{name:`never`,required:!1}},{key:`select`,value:{name:`never`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{
  pcOpen: InlineCode;
  text?: never;
  noTranslate?: never;
  ph?: never;
  pcClose?: never;
  sub?: never;
  plural?: never;
  select?: never;
}`,signature:{properties:[{key:`pcOpen`,value:{name:`InlineCode`,required:!0}},{key:`text`,value:{name:`never`,required:!1}},{key:`noTranslate`,value:{name:`never`,required:!1}},{key:`ph`,value:{name:`never`,required:!1}},{key:`pcClose`,value:{name:`never`,required:!1}},{key:`sub`,value:{name:`never`,required:!1}},{key:`plural`,value:{name:`never`,required:!1}},{key:`select`,value:{name:`never`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{
  pcClose: ClosingCode;
  text?: never;
  noTranslate?: never;
  ph?: never;
  pcOpen?: never;
  sub?: never;
  plural?: never;
  select?: never;
}`,signature:{properties:[{key:`pcClose`,value:{name:`ClosingCode`,required:!0}},{key:`text`,value:{name:`never`,required:!1}},{key:`noTranslate`,value:{name:`never`,required:!1}},{key:`ph`,value:{name:`never`,required:!1}},{key:`pcOpen`,value:{name:`never`,required:!1}},{key:`sub`,value:{name:`never`,required:!1}},{key:`plural`,value:{name:`never`,required:!1}},{key:`select`,value:{name:`never`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{
  sub: SubblockCode;
  text?: never;
  noTranslate?: never;
  ph?: never;
  pcOpen?: never;
  pcClose?: never;
  plural?: never;
  select?: never;
}`,signature:{properties:[{key:`sub`,value:{name:`SubblockCode`,required:!0}},{key:`text`,value:{name:`never`,required:!1}},{key:`noTranslate`,value:{name:`never`,required:!1}},{key:`ph`,value:{name:`never`,required:!1}},{key:`pcOpen`,value:{name:`never`,required:!1}},{key:`pcClose`,value:{name:`never`,required:!1}},{key:`plural`,value:{name:`never`,required:!1}},{key:`select`,value:{name:`never`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{
  plural: PluralBranches;
  text?: never;
  noTranslate?: never;
  ph?: never;
  pcOpen?: never;
  pcClose?: never;
  sub?: never;
  select?: never;
}`,signature:{properties:[{key:`plural`,value:{name:`PluralBranches`,required:!0}},{key:`text`,value:{name:`never`,required:!1}},{key:`noTranslate`,value:{name:`never`,required:!1}},{key:`ph`,value:{name:`never`,required:!1}},{key:`pcOpen`,value:{name:`never`,required:!1}},{key:`pcClose`,value:{name:`never`,required:!1}},{key:`sub`,value:{name:`never`,required:!1}},{key:`select`,value:{name:`never`,required:!1}}]}},{name:`signature`,type:`object`,raw:`{
  select: SelectBranches;
  text?: never;
  noTranslate?: never;
  ph?: never;
  pcOpen?: never;
  pcClose?: never;
  sub?: never;
  plural?: never;
}`,signature:{properties:[{key:`select`,value:{name:`SelectBranches`,required:!0}},{key:`text`,value:{name:`never`,required:!1}},{key:`noTranslate`,value:{name:`never`,required:!1}},{key:`ph`,value:{name:`never`,required:!1}},{key:`pcOpen`,value:{name:`never`,required:!1}},{key:`pcClose`,value:{name:`never`,required:!1}},{key:`sub`,value:{name:`never`,required:!1}},{key:`plural`,value:{name:`never`,required:!1}}]}}]}],raw:`ChangeRun[]`,required:!0},description:`The whole edition as runs: codes named by id and type, never data.`}]}}]}],raw:`EditionEdit[]`},name:`edits`}],return:{name:`void`}}},description:`Called with the edits against the content read: none when the editor
holds what it was given, the whole edition for flat content, one edit per
changed branch of a plural or select, and the whole edition as runs when
the person changed its structure.`},onSubmit:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Enter in a flat editor; the host saves.`},onCancel:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Escape in a flat editor; the host reverts.`},autoFocus:{required:!1,tsType:{name:`boolean`},description:`Take focus on mount. A surface beside keyboard navigation passes false.`,defaultValue:{value:`false`,computed:!1}},compact:{required:!1,tsType:{name:`boolean`},description:`Hide the tag palette and the inline preview.`},handleRef:{required:!1,tsType:{name:`Ref`,elements:[{name:`EditionEditorHandle`}],raw:`Ref<EditionEditorHandle>`},description:`Receives the editor's handle while it is mounted.`},"data-slot":{required:!1,tsType:{name:`string`},description:``}}}})))()}export{G as n,k as t};