import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./react-D_lY8FQD.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{t as a}from"./src-Bd9tIWXt.js";import{r as o,t as s}from"./runtime-DV-aikmF.js";import{t as c}from"./button-DbB3gZmL.js";import{n as l,t as u}from"./MergeConfirmDialog-pgAYCEht.js";import{n as d,t as f}from"./decorators-CZTSbOqP.js";import{i as p,t as m}from"./voiceHubFixtures-Cw-xg-Bm.js";function h(){let[e,t]=g.useState(!0);return _.jsxs(`div`,{style:{padding:24},children:[_.jsx(c,{onClick:()=>t(!0),children:s(`drT7M0TcYw`,`Merge experiment`)}),_.jsx(u,{open:e,onOpenChange:t,changesetId:`cs-1`,changesetName:`Retire ‘utilize’`,onMerged:v()})]})}var g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),o(),g=r(),a(),l(),m(),d(),_=i(),t(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={total_blocks:1280,affected_blocks:34,new_violations:12,resolved:7,words:210,projects:[{project_id:`p-web`,project_name:`Marketing Website`,affected_blocks:22,new_violations:8,resolved:5,words:140,collections:[]}],samples:[]},b={title:`Context/Experiments/MergeConfirmDialog`,component:u,parameters:{layout:`centered`}},x={changeset_id:`cs-1`,revisions_created:2,pilots_stopped:1,applied_ops:[1,2]},S={render:()=>_.jsx(h,{}),decorators:[f(void 0,{...p,getChangesetBlastRadius:async()=>y,mergeChangeset:async()=>x})]},C={render:()=>_.jsx(h,{}),decorators:[f(void 0,{...p,getChangesetBlastRadius:async()=>y,mergeChangeset:async()=>{throw Error(`409: ${JSON.stringify({error:`change-set has stale-draft conflicts`,conflicts:[{seq:2,concept_id:`c-checkout`,reason:`op authored against revision 4 but concept is at revision 5`}]})}`)}})]},w=[`Default`,`Conflict`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <Harness />,
  decorators: [
    createProvidersDecorator(undefined, {
      ...voiceHubOverrides,
      getChangesetBlastRadius: async () => impact,
      mergeChangeset: async () => cleanMerge,
    }) as Decorator,
  ],
}`,...S.parameters?.docs?.source},description:{story:`Re-shows the blast radius; merging succeeds.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <Harness />,
  decorators: [
    createProvidersDecorator(undefined, {
      ...voiceHubOverrides,
      getChangesetBlastRadius: async () => impact,
      mergeChangeset: async () => {
        throw new Error(
          \`409: \${JSON.stringify({
            error: "change-set has stale-draft conflicts",
            conflicts: [
              {
                seq: 2,
                concept_id: "c-checkout",
                reason: "op authored against revision 4 but concept is at revision 5",
              },
            ],
          })}\`,
        );
      },
    }) as Decorator,
  ],
}`,...C.parameters?.docs?.source},description:{story:`A stale-draft conflict (409) is surfaced clearly with re-base guidance.`,...C.parameters?.docs?.description}}}})))()}T();export{C as Conflict,S as Default,w as __namedExportsOrder,b as default};