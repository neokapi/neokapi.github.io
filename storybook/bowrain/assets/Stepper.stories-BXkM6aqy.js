import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./react-DpqZJlYD.js";import{t as n}from"./jsx-runtime-mpJRzLmx.js";import{r,t as i}from"./runtime-DFkbU9j6.js";import{n as a,t as o}from"./stepper-Cp4jX_RI.js";function s({dark:e,children:t}){return d.jsx(`div`,{className:e?`dark`:void 0,children:d.jsxs(`div`,{className:`rounded-lg border bg-background p-4 text-foreground`,children:[d.jsx(`p`,{className:`mb-3 text-xs font-medium text-muted-foreground`,children:e?i(`eoZVGebDkJB`,`Dark`):i(`6S0F3QN0sn4`,`Light`)}),t]})})}function c({states:e,initial:t}){let n=e.map((e,t)=>({id:`step-${t+1}`,label:p[t],state:e})),[r,a]=u.useState(t);return d.jsx(o,{"aria-label":i(`6XvMggOOyZb`,`How far this context reaches`),steps:n,value:r,onChange:a})}function l(){return d.jsx(`div`,{className:`flex flex-col gap-6`,children:m.map(({name:e,states:t})=>d.jsxs(`div`,{children:[d.jsx(`p`,{className:`mb-2 text-[11px] text-muted-foreground`,children:e}),d.jsx(c,{states:t})]},e))})}var u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{r(),u=t(),a(),d=n(),f={title:`Patterns/Stepper`,component:o,parameters:{docs:{description:{component:`A ladder of steps: done, current, or still to do. The connector up to the
current step takes the primary colour. Each step is a button, and the
selected one is the step whose detail the page shows, so a reader can click
ahead and read about a step the subject has not reached. Under 480 pixels
the steps stack with the connector down the start edge.`}},layout:`padded`}},p=[`On this machine`,`Shared with your team`,`Managed on a server`],m=[{name:`First step current`,states:[`current`,`todo`,`todo`]},{name:`Second step current`,states:[`done`,`current`,`todo`]},{name:`Last step current`,states:[`done`,`done`,`current`]},{name:`Last step current, second skipped`,states:[`done`,`todo`,`current`]},{name:`Every step to do`,states:[`todo`,`todo`,`todo`]},{name:`Every step done`,states:[`done`,`done`,`done`]}],h={render:()=>d.jsxs(`div`,{className:`flex flex-col gap-4`,children:[d.jsx(s,{children:d.jsx(l,{})}),d.jsx(s,{dark:!0,children:d.jsx(l,{})})]})},g={render:()=>d.jsxs(`div`,{className:`flex flex-col gap-4`,children:[d.jsx(s,{children:d.jsx(c,{states:[`current`,`todo`,`todo`],initial:`step-3`})}),d.jsx(s,{dark:!0,children:d.jsx(c,{states:[`current`,`todo`,`todo`],initial:`step-3`})})]})},_={render:()=>d.jsx(`div`,{className:`flex flex-col gap-4`,children:[!1,!0].map(e=>d.jsx(s,{dark:e,children:d.jsx(`div`,{className:`flex flex-wrap gap-8`,children:m.slice(0,3).map(({name:e,states:t})=>d.jsxs(`div`,{className:`w-64`,children:[d.jsx(`p`,{className:`mb-2 text-[11px] text-muted-foreground`,children:e}),d.jsx(c,{states:t})]},e))})},String(e)))})},v={render:()=>d.jsx(s,{children:d.jsx(o,{"aria-label":i(`gYn8y6O2jab`,`Release`),steps:[{id:`draft`,label:`Drafted by the assistant`,state:`done`},{id:`review`,label:`Reviewed by a person who owns the voice profile`,state:`current`},{id:`publish`,label:`Published`,state:`todo`}]})})},y=[`States`,`ClickedAhead`,`Stacked`,`LongLabels`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-4">
      <Panel>
        <Combinations />
      </Panel>
      <Panel dark>
        <Combinations />
      </Panel>
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`Every combination of states, in both themes.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-4">
      <Panel>
        <Live states={["current", "todo", "todo"]} initial="step-3" />
      </Panel>
      <Panel dark>
        <Live states={["current", "todo", "todo"]} initial="step-3" />
      </Panel>
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:`The reader has clicked ahead: the third step is selected while the first is current.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-4">
      {[false, true].map((dark) => (
        <Panel key={String(dark)} dark={dark}>
          <div className="flex flex-wrap gap-8">
            {COMBINATIONS.slice(0, 3).map(({ name, states }) => (
              <div key={name} className="w-64">
                <p className="mb-2 text-[11px] text-muted-foreground">{name}</p>
                <Live states={states} />
              </div>
            ))}
          </div>
        </Panel>
      ))}
    </div>
  ),
}`,..._.parameters?.docs?.source},description:{story:`Narrower than 480 pixels, the steps stack with the connector down the start edge.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Panel>
      <Stepper
        aria-label="Release"
        steps={[
          { id: "draft", label: "Drafted by the assistant", state: "done" },
          {
            id: "review",
            label: "Reviewed by a person who owns the voice profile",
            state: "current",
          },
          { id: "publish", label: "Published", state: "todo" },
        ]}
      />
    </Panel>
  ),
}`,...v.parameters?.docs?.source},description:{story:`A long name wraps under its dot rather than pushing the next step aside.`,...v.parameters?.docs?.description}}}})))()}b();export{g as ClickedAhead,v as LongLabels,_ as Stacked,h as States,y as __namedExportsOrder,f as default};