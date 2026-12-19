import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{n as t,t as n}from"./runtime-BSx5m971.js";import{t as r}from"./jsx-runtime-mpJRzLmx.js";import{n as i,t as a}from"./FocusedReviewer-DcbzrUXc.js";import{_ as o,n as s,r as c}from"./fixtures-D-RHRfdb.js";function l(e){return{id:`b1`,source:`Reset your password`,targets:{"fr-FR":{text:`Réinitialisez votre mot de passe`,status:`translated`}},translatable:!0,properties:{},entities:[{key:`entity:0`,text:`password`,type:`entity:product`,start:11,end:19,dnt:!1}],...e}}function u(e){return{id:`itm-1::b1::fr-FR`,itemId:`itm-1`,itemName:`auth.json`,collectionId:``,termCompliance:``,locale:`fr-FR`,block:l({}),issues:[],...e}}var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),i(),c(),d=r(),t(),{fn:f}=__STORYBOOK_MODULE_TEST__,p=e=>(0,d.jsx)(`div`,{className:`flex h-[860px] flex-col overflow-hidden rounded-lg border border-border bg-background`,children:e()}),m={block_id:`b1`,item_name:`auth.json`,locale:`fr-FR`,collection_id:`col-1`,terms:[{source_term:`password`,target_terms:[`mot de passe`],domain:`account`,status:`preferred`,start:11,end:19}],notes:[{id:`note-1`,blockId:`b1`,author:`maria@bowrain.test`,text:`Legal asked us to keep the product name unchanged.`,createdAt:`2026-08-30T09:15:00Z`}],voice_score:62,voice_bar:90,point:o,neighbourhood:{key:`b1`,before:[{key:`b0`,source:[{text:`Enter the email you signed up with`}],target:[{text:`Saisissez l'adresse e-mail utilisée à l'inscription`}],status:`established`}],after:[{key:`b2`,source:[{text:`We sent a link to `},{ph:{id:`1`,type:`code:variable`,data:`{{.Email}}`,equiv:`{{.Email}}`}},{text:`.`}],target:[{text:`Nous avons envoyé un lien à `},{ph:{id:`1`,type:`code:variable`,data:`{{.Email}}`,equiv:`{{.Email}}`}},{text:`.`}],status:`draft`}],window:2},history:{match:{source:`Reset your password`,target:`Réinitialisez votre mot de passe`,score:100,kind:`exact`}},judgement:{findings:[{category:`compliance`,fails:!0,message:`Uses a term the profile forbids.`,original_text:`Réinitialisez`,suggestion:`Changez`,position:{kind:`range`,start:{run:0,offset:0},end:{run:0,offset:13}}}]},provenance:{origin:{kind:`ai`,engine:`claude-sonnet`,tool:`translate`,timestamp:`2026-08-29T18:40:00Z`,profile:`vp-1`},review_state:`rejected`,status:`draft`,by:`maria@bowrain.test`,at:`2026-08-30T09:12:00Z`,note:`Reads as machine output; soften the imperative.`,stale:!0}},h={...m,judgement:{},provenance:{origin:m.provenance.origin},voice_score:94,voice_bar:80},g={title:`Review/FocusedReviewer`,component:a,parameters:{layout:`fullscreen`},decorators:[p],args:{sourceLocale:`en-US`,position:{index:3,total:12},localeName:e=>e===`fr-FR`?`French (France)`:`English (United States)`,editing:!1,onApprove:f(),onReject:f(),onEditToggle:f(),onSaveEdit:f(),onCancelEdit:f(),onReCheck:f(),onMarkTerm:f(),onSuggestVoiceRule:f(),onMakeRule:f(),onProposeSourceChange:f(),onEntityPromote:f()}},_={args:{entry:u({termCompliance:`compliant`,voiceScore:94,voiceBar:80}),context:h,compliance:{rate:.94,basis:`voice+checks+terms`,compliantBlocks:47,translatedBlocks:50}}},v={args:{entry:u({termCompliance:`not_governed`,voiceScore:void 0,voiceBar:void 0}),compliance:{basis:`checks`,translatedBlocks:50,notGovernedBlocks:46}}},y={args:{entry:u({termCompliance:`compliant`,voiceScore:void 0,voiceBar:80}),compliance:{rate:.9,basis:`voice+checks+terms`,compliantBlocks:36,translatedBlocks:50,notCheckedBlocks:10}}},b={args:{entry:u({termCompliance:`violation`,voiceScore:91,voiceBar:80}),compliance:{rate:.81,basis:`voice+checks+terms`,compliantBlocks:40,translatedBlocks:50}}},x={args:{entry:u({termCompliance:`compliant`,voiceScore:62,voiceBar:90}),context:m,compliance:{rate:.66,basis:`voice+checks+terms`,compliantBlocks:33,translatedBlocks:50}}},S={args:{entry:u({issues:[{type:`placeholder`,severity:`error`,message:`Target is missing the {name} placeholder.`},{type:`length`,severity:`warning`,message:`Target is much longer than the source.`}]}),compliance:{rate:.7,basis:`checks+terms`,compliantBlocks:35,translatedBlocks:50}}},C={args:{entry:u({block:l({source:`Your credits reset on . Upgrade any time.`,source_runs:[{text:`Your credits reset on `},{pcOpen:{id:`1`,type:`fmt:bold`,data:`<strong>`,equiv:`strong`}},{ph:{id:`2`,type:`code:variable`,data:`{{.ResetDate}}`,equiv:`{{.ResetDate}}`}},{pcClose:{id:`1`,type:`fmt:bold`,data:`</strong>`,equiv:`strong`}},{text:`. Upgrade any time.`}],has_inline_codes:!0,entities:[],targets:{"fr-FR":{text:`Vos crédits sont réinitialisés le . Améliorez à tout moment.`,status:`translated`}},targets_runs:{"fr-FR":[{text:`Vos crédits sont réinitialisés le `},{pcOpen:{id:`1`,type:`fmt:bold`,data:`<strong>`,equiv:`strong`}},{ph:{id:`2`,type:`code:variable`,data:`{{.ResetDate}}`,equiv:`{{.ResetDate}}`}},{pcClose:{id:`1`,type:`fmt:bold`,data:`</strong>`,equiv:`strong`}},{text:`. Améliorez à tout moment.`}]}}),termCompliance:`compliant`,voiceScore:90,voiceBar:80})}},w={args:{entry:u({}),voiceProfileId:`prof-1`,compliance:{rate:.88,basis:`voice+checks+terms`,compliantBlocks:44,translatedBlocks:50}}},T={args:{entry:u({termCompliance:`violation`,voiceScore:62,voiceBar:90,issues:[{type:`placeholder`,severity:`error`,message:`Target is missing the {name} placeholder.`,original_text:`{name}`,suggestion:`Réinitialisez votre {name}`}]}),voiceProfileId:`vp-1`,context:m,compliance:{rate:.66,basis:`voice+checks+terms`,compliantBlocks:33,translatedBlocks:50}}},E={args:{entry:u({}),context:s(`b1`,`auth.json`,`fr-FR`)}},D={args:{entry:u({preReview:{score:72,reviewer:`agent/claude-code`,reasons:[`Reads as machine output.`]}}),context:{...s(`b1`,`auth.json`,`fr-FR`),judgement:{ai_score:72,ai_model:`agent/claude-code`,ai_findings:[{message:`Reads as machine output.`},{message:`Uses the informal register.`}]}}}},O=[`Passing`,`NothingGoverns`,`VoiceNotChecked`,`TermViolation`,`BelowVoiceBar`,`FailingChecks`,`InlineCodes`,`WithVoiceProfile`,`WithResolvedContext`,`WithoutResolvedContext`,`WithAgentPreReview`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    entry: entry({ termCompliance: "compliant", voiceScore: 94, voiceBar: 80 }),
    context: passingContext,
    compliance: {
      rate: 0.94,
      basis: "voice+checks+terms",
      compliantBlocks: 47,
      translatedBlocks: 50,
    },
  },
}`,..._.parameters?.docs?.source},description:{story:`A block that clears every bar the server applies on approve.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    entry: entry({ termCompliance: "not_governed", voiceScore: undefined, voiceBar: undefined }),
    compliance: { basis: "checks", translatedBlocks: 50, notGovernedBlocks: 46 },
  },
}`,...v.parameters?.docs?.source},description:{story:`No terms and no voice profile apply to the language, so nothing beyond the
checks governs the target. No bar blocks it, the verdict's tooltip names the
bars that do not apply, and the locale's chip counts the blocks nothing
governs where a rate would be.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    entry: entry({ termCompliance: "compliant", voiceScore: undefined, voiceBar: 80 }),
    compliance: {
      rate: 0.9,
      basis: "voice+checks+terms",
      compliantBlocks: 36,
      translatedBlocks: 50,
      notCheckedBlocks: 10,
    },
  },
}`,...y.parameters?.docs?.source},description:{story:`A voice profile governs the language and nothing has scored this target
against its bar. The target has no result for a bar that applies, so the
verdict says it was not checked, approving all passing leaves it for a
person, and the chip counts the unchecked blocks beside the rate.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    entry: entry({ termCompliance: "violation", voiceScore: 91, voiceBar: 80 }),
    compliance: {
      rate: 0.81,
      basis: "voice+checks+terms",
      compliantBlocks: 40,
      translatedBlocks: 50,
    },
  },
}`,...b.parameters?.docs?.source},description:{story:`Checks pass, but the target uses a forbidden term — the server refuses it,
and the reviewer sees which bar it missed rather than a green chip.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    entry: entry({ termCompliance: "compliant", voiceScore: 62, voiceBar: 90 }),
    context: resolvedContext,
    compliance: {
      rate: 0.66,
      basis: "voice+checks+terms",
      compliantBlocks: 33,
      translatedBlocks: 50,
    },
  },
}`,...x.parameters?.docs?.source},description:{story:`Checks and terminology pass; the voice score sits below the profile's bar.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    entry: entry({
      issues: [
        {
          type: "placeholder",
          severity: "error",
          message: "Target is missing the {name} placeholder.",
        },
        { type: "length", severity: "warning", message: "Target is much longer than the source." },
      ],
    }),
    compliance: {
      rate: 0.7,
      basis: "checks+terms",
      compliantBlocks: 35,
      translatedBlocks: 50,
    },
  },
}`,...S.parameters?.docs?.source},description:{story:`A block flagged by failing checks — the reviewer sees why.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    entry: entry({
      block: block({
        source: "Your credits reset on . Upgrade any time.",
        source_runs: [
          { text: "Your credits reset on " },
          { pcOpen: { id: "1", type: "fmt:bold", data: "<strong>", equiv: "strong" } },
          {
            ph: {
              id: "2",
              type: "code:variable",
              data: "{{.ResetDate}}",
              equiv: "{{.ResetDate}}",
            },
          },
          { pcClose: { id: "1", type: "fmt:bold", data: "</strong>", equiv: "strong" } },
          { text: ". Upgrade any time." },
        ],
        has_inline_codes: true,
        entities: [],
        targets: {
          "fr-FR": {
            text: "Vos crédits sont réinitialisés le . Améliorez à tout moment.",
            status: "translated",
          },
        },
        targets_runs: {
          "fr-FR": [
            { text: "Vos crédits sont réinitialisés le " },
            { pcOpen: { id: "1", type: "fmt:bold", data: "<strong>", equiv: "strong" } },
            {
              ph: {
                id: "2",
                type: "code:variable",
                data: "{{.ResetDate}}",
                equiv: "{{.ResetDate}}",
              },
            },
            { pcClose: { id: "1", type: "fmt:bold", data: "</strong>", equiv: "strong" } },
            { text: ". Améliorez à tout moment." },
          ],
        },
      }),
      termCompliance: "compliant",
      voiceScore: 90,
      voiceBar: 80,
    }),
  },
}`,...C.parameters?.docs?.source},description:{story:`A block carrying inline codes — a variable inside a bold pair, as an email
catalog holds it. Both cells are the same primitive, so the placeholder reads
as the same chip on either side and the two texts differ only where the
translation does.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    entry: entry({}),
    voiceProfileId: "prof-1",
    compliance: {
      rate: 0.88,
      basis: "voice+checks+terms",
      compliantBlocks: 44,
      translatedBlocks: 50,
    },
  },
}`,...w.parameters?.docs?.source},description:{story:`With a bound voice profile, the source lane + "make a rule" affordance appear.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    entry: entry({
      termCompliance: "violation",
      voiceScore: 62,
      voiceBar: 90,
      issues: [
        {
          type: "placeholder",
          severity: "error",
          message: "Target is missing the {name} placeholder.",
          original_text: "{name}",
          suggestion: "Réinitialisez votre {name}",
        },
      ],
    }),
    voiceProfileId: "vp-1",
    context: resolvedContext,
    compliance: {
      rate: 0.66,
      basis: "voice+checks+terms",
      compliantBlocks: 33,
      translatedBlocks: 50,
    },
  },
}`,...T.parameters?.docs?.source},description:{story:`All five layers populated: the point rail names the profile and its guidance,
the neighbours sit above and below the unit, the findings carry their anchor
and their suggestion, the content-memory match shows both sides with a
one-click use, and the provenance block says who decided what, when.`,...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    entry: entry({}),
    context: emptyReviewContext("b1", "auth.json", "fr-FR"),
  },
}`,...E.parameters?.docs?.source},description:{story:`The same layout with nothing resolved: no profile bound, no terms matched, no
neighbours, no content-memory match, no decision recorded. Each layer says
which of those it is, so an ungoverned unit does not read as a broken panel.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    entry: entry({
      preReview: {
        score: 72,
        reviewer: "agent/claude-code",
        reasons: ["Reads as machine output."],
      },
    }),
    context: {
      ...emptyReviewContext("b1", "auth.json", "fr-FR"),
      judgement: {
        ai_score: 72,
        ai_model: "agent/claude-code",
        ai_findings: [
          { message: "Reads as machine output." },
          { message: "Uses the informal register." },
        ],
      },
    },
  },
}`,...D.parameters?.docs?.source},description:{story:`An agent pre-reviewed the translation through the server's MCP (a decide with
outcome prereview): its score, its name and its reasons sit in the checks card,
and the unit stays in the queue for a person to decide.`,...D.parameters?.docs?.description}}}})))()}k();export{x as BelowVoiceBar,S as FailingChecks,C as InlineCodes,v as NothingGoverns,_ as Passing,b as TermViolation,y as VoiceNotChecked,D as WithAgentPreReview,T as WithResolvedContext,w as WithVoiceProfile,E as WithoutResolvedContext,O as __namedExportsOrder,g as default};