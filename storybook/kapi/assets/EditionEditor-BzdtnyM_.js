import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{t}from"./react-DhWBMtWe.js";import{t as n}from"./jsx-runtime-IuMkZvhw.js";import{r,t as i}from"./runtime-86joB-ox.js";import{o as a,s as o,t as s}from"./src-b8OZiUy8.js";import{W as c,l,o as u,s as d,t as f}from"./src-CVqKVZck.js";import{t as p}from"./button-BB8tgoY8.js";import{a as m,r as h}from"./MemoryGroupedEntry-CgHmlcg_.js";import{t as g}from"./InlineCodeEditor-C5KpUMIh.js";import{t as _}from"./PluralTargetEditor-BNX5NtVS.js";import{a as v,i as y,r as b,t as x}from"./changes-CyHUI0A4.js";function S(e){let t=e?.[0];return t&&t.path.length===1?t:void 0}function C(e){let t=S(e);return t?.kind===`plural`?t:void 0}function w(e,t){return(e.structures??[]).length>0||!t?{kind:`as-read`}:t.kind===`select`?{kind:`draft`,structure:`select`,pivot:t.pivot??``,seed:e.text,cases:Object.keys(t.branches)}:{kind:`draft`,structure:`plural`,pivot:t.pivot??``,seed:e.text}}function T(e){let t=``;for(let[n,r]of Object.entries(e))t+=`<x id="${n}"/>`,r.kind===`paired`&&(t+=`<x id="/${n}"/>`);return o(t,e).spans}function E(e){let t=(0,z.useRef)(new Map),n=(0,z.useRef)(null);return(0,z.useImperativeHandle)(e,()=>({insertText:e=>{let r=n.current??t.current.keys().next().value;r!==void 0&&t.current.get(r)?.insertText(e)}}),[]),e=>({handleRef:n=>{n?t.current.set(e,n):t.current.delete(e)},onFocusCapture:()=>{n.current=e}})}function D({content:e,locale:t,reference:n,onChange:r,onSubmit:i,onCancel:a,autoFocus:o=!1,compact:s,handleRef:c,"data-slot":u}){let[d,f]=(0,z.useState)(()=>w(e,S(n?.structures))),p=E(c),m=(0,z.useRef)(null),h=(0,z.useMemo)(()=>({...n?.codes,...e.codes}),[n?.codes,e.codes]),g=!!n&&(n.structures??[]).length===0,_=(0,z.useMemo)(()=>g?l(n?.codes??{}):[],[g,n?.codes]),v=C(e.structures),y=(0,z.useRef)(d);y.current=d;let x=e=>t=>{y.current===e&&r(t)},T=e=>v?{runs:b(e,h)}:{text:e},D=t=>{m.current=t,f({kind:`flat`,text:t}),r(!v&&t===e.text?[]:[T(t)])};if(d.kind===`draft`)return(0,B.jsx)(A,{structure:d.structure,cases:d.cases,answers:S(n?.structures)?.branches??(n?{other:n.text}:void 0),pivot:d.pivot,seed:d.seed,locale:t,codes:h,bind:p,onChange:x(d),onFlatten:g?D:void 0,dataSlot:u});let j=e.structures??[];if(d.kind===`as-read`&&j.length>0)return(0,B.jsxs)(`div`,{className:`space-y-3`,"data-slot":u,"data-edition-editor":`branches`,children:[v&&g&&(0,B.jsx)(k,{pivot:v.pivot??``,onFlatten:()=>D(v.branches.other??``)}),(0,B.jsx)(I,{content:e,structures:j,bind:p,onChange:x(d)})]});let N=d.kind===`flat`?d.text:e.text;return(0,B.jsxs)(`div`,{className:`space-y-2`,children:[_.length>0&&(0,B.jsx)(O,{pivots:_,onMake:e=>f({kind:`draft`,structure:`plural`,pivot:e,seed:m.current??N})}),(0,B.jsx)(M,{text:N,codes:h,locale:t,reference:n,bind:p,onText:t=>{m.current=t,x(d)(!v&&t===e.text?[]:[T(t)])},onSubmit:i,onCancel:a,autoFocus:o,compact:s,dataSlot:u},d.kind===`flat`?`flat:${d.text}`:`read`)]})}function O({pivots:e,onMake:t}){let[n,r]=(0,z.useState)(e[0]);return(0,B.jsxs)(`div`,{className:`flex items-center gap-2 text-xs`,"data-testid":`mode-header-flat`,children:[(0,B.jsx)(`span`,{className:`text-muted-foreground`,children:i(`brBIMqBJhqg`,`Pivot:`)}),(0,B.jsx)(`select`,{className:`h-7 rounded-md border bg-background px-2 font-mono text-xs`,value:n,onChange:e=>r(e.target.value),"aria-label":i(`ke1IvPWghKC`,`Plural pivot variable`),children:e.map(e=>(0,B.jsx)(`option`,{value:e,children:e},e))}),(0,B.jsx)(p,{type:`button`,variant:`outline`,size:`xs`,onClick:()=>t(n),"data-testid":`upgrade-to-plural`,children:i(`3tXBgD6ayDg`,`Make plural…`)})]})}function k({structure:e=`plural`,pivot:t,onFlatten:n}){return(0,B.jsxs)(`div`,{className:`flex items-center gap-3 text-xs`,"data-testid":`mode-header-plural`,children:[(0,B.jsxs)(`span`,{className:`text-muted-foreground`,children:[e===`select`?i(`4EI9BSxS0Tq`,`Cases of`):i(`9LS8ciAEoo0`,`Plural pivot:`),` `,(0,B.jsx)(`span`,{className:`font-mono`,children:t})]}),(0,B.jsx)(`div`,{className:`flex-1`}),n&&(0,B.jsx)(p,{type:`button`,variant:`ghost`,size:`xs`,onClick:n,"aria-label":i(`jLmg3DTsSTt`,`Collapse plural target to flat text`),"data-testid":`flatten-plural`,children:i(`c0UkS95hUD5`,`Flatten back`)})]})}function A({structure:e,cases:t,answers:n,pivot:r,seed:i,locale:a,codes:s,bind:c,onChange:l,onFlatten:u,dataSlot:f}){let p=(0,z.useMemo)(()=>e===`select`?[...t??[]].sort((e,t)=>Number(e===`other`)-Number(t===`other`)):d(a),[e,t,a]),m=(0,z.useRef)(i?{other:i}:{}),h=(0,z.useMemo)(()=>{let e={};for(let t of p){let r=n?.[t]??n?.other;e[t]=r===void 0?T(s):o(r,s).spans}return e},[p,n,s]),g=!!u,_=()=>{let t=Object.values(m.current).some(e=>e),n=e===`select`?v(r,m.current,s):y(r,m.current,s);l(t||g?[n]:[])};return(0,z.useEffect)(()=>{g&&_()},[]),(0,B.jsxs)(`div`,{className:`space-y-2`,"data-slot":f,"data-edition-editor":e,children:[(0,B.jsx)(k,{structure:e,pivot:r,onFlatten:u?()=>u(m.current.other??``):void 0}),p.map(t=>(0,B.jsx)(j,{name:t,text:m.current[t]??``,codes:s,palette:h[t],locale:a,bind:c,slot:e===`select`?`edition-editor-select-case`:`edition-editor-plural-form`,onText:e=>{m.current={...m.current,[t]:e},_()}},t))]})}function j({name:e,text:t,codes:n,palette:r,locale:i,bind:s,slot:c,onText:l}){let[u]=(0,z.useState)(()=>o(t,n)),{handleRef:d,onFocusCapture:f}=s(`${c}:${e}`);return(0,B.jsxs)(`div`,{className:`flex gap-3`,"data-slot":c,"data-form":e,onFocusCapture:f,children:[(0,B.jsx)(`span`,{className:`mt-2 w-16 shrink-0 text-right text-xs text-muted-foreground`,translate:`no`,children:e}),(0,B.jsx)(`div`,{className:`min-w-0 flex-1 rounded-md text-sm`,style:{"--bg-tertiary":`var(--background)`},children:(0,B.jsx)(g,{initialCodedText:u.codedText,initialSpans:u.spans,sourceSpans:r,onChange:(e,t)=>l(a(e,t)),onSave:()=>{},onCancel:()=>{},compact:!0,locale:i,handleRef:d,autoFocus:!1})})]})}function M({text:e,codes:t,locale:n,reference:r,bind:i,onText:s,onSubmit:c,onCancel:l,autoFocus:u,compact:d,dataSlot:f}){let p=(0,z.useMemo)(()=>o(e,t),[e,t]),m=(0,z.useMemo)(()=>r?o(r.text,r.codes??{}).spans:p.spans,[r,p.spans]),{handleRef:h,onFocusCapture:_}=i(`flat`);return(0,B.jsx)(`div`,{"data-slot":f,"data-edition-editor":`flat`,style:{"--bg-tertiary":`var(--background)`},className:`rounded-md text-sm`,onFocusCapture:_,children:(0,B.jsx)(g,{initialCodedText:p.codedText,initialSpans:p.spans,sourceSpans:m,onChange:(e,t)=>s(a(e,t)),onSave:()=>c?.(),onCancel:()=>l?.(),compact:d,locale:n,handleRef:h,autoFocus:u})})}function N(e,t){let n=e.kind===`select`?{select:t}:{plural:t};return[...e.path,n]}function P(e,t){let{codedText:n,spans:r}=o(e,t);return h(n,r)}function F({form:e,runs:t,bind:n,onEdit:r}){let[i]=(0,z.useState)(()=>m(t)),{handleRef:a,onFocusCapture:o}=n(`plural:${e}`);return(0,B.jsx)(`div`,{"data-slot":`edition-editor-plural-form`,"data-form":e,style:{"--bg-tertiary":`var(--background)`},className:`rounded-md text-sm`,onFocusCapture:o,children:(0,B.jsx)(g,{initialCodedText:i.codedText,initialSpans:i.spans,sourceSpans:i.spans,onChange:(e,t)=>r(h(e,t)),onSave:()=>{},onCancel:()=>{},compact:!0,handleRef:a,autoFocus:!1})})}function I({content:e,structures:t,bind:n,onChange:r}){let i=(0,z.useMemo)(()=>{let e=new Map;for(let n of t)for(let[t,r]of Object.entries(n.branches)){let i=N(n,t);e.set(JSON.stringify(i),{path:i,text:r})}return e},[t]),a=(0,z.useRef)(new Map),o=()=>{let e=[];for(let[t,n]of a.current){let r=i.get(t);r&&r.text!==n&&e.push({path:r.path,text:n})}r(e)},s=(e,t)=>{a.current.set(JSON.stringify(e),t),o()};return(0,B.jsx)(B.Fragment,{children:t.map((t,r)=>t.kind===`plural`?(0,B.jsx)(L,{structure:t,codes:e.codes??{},bind:n,onBranch:(e,n)=>s(N(t,e),n)},r):(0,B.jsx)(R,{structure:t,codes:e.codes??{},bind:n,onBranch:(e,n)=>s(N(t,e),n)},r))})}function L({structure:e,codes:t,bind:n,onBranch:r}){let o=(0,z.useMemo)(()=>V.filter(t=>t in e.branches),[e.branches]),[s,l]=(0,z.useState)(()=>{let n={};for(let r of o)n[r]=P(e.branches[r],t);return[{plural:{pivot:e.pivot??``,forms:n}}]}),d=(0,z.useMemo)(()=>({editions:c(o.flatMap(n=>P(e.branches[n],t))),placeholders:[]}),[o,e.branches,t]);return(0,B.jsxs)(`div`,{className:`space-y-1`,"data-slot":`edition-editor-plural`,children:[(0,B.jsx)(`p`,{className:`text-[11px] text-muted-foreground`,children:e.pivot?i(`icOo0N4AEyQ`,`Plural forms of {pivot}`,{pivot:e.pivot}):i(`7bpzjKxSHiT`,`Plural forms`)}),(0,B.jsx)(_,{block:d,target:s,forms:o,fixedStructure:!0,renderForm:(e,t,r)=>(0,B.jsx)(F,{form:e,runs:t,bind:n,onEdit:r}),onChange:e=>{if(l(e),!u(e))return;let t=e[0].plural;for(let e of o){let n=t.forms[e]??[],i=m(n);r(e,a(i.codedText,i.spans))}}})]})}function R({structure:e,codes:t,bind:n,onBranch:r}){let s=(0,z.useMemo)(()=>Object.keys(e.branches).sort(),[e.branches]);return(0,B.jsxs)(`div`,{className:`space-y-2`,"data-slot":`edition-editor-select`,children:[(0,B.jsx)(`p`,{className:`text-[11px] text-muted-foreground`,children:e.pivot?i(`lYacCI3E2TE`,`Cases of {pivot}`,{pivot:e.pivot}):i(`fKgysSvF4WB`,`Cases`)}),s.map(i=>{let{codedText:s,spans:c}=o(e.branches[i],t),{handleRef:l,onFocusCapture:u}=n(`select:${i}`);return(0,B.jsxs)(`label`,{className:`flex gap-3`,onFocusCapture:u,children:[(0,B.jsx)(`span`,{className:`mt-2 w-20 shrink-0 text-right text-xs text-muted-foreground`,translate:`no`,children:i}),(0,B.jsx)(`div`,{className:`min-w-0 flex-1`,children:(0,B.jsx)(g,{initialCodedText:s,initialSpans:c,sourceSpans:c,onChange:(e,t)=>r(i,a(e,t)),onSave:()=>{},onCancel:()=>{},compact:!0,handleRef:l,autoFocus:!1})})]},i)})]})}var z,B,V;function H(){return(H=e((()=>{r(),z=t(),s(),f(),x(),B=n(),V=[`zero`,`one`,`two`,`few`,`many`,`other`],D.__docgenInfo={description:`The editor of one edition, over the change contract's read.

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
the person changed its structure.`},onSubmit:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Enter in a flat editor; the host saves.`},onCancel:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:`Escape in a flat editor; the host reverts.`},autoFocus:{required:!1,tsType:{name:`boolean`},description:`Take focus on mount. A surface beside keyboard navigation passes false.`,defaultValue:{value:`false`,computed:!1}},compact:{required:!1,tsType:{name:`boolean`},description:`Hide the tag palette and the inline preview.`},handleRef:{required:!1,tsType:{name:`Ref`,elements:[{name:`EditionEditorHandle`}],raw:`Ref<EditionEditorHandle>`},description:`Receives the editor's handle while it is mounted.`},"data-slot":{required:!1,tsType:{name:`string`},description:``}}}})))()}export{H as n,D as t};