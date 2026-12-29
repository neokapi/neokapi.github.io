import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gn as t,Jn as n,Kn as r,qn as i}from"./iframe-ByVGYW8U.js";import{t as a}from"./jsx-runtime-tLXMZmm6.js";import{r as o,t as s}from"./runtime-CH0o3C3x.js";var c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{o(),n(),c=a(),l=(e,t={})=>({locale:e,total_blocks:1240,translated_blocks:1240,approved_blocks:1240,total_words:9800,translated_words:9800,percentage:100,ship_state:`established`,...t}),u=[l(`nb`),l(`de`,{approved_blocks:810,failing_checks:14,ship_state:`pending`}),l(`ja`,{translated_blocks:600,approved_blocks:0,ship_state:`pending`})],d={title:`Pages/Home/Standing`,component:t,tags:[`autodocs`],decorators:[e=>c.jsx(`div`,{className:`max-w-84`,children:c.jsx(e,{})})],args:{languages:u,link:(e,t)=>c.jsx(`a`,{href:`#language`,...t})}},f={},p={args:{languages:u.slice(0,1)}},m={args:{children:c.jsx(`span`,{className:`text-muted-foreground`,children:s(`dpAWHZ8SOJZ`,`640 blocks to draft`)})}},h={render:()=>c.jsx(i,{children:[{name:`Website`,stats:u},{name:`The handbook of the field service team in the Nordic countries`,stats:u},{name:`Release notes`,stats:[]}].map(({name:e,stats:t})=>c.jsx(r,{name:e,languages:t.length,stats:t,link:e=>c.jsx(`a`,{href:`#project`,...e})},e))})},g=[`Languages`,`OneLanguage`,`WithDrafting`,`Projects`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source},description:{story:`The languages of a project.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{ args: { languages: languages.slice(0, 1) } }`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { children: <span className="text-muted-foreground">640 blocks to draft</span> },
}`,...m.parameters?.docs?.source},description:{story:`The line under the languages says how the drafting goes.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ProjectStandings>
      {[
        { name: "Website", stats: languages },
        {
          name: "The handbook of the field service team in the Nordic countries",
          stats: languages,
        },
        { name: "Release notes", stats: [] },
      ].map(({ name, stats }) => (
        <ProjectStanding
          key={name}
          name={name}
          languages={stats.length}
          stats={stats}
          link={(props) => <a href="#project" {...props} />}
        />
      ))}
    </ProjectStandings>
  ),
}`,...h.parameters?.docs?.source},description:{story:`The projects of a workspace: a name that needs room, and one without languages.`,...h.parameters?.docs?.description}}}})))()}_();export{f as Languages,p as OneLanguage,h as Projects,m as WithDrafting,g as __namedExportsOrder,d as default};