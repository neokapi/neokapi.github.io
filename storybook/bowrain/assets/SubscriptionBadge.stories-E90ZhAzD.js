import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{a as n,r}from"./runtime-B1YQ1-U7.js";import{n as i,t as a}from"./SubscriptionBadge-RQ_mwFpH.js";var o,s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),i(),o=t(),s={title:`Billing/SubscriptionBadge`,component:a,tags:[`autodocs`]},c={args:{plan:`free`}},l={args:{plan:`team`,status:`active`}},u={args:{plan:`pro`,status:`active`}},d={args:{plan:`team`,status:`trialing`}},f={args:{plan:`enterprise`,status:`past_due`}},p={args:{plan:`team`,status:`canceled`}},m={args:{plan:`team`}},h={render:()=>o.jsx(`div`,{style:{display:`flex`,flexDirection:`column`,gap:12},children:[`free`,`pro`,`team`,`enterprise`].map(e=>[`active`,`trialing`,`past_due`,`unpaid`,`paused`,`canceled`].map(t=>o.jsx(`div`,{style:{display:`flex`,alignItems:`center`,gap:8},children:r(`97NH6QmfEQ`,`{=m0} {plan} / {status} {/=m0} {=m3}`,{"=m0":o.jsxs(`span`,{style:{width:140,fontSize:12,color:`#888`},children:[e,` / `,t]}),"=m3":o.jsx(a,{plan:e,status:t})},{plan:e,status:t})},`${e}-${t}`)))})},g=[`NoPlan`,`TeamActive`,`ProActive`,`TeamTrialing`,`EnterprisePastDue`,`TeamCanceled`,`PlanOnly`,`AllCombinations`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: { plan: "free" },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { plan: "team", status: "active" },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: { plan: "pro", status: "active" },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { plan: "team", status: "trialing" },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: { plan: "enterprise", status: "past_due" },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { plan: "team", status: "canceled" },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { plan: "team" },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {["free", "pro", "team", "enterprise"].map((plan) =>
        (["active", "trialing", "past_due", "unpaid", "paused", "canceled"] as const).map(
          (status) => (
            <div
              key={\`\${plan}-\${status}\`}
              style={{ display: "flex", alignItems: "center", gap: 8 }}
            >
              <span style={{ width: 140, fontSize: 12, color: "#888" }}>
                {plan} / {status}
              </span>
              <SubscriptionBadge plan={plan} status={status} />
            </div>
          ),
        ),
      )}
    </div>
  ),
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as AllCombinations,f as EnterprisePastDue,c as NoPlan,m as PlanOnly,u as ProActive,l as TeamActive,p as TeamCanceled,d as TeamTrialing,g as __namedExportsOrder,s as default};