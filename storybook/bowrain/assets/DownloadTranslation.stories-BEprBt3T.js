import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{c as t,f as n}from"./parseAppError-qzXQz_05.js";import{n as r,t as i}from"./DownloadTranslation-BcR5BUwN.js";import{n as a,p as o}from"./fixtures-CQuAKav8.js";import{n as s,t as c}from"./decorators-Cd_PtTD-.js";var l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{r(),n(),s(),a(),l={texts:11,translated:8,waiting:3,writable:!0,file_name:`proposal.nb.docx`},u={parameters:{docs:{description:{component:`An uploaded document in another language, as a file. The server keeps the
texts and not the file, so the person chooses the original again.`}}},title:`Document/Download translation`,component:i,args:{project:{...o,editable:!0,collections:[]},stream:`main`,item:`proposal.docx`,locale:`nb`},play:async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Download translation`}))}},d=e=>({decorators:[c(void 0,e)]}),f=d({getFileTranslation:async()=>l}),p=d({getFileTranslation:async()=>({...l,translated:0,waiting:11})}),m=d({getFileTranslation:async()=>({...l,writable:!1})}),h=async({canvas:e,userEvent:t})=>{await t.click(await e.findByRole(`button`,{name:`Download translation`}));let n=await new Promise(e=>{let t=()=>{let n=document.querySelector(`[data-slot="original-file"]`);n?e(n):setTimeout(t,20)};t()});await t.upload(n,new File([`…`],`proposal.docx`))},g={play:h,...d({getFileTranslation:async()=>l,translateFile:async()=>{throw new t({message:``,status:409,code:`file_differs`,details:{matched:10,in_file:12,in_document:11},bodyText:``})}})},_={play:h,...d({getFileTranslation:async()=>l,translateFile:async()=>{throw new t({message:``,status:422,code:`file_unreadable`,bodyText:``})}})},v=[`Ready`,`NothingReady`,`OnlyRead`,`AnotherVersion`,`NotReadable`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`on({ getFileTranslation: async () => about })`,...f.parameters?.docs?.source},description:{story:`Some texts are approved, and the others wait for a reviewer.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`on({
  getFileTranslation: async () => ({ ...about, translated: 0, waiting: 11 }),
})`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`on({
  getFileTranslation: async () => ({ ...about, writable: false }),
})`,...m.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: choose,
  ...on({
    getFileTranslation: async () => about,
    translateFile: async () => {
      throw new ApiError({
        message: "",
        status: 409,
        code: "file_differs",
        details: { matched: 10, in_file: 12, in_document: 11 },
        bodyText: "",
      });
    },
  }),
}`,...g.parameters?.docs?.source},description:{story:`The chosen file is a newer version of the document.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  play: choose,
  ...on({
    getFileTranslation: async () => about,
    translateFile: async () => {
      throw new ApiError({ message: "", status: 422, code: "file_unreadable", bodyText: "" });
    },
  }),
}`,..._.parameters?.docs?.source}}}})))()}y();export{g as AnotherVersion,_ as NotReadable,p as NothingReady,m as OnlyRead,f as Ready,v as __namedExportsOrder,u as default};