import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{pd as t}from"./iframe-Ddmga8gK.js";import{c as n,l as r,n as i,t as a}from"./FormatPreview-a4xMt9rj.js";function o(e,t){return{kind:`block`,id:`b:${e}`,name:e,translatable:!0,source:t}}function s(e,t=`json`){return{format:t,stats:{layers:0,groups:0,blocks:e.length,data:0,media:0,runs:0},root:e}}var c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{r(),i(),c=t(),l=e=>[{pcOpen:{id:`b`,type:`fmt:bold`,data:`<b>`}},{text:e},{pcClose:{id:`b`,type:`fmt:bold`,data:`</b>`}}],u=e=>[{pcOpen:{id:`c`,type:`fmt:code`,data:`<code>`}},{text:e},{pcClose:{id:`c`,type:`fmt:code`,data:`</code>`}}],d={title:`Preview/Inline codes`,parameters:{docs:{description:{component:`How the structured preview reads a block's inline codes: presentational codes render as their real element, opaque codes as chips, and overlays layer over the styled text.`}}}},f={render:()=>(0,c.jsx)(`div`,{className:`max-w-xl p-4`,children:(0,c.jsx)(n,{tree:s([o(`promo.headline`,[{text:`Big `},...l(`Sale`),{text:` now`}])])})})},p={render:()=>(0,c.jsx)(`div`,{className:`max-w-xl p-4`,children:(0,c.jsx)(n,{tree:s([o(`intro`,[{text:`Fired when an `},...u(`order.created`),{text:` event occurs.`}])])})})},m={render:()=>(0,c.jsx)(`div`,{className:`max-w-xl p-4`,children:(0,c.jsx)(n,{tree:s([o(`greeting`,[{text:`Welcome back, `},{ph:{id:`1`,type:`code:variable`,data:`{{user}}`,equiv:`{{user}}`}},{text:`.`}])])})})},h={render:()=>(0,c.jsx)(`div`,{className:`max-w-xl p-4`,children:(0,c.jsx)(n,{tree:s([o(`address`,[{text:`First line`},{ph:{id:`1`,type:`struct:break`,data:`<br/>`}},{text:`Second line`}])])})})},g={render:()=>(0,c.jsx)(`div`,{className:`max-w-xl p-4`,children:(0,c.jsx)(n,{tree:{format:`json`,stats:{layers:0,groups:0,blocks:1,data:0,media:0,runs:3},root:[{kind:`block`,id:`b1`,name:`promo.headline`,translatable:!0,source:[{pcOpen:{id:`1`,type:`fmt:bold`,data:`<b>`}},{text:`Big Sale now`},{pcClose:{id:`1`,type:`fmt:bold`,data:`</b>`}}],overlays:[{type:`term`,side:`source`,spans:[{id:`t1`,range:{kind:`range`,start:{run:1,offset:4},end:{run:1,offset:8}},text:`Sale`}]}]}]}})})},_={render:()=>(0,c.jsx)(`div`,{className:`max-w-2xl p-4`,children:(0,c.jsx)(n,{tree:s([o(`events.order_created`,[{text:`Sent when an `},...u(`order.created`),{text:` event fires.`}]),o(`events.order_refunded`,[{text:`Sent when an `},...u(`order.refunded`),{text:` event fires.`}]),o(`events.subscription_renewed`,[{text:`Sent when a `},...u(`subscription.renewed`),{text:` event fires.`}])])})})},v={render:()=>(0,c.jsx)(`div`,{className:`max-w-xl p-4`,children:(0,c.jsx)(a,{tree:s([o(`p1`,[{text:`Call `},...u(`kapi up`),{text:` to converge, then review the `},...l(`pending`),{text:` changes.`}])],`markdown`),reducedMotion:!0})})},y={render:()=>{let e=(e,t)=>({kind:`range`,start:{run:0,offset:e},end:{run:0,offset:t}}),t={format:`html`,stats:{layers:0,groups:0,blocks:1,data:0,media:0,runs:1},root:[{kind:`block`,id:`b1`,name:`about.motto`,translatable:!0,source:[{text:`Harbor Pro keeps festina lente as its motto, and the dashboard says so.`}],overlays:[{type:`language`,side:`source`,spans:[{range:e(17,30),text:`festina lente`,props:{lang:`la`}}]},{type:`role`,side:`source`,spans:[{range:e(0,10),text:`Harbor Pro`,props:{role:`product_name`}}]},{type:`term`,side:`source`,spans:[{range:e(53,62),text:`dashboard`,props:{term:`dashboard`}}]}]}]};return(0,c.jsx)(`div`,{className:`max-w-xl p-4`,children:(0,c.jsx)(n,{tree:t})})}},b=[`BoldPair`,`CodePair`,`Placeholder`,`Break`,`OverlayOverStyled`,`ApiReferenceTable`,`InDocument`,`SpanFacts`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-xl p-4">
      <KeyedTable
        tree={tree([
          block("promo.headline", [{ text: "Big " }, ...bold("Sale"), { text: " now" }]),
        ])}
      />
    </div>
  ),
}`,...f.parameters?.docs?.source},description:{story:`A bold pair reads as bold, not as [B]…/B chips around plain text.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-xl p-4">
      <KeyedTable
        tree={tree([
          block("intro", [
            { text: "Fired when an " },
            ...code("order.created"),
            { text: " event occurs." },
          ]),
        ])}
      />
    </div>
  ),
}`,...p.parameters?.docs?.source},description:{story:`A code pair reads as monospace, the way the faithful document render shows it.`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-xl p-4">
      <KeyedTable
        tree={tree([
          block("greeting", [
            { text: "Welcome back, " },
            { ph: { id: "1", type: "code:variable", data: "{{user}}", equiv: "{{user}}" } },
            { text: "." },
          ]),
        ])}
      />
    </div>
  ),
}`,...m.parameters?.docs?.source},description:{story:`A placeholder stands for a value with no rendered form, so it stays a chip.`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-xl p-4">
      <KeyedTable
        tree={tree([
          block("address", [
            { text: "First line" },
            { ph: { id: "1", type: "struct:break", data: "<br/>" } },
            { text: "Second line" },
          ]),
        ])}
      />
    </div>
  ),
}`,...h.parameters?.docs?.source},description:{story:`A line break ends the line, with a chip so the code stays visible.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => {
    const runs: Run[] = [
      { pcOpen: { id: "1", type: "fmt:bold", data: "<b>" } },
      { text: "Big Sale now" },
      { pcClose: { id: "1", type: "fmt:bold", data: "</b>" } },
    ];
    const t = {
      format: "json",
      stats: { layers: 0, groups: 0, blocks: 1, data: 0, media: 0, runs: 3 },
      root: [
        {
          kind: "block",
          id: "b1",
          name: "promo.headline",
          translatable: true,
          source: runs,
          overlays: [
            {
              type: "term",
              side: "source",
              spans: [
                {
                  id: "t1",
                  range: {
                    kind: "range",
                    start: { run: 1, offset: 4 },
                    end: { run: 1, offset: 8 },
                  },
                  text: "Sale",
                },
              ],
            },
          ],
        },
      ],
    } as unknown as ContentTree;
    return (
      <div className="max-w-xl p-4">
        <KeyedTable tree={t} />
      </div>
    );
  },
}`,...g.parameters?.docs?.source},description:{story:`An overlay (a term highlight) layers over text inside a bold span.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-2xl p-4">
      <KeyedTable
        tree={tree([
          block("events.order_created", [
            { text: "Sent when an " },
            ...code("order.created"),
            { text: " event fires." },
          ]),
          block("events.order_refunded", [
            { text: "Sent when an " },
            ...code("order.refunded"),
            { text: " event fires." },
          ]),
          block("events.subscription_renewed", [
            { text: "Sent when a " },
            ...code("subscription.renewed"),
            { text: " event fires." },
          ]),
        ])}
      />
    </div>
  ),
}`,..._.parameters?.docs?.source},description:{story:`The API-reference shape: an event catalog whose ids read as monospace code,
 not as [CODE]…/code chips.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="max-w-xl p-4">
      <FormatPreview
        tree={tree(
          [
            block("p1", [
              { text: "Call " },
              ...code("kapi up"),
              { text: " to converge, then review the " },
              ...bold("pending"),
              { text: " changes." },
            ]),
          ],
          "markdown",
        )}
        reducedMotion
      />
    </div>
  ),
}`,...v.parameters?.docs?.source},description:{story:`A prose block read as a document, with bold and monospace in flow.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => {
    const text = "Harbor Pro keeps festina lente as its motto, and the dashboard says so.";
    const at = (start: number, end: number) => ({
      kind: "range",
      start: { run: 0, offset: start },
      end: { run: 0, offset: end },
    });
    const t = {
      format: "html",
      stats: { layers: 0, groups: 0, blocks: 1, data: 0, media: 0, runs: 1 },
      root: [
        {
          kind: "block",
          id: "b1",
          name: "about.motto",
          translatable: true,
          source: [{ text }],
          overlays: [
            {
              type: "language",
              side: "source",
              spans: [{ range: at(17, 30), text: "festina lente", props: { lang: "la" } }],
            },
            {
              type: "role",
              side: "source",
              spans: [{ range: at(0, 10), text: "Harbor Pro", props: { role: "product_name" } }],
            },
            {
              type: "term",
              side: "source",
              spans: [{ range: at(53, 62), text: "dashboard", props: { term: "dashboard" } }],
            },
          ],
        },
      ],
    } as unknown as ContentTree;
    return (
      <div className="max-w-xl p-4">
        <KeyedTable tree={t} />
      </div>
    );
  },
}`,...y.parameters?.docs?.source},description:{story:`Span facts mark what words are, not whether they pass: a Latin phrase and a
 product name carry a dotted underline, beside a term's fill.`,...y.parameters?.docs?.description}}}})))()}x();export{_ as ApiReferenceTable,f as BoldPair,h as Break,p as CodePair,v as InDocument,g as OverlayOverStyled,m as Placeholder,y as SpanFacts,b as __namedExportsOrder,d as default};