import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ma as t,Na as n,Sd as r,du as i,pu as a}from"./iframe-BXZsawZb.js";function o(e){return new Date(Date.now()-e).toISOString()}function s({label:e,children:t}){return c.jsxs(`div`,{className:`flex items-baseline gap-6 text-sm`,children:[c.jsx(`span`,{className:`w-40 shrink-0 text-xs text-muted-foreground`,children:e}),t]})}var c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{a(),n(),c=r(),l={title:`Foundations/When`,component:t,parameters:{docs:{description:{component:`One rendering for an instant: the date and time in the reader's own language,
the exact instant with its zone in the tooltip, and the ISO string in the
element's \`dateTime\` for anything reading the page as data.`}},layout:`padded`},args:{iso:`2026-08-30T09:12:00Z`}},u=6e4,d=60*u,f=24*d,p={render:e=>c.jsxs(`div`,{className:`flex flex-col gap-2`,children:[c.jsx(s,{label:i(`5TRiSPDpO92`,`Default`),children:c.jsx(t,{...e})}),c.jsx(s,{label:i(`cb0qpopCVQL`,`Date only`),children:c.jsx(t,{...e,timeStyle:`none`})}),c.jsx(s,{label:i(`cF4dVfzxWFa`,`Time only`),children:c.jsx(t,{...e,dateStyle:`none`})}),c.jsx(s,{label:i(`a9ADvpv9Mbr`,`Full date, long time`),children:c.jsx(t,{...e,dateStyle:`full`,timeStyle:`long`})})]})},m={render:()=>c.jsxs(`div`,{className:`flex flex-col gap-2`,children:[c.jsx(s,{label:i(`jEy2cakNUhS`,`Inside the minute`),children:c.jsx(t,{iso:o(2e4),relative:!0})}),c.jsx(s,{label:i(`a6gXtfxf5za`,`Minutes`),children:c.jsx(t,{iso:o(3*u),relative:!0})}),c.jsx(s,{label:i(`cQJcbXNCqaO`,`Hours`),children:c.jsx(t,{iso:o(5*d),relative:!0})}),c.jsx(s,{label:i(`gizkdsL3zpr`,`Yesterday`),children:c.jsx(t,{iso:o(f),relative:!0})}),c.jsx(s,{label:i(`6tE9Dl0M3Jy`,`Weeks`),children:c.jsx(t,{iso:o(18*f),relative:!0})}),c.jsx(s,{label:i(`53Fz3tiAa7O`,`Months`),children:c.jsx(t,{iso:o(120*f),relative:!0})})]})},h={render:e=>c.jsx(`div`,{className:`flex flex-col gap-2`,children:[`en`,`fr`,`nb`,`ja`,`ar`].map(n=>c.jsx(s,{label:n,children:c.jsx(t,{...e,uiLocale:n})},n))})},g={render:()=>c.jsxs(`div`,{className:`flex flex-col gap-2`,children:[c.jsx(s,{label:i(`9cUUzhp6afp`,`Unparseable`),children:c.jsx(t,{iso:`whenever`})}),c.jsx(s,{label:i(`dCauUAEKxsQ`,`Empty`),children:c.jsx(t,{iso:``})})]})},_=[`DateAndTime`,`Relative`,`InAnotherUILanguage`,`NotADate`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div className="flex flex-col gap-2">
      <Row label="Default">
        <When {...args} />
      </Row>
      <Row label="Date only">
        <When {...args} timeStyle="none" />
      </Row>
      <Row label="Time only">
        <When {...args} dateStyle="none" />
      </Row>
      <Row label="Full date, long time">
        <When {...args} dateStyle="full" timeStyle="long" />
      </Row>
    </div>
  ),
}`,...p.parameters?.docs?.source},description:{story:`The default: a medium date and a short time, with the exact instant on hover.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-2">
      <Row label="Inside the minute">
        <When iso={ago(20_000)} relative />
      </Row>
      <Row label="Minutes">
        <When iso={ago(3 * MINUTE)} relative />
      </Row>
      <Row label="Hours">
        <When iso={ago(5 * HOUR)} relative />
      </Row>
      <Row label="Yesterday">
        <When iso={ago(DAY)} relative />
      </Row>
      <Row label="Weeks">
        <When iso={ago(18 * DAY)} relative />
      </Row>
      <Row label="Months">
        <When iso={ago(120 * DAY)} relative />
      </Row>
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:'`relative` answers "how long ago", down to "now" and up to years.',...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div className="flex flex-col gap-2">
      {["en", "fr", "nb", "ja", "ar"].map((tag) => (
        <Row key={tag} label={tag}>
          <When {...args} uiLocale={tag} />
        </Row>
      ))}
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`The instant follows the reader. One moment, named in three languages.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-2">
      <Row label="Unparseable">
        <When iso="whenever" />
      </Row>
      <Row label="Empty">
        <When iso="" />
      </Row>
    </div>
  ),
}`,...g.parameters?.docs?.source},description:{story:`A value the runtime reads as no date is returned as it was given.`,...g.parameters?.docs?.description}}}})))()}v();export{p as DateAndTime,h as InAnotherUILanguage,g as NotADate,m as Relative,_ as __namedExportsOrder,l as default};