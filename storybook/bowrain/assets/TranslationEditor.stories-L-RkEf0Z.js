import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./TranslationEditor-CFMbN0ur.js";import{d as o,g as s,r as c}from"./fixtures-D-RHRfdb.js";import{n as l,r as u,t as d}from"./decorators-DDRcIYKL.js";var f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),i(),c(),l(),f=r(),t(),{expect:p,fn:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Editor/Core/TranslationEditor`,component:a,tags:[`autodocs`],decorators:[u,e=>(0,f.jsx)(`div`,{style:{width:`100vw`,height:`100vh`,overflow:`auto`},children:(0,f.jsx)(e,{})})],parameters:{layout:`fullscreen`}},v={args:{project:s,fileName:`messages.json`,onBack:m()}},y={args:{project:s,fileName:`messages.json`,onBack:m(),onExport:m()}},b={args:{project:s,fileName:`messages.json`,onBack:m()},decorators:[d(o,{concurrentEdit:{blockId:`blk-1`,locale:`fr-FR`,text:`Bienvenue dans Neokapi`}})],play:async({canvasElement:e})=>{let t=g(e),n=g(e.ownerDocument.body);await h.click(await t.findByTestId(`target-display`)),await t.findByTestId(`unified-target-editor`),await h.click(t.getByTestId(`unified-save`)),await p(await n.findByTestId(`stale-prompt`)).toBeInTheDocument(),await p(n.getByTestId(`stale-current`)).toHaveTextContent(`Bienvenue dans Neokapi`)}},x={args:{project:s,fileName:`messages.json`,onBack:m()},decorators:[d(o,{failingCheck:[{rule:`terms.vocabulary`,message:`Use "Neokapi" as written, not "NeoKapi"`,fails:!0}]})],play:async({canvasElement:e})=>{let t=g(e),n=g(e.ownerDocument.body);await h.click(await t.findByTestId(`target-display`)),await t.findByTestId(`unified-target-editor`),await h.click(t.getByTestId(`unified-save`)),await p(await n.findByTestId(`gate-prompt`)).toBeInTheDocument(),await p(n.getByTestId(`check-finding`)).toHaveTextContent(`Neokapi`)}},S=[`Default`,`WithExportHandler`,`SaveMeetsAChangedTranslation`,`SaveMeetsAFailingCheck`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    project: sampleProject,
    fileName: "messages.json",
    onBack: fn(),
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    project: sampleProject,
    fileName: "messages.json",
    onBack: fn(),
    onExport: fn(),
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    project: sampleProject,
    fileName: "messages.json",
    onBack: fn(),
  },
  decorators: [
    createProvidersDecorator(sampleBlocks, {
      concurrentEdit: { blockId: "blk-1", locale: "fr-FR", text: "Bienvenue dans Neokapi" },
    }),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await canvas.findByTestId("target-display"));
    await canvas.findByTestId("unified-target-editor");
    await userEvent.click(canvas.getByTestId("unified-save"));
    await expect(await body.findByTestId("stale-prompt")).toBeInTheDocument();
    await expect(body.getByTestId("stale-current")).toHaveTextContent("Bienvenue dans Neokapi");
  },
}`,...b.parameters?.docs?.source},description:{story:`Someone saves the first block's French translation while it is open here.
Saving shows their translation beside this one and asks before anything is
written over it.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    project: sampleProject,
    fileName: "messages.json",
    onBack: fn(),
  },
  decorators: [
    createProvidersDecorator(sampleBlocks, {
      failingCheck: [
        {
          rule: "terms.vocabulary",
          message: 'Use "Neokapi" as written, not "NeoKapi"',
          fails: true,
        },
      ],
    }),
  ],
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    await userEvent.click(await canvas.findByTestId("target-display"));
    await canvas.findByTestId("unified-target-editor");
    await userEvent.click(canvas.getByTestId("unified-save"));
    await expect(await body.findByTestId("gate-prompt")).toBeInTheDocument();
    await expect(body.getByTestId("check-finding")).toHaveTextContent("Neokapi");
  },
}`,...x.parameters?.docs?.source},description:{story:`The project's checks refuse every save here. Saving shows what they found
and asks whether to go back to the wording or save it anyway.`,...x.parameters?.docs?.description}}}})))()}C();export{v as Default,b as SaveMeetsAChangedTranslation,x as SaveMeetsAFailingCheck,y as WithExportHandler,S as __namedExportsOrder,_ as default};