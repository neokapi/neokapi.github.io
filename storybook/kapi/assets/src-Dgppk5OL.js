import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{Dl as t,Hc as n,Mc as r,Oa as i,Ol as a,Zo as o,au as s,hu as c,jc as l,ou as u,pu as d,s as f}from"./iframe-ByZk6BUp.js";import{t as p}from"./react-DhWBMtWe.js";import{t as m}from"./jsx-runtime-IuMkZvhw.js";import{n as h,t as g}from"./undo-2-DsAUYObo.js";import{A as _,_ as v,b as y,d as b,l as x,m as S,n as C,p as w,r as T,t as ee,u as E,v as te,w as D,x as ne,y as O}from"./PlaceholderText-Ce1TMfUK.js";import{n as re}from"./editorText-CCkGqaI_.js";import{i as ie}from"./entityMarks-ClOmsqZy.js";import{n as k}from"./FormattedSourceDisplay-CHPuoKJl.js";import{n as ae}from"./EntityMarkPopover-mmNF-iJV.js";import{n as oe}from"./EntityPopover-BhnFgFSW.js";import{n as se}from"./FormatVocabularyBadge-DTA5jlPL.js";import{n as ce}from"./MarkedSource-C5LhMlZh.js";import{n as le}from"./SourceCellDisplay-txXh59oS.js";import{n as ue}from"./VisualEditorToolbar-gDlx89vg.js";import{n as de}from"./VocabularyExplorer-WkF9h6WH.js";import{i as fe,n as pe,r as me,t as he}from"./GatePrompt-Dp-LohED.js";import{n as A,t as ge}from"./EditionEditor-De1DmLzN.js";var j,M,N;function P(){return(P=e((()=>{j={qps:{table:{A:`À`,B:`Ḃ`,C:`Ć`,D:`Ḋ`,E:`É`,F:`Ḟ`,G:`Ĝ`,H:`Ĥ`,I:`Î`,J:`Ĵ`,K:`Ḱ`,L:`Ĺ`,M:`Ḿ`,N:`Ñ`,O:`Ö`,P:`Ṕ`,Q:`Q̇`,R:`Ŕ`,S:`Š`,T:`Ť`,U:`Ü`,V:`Ṽ`,W:`Ŵ`,X:`Ẋ`,Y:`Ý`,Z:`Ž`,a:`à`,b:`ḃ`,c:`ć`,d:`ḋ`,e:`é`,f:`ḟ`,g:`ĝ`,h:`ĥ`,i:`î`,j:`ĵ`,k:`ḱ`,l:`ĺ`,m:`ḿ`,n:`ñ`,o:`ö`,p:`ṕ`,q:`q̇`,r:`ŕ`,s:`š`,t:`ť`,u:`ü`,v:`ṽ`,w:`ŵ`,x:`ẋ`,y:`ý`,z:`ž`},prefix:`▒ `,suffix:` ▒`,expansion:0},qpa:{table:{A:`Ạ`,B:`Ḅ`,C:`Ç`,D:`Ḍ`,E:`Ẹ`,F:`F̣`,G:`Ģ`,H:`Ḥ`,I:`Ị`,J:`J̣`,K:`Ḳ`,L:`Ḷ`,M:`Ṃ`,N:`Ṇ`,O:`Ọ`,P:`P̣`,Q:`Q̣`,R:`Ṛ`,S:`Ṣ`,T:`Ṭ`,U:`Ụ`,V:`Ṿ`,W:`Ẉ`,X:`X̣`,Y:`Ỵ`,Z:`Ẓ`,a:`ạ`,b:`ḅ`,c:`ç`,d:`ḍ`,e:`ẹ`,f:`f̣`,g:`g̣`,h:`ḥ`,i:`ị`,j:`j̣`,k:`ḳ`,l:`ḷ`,m:`ṃ`,n:`ṇ`,o:`ọ`,p:`p̣`,q:`q̣`,r:`ṛ`,s:`ṣ`,t:`ṭ`,u:`ụ`,v:`ṿ`,w:`ẉ`,x:`x̣`,y:`ỵ`,z:`ẓ`},prefix:`⟦ `,suffix:` ⟧`,expansion:`auto`}},M=`%(?:%|(?:\\([^)]+\\))?(?:\\[\\d+\\])?[-+#0]*(?:\\d+\\$)?(?:\\*|\\d+)?(?:\\.(?:\\*|\\d+)?)?(?:hh|h|ll|l|L|q|j|z|t)?[A-Za-z@])`,N=`</?[A-Za-z][A-Za-z0-9:_-]*(?:\\s+[^<>]*?)?\\s*/?>`})))()}function F(){return(F=e((()=>{c(),P(),j.qps.table,RegExp(`^${M}`),RegExp(`^${N}`)})))()}function I(){return(I=e((()=>{F()})))()}function L(){return(L=e((()=>{_()})))()}function R(){return(R=e((()=>{c(),f(),p(),D(),re(),_(),k(),n(),m()})))()}function z(){return(z=e((()=>{R(),ae(),oe(),se(),k(),ce(),C(),le(),ue(),de()})))()}function B(e,t={}){let{onApplied:n,onReload:r,rebase:i}=t,[a,o]=(0,V.useState)(!1),[s,c]=(0,V.useState)(null),[l,u]=(0,V.useState)(null),[d,f]=(0,V.useState)(null),p=(0,V.useRef)(null),m=(0,V.useRef)(null),h=(0,V.useCallback)(e=>{p.current=e,c(e)},[]),g=(0,V.useCallback)(e=>{m.current=e,u(e)},[]),_=(0,V.useCallback)(async(t,r,i)=>{let{note:a}=r;o(!0),f(null),h(null),g(null);try{let o;try{o=await e.apply({ops:t,...a?{note:a}:{},...i?{gate:i}:{}})}catch(e){return f(e instanceof Error?e.message:String(e)),r.onRefused?.(e),{status:`failed`,error:e}}if(!o)return null;if(o.status===`applied`)return await r.onApplied?.(o),await n?.(o),{status:`applied`,result:o};let s=ne(o);if(s)return h({...r,ops:t,...s}),{status:`stale`,result:o};let c=S(o),l=!r.context||r.context.action===`save`;if(c&&l)return g({...r,ops:t,findings:c}),f(O(o)),{status:`gated`,result:o};f(O(o));let u=b(o),d=new x(o,`error`in u?u.error:{code:`invalid`,message:O(o)});return r.onRefused?.(d),{status:`refused`,result:o,error:d}}finally{o(!1)}},[e,n,h,g]);return{send:(0,V.useCallback)((e,t)=>_(e,typeof t==`string`?{note:t}:t??{}),[_]),busy:a,stale:s,gated:l,error:d,reapply:(0,V.useCallback)(async e=>{let t=p.current;if(!t)return null;h(null);let{ops:n,op:r,current:a,...o}=t;return _(te(e??n,{op:r,current:a},i),o)},[_,i,h]),override:(0,V.useCallback)(async()=>{let e=m.current;if(!e)return null;g(null);let{ops:t,findings:n,...r}=e;return _(t,r,`report`)},[_,g]),discard:(0,V.useCallback)(async()=>{let e=p.current;h(null),g(null),f(null),e&&await e.onKept?.(e.current),await r?.()},[r,h,g]),clear:(0,V.useCallback)(()=>{h(null),g(null),f(null)},[h,g])}}var V;function H(){return(H=e((()=>{V=p(),T(),E()})))()}function U(){return(U=e((()=>{H(),fe(),pe()})))()}function _e(e,t){return JSON.stringify(e)===JSON.stringify(t)}function W({sender:e,content:n,locale:r,reference:i,readOnlyReason:a,saveLabel:c,note:l,actions:u,autoFocus:f,compact:p,onEditsChange:m,"data-slot":h}){let[_,v]=(0,G.useState)([]),[b,x]=(0,G.useState)(0),S=n?`${n.ref.doc}#${n.ref.block}@${n.ref.edition??``}:${n.rev}`:``;(0,G.useEffect)(()=>{v([]),m?.([])},[S]);let C=_.length>0,w=async()=>{n&&C&&await e.send(y(n,_),l)},T=()=>{x(e=>e+1),v([]),m?.([]),e.clear()},E=async()=>{!n||_.length===0?(T(),await e.discard()):await e.reapply(y(n,_))};return(0,K.jsxs)(`div`,{className:`space-y-2`,"data-slot":h,children:[n?a?(0,K.jsxs)(`div`,{className:`space-y-1`,children:[(0,K.jsx)(ee,{text:n.text,codes:n.codes,locale:r}),(0,K.jsx)(`p`,{className:`text-[11px] text-muted-foreground`,"data-slot":`edition-read-only`,children:a})]}):(0,K.jsx)(ge,{content:n,locale:r,reference:i,autoFocus:f,compact:p,onChange:t=>{e.gated&&!_e(t,_)&&e.clear(),v(t),m?.(t)},onSubmit:()=>void w(),onCancel:T,"data-slot":h?`${h}-editor`:void 0},`${S}:${b}`):(0,K.jsxs)(`div`,{className:`flex items-center gap-2 text-xs text-muted-foreground`,children:[(0,K.jsx)(t,{size:12,className:`animate-spin`}),d(`1UrpOeaUQE6`,`Reading…`)]}),(0,K.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[C&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(o,{size:`xs`,onClick:()=>void w(),disabled:e.busy,"data-slot":h?`${h}-save`:`edition-save`,children:[e.busy?(0,K.jsx)(t,{size:12,className:`animate-spin`}):(0,K.jsx)(s,{size:12}),c??d(`5A06aLNXvjZ`,`Save`)]}),(0,K.jsxs)(o,{variant:`outline`,size:`xs`,onClick:T,disabled:e.busy,"data-slot":h?`${h}-revert`:`edition-revert`,children:[(0,K.jsx)(g,{size:12}),d(`jhO9vy3icjO`,`Revert`)]})]}),u]}),e.stale&&(0,K.jsx)(me,{current:e.stale.current,codes:n?.codes,locale:r,busy:e.busy,onReapply:()=>void E(),onDiscard:()=>{T(),e.discard()}}),e.gated?(0,K.jsx)(he,{findings:e.gated.findings,busy:e.busy,onOverride:()=>void e.override(),onDismiss:e.clear}):e.error&&(0,K.jsx)(`p`,{className:`text-xs text-destructive`,role:`alert`,"data-slot":`edition-refused`,children:e.error})]})}var G,K;function q(){return(q=e((()=>{c(),G=p(),u(),a(),h(),f(),T(),U(),C(),A(),K=m(),W.__docgenInfo={description:`One edition in an editor, with the save that sends it to the change service.

Save sends a set_content for each edit with the revision the editor was
given, so a change made to the content after it was read is never
overwritten unseen. The change service refuses such an edit as stale, and
the panel shows the text as it stands and asks before applying the edit. A
save a rule in force refuses shows what the check found, and the person may
save that change anyway until they change its wording. Revert starts the
editor over from what was read.`,methods:[],displayName:`EditionEditPanel`,props:{sender:{required:!0,tsType:{name:`ChangeSender`},description:`Sends the change sets, and holds a stale refusal for the prompt.`},content:{required:!0,tsType:{name:`union`,raw:`EditionContent | null`,elements:[{name:`EditionContent`},{name:`null`}]},description:`The edition as read, or null while it loads.`},locale:{required:!1,tsType:{name:`string`},description:`The language the edition is written in.`},reference:{required:!1,tsType:{name:`EditionEditorProps["reference"]`,raw:`EditionEditorProps["reference"]`},description:`The content a translation answers to (its source), for the tag palette.`},readOnlyReason:{required:!1,tsType:{name:`string`},description:`Why the edition cannot be edited here; it is shown read-only with the reason.`},saveLabel:{required:!1,tsType:{name:`string`},description:`The label of the save button.`},note:{required:!1,tsType:{name:`string`},description:`The note a saved change set carries into history.`},actions:{required:!1,tsType:{name:`ReactNode`},description:`Actions beside save and revert (the AI actions on a translation).`},autoFocus:{required:!1,tsType:{name:`boolean`},description:``},compact:{required:!1,tsType:{name:`boolean`},description:``},onEditsChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(edits: EditionEdit[]) => void`,signature:{arguments:[{type:{name:`Array`,elements:[{name:`union`,raw:`| {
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
}`,signature:{properties:[{key:`select`,value:{name:`SelectBranches`,required:!0}},{key:`text`,value:{name:`never`,required:!1}},{key:`noTranslate`,value:{name:`never`,required:!1}},{key:`ph`,value:{name:`never`,required:!1}},{key:`pcOpen`,value:{name:`never`,required:!1}},{key:`pcClose`,value:{name:`never`,required:!1}},{key:`sub`,value:{name:`never`,required:!1}},{key:`plural`,value:{name:`never`,required:!1}}]}}]}],raw:`ChangeRun[]`,required:!0},description:`The whole edition as runs: codes named by id and type, never data.`}]}}]}],raw:`EditionEdit[]`},name:`edits`}],return:{name:`void`}}},description:`Called whenever the person's edits change; none means the editor holds what was read.`},"data-slot":{required:!1,tsType:{name:`string`},description:``}}}})))()}function ve(e,t){if(!t||t===`source`)return w(e);let n=Object.keys(e.editions??{}).find(e=>e.toLowerCase()===t.toLowerCase());return(n?w(e,n):null)??{ref:{...e.ref,edition:t},rev:`absent`,text:``,codes:e.codes,structures:[]}}function J({client:e,doc:t,unitKey:n,side:r,sides:a,onApplied:s,onClose:c}){let[u,f]=(0,Y.useState)(null),[p,m]=(0,Y.useState)(null),[h,g]=(0,Y.useState)(r??`source`),_=h===`source`?void 0:h,y=(0,Y.useCallback)(async()=>{m(null);try{f(await v(e,t,n,_?[_]:void 0))}catch(e){m(e instanceof Error?e.message:String(e))}},[e,t,n,_]);(0,Y.useEffect)(()=>{f(null),y()},[y]);let b=B(e,{onApplied:async e=>{await y(),await s?.(e)},onReload:y}),x=u?ve(u,h):null;return(0,X.jsxs)(`div`,{className:`w-full space-y-2 rounded-md border bg-muted/30 p-3`,"data-slot":`unit-edit`,children:[(0,X.jsxs)(`div`,{className:`flex items-center gap-2 text-xs`,children:[(0,X.jsx)(`span`,{className:`font-medium`,children:d(`k1hLWocMfxw`,`Edit`)}),(0,X.jsx)(`span`,{className:`font-mono text-[11px] text-muted-foreground`,translate:`no`,children:n}),a&&a.length>1?(0,X.jsx)(`div`,{className:`flex flex-wrap items-center gap-1`,"data-slot":`unit-edit-sides`,children:a.map(e=>(0,X.jsx)(o,{variant:e===h?`default`:`outline`,size:`xs`,"aria-pressed":e===h,onClick:()=>g(e),children:e===`source`?d(`cWrSAPXY0zN`,`Source`):(0,X.jsx)(i,{locale:e,compact:!0})},e))}):_?(0,X.jsx)(i,{locale:_,compact:!0}):(0,X.jsx)(`span`,{className:`text-muted-foreground`,children:d(`cWrSAPXY0zN`,`Source`)}),(0,X.jsx)(o,{variant:`ghost`,size:`icon-xs`,className:`ml-auto`,onClick:c,"aria-label":d(`gU3lUvlgs1I`,`Close the editor`),"data-slot":`unit-edit-close`,children:(0,X.jsx)(l,{size:12})})]}),p?(0,X.jsx)(`p`,{className:`text-xs text-destructive`,role:`alert`,children:p}):(0,X.jsx)(W,{sender:b,content:x,locale:_,reference:_&&u?{text:u.text,codes:u.codes,structures:u.structures}:void 0,readOnlyReason:u&&!u.ops.includes(`set_content`)?d(`n367e5bZ27`,`This format does not write a change to this text.`):void 0,autoFocus:!0,compact:!0,"data-slot":`unit-edit`})]})}var Y,X;function Z(){return(Z=e((()=>{c(),Y=p(),r(),f(),T(),U(),q(),X=m(),J.__docgenInfo={description:`Edit one unit of a document from the document view: its source, or the
translation the view shows. It reads the unit through the change service and
saves a set_content with the revision it read, as the review pane does; the
document view only draws, and this section is the commit.`,methods:[],displayName:`UnitEditSection`,props:{client:{required:!0,tsType:{name:`ChangePort`},description:``},doc:{required:!0,tsType:{name:`string`},description:`The document, as a path the change service resolves.`},unitKey:{required:!0,tsType:{name:`string`},description:`The unit's key.`},side:{required:!1,tsType:{name:`string`},description:`The edition to edit first: "source", or a target locale key.`},sides:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`The editions the reader may switch between: "source" and the target locales.`},onApplied:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(res: ChangeResult) => void | Promise<void>`,signature:{arguments:[{type:{name:`ChangeResult`},name:`res`}],return:{name:`union`,raw:`void | Promise<void>`,elements:[{name:`void`},{name:`Promise`,elements:[{name:`void`}],raw:`Promise<void>`}]}}},description:`Called after an edit landed, so the host draws the document again.`},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}function Q(){return(Q=e((()=>{A(),q(),Z()})))()}function $(){return($=e((()=>{_(),D(),re(),ie(),I(),L(),T(),z(),U(),Q()})))()}export{q as a,W as i,J as n,H as o,Z as r,B as s,$ as t};