import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{n,t as r}from"./ShipStateBadge-DKS3Q1Gk.js";var i,a,o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i=t(),a={title:`Components/ShipStateBadge`,component:r,tags:[`autodocs`],decorators:[e=>i.jsx(`div`,{style:{padding:24},children:i.jsx(e,{})})]},o={args:{state:`established`,approvedBlocks:50,totalBlocks:50,failingChecks:0}},s={args:{state:`established`,approvedBlocks:50,totalBlocks:50,termsNotGoverned:!0}},c={args:{state:`translated`,approvedBlocks:12,totalBlocks:50,failingChecks:0}},l={args:{state:`translated`,approvedBlocks:12,totalBlocks:50,termsNotGoverned:!0}},u={args:{state:`pending`,approvedBlocks:50,totalBlocks:50,termsNotCheckedBlocks:2}},d={args:{state:`pending`,approvedBlocks:3,totalBlocks:50,failingChecks:2}},f={args:{state:`pending`,approvedBlocks:40,totalBlocks:50,staleAwaitingDraft:6,staleAwaitingReview:4}},p={args:{state:`pending`,approvedBlocks:44,totalBlocks:50,rejectedAwaitingDraft:3,rejectedAwaitingPerson:1}},m={args:{state:`pending`,approvedBlocks:12,totalBlocks:50,checkPendingBlocks:38}},h={render:()=>i.jsxs(`div`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[i.jsx(r,{state:`established`,approvedBlocks:50,totalBlocks:50}),i.jsx(r,{state:`established`,approvedBlocks:50,totalBlocks:50,termsNotGoverned:!0}),i.jsx(r,{state:`translated`,approvedBlocks:12,totalBlocks:50}),i.jsx(r,{state:`pending`,approvedBlocks:3,totalBlocks:50,failingChecks:2})]})},g={render:()=>i.jsxs(`div`,{style:{display:`flex`,gap:8,alignItems:`center`},children:[i.jsx(r,{compact:!0,state:`established`,approvedBlocks:50,totalBlocks:50}),i.jsx(r,{compact:!0,state:`established`,approvedBlocks:50,totalBlocks:50,termsNotGoverned:!0}),i.jsx(r,{compact:!0,state:`translated`,approvedBlocks:12,totalBlocks:50}),i.jsx(r,{compact:!0,state:`pending`,failingChecks:1})]})},_=[`Governed`,`Approved`,`AIShippable`,`AIShippableNotGoverned`,`PendingOnTerminology`,`Pending`,`PendingOnStaleness`,`PendingOnRejection`,`PendingChecks`,`AllStates`,`Compact`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: { state: "established", approvedBlocks: 50, totalBlocks: 50, failingChecks: 0 },
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: { state: "established", approvedBlocks: 50, totalBlocks: 50, termsNotGoverned: true },
}`,...s.parameters?.docs?.source},description:{story:`Every translation is human-approved, and no terms apply to the language.`,...s.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: { state: "translated", approvedBlocks: 12, totalBlocks: 50, failingChecks: 0 },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { state: "translated", approvedBlocks: 12, totalBlocks: 50, termsNotGoverned: true },
}`,...l.parameters?.docs?.source},description:{story:`Shippable on machine review, in a language no terms govern: the tooltip says so.`,...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { state: "pending", approvedBlocks: 50, totalBlocks: 50, termsNotCheckedBlocks: 2 },
}`,...u.parameters?.docs?.source},description:{story:`Pending on terminology: terms govern the language and some blocks have no result.`,...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { state: "pending", approvedBlocks: 3, totalBlocks: 50, failingChecks: 2 },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    state: "pending",
    approvedBlocks: 40,
    totalBlocks: 50,
    staleAwaitingDraft: 6,
    staleAwaitingReview: 4,
  },
}`,...f.parameters?.docs?.source},description:{story:`Pending on staleness: what the pairs wait on, split between the loop and a reviewer.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    state: "pending",
    approvedBlocks: 44,
    totalBlocks: 50,
    rejectedAwaitingDraft: 3,
    rejectedAwaitingPerson: 1,
  },
}`,...p.parameters?.docs?.source},description:{story:`Pending on rejections: a pass owes a draft for three, and one was refused as
often as drafts are made of a text, so a person writes it.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    state: "pending",
    approvedBlocks: 12,
    totalBlocks: 50,
    checkPendingBlocks: 38,
  },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <ShipStateBadge state="established" approvedBlocks={50} totalBlocks={50} />
      <ShipStateBadge state="established" approvedBlocks={50} totalBlocks={50} termsNotGoverned />
      <ShipStateBadge state="translated" approvedBlocks={12} totalBlocks={50} />
      <ShipStateBadge state="pending" approvedBlocks={3} totalBlocks={50} failingChecks={2} />
    </div>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <ShipStateBadge compact state="established" approvedBlocks={50} totalBlocks={50} />
      <ShipStateBadge
        compact
        state="established"
        approvedBlocks={50}
        totalBlocks={50}
        termsNotGoverned
      />
      <ShipStateBadge compact state="translated" approvedBlocks={12} totalBlocks={50} />
      <ShipStateBadge compact state="pending" failingChecks={1} />
    </div>
  ),
}`,...g.parameters?.docs?.source}}}})))()}v();export{c as AIShippable,l as AIShippableNotGoverned,h as AllStates,s as Approved,g as Compact,o as Governed,d as Pending,m as PendingChecks,p as PendingOnRejection,f as PendingOnStaleness,u as PendingOnTerminology,_ as __namedExportsOrder,a as default};