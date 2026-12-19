import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{n as r,t as i}from"./SourceProposalsDialog-Ds4L0BG4.js";import{n as a,t as o}from"./decorators-BBSZyjtx.js";var s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),r(),a(),t(),{fn:s}=__STORYBOOK_MODULE_TEST__,c=new Date(0).toISOString(),l=[{id:`sp-1`,workspace_id:`ws`,project_id:`proj-1`,stream:`main`,item_name:`ui.json`,block_id:`b1`,kind:`text-fix`,original_source:`Colour picker`,proposed_source:`Color picker`,rationale:`House style is US English.`,found_in_locale:`fr-FR`,finder_user:`reviewer-1`,status:`open`,created_at:c,updated_at:c},{id:`sp-2`,workspace_id:`ws`,project_id:`proj-1`,item_name:`marketing.json`,block_id:`b7`,kind:`mark-dnt`,original_source:`kubectl`,proposed_source:`kubectl`,found_in_locale:`de-DE`,status:`open`,created_at:c,updated_at:c}],u=[{id:`sa-1`,workspace_id:`ws`,project_id:`proj-1`,stream:`main`,item_name:`locales/en/account.json`,block_id:`b3`,kind:`approve`,original_source:`Reset your password`,proposed_source:``,finder_user:`writer-1`,unit:`reset`,source_revision:`r:0123456789abcdef`,push_job_id:`job-42`,wrote_source:!0,status:`open`,created_at:c,updated_at:c},{id:`sa-2`,workspace_id:`ws`,project_id:`proj-1`,stream:`main`,item_name:`locales/en/billing.json`,block_id:`b9`,kind:`approve`,original_source:`Your plan renews on the first day of each month. You can change or cancel it at any time from the billing page, and the change applies at the next renewal.`,proposed_source:``,finder_user:`writer-2`,unit:`renewal`,source_revision:`r:fedcba9876543210`,push_job_id:`job-43`,status:`open`,created_at:c,updated_at:c}],d={title:`Review/SourceProposalsDialog`,component:i,args:{open:!0,onOpenChange:s(),projectId:`proj-1`,localeName:e=>e===`fr-FR`?`French`:e===`de-DE`?`German`:e,onDone:s()}},f={decorators:[o(void 0,{listSourceProposals:async()=>l})]},p={decorators:[o(void 0,{listSourceProposals:async()=>[]})]},m={decorators:[o(void 0,{listSourceProposals:async()=>[...u,l[0]]})]},h={decorators:[o(void 0,{listSourceProposals:async()=>[u[0]]})]},g=[`WithProposals`,`Empty`,`WithSourceApprovals`,`OneSourceApproval`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      listSourceProposals: async () => sampleProposals,
    }),
  ],
}`,...f.parameters?.docs?.source},description:{story:`A source owner reviewing two open proposals.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      listSourceProposals: async () => [],
    }),
  ],
}`,...p.parameters?.docs?.source},description:{story:`Nothing to review.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      listSourceProposals: async () => [...sampleApprovals, sampleProposals[0]],
    }),
  ],
}`,...m.parameters?.docs?.source},description:{story:`Source approvals a push sent for review, beside a wording proposal.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  decorators: [
    createProvidersDecorator(undefined, {
      listSourceProposals: async () => [sampleApprovals[0]],
    }),
  ],
}`,...h.parameters?.docs?.source},description:{story:`One source approval and nothing else.`,...h.parameters?.docs?.description}}}})))()}_();export{p as Empty,h as OneSourceApproval,f as WithProposals,m as WithSourceApprovals,g as __namedExportsOrder,d as default};