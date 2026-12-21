import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";import{n,t as r}from"./ReviewsPanel-Cgy-1GcK.js";import{n as i,t as a}from"./decorators-BqzAB5ja.js";import{i as o,t as s}from"./voiceHubFixtures-2_SIVBbL.js";function c(e){return a(void 0,{...o,getCurrentUser:async()=>{var t=e;return{id:t,email:`${t}@demo.test`,name:t,avatar_url:``}}})}var l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),s(),i(),l=t(),u=`2026-06-13T10:00:00Z`,d={id:`cs-1`,workspace_id:`ws-1`,name:`Retire ‘utilize’`,status:`in_review`,created_by:`sam`,created_at:u,updated_at:u,governed:!0,ops:[],reviews:[],pilots:[],solo_review:!1},f=e=>l.jsx(`div`,{style:{maxWidth:360,padding:24},children:l.jsx(e,{})}),p={title:`Context/Experiments/ReviewsPanel`,component:r,tags:[`autodocs`]},m={args:{changeset:d},decorators:[c(`alex`),f]},h={args:{changeset:{...d,ops:[{workspace_id:`ws-1`,changeset_id:`cs-1`,seq:1,op:`concept.delete`,payload:{concept_id:`c-utilize`},base_rev:0,created_by:`alex`,created_at:u}]}},decorators:[c(`alex`),f]},g={args:{changeset:d},decorators:[c(`sam`),f]},_={args:{changeset:{...d,solo_review:!0}},decorators:[c(`sam`),f]},v={args:{changeset:{...d,status:`approved`,reviews:[{workspace_id:`ws-1`,changeset_id:`cs-1`,reviewer:`sam`,verdict:`approve`,comment:`No one else in the workspace to ask.`,basis:`solo_owner`,created_at:u}]}},decorators:[c(`sam`),f]},y=[`AsReviewer`,`AsAuthorOfAnOperation`,`AsAuthor`,`AsSoleReviewer`,`WithSoloApproval`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { changeset },
  decorators: [withUser("alex"), pad],
}`,...m.parameters?.docs?.source},description:{story:`A reviewer can approve or reject.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    changeset: {
      ...changeset,
      ops: [
        {
          workspace_id: "ws-1",
          changeset_id: "cs-1",
          seq: 1,
          op: "concept.delete",
          payload: { concept_id: "c-utilize" },
          base_rev: 0,
          created_by: "alex",
          created_at: now,
        },
      ],
    },
  },
  decorators: [withUser("alex"), pad],
}`,...h.parameters?.docs?.source},description:{story:`Whoever added an operation is an author too, and cannot approve.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { changeset },
  decorators: [withUser("sam"), pad],
}`,...g.parameters?.docs?.source},description:{story:`The author cannot approve their own experiment (separation of duties).`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { changeset: { ...changeset, solo_review: true } },
  decorators: [withUser("sam"), pad],
}`,..._.parameters?.docs?.source},description:{story:`The author is the workspace's only reviewer, so the server will accept their
verdict — and record that nobody else read it.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    changeset: {
      ...changeset,
      status: "approved",
      reviews: [
        {
          workspace_id: "ws-1",
          changeset_id: "cs-1",
          reviewer: "sam",
          verdict: "approve",
          comment: "No one else in the workspace to ask.",
          basis: "solo_owner",
          created_at: now,
        },
      ],
    },
  },
  decorators: [withUser("sam"), pad],
}`,...v.parameters?.docs?.source},description:{story:`A verdict already recorded under the override says so in the thread.`,...v.parameters?.docs?.description}}}})))()}b();export{g as AsAuthor,h as AsAuthorOfAnOperation,m as AsReviewer,_ as AsSoleReviewer,v as WithSoloApproval,y as __namedExportsOrder,p as default};