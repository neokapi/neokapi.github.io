import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-DuX8jhpC.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./ExperimentDetailView-mzXJ7RUW.js";import{n as o,t as s}from"./decorators-C6JZKDL9.js";import{i as c,t as l}from"./voiceHubFixtures-CO9CRJh7.js";function u(e,t=`reviewer`){return s(void 0,{...c,getChangeset:async()=>e,getChangesetBlastRadius:async()=>g,getCurrentUser:async()=>{var e=t;return{id:e,email:`${e}@demo.test`,name:e,avatar_url:``}}})}var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),i(),l(),o(),d=r(),t(),{fn:f}=__STORYBOOK_MODULE_TEST__,p=`2026-06-13T10:00:00Z`,m=`2026-06-01T09:00:00Z`,h=[{workspace_id:`ws-1`,changeset_id:`cs-1`,seq:1,op:`term.status`,payload:{concept_id:`c-checkout`,locale:`en-US`,text:`utilize`,from:`approved`,to:`forbidden`},base_rev:4,created_by:`sam`,created_at:p},{workspace_id:`ws-1`,changeset_id:`cs-1`,seq:2,op:`term.status`,payload:{concept_id:`c-checkout`,locale:`en-US`,text:`use`,from:`approved`,to:`preferred`},base_rev:4,created_by:`sam`,created_at:p},{workspace_id:`ws-1`,changeset_id:`cs-1`,seq:3,op:`relation.add`,payload:{relation:{id:`r-new`,source_id:`c-checkout`,target_id:`c-pay`,relation_type:`USE_INSTEAD`,created_at:p}},base_rev:4,created_by:`sam`,created_at:p}],g={total_blocks:1280,affected_blocks:34,new_violations:12,resolved:7,words:210,projects:[{project_id:`p-web`,project_name:`Marketing Website`,affected_blocks:22,new_violations:8,resolved:5,words:140,collections:[{collection_id:`col-1`,collection_name:`Pages`,affected_blocks:22,new_violations:8,resolved:5,words:140,locales:[{stream:`main`,locale:`de-DE`,affected_blocks:14,new_violations:5,resolved:3,words:90},{stream:`main`,locale:`fr-FR`,affected_blocks:8,new_violations:3,resolved:2,words:50}]}]},{project_id:`p-app`,project_name:`Mobile App`,affected_blocks:12,new_violations:4,resolved:2,words:70,collections:[{collection_id:`col-2`,collection_name:`Strings`,affected_blocks:12,new_violations:4,resolved:2,words:70,locales:[{stream:`main`,locale:`de-DE`,affected_blocks:7,new_violations:3,resolved:1,words:40},{stream:`main`,locale:`fr-FR`,affected_blocks:5,new_violations:1,resolved:1,words:30}]}]}],samples:[{project_id:`p-web`,stream:`main`,collection_id:`col-1`,collection_name:`Pages`,locale:`de-DE`,item_name:`pricing.de.json`,block_id:`b-1`,text:`Wir utilize modernste Technologie für Ihren Checkout.`,new_violations:1},{project_id:`p-app`,stream:`main`,collection_id:`col-2`,collection_name:`Strings`,locale:`fr-FR`,item_name:`settings.fr.json`,block_id:`b-2`,text:`Utilisez le paiement rapide à la caisse.`,resolved:1}]},_={id:`cs-1`,workspace_id:`ws-1`,name:`Retire ‘utilize’ in favour of ‘use’`,description:`Ban the verbose verb, promote the plain one, and link the concepts.`,status:`in_review`,created_by:`sam`,created_at:m,updated_at:p,submitted_at:p,governed:!0,solo_review:!1,ops:h,reviews:[],pilots:[{workspace_id:`ws-1`,changeset_id:`cs-1`,project_id:`p-web`,stream:`main`,created_by:`sam`,created_at:p}]},v=e=>d.jsx(`div`,{style:{padding:24},children:d.jsx(e,{})}),y={title:`Context/Experiments/ExperimentDetailView`,component:a,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{changesetId:`cs-1`,onBack:f()}},b={decorators:[u({..._,status:`draft`,reviews:[],pilots:[]}),v]},x={decorators:[u({..._,status:`in_review`})]},S={decorators:[u({..._,status:`in_review`},`sam`)]},C={decorators:[u({..._,status:`approved`,reviews:[{workspace_id:`ws-1`,changeset_id:`cs-1`,reviewer:`alex`,verdict:`approve`,basis:`peer`,comment:`Matches the brand book.`,created_at:p}]})]},w={decorators:[u({..._,status:`merged`,merged_at:p,merged_by:`alex`,pilots:[],reviews:[{workspace_id:`ws-1`,changeset_id:`cs-1`,reviewer:`alex`,verdict:`approve`,basis:`peer`,created_at:p}]})]},T=[`Draft`,`InReview`,`InReviewAsAuthor`,`Approved`,`Merged`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  decorators: [decoratorFor({ ...base, status: "draft", reviews: [], pilots: [] }), pad],
}`,...b.parameters?.docs?.source},description:{story:`A draft: ops are editable, the blast radius is measured, ready to submit.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  decorators: [decoratorFor({ ...base, status: "in_review" })],
}`,...x.parameters?.docs?.source},description:{story:`In review, awaiting a verdict from someone other than the author.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  decorators: [decoratorFor({ ...base, status: "in_review" }, "sam")],
}`,...S.parameters?.docs?.source},description:{story:`The author viewing their own in-review change-set: approval is blocked (SoD).`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  decorators: [
    decoratorFor({
      ...base,
      status: "approved",
      reviews: [
        {
          workspace_id: "ws-1",
          changeset_id: "cs-1",
          reviewer: "alex",
          verdict: "approve",
          basis: "peer",
          comment: "Matches the brand book.",
          created_at: now,
        },
      ],
    }),
  ],
}`,...C.parameters?.docs?.source},description:{story:`Approved with a second person's verdict — ready to merge.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  decorators: [
    decoratorFor({
      ...base,
      status: "merged",
      merged_at: now,
      merged_by: "alex",
      pilots: [],
      reviews: [
        {
          workspace_id: "ws-1",
          changeset_id: "cs-1",
          reviewer: "alex",
          verdict: "approve",
          basis: "peer",
          created_at: now,
        },
      ],
    }),
  ],
}`,...w.parameters?.docs?.source},description:{story:`Merged — terminal, applied to the live graph.`,...w.parameters?.docs?.description}}}})))()}E();export{C as Approved,b as Draft,x as InReview,S as InReviewAsAuthor,w as Merged,T as __namedExportsOrder,y as default};