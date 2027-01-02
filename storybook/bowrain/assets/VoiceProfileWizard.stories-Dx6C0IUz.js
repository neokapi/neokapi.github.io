import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-BJFAgf8r.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./VoiceProfileWizard-CAPELIln.js";import{n as o,r as s}from"./decorators-WSaCF705.js";import{r as c,s as l}from"./fixtures-Qc2WxeJU.js";var u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{n(),i(),o(),c(),u=r(),t(),{fn:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Brand/VoiceProfileWizard`,component:a,tags:[`autodocs`],decorators:[s,e=>u.jsx(`div`,{style:{maxWidth:960,padding:24},children:u.jsx(e,{})})]},h={args:{onSave:d(),onCancel:d()}},g={args:{profile:l,onSave:d(),onCancel:d()}},_={args:{profile:{...l,locales:{de:{formality:`formal`,cultural_notes:`Address the reader as Sie.`,prohibited_patterns:[{regex:`\\beinfach\\b`,description:`Plays the task down`}]},ja:{sentence_length:`short`,prohibited_patterns:[]}}},onSave:d(),onCancel:d()},play:async({canvasElement:e})=>{await f.click(p(e).getByRole(`button`,{name:/Languages/}))}},v=[`CreateNew`,`EditExisting`,`Languages`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    onSave: fn(),
    onCancel: fn(),
  },
}`,...h.parameters?.docs?.source},description:{story:`Start from a blank profile — first step (Identity) shown.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    profile: sampleProfile,
    onSave: fn(),
    onCancel: fn(),
  },
}`,...g.parameters?.docs?.source},description:{story:`Edit an existing profile with all fields pre-filled.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    profile: {
      ...sampleProfile,
      locales: {
        de: {
          formality: "formal",
          cultural_notes: "Address the reader as Sie.",
          prohibited_patterns: [{ regex: "\\\\beinfach\\\\b", description: "Plays the task down" }],
        },
        ja: { sentence_length: "short", prohibited_patterns: [] },
      },
    },
    onSave: fn(),
    onCancel: fn(),
  },
  play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole("button", { name: /Languages/ }));
  },
}`,..._.parameters?.docs?.source},description:{story:`What the voice sets for a language, with one list of its own and one turned off.`,..._.parameters?.docs?.description}}}})))()}y();export{h as CreateNew,g as EditExisting,_ as Languages,v as __namedExportsOrder,m as default};