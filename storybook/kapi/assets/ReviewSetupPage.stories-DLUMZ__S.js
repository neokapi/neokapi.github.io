import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{Dn as t,_u as n,hu as r,s as i,wn as a}from"./iframe-C5zrylxh.js";import{t as o}from"./jsx-runtime-IuMkZvhw.js";import{a as s,n as c,r as l,t as u}from"./knownLocales-DVsl5ozo.js";function d({project:e,onUpdate:n}){return(0,f.jsxs)(a,{width:`narrow`,"data-slot":`review-setup-page`,children:[(0,f.jsx)(t,{help:`languages`,title:r(`gOsTeJNbyu6`,`Review`),subtitle:r(`5OS750IBhzw`,`Add a language to translate into. Translations to review appear here, with content memory and coverage.`)}),(0,f.jsx)(l,{project:e,onUpdate:n,untitled:!0})]})}var f;function p(){return(p=e((()=>{n(),i(),s(),f=o(),d.__docgenInfo={description:`Review's empty state: one line and the languages section.`,methods:[],displayName:`ReviewSetupPage`,props:{project:{required:!0,tsType:{name:`KapiProject`},description:``},onUpdate:{required:!0,tsType:{name:`signature`,type:`function`,raw:`(project: KapiProject) => void`,signature:{arguments:[{type:{name:`KapiProject`},name:`project`}],return:{name:`void`}}},description:``}}}})))()}var m,h,g,_,v;function y(){return(y=e((()=>{p(),c(),{fn:m}=__STORYBOOK_MODULE_TEST__,h={title:`Pages/ReviewSetupPage`,component:d,tags:[`autodocs`],decorators:[u],args:{onUpdate:m()}},g={args:{project:{version:`v1`,name:`Handbook`,defaults:{source_language:`en-US`},collections:[{name:`Handbook`,content:[{path:`docs/**/*.md`}]}]}}},_={args:{project:{version:`v1`,name:`Handbook`,collections:[{name:`Handbook`,content:[{path:`docs/**/*.md`}]}]}}},v=[`SourceOnly`,`NothingSet`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      version: "v1",
      name: "Handbook",
      defaults: {
        source_language: "en-US"
      },
      collections: [{
        name: "Handbook",
        content: [{
          path: "docs/**/*.md"
        }]
      }]
    }
  }
}`,...g.parameters?.docs?.source},description:{story:`What Review shows on a project with one language.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    project: {
      version: "v1",
      name: "Handbook",
      collections: [{
        name: "Handbook",
        content: [{
          path: "docs/**/*.md"
        }]
      }]
    }
  }
}`,..._.parameters?.docs?.source},description:{story:`No source language set yet either.`,..._.parameters?.docs?.description}}}})))()}y();export{_ as NothingSet,g as SourceOnly,v as __namedExportsOrder,h as default};