import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Kn as t,fu as n,qn as r,uu as i,xd as a}from"./iframe-BJ0rX3oA.js";var o,s,c,l,u,d,f;function p(){return(p=e((()=>{n(),r(),o=a(),s={title:`Foundations/ConfirmDeleteButton`,component:t,tags:[`autodocs`],args:{onDelete:()=>alert(`Deleted!`)},parameters:{docs:{description:{component:`Two-click delete button. Click once to arm, click Confirm to execute. Three modes: icon (ghost trash icon), text (Delete button), inline (small footer text).`}}}},c={name:`Icon Mode (default)`,args:{mode:`icon`}},l={name:`Text Mode`,args:{mode:`text`}},u={name:`Inline Mode (card footers)`,args:{mode:`inline`}},d={name:`All Modes Side by Side`,render:()=>o.jsxs(`div`,{className:`flex items-center gap-6`,children:[o.jsxs(`div`,{className:`text-center`,children:[o.jsx(t,{onDelete:()=>{},mode:`icon`}),o.jsx(`p`,{className:`mt-1 text-[10px] text-muted-foreground`,children:i(`J2iZi106jE`,`icon`)})]}),o.jsxs(`div`,{className:`text-center`,children:[o.jsx(t,{onDelete:()=>{},mode:`text`}),o.jsx(`p`,{className:`mt-1 text-[10px] text-muted-foreground`,children:i(`f9dCIFDjrde`,`text`)})]}),o.jsxs(`div`,{className:`text-center`,children:[o.jsx(t,{onDelete:()=>{},mode:`inline`}),o.jsx(`p`,{className:`mt-1 text-[10px] text-muted-foreground`,children:i(`crrqguhb31s`,`inline`)})]})]})},f=[`IconMode`,`TextMode`,`InlineMode`,`AllModes`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: "Icon Mode (default)",
  args: { mode: "icon" },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: "Text Mode",
  args: { mode: "text" },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: "Inline Mode (card footers)",
  args: { mode: "inline" },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: "All Modes Side by Side",
  render: () => (
    <div className="flex items-center gap-6">
      <div className="text-center">
        <ConfirmDeleteButton onDelete={() => {}} mode="icon" />
        <p className="mt-1 text-[10px] text-muted-foreground">icon</p>
      </div>
      <div className="text-center">
        <ConfirmDeleteButton onDelete={() => {}} mode="text" />
        <p className="mt-1 text-[10px] text-muted-foreground">text</p>
      </div>
      <div className="text-center">
        <ConfirmDeleteButton onDelete={() => {}} mode="inline" />
        <p className="mt-1 text-[10px] text-muted-foreground">inline</p>
      </div>
    </div>
  ),
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as AllModes,c as IconMode,u as InlineMode,l as TextMode,f as __namedExportsOrder,s as default};