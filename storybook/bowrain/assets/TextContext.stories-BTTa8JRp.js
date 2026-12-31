import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BJFAgf8r.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./TextContext-Deuf_1__.js";import{c as o,f as s}from"./parseAppError-C8rc_6f4.js";import{n as c,p as l}from"./fixtures-SKYPQWyk.js";import{n as u,t as d}from"./decorators-DTY_akL2.js";var f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),s(),u(),c(),f=r(),t(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={doc:`messages.json`,block:`u-1`},h={document:{doc:m.doc,title:`Messages`,language:`en-US`},unit:{ref:m,id:`blk-1`,role:`paragraph`,source:{rev:`r:1`,runs:[{text:`Open`}]}},ref:{...m,edition:`fr-FR`},text:{rev:`r:2`,runs:[{text:`Ouvert`}],waiting:!0},locale:`fr-FR`,marks:[{kind:`note`,id:`note-1`,ref:m,title:`This is a button. Use the verb.`,by:`Maria Schmidt`,at:`2026-12-20T09:00:00Z`}]},g={parameters:{docs:{description:{component:`What the page of a document says about the text its reader is at: the
recycled translation, what it said before, the rules and the terms that hold
for it, how it was written, how other languages say it, and the notes on it.`}}},title:`Document/This block`,component:a,args:{projectId:l.id,stream:`main`,at:h,onUse:p(),onOpen:p(),onNote:async()=>{},onRemoveNote:async()=>{}},decorators:[e=>f.jsx(`div`,{className:`w-72 p-4`,children:f.jsx(e,{})})]},_={decorators:[d()]},v={args:{onInsert:p()},decorators:[d()]},y={decorators:[d()],play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Earlier versions`})),await t.click(await e.findByRole(`button`,{name:`Other languages`})),await e.findByText(`Willkommen bei Neokapi`)}},b={args:{at:{...h,ref:m,text:h.unit.source,locale:`en-US`},onUse:void 0},decorators:[d()]},x={decorators:[d(void 0,{getReviewContext:()=>Promise.reject(new o({message:`no answer`,status:503,bodyText:``}))})]},S=[`ATranslation`,`WhileWriting`,`VersionsAndLanguages`,`TheOriginal`,`NotRead`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{ decorators: [createProvidersDecorator()] }`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { onInsert: fn() },
  decorators: [createProvidersDecorator()],
}`,...v.parameters?.docs?.source},description:{story:`While its reader types, the translation of a term is a button that writes it.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  decorators: [createProvidersDecorator()],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(await canvas.findByRole("button", { name: "Earlier versions" }));
    await userEvent.click(await canvas.findByRole("button", { name: "Other languages" }));
    await canvas.findByText("Willkommen bei Neokapi");
  },
}`,...y.parameters?.docs?.source},description:{story:`What it said before, and what it says in the other languages, unfolded.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { at: { ...at, ref, text: at.unit.source, locale: "en-US" }, onUse: undefined },
  decorators: [createProvidersDecorator()],
}`,...b.parameters?.docs?.source},description:{story:`The original has no rules of its own language here, and takes notes.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      getReviewContext: () =>
        Promise.reject(new ApiError({ message: "no answer", status: 503, bodyText: "" })),
    }),
  ],
}`,...x.parameters?.docs?.source},description:{story:`The rest is there when the rules and the history cannot be read.`,...x.parameters?.docs?.description}}}})))()}C();export{_ as ATranslation,x as NotRead,b as TheOriginal,y as VersionsAndLanguages,v as WhileWriting,S as __namedExportsOrder,g as default};