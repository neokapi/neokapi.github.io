import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-B_fHUp6B.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{n as i,t as a}from"./ReviewSurface-CQE2e02j.js";import{d as o,g as s,r as c}from"./fixtures-D4_juJ5V.js";import{n as l,t as u}from"./decorators-sAuw4gyU.js";var d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),l(),c(),d=r(),t(),{expect:f,fn:p,userEvent:m,within:h}=__STORYBOOK_MODULE_TEST__,g={title:`Review/ReviewSurface`,component:a,parameters:{layout:`fullscreen`},decorators:[u(o),e=>(0,d.jsx)(`div`,{className:`flex h-[42rem] flex-col p-4`,children:(0,d.jsx)(e,{})})],args:{project:s,fileName:`messages.json`,onBack:p()}},_={},v={decorators:[u(o,{runFileCheck:async()=>[{blockId:`blk-1`,issues:[{type:`spacing`,severity:`warning`,message:`Trailing double space`},{type:`placeholder`,severity:`error`,message:`Missing {count} in the target`}]}]})]},y={play:async({canvasElement:e})=>{let t=h(e);await m.click(await t.findByTestId(`review-block-blk-1`)),await f(await t.findByTestId(`review-inspector`)).toBeInTheDocument()}},b={play:async({canvasElement:e})=>{let t=h(e);await m.click(await t.findByTestId(`review-block-blk-3`)),await f(await t.findByTestId(`review-inspector`)).toBeInTheDocument()}},x={decorators:[u(o,{concurrentEdit:{blockId:`blk-1`,locale:`fr-FR`,text:`Bienvenue dans Neokapi`}})],play:async({canvasElement:e})=>{let t=h(e),n=h(e.ownerDocument.body);await m.click(await t.findByTestId(`review-block-blk-1`)),await m.click(await n.findByTestId(`approve-blk-1`)),await f(await n.findByTestId(`stale-prompt`)).toBeInTheDocument(),await f(n.getByTestId(`stale-reapply`)).toHaveTextContent(`Approve this version`)}},S=[`Default`,`WithFindings`,`InspectorWithContext`,`InspectorWithoutContext`,`ApproveMeetsAChangedTranslation`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:`The document, read on the target locale.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(sampleBlocks, {
      runFileCheck: async () => [
        {
          blockId: "blk-1",
          issues: [
            { type: "spacing", severity: "warning", message: "Trailing double space" },
            { type: "placeholder", severity: "error", message: "Missing {count} in the target" },
          ],
        },
      ],
    }),
  ],
}`,...v.parameters?.docs?.source},description:{story:`With findings loaded, the flagged blocks are tinted where they sit.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(await canvas.findByTestId("review-block-blk-1"));
    await expect(await canvas.findByTestId("review-inspector")).toBeInTheDocument();
  },
}`,...y.parameters?.docs?.source},description:{story:`A block opened with everything the server resolved behind it: the
content-memory wording the bulk pass would otherwise apply unseen, the
findings behind its voice score with their suggestions, the last decision
and its note, and how the target was produced.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(await canvas.findByTestId("review-block-blk-3"));
    await expect(await canvas.findByTestId("review-inspector")).toBeInTheDocument();
  },
}`,...b.parameters?.docs?.source},description:{story:`The same inspector for a block nothing governs, nothing matched and nobody
has decided. Every layer names its own emptiness rather than leaving a gap.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(sampleBlocks, {
      concurrentEdit: { blockId: "blk-1", locale: "fr-FR", text: "Bienvenue dans Neokapi" },
    }),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await canvas.findByTestId("review-block-blk-1"));
    await userEvent.click(await body.findByTestId("approve-blk-1"));
    await expect(await body.findByTestId("stale-prompt")).toBeInTheDocument();
    await expect(body.getByTestId("stale-reapply")).toHaveTextContent("Approve this version");
  },
}`,...x.parameters?.docs?.source},description:{story:`Someone changes the French translation of the opened block before the
reviewer approves it. The approval is not recorded: the reviewer reads the
translation as it stands and approves that, or keeps it undecided.`,...x.parameters?.docs?.description}}}})))()}C();export{x as ApproveMeetsAChangedTranslation,_ as Default,y as InspectorWithContext,b as InspectorWithoutContext,v as WithFindings,S as __namedExportsOrder,g as default};