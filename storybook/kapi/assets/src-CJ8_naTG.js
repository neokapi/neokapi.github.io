import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{t}from"./react-DhWBMtWe.js";import{t as n}from"./jsx-runtime-IuMkZvhw.js";import{r,t as i}from"./runtime-86joB-ox.js";import{n as a,t as o}from"./check-BOFeWMr1.js";import{t as s}from"./src-b8OZiUy8.js";import{n as c,t as l}from"./loader-circle-B7IrLQcl.js";import{n as u}from"./triangle-exclamation-point-CB0HkN2a.js";import{n as d,t as f}from"./undo-2-Bl4dIAgJ.js";import{n as p,t as m}from"./x-BMqXgXZN.js";import"./utils-DnF1GVkQ.js";import"./text-direction-BBbgNYUc.js";import{t as h}from"./button-BB8tgoY8.js";import{t as g}from"./locale-label-BtUU25MI.js";import"./tagSemantics-B2BVaJCC.js";import{O as _,S as v,_ as y,c as b,d as x,f as S,g as C,h as w,l as T,s as ee,t as E,v as D,y as te}from"./changes-CyHUI0A4.js";import{n as O}from"./editorText-SbhDRR4_.js";import{i as ne}from"./entityMarks-Bi0Ia0po.js";import{n as k}from"./FormattedSourceDisplay-B2do4ANs.js";import{n as A}from"./EntityMarkPopover-CCIva2vD.js";import{n as re}from"./EntityPopover-CLegFjct.js";import{n as ie}from"./FormatVocabularyBadge-Clag0JXP.js";import{n as ae}from"./MarkedSource-DTJ0qgpo.js";import{a as j,i as M,n as N,o as P,r as oe,t as se}from"./GatePrompt-DXtaTZr8.js";import{n as ce}from"./SourceCellDisplay-BlrDXHx4.js";import{n as le}from"./VisualEditorToolbar-D-jBup7o.js";import{n as ue}from"./VocabularyExplorer-DKb2gqZ8.js";import{n as F,t as I}from"./EditionEditor-BzdtnyM_.js";function L(){return(L=e((()=>{_()})))()}function R(){return(R=e((()=>{r(),s(),t(),v(),O(),_(),k(),u(),n()})))()}function z(){return(z=e((()=>{R(),A(),re(),ie(),k(),ae(),P(),ce(),le(),ue()})))()}function B(e,t={}){let{onApplied:n,onReload:r,rebase:i}=t,[a,o]=(0,V.useState)(!1),[s,c]=(0,V.useState)(null),[l,u]=(0,V.useState)(null),[d,f]=(0,V.useState)(null),p=(0,V.useRef)(null),m=(0,V.useRef)(null),h=(0,V.useCallback)(e=>{p.current=e,c(e)},[]),g=(0,V.useCallback)(e=>{m.current=e,u(e)},[]),_=(0,V.useCallback)(async(t,r,i)=>{let{note:a}=r;o(!0),f(null),h(null),g(null);try{let o;try{o=await e.apply({ops:t,...a?{note:a}:{},...i?{gate:i}:{}})}catch(e){return f(e instanceof Error?e.message:String(e)),r.onRefused?.(e),{status:`failed`,error:e}}if(!o)return null;if(o.status===`applied`)return await r.onApplied?.(o),await n?.(o),{status:`applied`,result:o};let s=te(o);if(s)return h({...r,ops:t,...s}),{status:`stale`,result:o};let c=S(o),l=!r.context||r.context.action===`save`;if(c&&l)return g({...r,ops:t,findings:c}),f(y(o)),{status:`gated`,result:o};f(y(o));let u=T(o),d=new ee(o,`error`in u?u.error:{code:`invalid`,message:y(o)});return r.onRefused?.(d),{status:`refused`,result:o,error:d}}finally{o(!1)}},[e,n,h,g]);return{send:(0,V.useCallback)((e,t)=>_(e,typeof t==`string`?{note:t}:t??{}),[_]),busy:a,stale:s,gated:l,error:d,reapply:(0,V.useCallback)(async e=>{let t=p.current;if(!t)return null;h(null);let{ops:n,op:r,current:a,...o}=t;return _(C(e??n,{op:r,current:a},i),o)},[_,i,h]),override:(0,V.useCallback)(async()=>{let e=m.current;if(!e)return null;g(null);let{ops:t,findings:n,...r}=e;return _(t,r,`report`)},[_,g]),discard:(0,V.useCallback)(async()=>{let e=p.current;h(null),g(null),f(null),e&&await e.onKept?.(e.current),await r?.()},[r,h,g]),clear:(0,V.useCallback)(()=>{h(null),g(null),f(null)},[h,g])}}var V;function H(){return(H=e((()=>{V=t(),E(),b()})))()}function U(){return(U=e((()=>{H(),M(),N()})))()}function de(e,t){return JSON.stringify(e)===JSON.stringify(t)}function W({sender:e,content:t,locale:n,reference:r,readOnlyReason:a,saveLabel:s,note:c,actions:u,autoFocus:d,compact:p,onEditsChange:m,"data-slot":g}){let[_,v]=(0,G.useState)([]),[y,b]=(0,G.useState)(0),x=t?`${t.ref.doc}#${t.ref.block}@${t.ref.edition??``}:${t.rev}`:``;(0,G.useEffect)(()=>{v([]),m?.([])},[x]);let S=_.length>0,C=async()=>{t&&S&&await e.send(D(t,_),c)},w=()=>{b(e=>e+1),v([]),m?.([]),e.clear()},T=async()=>{!t||_.length===0?(w(),await e.discard()):await e.reapply(D(t,_))};return(0,K.jsxs)(`div`,{className:`space-y-2`,"data-slot":g,children:[t?a?(0,K.jsxs)(`div`,{className:`space-y-1`,children:[(0,K.jsx)(j,{text:t.text,codes:t.codes,locale:n}),(0,K.jsx)(`p`,{className:`text-[11px] text-muted-foreground`,"data-slot":`edition-read-only`,children:a})]}):(0,K.jsx)(I,{content:t,locale:n,reference:r,autoFocus:d,compact:p,onChange:t=>{e.gated&&!de(t,_)&&e.clear(),v(t),m?.(t)},onSubmit:()=>void C(),onCancel:w,"data-slot":g?`${g}-editor`:void 0},`${x}:${y}`):(0,K.jsxs)(`div`,{className:`flex items-center gap-2 text-xs text-muted-foreground`,children:[(0,K.jsx)(l,{size:12,className:`animate-spin`}),i(`1UrpOeaUQE6`,`Reading…`)]}),(0,K.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[S&&(0,K.jsxs)(K.Fragment,{children:[(0,K.jsxs)(h,{size:`xs`,onClick:()=>void C(),disabled:e.busy,"data-slot":g?`${g}-save`:`edition-save`,children:[e.busy?(0,K.jsx)(l,{size:12,className:`animate-spin`}):(0,K.jsx)(o,{size:12}),s??i(`5A06aLNXvjZ`,`Save`)]}),(0,K.jsxs)(h,{variant:`outline`,size:`xs`,onClick:w,disabled:e.busy,"data-slot":g?`${g}-revert`:`edition-revert`,children:[(0,K.jsx)(f,{size:12}),i(`jhO9vy3icjO`,`Revert`)]})]}),u]}),e.stale&&(0,K.jsx)(oe,{current:e.stale.current,codes:t?.codes,locale:n,busy:e.busy,onReapply:()=>void T(),onDiscard:()=>{w(),e.discard()}}),e.gated?(0,K.jsx)(se,{findings:e.gated.findings,busy:e.busy,onOverride:()=>void e.override(),onDismiss:e.clear}):e.error&&(0,K.jsx)(`p`,{className:`text-xs text-destructive`,role:`alert`,"data-slot":`edition-refused`,children:e.error})]})}var G,K;function q(){return(q=e((()=>{r(),G=t(),a(),c(),d(),s(),E(),U(),P(),F(),K=n(),W.__docgenInfo={description:`One edition in an editor, with the save that sends it to the change service.

Save sends a set_content for each edit with the revision the editor was
given, so a change made to the content after it was read is never
overwritten unseen: the change service refuses it as stale, and the panel
shows the text as it stands and asks before applying the edit over it. A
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
}`,signature:{properties:[{key:`select`,value:{name:`SelectBranches`,required:!0}},{key:`text`,value:{name:`never`,required:!1}},{key:`noTranslate`,value:{name:`never`,required:!1}},{key:`ph`,value:{name:`never`,required:!1}},{key:`pcOpen`,value:{name:`never`,required:!1}},{key:`pcClose`,value:{name:`never`,required:!1}},{key:`sub`,value:{name:`never`,required:!1}},{key:`plural`,value:{name:`never`,required:!1}}]}}]}],raw:`ChangeRun[]`,required:!0},description:`The whole edition as runs: codes named by id and type, never data.`}]}}]}],raw:`EditionEdit[]`},name:`edits`}],return:{name:`void`}}},description:`Called whenever the person's edits change; none means the editor holds what was read.`},"data-slot":{required:!1,tsType:{name:`string`},description:``}}}})))()}function fe(e,t){if(!t||t===`source`)return x(e);let n=Object.keys(e.editions??{}).find(e=>e.toLowerCase()===t.toLowerCase());return(n?x(e,n):null)??{ref:{...e.ref,edition:t},rev:`absent`,text:``,codes:e.codes,structures:[]}}function J({client:e,doc:t,unitKey:n,side:r,sides:a,onApplied:o,onClose:s}){let[c,l]=(0,Y.useState)(null),[u,d]=(0,Y.useState)(null),[f,p]=(0,Y.useState)(r??`source`),_=f===`source`?void 0:f,v=(0,Y.useCallback)(async()=>{d(null);try{l(await w(e,t,n,_?[_]:void 0))}catch(e){d(e instanceof Error?e.message:String(e))}},[e,t,n,_]);(0,Y.useEffect)(()=>{l(null),v()},[v]);let y=B(e,{onApplied:async e=>{await v(),await o?.(e)},onReload:v}),b=c?fe(c,f):null;return(0,X.jsxs)(`div`,{className:`w-full space-y-2 rounded-md border bg-muted/30 p-3`,"data-slot":`unit-edit`,children:[(0,X.jsxs)(`div`,{className:`flex items-center gap-2 text-xs`,children:[(0,X.jsx)(`span`,{className:`font-medium`,children:i(`k1hLWocMfxw`,`Edit`)}),(0,X.jsx)(`span`,{className:`font-mono text-[11px] text-muted-foreground`,translate:`no`,children:n}),a&&a.length>1?(0,X.jsx)(`div`,{className:`flex flex-wrap items-center gap-1`,"data-slot":`unit-edit-sides`,children:a.map(e=>(0,X.jsx)(h,{variant:e===f?`default`:`outline`,size:`xs`,"aria-pressed":e===f,onClick:()=>p(e),children:e===`source`?i(`cWrSAPXY0zN`,`Source`):(0,X.jsx)(g,{locale:e,compact:!0})},e))}):_?(0,X.jsx)(g,{locale:_,compact:!0}):(0,X.jsx)(`span`,{className:`text-muted-foreground`,children:i(`cWrSAPXY0zN`,`Source`)}),(0,X.jsx)(h,{variant:`ghost`,size:`icon-xs`,className:`ml-auto`,onClick:s,"aria-label":i(`gU3lUvlgs1I`,`Close the editor`),"data-slot":`unit-edit-close`,children:(0,X.jsx)(m,{size:12})})]}),u?(0,X.jsx)(`p`,{className:`text-xs text-destructive`,role:`alert`,children:u}):(0,X.jsx)(W,{sender:y,content:b,locale:_,reference:_&&c?{text:c.text,codes:c.codes,structures:c.structures}:void 0,readOnlyReason:c&&!c.ops.includes(`set_content`)?i(`n367e5bZ27`,`This format does not write a change to this text.`):void 0,autoFocus:!0,compact:!0,"data-slot":`unit-edit`})]})}var Y,X;function Z(){return(Z=e((()=>{r(),Y=t(),p(),s(),E(),U(),q(),X=n(),J.__docgenInfo={description:`Edit one unit of a document from the document view: its source, or the
translation the view shows. It reads the unit through the change service and
saves a set_content with the revision it read, as the review pane does; the
document view only draws, and this section is the commit.`,methods:[],displayName:`UnitEditSection`,props:{client:{required:!0,tsType:{name:`ChangePort`},description:``},doc:{required:!0,tsType:{name:`string`},description:`The document, as a path the change service resolves.`},unitKey:{required:!0,tsType:{name:`string`},description:`The unit's key.`},side:{required:!1,tsType:{name:`string`},description:`The edition to edit first: "source", or a target locale key.`},sides:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`The editions the reader may switch between: "source" and the target locales.`},onApplied:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(res: ChangeResult) => void | Promise<void>`,signature:{arguments:[{type:{name:`ChangeResult`},name:`res`}],return:{name:`union`,raw:`void | Promise<void>`,elements:[{name:`void`},{name:`Promise`,elements:[{name:`void`}],raw:`Promise<void>`}]}}},description:`Called after an edit landed, so the host draws the document again.`},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``}}}})))()}function Q(){return(Q=e((()=>{F(),q(),Z()})))()}function $(){return($=e((()=>{_(),v(),O(),ne(),L(),E(),z(),U(),Q()})))()}export{q as a,W as i,J as n,H as o,Z as r,B as s,$ as t};