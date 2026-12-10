import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{B as t,z as n}from"./iframe-BZ5atES7.js";import{t as r}from"./jsx-runtime-CGQs7z0l.js";import{r as i,t as a}from"./runtime-plRwq_zN.js";var o,s,c,l,u,d,f,p,m;function h(){return(h=e((()=>{i(),t(),o=r(),s={title:`Billing/UsageBar`,component:n,tags:[`autodocs`]},c=e=>new Date(Date.now()+e*24*60*60*1e3),l={args:{creditsUsed:49e4,creditsTotal:2e6,resetsAt:c(12)}},u={args:{creditsUsed:14e5,creditsTotal:2e6,resetsAt:c(8)}},d={args:{creditsUsed:18e5,creditsTotal:2e6,resetsAt:c(3)}},f={args:{creditsUsed:2e6,creditsTotal:2e6,resetsAt:c(14)}},p={render:()=>(0,o.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:24,maxWidth:400},children:[(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`div`,{style:{fontSize:12,marginBottom:4,color:`#888`},children:a(`5Iig2U6M11k`,`Low (24%)`)}),(0,o.jsx)(n,{creditsUsed:49e4,creditsTotal:2e6,resetsAt:c(12)})]}),(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`div`,{style:{fontSize:12,marginBottom:4,color:`#888`},children:a(`dpsP6lFuPow`,`Medium (70%)`)}),(0,o.jsx)(n,{creditsUsed:14e5,creditsTotal:2e6,resetsAt:c(8)})]}),(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`div`,{style:{fontSize:12,marginBottom:4,color:`#888`},children:a(`7AmkvIvhpiX`,`High (90%)`)}),(0,o.jsx)(n,{creditsUsed:18e5,creditsTotal:2e6,resetsAt:c(3)})]}),(0,o.jsxs)(`div`,{children:[(0,o.jsx)(`div`,{style:{fontSize:12,marginBottom:4,color:`#888`},children:a(`bvYTaxb89x4`,`Exhausted (100%)`)}),(0,o.jsx)(n,{creditsUsed:2e6,creditsTotal:2e6,resetsAt:c(14)})]})]})},m=[`LowUsage`,`MediumUsage`,`HighUsage`,`Exhausted`,`AllLevels`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    creditsUsed: 490_000,
    creditsTotal: 2_000_000,
    resetsAt: futureDate(12)
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    creditsUsed: 1_400_000,
    creditsTotal: 2_000_000,
    resetsAt: futureDate(8)
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    creditsUsed: 1_800_000,
    creditsTotal: 2_000_000,
    resetsAt: futureDate(3)
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    creditsUsed: 2_000_000,
    creditsTotal: 2_000_000,
    resetsAt: futureDate(14)
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    display: "flex",
    flexDirection: "column",
    gap: 24,
    maxWidth: 400
  }}>
      <div>
        <div style={{
        fontSize: 12,
        marginBottom: 4,
        color: "#888"
      }}>Low (24%)</div>
        <UsageBar creditsUsed={490_000} creditsTotal={2_000_000} resetsAt={futureDate(12)} />
      </div>
      <div>
        <div style={{
        fontSize: 12,
        marginBottom: 4,
        color: "#888"
      }}>Medium (70%)</div>
        <UsageBar creditsUsed={1_400_000} creditsTotal={2_000_000} resetsAt={futureDate(8)} />
      </div>
      <div>
        <div style={{
        fontSize: 12,
        marginBottom: 4,
        color: "#888"
      }}>High (90%)</div>
        <UsageBar creditsUsed={1_800_000} creditsTotal={2_000_000} resetsAt={futureDate(3)} />
      </div>
      <div>
        <div style={{
        fontSize: 12,
        marginBottom: 4,
        color: "#888"
      }}>Exhausted (100%)</div>
        <UsageBar creditsUsed={2_000_000} creditsTotal={2_000_000} resetsAt={futureDate(14)} />
      </div>
    </div>
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as AllLevels,f as Exhausted,d as HighUsage,l as LowUsage,u as MediumUsage,m as __namedExportsOrder,s as default};