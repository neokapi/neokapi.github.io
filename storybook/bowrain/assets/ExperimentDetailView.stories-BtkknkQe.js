import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./ExperimentDetailView-CN3BhBIT.js";import{n as o,t as s}from"./decorators-B8rG-JI-.js";import{i as c,t as l}from"./voiceHubFixtures-BbXAieQL.js";function u(e){return{id:e,email:`${e}@demo.test`,name:e,avatar_url:``}}function d(e,t=`reviewer`){return s(void 0,{...c,getChangeset:async()=>e,getChangesetBlastRadius:async()=>_,getCurrentUser:async()=>u(t)})}var f,p,m,h,g,_,v,y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{n(),i(),l(),o(),f=r(),t(),{fn:p}=__STORYBOOK_MODULE_TEST__,m=`2026-06-13T10:00:00Z`,h=`2026-06-01T09:00:00Z`,g=[{workspace_id:`ws-1`,changeset_id:`cs-1`,seq:1,op:`term.status`,payload:{concept_id:`c-checkout`,locale:`en-US`,text:`utilize`,from:`approved`,to:`forbidden`},base_rev:4,created_by:`sam`,created_at:m},{workspace_id:`ws-1`,changeset_id:`cs-1`,seq:2,op:`term.status`,payload:{concept_id:`c-checkout`,locale:`en-US`,text:`use`,from:`approved`,to:`preferred`},base_rev:4,created_by:`sam`,created_at:m},{workspace_id:`ws-1`,changeset_id:`cs-1`,seq:3,op:`relation.add`,payload:{relation:{id:`r-new`,source_id:`c-checkout`,target_id:`c-pay`,relation_type:`USE_INSTEAD`,created_at:m}},base_rev:4,created_by:`sam`,created_at:m}],_={total_blocks:1280,affected_blocks:34,new_violations:12,resolved:7,words:210,projects:[{project_id:`p-web`,project_name:`Marketing Website`,affected_blocks:22,new_violations:8,resolved:5,words:140,collections:[{collection_id:`col-1`,collection_name:`Pages`,affected_blocks:22,new_violations:8,resolved:5,words:140,locales:[{stream:`main`,locale:`de-DE`,affected_blocks:14,new_violations:5,resolved:3,words:90},{stream:`main`,locale:`fr-FR`,affected_blocks:8,new_violations:3,resolved:2,words:50}]}]},{project_id:`p-app`,project_name:`Mobile App`,affected_blocks:12,new_violations:4,resolved:2,words:70,collections:[{collection_id:`col-2`,collection_name:`Strings`,affected_blocks:12,new_violations:4,resolved:2,words:70,locales:[{stream:`main`,locale:`de-DE`,affected_blocks:7,new_violations:3,resolved:1,words:40},{stream:`main`,locale:`fr-FR`,affected_blocks:5,new_violations:1,resolved:1,words:30}]}]}],samples:[{project_id:`p-web`,stream:`main`,collection_id:`col-1`,collection_name:`Pages`,locale:`de-DE`,item_name:`pricing.de.json`,block_id:`b-1`,text:`Wir utilize modernste Technologie für Ihren Checkout.`,new_violations:1},{project_id:`p-app`,stream:`main`,collection_id:`col-2`,collection_name:`Strings`,locale:`fr-FR`,item_name:`settings.fr.json`,block_id:`b-2`,text:`Utilisez le paiement rapide à la caisse.`,resolved:1}]},v={id:`cs-1`,workspace_id:`ws-1`,name:`Retire ‘utilize’ in favour of ‘use’`,description:`Ban the verbose verb, promote the plain one, and link the concepts.`,status:`in_review`,created_by:`sam`,created_at:h,updated_at:m,submitted_at:m,governed:!0,solo_review:!1,ops:g,reviews:[],pilots:[{workspace_id:`ws-1`,changeset_id:`cs-1`,project_id:`p-web`,stream:`main`,created_by:`sam`,created_at:m}]},y=e=>(0,f.jsx)(`div`,{style:{padding:24},children:(0,f.jsx)(e,{})}),b={title:`Context/Experiments/ExperimentDetailView`,component:a,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{changesetId:`cs-1`,onBack:p()}},x={decorators:[d({...v,status:`draft`,reviews:[],pilots:[]}),y]},S={decorators:[d({...v,status:`in_review`})]},C={decorators:[d({...v,status:`in_review`},`sam`)]},w={decorators:[d({...v,status:`approved`,reviews:[{workspace_id:`ws-1`,changeset_id:`cs-1`,reviewer:`alex`,verdict:`approve`,basis:`peer`,comment:`Matches the brand book.`,created_at:m}]})]},T={decorators:[d({...v,status:`merged`,merged_at:m,merged_by:`alex`,pilots:[],reviews:[{workspace_id:`ws-1`,changeset_id:`cs-1`,reviewer:`alex`,verdict:`approve`,basis:`peer`,created_at:m}]})]},E=[`Draft`,`InReview`,`InReviewAsAuthor`,`Approved`,`Merged`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  decorators: [decoratorFor({ ...base, status: "draft", reviews: [], pilots: [] }), pad],
}`,...x.parameters?.docs?.source},description:{story:`A draft: ops are editable, the blast radius is measured, ready to submit.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  decorators: [decoratorFor({ ...base, status: "in_review" })],
}`,...S.parameters?.docs?.source},description:{story:`In review, awaiting a verdict from someone other than the author.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  decorators: [decoratorFor({ ...base, status: "in_review" }, "sam")],
}`,...C.parameters?.docs?.source},description:{story:`The author viewing their own in-review change-set: approval is blocked (SoD).`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source},description:{story:`Approved with a second person's verdict — ready to merge.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:`Merged — terminal, applied to the live graph.`,...T.parameters?.docs?.description}}}})))()}D();export{w as Approved,x as Draft,S as InReview,C as InReviewAsAuthor,T as Merged,E as __namedExportsOrder,b as default};