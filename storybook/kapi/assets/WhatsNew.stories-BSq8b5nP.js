import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Kd as t,pd as n,qd as r}from"./iframe-CVR8Yty4.js";import{n as i,r as a,t as o}from"./WhatsNew-dBkKFaI3.js";import{d as s,i as c,n as l,o as u,s as d,t as f,u as p}from"./standings-BfLGVzcS.js";function m({standings:e,onOpen:t}){return(0,h.jsxs)(`div`,{className:`space-y-8`,children:[(0,h.jsx)(i,{standings:e}),(0,h.jsx)(o,{standings:e,onOpen:t})]})}var h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{t(),a(),p(),h=n(),r(),{fn:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/WhatsNew`,component:m,tags:[`autodocs`],args:{onOpen:g()},decorators:[e=>(0,h.jsx)(`div`,{className:`mx-auto max-w-4xl p-6`,children:(0,h.jsx)(e,{})})]},v={theme:`dark`},y={args:{standings:u}},b={args:y.args,globals:v},x={args:{standings:d}},S={args:x.args,globals:v},C={args:{standings:[{...l,latest:{...l.latest,new_by_theme:{names:2,words:1,writing:1,memory:3}},conflicts:2},s({project:`prj_quiet`,project_name:`Release Notes`,rules:4,suggested:6,latest:{actor:{kind:`person`,name:`Ingrid Solberg`,session:`day-3`},at:new Date(Date.now()-18e7).toISOString(),working:!1,recorded:6,corrected:0}})]}},w={args:C.args,globals:v},T={args:{standings:[f]}},E={args:{standings:c}},D=[`OneProjectWorking`,`OneProjectWorkingDark`,`SeveralProjects`,`SeveralProjectsDark`,`EveryKind`,`EveryKindDark`,`NothingNew`,`NothingRecorded`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{ args: { standings: ONE_WORKING } }`,...y.parameters?.docs?.source},description:{story:`One project with four new items while claude-code is working in it: its
mark, a working chip with a live dot, and a chip for each kind it suggested.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{ args: OneProjectWorking.args, globals: dark }`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{ args: { standings: SEVERAL } }`,...x.parameters?.docs?.source},description:{story:`Several projects, newest session first. KapiMart has a disagreement, so it
carries the warning chip and reads Decide, and "needs you" is the one count
in the warning ink.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{ args: SeveralProjects.args, globals: dark }`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    standings: [
      {
        ...KAPIMART,
        latest: {
          ...KAPIMART.latest!,
          new_by_theme: { names: 2, words: 1, writing: 1, memory: 3 },
        },
        conflicts: 2,
      },
      standing({
        project: "prj_quiet",
        project_name: "Release Notes",
        rules: 4,
        suggested: 6,
        latest: {
          actor: { kind: "person", name: "Ingrid Solberg", session: "day-3" },
          at: new Date(Date.now() - 50 * 3_600_000).toISOString(),
          working: false,
          recorded: 6,
          corrected: 0,
        },
      }),
    ],
  },
}`,...C.parameters?.docs?.source},description:{story:`A session that suggested one of every kind, and a project whose latest session
said nothing about kinds, so its chip counts its suggestions.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: EveryKind.args, globals: dark }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{ args: { standings: [FIELD_GUIDE] } }`,...T.parameters?.docs?.source},description:{story:`Projects hold rules and nothing is new: the counts stay, and What's new says so in one line.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: { standings: NOTHING } }`,...E.parameters?.docs?.source},description:{story:`Nothing is recorded in any project yet: zeros, and one line saying what will appear.`,...E.parameters?.docs?.description}}}})))()}O();export{C as EveryKind,w as EveryKindDark,T as NothingNew,E as NothingRecorded,y as OneProjectWorking,b as OneProjectWorkingDark,x as SeveralProjects,S as SeveralProjectsDark,D as __namedExportsOrder,_ as default};