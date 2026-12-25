import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{n as r,t as i}from"./AddTermDialog-35XDnUmG.js";import{n as a,r as o,t as s}from"./decorators-Cg3VqjY_.js";import{n as c,p as l}from"./fixtures-G5SAi_a2.js";var u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),r(),a(),c(),t(),{fn:u}=__STORYBOOK_MODULE_TEST__,d={parameters:{docs:{description:{component:`Adds words a reader selected in the original to the terms of the project.`}}},title:`Components/AddTermDialog`,component:i,args:{projectId:l.id,words:`click and collect`,sourceLocale:`en-US`,locale:`fr-FR`,onClose:u(),onAdded:u()}},f={decorators:[o]},p={decorators:[o],play:async({canvasElement:e,userEvent:t})=>{let n=e.ownerDocument;await t.click([...n.querySelectorAll(`button`)].find(e=>e.textContent===`Do not translate`))}},m={args:{locale:void 0},decorators:[o]},h={args:{known:[{id:`c-1`,term:`click and collect`}]},decorators:[o]},g={decorators:[s(void 0,{getCallerPermissions:async()=>({permissions:[`view_content`,`translate`],languages:[]})})]},_=[`BesideATranslation`,`DoNotTranslate`,`OnTheOriginal`,`WithNoTranslationYet`,`FromATranslator`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{ decorators: [withProviders] }`,...f.parameters?.docs?.source},description:{story:`Beside a translation, for a person who writes the terms.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  decorators: [withProviders],
  play: async ({ canvasElement, userEvent }) => {
    const page = canvasElement.ownerDocument;
    await userEvent.click(
      [...page.querySelectorAll("button")].find((b) => b.textContent === "Do not translate")!,
    );
  },
}`,...p.parameters?.docs?.source},description:{story:`A name that stays as it is in every language waits for approval.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{ args: { locale: undefined }, decorators: [withProviders] }`,...m.parameters?.docs?.source},description:{story:`On the original there is no language to give a translation in.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { known: [{ id: "c-1", term: "click and collect" }] },
  decorators: [withProviders],
}`,...h.parameters?.docs?.source},description:{story:`The project uses the term, and French has no word for it yet.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      getCallerPermissions: async () => ({
        permissions: ["view_content", "translate"],
        languages: [],
      }),
    }),
  ],
}`,...g.parameters?.docs?.source},description:{story:`What a translator adds is a suggestion.`,...g.parameters?.docs?.description}}}})))()}v();export{f as BesideATranslation,p as DoNotTranslate,g as FromATranslator,m as OnTheOriginal,h as WithNoTranslationYet,_ as __namedExportsOrder,d as default};