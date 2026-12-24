import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./runtime-DrI35A4S.js";import{t as r}from"./react-D_lY8FQD.js";import{t as i}from"./jsx-runtime-tLXMZmm6.js";import{t as a}from"./src-BRVPZMcK.js";import{r as o,t as s}from"./runtime-DV-aikmF.js";import{t as c}from"./button-DbB3gZmL.js";import{l,s as u}from"./ErrorNotice-CB-9nSzT.js";import{n as d,t as f}from"./MergeConfirmDialog-OwzVxMVa.js";import{n as p,t as m}from"./decorators-Bc_vcyi6.js";import{i as h,t as g}from"./voiceHubFixtures-DYR-7MYK.js";function _(){let[e,t]=v.useState(!0);return y.jsxs(`div`,{style:{padding:24},children:[y.jsx(c,{onClick:()=>t(!0),children:s(`68CBoLuDEvz`,`Merge`)}),y.jsx(f,{open:e,onOpenChange:t,changesetId:`cs-1`,changesetName:`Retire ‘utilize’`,onMerged:b()})]})}var v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),o(),v=r(),a(),d(),l(),g(),p(),y=i(),t(),{fn:b}=__STORYBOOK_MODULE_TEST__,x={total_blocks:1280,affected_blocks:34,new_violations:12,resolved:7,words:210,projects:[{project_id:`p-web`,project_name:`Marketing Website`,affected_blocks:22,new_violations:8,resolved:5,words:140,collections:[]}],samples:[]},S={title:`Context/Changes/MergeConfirmDialog`,component:f,parameters:{layout:`centered`}},C={changeset_id:`cs-1`,revisions_created:2,pilots_stopped:1,applied_ops:[1,2]},w={render:()=>y.jsx(_,{}),decorators:[m(void 0,{...h,getChangesetBlastRadius:async()=>x,mergeChangeset:async()=>C})]},T={render:()=>y.jsx(_,{}),decorators:[m(void 0,{...h,getChangesetBlastRadius:async()=>x,mergeChangeset:async()=>{throw u(409,JSON.stringify({error:`change-set has stale-draft conflicts`,conflicts:[{seq:2,concept_id:`c-checkout`,reason:`op authored against revision 4 but concept is at revision 5`}]}))}})]},E=[`Default`,`Conflict`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <Harness />,
  decorators: [
    createProvidersDecorator(undefined, {
      ...voiceHubOverrides,
      getChangesetBlastRadius: async () => impact,
      mergeChangeset: async () => cleanMerge,
    }) as Decorator,
  ],
}`,...w.parameters?.docs?.source},description:{story:`Re-shows the blast radius; merging succeeds.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <Harness />,
  decorators: [
    createProvidersDecorator(undefined, {
      ...voiceHubOverrides,
      getChangesetBlastRadius: async () => impact,
      mergeChangeset: async () => {
        throw apiErrorFromResponse(
          409,
          JSON.stringify({
            error: "change-set has stale-draft conflicts",
            conflicts: [
              {
                seq: 2,
                concept_id: "c-checkout",
                reason: "op authored against revision 4 but concept is at revision 5",
              },
            ],
          }),
        );
      },
    }) as Decorator,
  ],
}`,...T.parameters?.docs?.source},description:{story:`A stale-draft conflict (409) is listed operation by operation.`,...T.parameters?.docs?.description}}}})))()}D();export{T as Conflict,w as Default,E as __namedExportsOrder,S as default};