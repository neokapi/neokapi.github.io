import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./PlanCard-CRZAsPRP.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o=r(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c={title:`Billing/PlanCard`,component:a,tags:[`autodocs`],args:{onSelect:s()}},l={args:{plan:`free`,name:`Free`,price:`$0`,description:`For an individual evaluating the platform or running a single project`,credits:`200K one-time trial credits`,features:[{label:`@bravo chat (5 messages/day)`,included:!0},{label:`1 project`,included:!0},{label:`Git connectors`,included:!1},{label:`API access`,included:!1},{label:`Bring your own AI key`,included:!0}]}},u={args:{plan:`pro`,name:`Pro`,price:`$25`,period:`mo`,description:`For professionals and small teams`,credits:`2M credits / month`,recommended:!0,features:[{label:`@bravo unlimited messages`,included:!0},{label:`Up to 10 projects`,included:!0},{label:`3 seats`,included:!0},{label:`Git connectors`,included:!0},{label:`API access`,included:!0},{label:`Bring your own AI key`,included:!0},{label:`@bravo code execution`,included:!1}]}},d={args:{plan:`team`,name:`Team`,price:`$20`,period:`seat/mo`,description:`For growing teams`,credits:`8M credits / month`,features:[{label:`Everything in Pro`,included:!0},{label:`Unlimited projects`,included:!0},{label:`Unlimited seats`,included:!0},{label:`@bravo code execution`,included:!0},{label:`Custom connectors`,included:!0},{label:`SSO/SAML`,included:!1}]}},f={args:{plan:`enterprise`,name:`Enterprise`,price:`Custom`,description:`For large organizations`,credits:`Custom credit allocation`,ctaLabel:`Contact Sales`,features:[{label:`Everything in Team`,included:!0},{label:`SSO/SAML`,included:!0},{label:`Dedicated support`,included:!0},{label:`Custom agreements`,included:!0},{label:`SLA guarantees`,included:!0}]}},p={args:{plan:`pro`,name:`Pro`,price:`$25`,period:`mo`,credits:`2M credits / month`,current:!0,features:[{label:`@bravo unlimited messages`,included:!0},{label:`Up to 10 projects`,included:!0},{label:`3 seats`,included:!0}]}},m={render:()=>(0,o.jsxs)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(4, 1fr)`,gap:16,maxWidth:1200},children:[(0,o.jsx)(a,{plan:`free`,name:`Free`,price:`$0`,credits:`200K one-time trial credits`,features:[{label:`@bravo chat`,included:!0},{label:`1 project`,included:!0},{label:`Git connectors`,included:!1}]}),(0,o.jsx)(a,{plan:`pro`,name:`Pro`,price:`$25`,period:`mo`,credits:`2M credits / month`,recommended:!0,features:[{label:`Unlimited @bravo`,included:!0},{label:`10 projects`,included:!0},{label:`Git connectors`,included:!0},{label:`API access`,included:!0}]}),(0,o.jsx)(a,{plan:`team`,name:`Team`,price:`$20`,period:`seat/mo`,credits:`8M credits / month`,features:[{label:`Everything in Pro`,included:!0},{label:`Unlimited seats`,included:!0},{label:`Code execution`,included:!0}]}),(0,o.jsx)(a,{plan:`enterprise`,name:`Enterprise`,price:`Custom`,credits:`Custom`,ctaLabel:`Contact Sales`,features:[{label:`Everything in Team`,included:!0},{label:`SSO/SAML`,included:!0},{label:`Dedicated support`,included:!0}]})]})},h=[`Free`,`ProRecommended`,`Team`,`Enterprise`,`CurrentPlan`,`AllPlans`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    plan: "free",
    name: "Free",
    price: "$0",
    description: "For an individual evaluating the platform or running a single project",
    credits: "200K one-time trial credits",
    features: [
      { label: "@bravo chat (5 messages/day)", included: true },
      { label: "1 project", included: true },
      { label: "Git connectors", included: false },
      { label: "API access", included: false },
      { label: "Bring your own AI key", included: true },
    ],
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    plan: "pro",
    name: "Pro",
    price: "$25",
    period: "mo",
    description: "For professionals and small teams",
    credits: "2M credits / month",
    recommended: true,
    features: [
      { label: "@bravo unlimited messages", included: true },
      { label: "Up to 10 projects", included: true },
      { label: "3 seats", included: true },
      { label: "Git connectors", included: true },
      { label: "API access", included: true },
      { label: "Bring your own AI key", included: true },
      { label: "@bravo code execution", included: false },
    ],
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    plan: "team",
    name: "Team",
    price: "$20",
    period: "seat/mo",
    description: "For growing teams",
    credits: "8M credits / month",
    features: [
      { label: "Everything in Pro", included: true },
      { label: "Unlimited projects", included: true },
      { label: "Unlimited seats", included: true },
      { label: "@bravo code execution", included: true },
      { label: "Custom connectors", included: true },
      { label: "SSO/SAML", included: false },
    ],
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    plan: "enterprise",
    name: "Enterprise",
    price: "Custom",
    description: "For large organizations",
    credits: "Custom credit allocation",
    ctaLabel: "Contact Sales",
    features: [
      { label: "Everything in Team", included: true },
      { label: "SSO/SAML", included: true },
      { label: "Dedicated support", included: true },
      { label: "Custom agreements", included: true },
      { label: "SLA guarantees", included: true },
    ],
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    plan: "pro",
    name: "Pro",
    price: "$25",
    period: "mo",
    credits: "2M credits / month",
    current: true,
    features: [
      { label: "@bravo unlimited messages", included: true },
      { label: "Up to 10 projects", included: true },
      { label: "3 seats", included: true },
    ],
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div
      style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, maxWidth: 1200 }}
    >
      <PlanCard
        plan="free"
        name="Free"
        price="$0"
        credits="200K one-time trial credits"
        features={[
          { label: "@bravo chat", included: true },
          { label: "1 project", included: true },
          { label: "Git connectors", included: false },
        ]}
      />
      <PlanCard
        plan="pro"
        name="Pro"
        price="$25"
        period="mo"
        credits="2M credits / month"
        recommended
        features={[
          { label: "Unlimited @bravo", included: true },
          { label: "10 projects", included: true },
          { label: "Git connectors", included: true },
          { label: "API access", included: true },
        ]}
      />
      <PlanCard
        plan="team"
        name="Team"
        price="$20"
        period="seat/mo"
        credits="8M credits / month"
        features={[
          { label: "Everything in Pro", included: true },
          { label: "Unlimited seats", included: true },
          { label: "Code execution", included: true },
        ]}
      />
      <PlanCard
        plan="enterprise"
        name="Enterprise"
        price="Custom"
        credits="Custom"
        ctaLabel="Contact Sales"
        features={[
          { label: "Everything in Team", included: true },
          { label: "SSO/SAML", included: true },
          { label: "Dedicated support", included: true },
        ]}
      />
    </div>
  ),
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as AllPlans,p as CurrentPlan,f as Enterprise,l as Free,u as ProRecommended,d as Team,h as __namedExportsOrder,c as default};