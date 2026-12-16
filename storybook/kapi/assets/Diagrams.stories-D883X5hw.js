import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{_u as t,gu as n,hu as r}from"./iframe-0-UyRUUE.js";import{t as i}from"./react-DhWBMtWe.js";import{t as a}from"./jsx-runtime-IuMkZvhw.js";import{n as o,t as s}from"./storyEnv-DLrbn7Uo.js";import{a as c,c as l,i as u,l as d,n as f,o as p,r as m,s as ee,t as te,u as ne}from"./PlaceGraphDiagram-A1FTBLSY.js";function h({path:e,dur:t,begin:n,cls:r,r:i=3}){return(0,g.jsxs)(`circle`,{r:i,className:`kdx-dot ${r}`,children:[(0,g.jsx)(`animateMotion`,{dur:`${t}s`,begin:`${n}s`,repeatCount:`indefinite`,path:e}),(0,g.jsx)(`animate`,{attributeName:`opacity`,values:`0;1;1;0`,keyTimes:`0;0.12;0.85;1`,dur:`${t}s`,begin:`${n}s`,repeatCount:`indefinite`})]})}function re({x:e,w:t,role:n,title:r,sub:i}){let a=e+t/2;return(0,g.jsxs)(`g`,{children:[(0,g.jsx)(`rect`,{x:e,y:164,width:t,height:64,rx:10,className:`kdx-box kdx-box--${n}`}),(0,g.jsx)(`text`,{x:a,y:192,textAnchor:`middle`,fontSize:13.5,className:`kdx-label`,children:r}),(0,g.jsx)(`text`,{x:a,y:210,textAnchor:`middle`,fontSize:9.5,className:`kdx-sub kdx-sub--${n}`,children:i})]})}function ie({x1:e,x2:t}){return(0,g.jsxs)(`g`,{children:[(0,g.jsx)(`line`,{x1:e,y1:_,x2:t,y2:_,className:`kdx-channel`}),(0,g.jsx)(`text`,{x:(e+t)/2,y:188,textAnchor:`middle`,fontSize:7.5,className:`kdx-chan`,children:r(`2Y2toT16fSw`,`chan`)})]})}function ae({animated:e=!0}){return(0,g.jsx)(`div`,{className:`kdx${e?` kdx--animated`:``}`,children:(0,g.jsx)(`div`,{className:`kdx-scroll`,children:(0,g.jsx)(`div`,{className:`kdx-canvas`,style:{maxWidth:960},children:(0,g.jsxs)(`svg`,{viewBox:`0 0 ${oe} ${se}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-labelledby":`kdx-arch-title kdx-arch-desc`,children:[(0,g.jsx)(`title`,{id:`kdx-arch-title`,children:r(`fY61jCPxsjO`,`neokapi processing architecture`)}),(0,g.jsx)(`desc`,{id:`kdx-arch-desc`,children:r(`jnoLJjTvvRU`,`A streaming pipeline: a format reader at the left edge and a writer at the right that sinks to a file (round-trip) or a content store (overlays); a serial chain of annotate, translate and check tools in the middle, with the translate stage fanning out across parallel goroutines; content-memory, terms and a translation provider (LLM or MT) feeding it from above; and a gRPC plugin band (Okapi bridge, tier-3 segmenter/media/OCR plugins, remote plugins) feeding it from below. Each stage is a goroutine joined by Part channels, and the whole pipeline runs over many documents in parallel.`)}),(0,g.jsx)(`rect`,{x:120,y:80,width:770,height:210,rx:18,className:`kdx-ghost`}),(0,g.jsx)(`rect`,{x:110,y:88,width:770,height:210,rx:18,className:`kdx-ghost`}),(0,g.jsx)(`rect`,{x:100,y:96,width:770,height:210,rx:18,className:`kdx-channel`,fill:`none`,opacity:.4}),(0,g.jsx)(`text`,{x:862,y:74,textAnchor:`end`,fontSize:9,className:`kdx-note`,children:r(`4c8lsKwbomK`,`documents in parallel · MaxConcurrency`)}),(0,g.jsxs)(`g`,{children:[(0,g.jsx)(`rect`,{x:252,y:18,width:124,height:38,rx:8,className:`kdx-chip kdx-chip--resource`}),(0,g.jsx)(`text`,{x:314,y:35,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`filPqt6wNVT`,`Terms`)}),(0,g.jsx)(`text`,{x:314,y:48,textAnchor:`middle`,fontSize:8,className:`kdx-chip-sub`,children:r(`awT8zLf0NgV`,`term-lookup`)}),(0,g.jsx)(`path`,{d:`M314,56 L314,164`,className:`kdx-link kdx-link--resource`}),(0,g.jsx)(`rect`,{x:454,y:18,width:124,height:38,rx:8,className:`kdx-chip kdx-chip--resource`}),(0,g.jsx)(`text`,{x:516,y:35,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`9YR50ctORII`,`Content Memory`)}),(0,g.jsx)(`text`,{x:516,y:48,textAnchor:`middle`,fontSize:8,className:`kdx-chip-sub`,children:r(`1QxllqrtZ3p`,`recycle`)}),(0,g.jsx)(`path`,{d:`M516,56 L516,114`,className:`kdx-link kdx-link--resource`}),(0,g.jsx)(`rect`,{x:618,y:18,width:132,height:38,rx:8,className:`kdx-chip kdx-chip--resource`}),(0,g.jsx)(`text`,{x:684,y:35,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`juiD0aESFbX`,`Provider`)}),(0,g.jsx)(`text`,{x:684,y:48,textAnchor:`middle`,fontSize:8,className:`kdx-chip-sub`,children:r(`8XWp9vbNa8T`,`LLM or MT`)}),(0,g.jsx)(`path`,{d:`M684,56 L620,116`,className:`kdx-link kdx-link--resource`})]}),(0,g.jsx)(`text`,{x:60,y:98,textAnchor:`middle`,fontSize:9.5,className:`kdx-cap`,children:r(`bSFPNE33huo`,`Sources`)}),(0,g.jsx)(`text`,{x:111,y:252,textAnchor:`middle`,fontSize:8,className:`kdx-note`,children:r(`s60OYC3RXR`,`source binding · file`)}),de.map((e,t)=>{let n=fe(t);return(0,g.jsxs)(`g`,{children:[(0,g.jsx)(`rect`,{x:14,y:n,width:92,height:28,rx:6,className:`kdx-file`}),(0,g.jsx)(`text`,{x:60,y:n+18,textAnchor:`middle`,fontSize:9.5,className:`kdx-file-t`,children:e}),(0,g.jsx)(`path`,{d:`M106,${n+14} L116,${_}`,className:`kdx-thin`}),(0,g.jsx)(h,{path:`M106,${n+14} L116,${_}`,dur:2.2,begin:t*.4,cls:`kdx-dot--io`,r:2.4})]},e)}),(0,g.jsx)(re,{x:116,w:96,role:`io`,title:r(`6ACbqDe4wLY`,`Reader`),sub:`DataFormat`}),(0,g.jsx)(ie,{x1:212,x2:248}),(0,g.jsx)(h,{path:`M212,196 L248,196`,dur:1.5,begin:0,cls:`kdx-dot--io`}),(0,g.jsx)(h,{path:`M212,196 L248,196`,dur:1.5,begin:.75,cls:`kdx-dot--io`}),(0,g.jsx)(re,{x:248,w:132,role:`annotate`,title:r(`eejzKyzCTDX`,`Annotate`),sub:`segment · terms · NER`}),(0,g.jsx)(ie,{x1:380,x2:412}),(0,g.jsx)(`rect`,{x:430,y:114,width:172,height:166,rx:12,className:`kdx-bracket`}),(0,g.jsx)(`text`,{x:516,y:106,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:r(`bVScTHjtG7A`,`fan-out · N goroutines`)}),(0,g.jsx)(`text`,{x:516,y:296,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:r(`knbHHXtZiDi`,`ordered fan-in`)}),ce.map(e=>{let t=y(e),i=`M412,${_} L440,${t+v/2}`,a=`M592,${t+v/2} L622,${_}`;return(0,g.jsxs)(`g`,{children:[(0,g.jsx)(`path`,{d:i,className:`kdx-thin kdx-thin--t`}),(0,g.jsx)(`path`,{d:a,className:`kdx-thin kdx-thin--t`}),(0,g.jsx)(`rect`,{x:le,y:t,width:ue,height:v,rx:7,className:`kdx-worker`}),(0,g.jsx)(`rect`,{x:le,y:t,width:ue,height:v,rx:7,className:`kdx-pulse`,style:{animationDelay:`${e*.8}s`}}),(0,g.jsx)(`text`,{x:452,y:t+18,fontSize:10.5,className:`kdx-label`,children:r(`9FooG3EmV4M`,`Translate`)}),(0,g.jsx)(`text`,{x:582,y:t+18,textAnchor:`end`,fontSize:8,className:`kdx-sub kdx-sub--translate`,children:n(`bHGTgrExB3r`,`goroutine {value}`,{},{value:e+1})})]},e)}),(0,g.jsx)(h,{path:`M380,${_} L412,${_} L440,${y(0)+v/2} L592,${y(0)+v/2} L622,${_}`,dur:2.6,begin:.2,cls:`kdx-dot--translate`,r:2.6}),(0,g.jsx)(h,{path:`M380,${_} L412,${_} L440,${y(2)+v/2} L592,${y(2)+v/2} L622,${_}`,dur:2.6,begin:1.3,cls:`kdx-dot--translate`,r:2.6}),(0,g.jsx)(ie,{x1:622,x2:654}),(0,g.jsx)(re,{x:654,w:96,role:`qa`,title:r(`crebUUXnGLq`,`Checks`),sub:`qa · enforce`}),(0,g.jsx)(ie,{x1:750,x2:786}),(0,g.jsx)(h,{path:`M750,196 L786,196`,dur:1.5,begin:.4,cls:`kdx-dot--io`}),(0,g.jsx)(h,{path:`M750,196 L786,196`,dur:1.5,begin:1.15,cls:`kdx-dot--io`}),(0,g.jsx)(re,{x:786,w:96,role:`io`,title:r(`Y1JC5S0T1M`,`Writer`),sub:`DataFormat`}),(0,g.jsx)(`text`,{x:940,y:98,textAnchor:`middle`,fontSize:9.5,className:`kdx-cap`,children:r(`c0q8wQbjz5p`,`Sink`)}),(0,g.jsx)(`text`,{x:888,y:262,textAnchor:`middle`,fontSize:8,className:`kdx-note`,children:r(`5LpkqCgeTIN`,`sink binding · file or store`)}),(0,g.jsx)(`path`,{d:`M882,${_} L894,175`,className:`kdx-thin`}),(0,g.jsx)(h,{path:`M882,${_} L894,175`,dur:2.2,begin:.6,cls:`kdx-dot--io`,r:2.4}),(0,g.jsx)(`rect`,{x:894,y:158,width:92,height:34,rx:7,className:`kdx-file`}),(0,g.jsx)(`text`,{x:940,y:174,textAnchor:`middle`,fontSize:11,className:`kdx-file-t`,children:r(`6keU5QTDUXA`,`file`)}),(0,g.jsx)(`text`,{x:940,y:185,textAnchor:`middle`,fontSize:7.5,className:`kdx-note`,children:r(`7NzrmNTfQbC`,`round-trip`)}),(0,g.jsx)(`path`,{d:`M882,${_} L894,217`,className:`kdx-thin`}),(0,g.jsx)(h,{path:`M882,${_} L894,217`,dur:2.2,begin:1.2,cls:`kdx-dot--io`,r:2.4}),(0,g.jsx)(`rect`,{x:894,y:200,width:92,height:34,rx:7,className:`kdx-chip kdx-chip--resource`}),(0,g.jsx)(`text`,{x:940,y:216,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`2LW39EVnpyn`,`store`)}),(0,g.jsx)(`text`,{x:940,y:227,textAnchor:`middle`,fontSize:7.5,className:`kdx-chip-sub`,children:r(`81vQ29mPavb`,`overlays`)}),(0,g.jsx)(`rect`,{x:40,y:360,width:920,height:120,rx:14,className:`kdx-band`}),(0,g.jsx)(`text`,{x:60,y:382,fontSize:9.5,className:`kdx-cap`,children:r(`aHNNDJpStjd`,`Plugin system · gRPC subprocess bridge`)}),(0,g.jsx)(`rect`,{x:92,y:400,width:176,height:48,rx:9,className:`kdx-chip`}),(0,g.jsx)(`text`,{x:180,y:420,textAnchor:`middle`,fontSize:11.5,className:`kdx-chip-t`,children:r(`s4rJ3YsKB1`,`Okapi Bridge`)}),(0,g.jsx)(`text`,{x:180,y:435,textAnchor:`middle`,fontSize:8.5,className:`kdx-chip-sub`,children:r(`g2EPoUWlyjB`,`Java filters`)}),(0,g.jsx)(`path`,{d:`M180,400 L164,228`,className:`kdx-link kdx-link--plugin`}),(0,g.jsx)(`rect`,{x:300,y:400,width:176,height:48,rx:9,className:`kdx-chip`}),(0,g.jsx)(`text`,{x:388,y:420,textAnchor:`middle`,fontSize:11.5,className:`kdx-chip-t`,children:r(`bXQ9Nn60fti`,`Tier-3 plugins`)}),(0,g.jsx)(`text`,{x:388,y:435,textAnchor:`middle`,fontSize:8.5,className:`kdx-chip-sub`,children:r(`alm2LqYV5Om`,`segmenter · media · OCR`)}),(0,g.jsx)(`path`,{d:`M388,400 L314,228`,className:`kdx-link kdx-link--plugin`}),(0,g.jsx)(`rect`,{x:560,y:400,width:200,height:48,rx:9,className:`kdx-chip`}),(0,g.jsx)(`text`,{x:660,y:420,textAnchor:`middle`,fontSize:11.5,className:`kdx-chip-t`,children:r(`9eL11530bwp`,`Remote / native plugin`)}),(0,g.jsx)(`text`,{x:660,y:435,textAnchor:`middle`,fontSize:8.5,className:`kdx-chip-sub`,children:r(`8IZj14wQGSn`,`custom tool · format`)}),(0,g.jsx)(`path`,{d:`M660,400 L702,228`,className:`kdx-link kdx-link--plugin`})]})})})})}var g,oe,se,_,ce,le,ue,v,y,de,fe;function pe(){return(pe=e((()=>{t(),i(),g=a(),oe=1e3,se=520,_=196,ce=[0,1,2,3],le=440,ue=152,v=28,y=e=>125+e*38,de=[`app.json`,`page.html`,`guide.docx`,`strings.xml`],fe=e=>112+e*40,ae.__docgenInfo={description:``,methods:[],displayName:`ArchitectureDiagram`,props:{animated:{required:!1,tsType:{name:`boolean`},description:`Animate the flowing Parts and the fan-out pulse. Default true.`,defaultValue:{value:`true`,computed:!1}}}}})))()}function me({x:e,y:t,text:n}){let r=n.length*5.6+12;return(0,b.jsxs)(`g`,{children:[(0,b.jsx)(`rect`,{x:e-r/2,y:t-9,width:r,height:15,rx:7,className:`kdx-pill`}),(0,b.jsx)(`text`,{x:e,y:t+2,textAnchor:`middle`,fontSize:8.5,className:`kdx-chan`,children:n})]})}function he({placed:e,arrow:t}){let n=e.length?t===`right`?be:xe:0,r=n+ye/2;return(0,b.jsx)(b.Fragment,{children:e.map((i,a)=>{let o=i.x+i.w/2,s=e[a+1];return(0,b.jsxs)(`g`,{children:[(0,b.jsx)(`rect`,{x:i.x,y:n,width:i.w,height:ye,rx:9,className:`kdx-box${Oe(i.role)}`}),(0,b.jsx)(`text`,{x:o,y:i.sub?r-1:r+4,textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:i.label}),i.sub&&(0,b.jsx)(`text`,{x:o,y:r+13,textAnchor:`middle`,fontSize:9,className:`kdx-sub${ke(i.role)}`,children:i.sub}),s&&(t===`right`?(0,b.jsx)(`line`,{x1:i.x+i.w,y1:r,x2:s.x-4,y2:r,className:`kdx-channel`,markerEnd:`url(#kdx-arr-r)`}):(0,b.jsx)(`line`,{x1:i.x+i.w-4,y1:r,x2:s.x,y2:r,className:`kdx-channel`,markerStart:`url(#kdx-arr-l)`}))]},`${i.label}-${a}`)})})}function ge({forward:e,back:t,hub:n,forwardIndex:r=1,backIndex:i=0,forwardLabel:a,backLabel:o,ariaLabel:s=`Round-trip: extract forward, merge back, sharing a content memory`,caption:c,animated:l=!1}){let u=De(e,Te),d=De(t,Te),f=Math.max(u.end,d.end)+Te,p=f/2-Ce/2,m=f/2,ee=u.placed[Math.min(r,u.placed.length-1)],te=d.placed[Math.min(i,d.placed.length-1)],ne=ee?ee.x+ee.w/2:m,h=te?te.x+te.w/2:m;return(0,b.jsxs)(`div`,{className:`kdx${l?` kdx--animated`:``}`,children:[(0,b.jsx)(`div`,{className:`kdx-scroll`,children:(0,b.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(f,520),maxWidth:f},children:(0,b.jsxs)(`svg`,{viewBox:`0 0 ${f} 290`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":s,children:[(0,b.jsxs)(`defs`,{children:[(0,b.jsx)(`marker`,{id:`kdx-arr-r`,markerWidth:`7`,markerHeight:`7`,refX:`5.5`,refY:`3`,orient:`auto`,children:(0,b.jsx)(`path`,{d:`M0,0 L6,3 L0,6 Z`,className:`kdx-arrow`})}),(0,b.jsx)(`marker`,{id:`kdx-arr-l`,markerWidth:`7`,markerHeight:`7`,refX:`0.5`,refY:`3`,orient:`auto`,children:(0,b.jsx)(`path`,{d:`M6,0 L0,3 L6,6 Z`,className:`kdx-arrow`})})]}),(0,b.jsx)(`path`,{d:`M${ne},104 L${m},${Se}`,className:`kdx-link kdx-link--resource`}),a&&(0,b.jsx)(me,{x:(ne+m)/2,y:115,text:a}),(0,b.jsx)(`path`,{d:`M${m},180 L${h},${xe}`,className:`kdx-link kdx-link--resource`}),o&&(0,b.jsx)(me,{x:(h+m)/2,y:197,text:o}),(0,b.jsx)(he,{placed:u.placed,arrow:`right`}),(0,b.jsx)(he,{placed:d.placed,arrow:`left`}),(0,b.jsx)(`rect`,{x:p,y:Se,width:Ce,height:we,rx:10,className:`kdx-hub`}),(0,b.jsx)(`text`,{x:m,y:n.sub?150:157,textAnchor:`middle`,fontSize:12.5,className:`kdx-label`,children:n.label}),n.sub&&(0,b.jsx)(`text`,{x:m,y:166,textAnchor:`middle`,fontSize:9,className:`kdx-sub`,style:{fill:`var(--kdx-resource)`},children:n.sub})]})})}),c&&(0,b.jsx)(`p`,{className:`kdx-caption`,children:c})]})}var b,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke;function Ae(){return(Ae=e((()=>{i(),b=a(),_e=44,ve=7.2,ye=50,be=54,xe=214,Se=126,Ce=150,we=54,Te=36,Ee=e=>Math.max(84,Math.round(Math.max((e.label??``).length,(e.sub??``).length)*ve)+26),De=(e,t)=>{let n=t;return{placed:e.map(e=>{let t=Ee(e),r={...e,x:n,w:t};return n+=t+_e,r}),end:n-_e}},Oe=e=>e&&e!==`tool`?` kdx-box--${e}`:``,ke=e=>e&&e!==`tool`?` kdx-sub--${e}`:``,ge.__docgenInfo={description:``,methods:[],displayName:`RoundTripDiagram`,props:{forward:{required:!0,tsType:{name:`Array`,elements:[{name:`PipelineStage`}],raw:`PipelineStage[]`},description:`Top row, left→right (right-pointing arrows).`},back:{required:!0,tsType:{name:`Array`,elements:[{name:`PipelineStage`}],raw:`PipelineStage[]`},description:`Bottom row, displayed left→right with left-pointing (return) arrows.`},hub:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{ label: string; sub?: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`sub`,value:{name:`string`,required:!1}}]}},description:``},forwardIndex:{required:!1,tsType:{name:`number`},description:"Index in `forward` whose stage links down to the hub. Default 1.",defaultValue:{value:`1`,computed:!1}},backIndex:{required:!1,tsType:{name:`number`},description:"Index in `back` whose stage links up from the hub. Default 0.",defaultValue:{value:`0`,computed:!1}},forwardLabel:{required:!1,tsType:{name:`string`},description:`Label on the forward→hub edge (e.g. "pre-fill").`},backLabel:{required:!1,tsType:{name:`string`},description:`Label on the hub→back edge (e.g. "absorb").`},ariaLabel:{required:!1,tsType:{name:`string`},description:`Accessible name for the SVG. Override when the diagram depicts something
other than the default extract/merge round trip — the built-in label would
otherwise mis-describe the figure to a screen reader.`,defaultValue:{value:`"Round-trip: extract forward, merge back, sharing a content memory"`,computed:!1}},caption:{required:!1,tsType:{name:`string`},description:``},animated:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}}})))()}function je({lanes:e,handoff:t,caption:n}){let r=Math.max(260,...e.map(e=>Math.max(e.title.length*7.6+(e.sub?e.sub.length*Le+24:0)+28,...e.steps.map(e=>e.length*Le+28)))),i=Me,a=i+r/2,o=Me,s=e.map(e=>{let t=ze(e),n={l:e,y:o,h:t};return o+=t+Ie,n}),c=o-Ie+Me,l=r+28;return(0,x.jsxs)(`div`,{className:`kdx`,children:[(0,x.jsx)(`div`,{className:`kdx-scroll`,children:(0,x.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(l,460),maxWidth:l},children:(0,x.jsxs)(`svg`,{viewBox:`0 0 ${l} ${c}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Concurrent lanes: ${e.map(e=>e.title).join(`, `)}`,children:[(0,x.jsx)(`defs`,{children:(0,x.jsx)(`marker`,{id:`kdx-arrow-dn`,markerWidth:`9`,markerHeight:`9`,refX:`3`,refY:`6`,orient:`auto`,children:(0,x.jsx)(`path`,{d:`M0,0 L6,0 L3,6 Z`,className:`kdx-arrow`})})}),s.map(({l:e,y:n,h:o},c)=>{let l=s[c+1];return(0,x.jsxs)(`g`,{children:[(0,x.jsx)(`rect`,{x:i,y:n,width:r,height:o,rx:10,className:`kdx-box${Re(e.role)}`}),(0,x.jsx)(`text`,{x:28,y:n+19,fontSize:14,className:`kdx-label`,children:e.title}),e.sub&&(0,x.jsx)(`text`,{x:i+r-12,y:n+19,textAnchor:`end`,fontSize:10.5,className:`kdx-chip-sub`,children:e.sub}),(0,x.jsx)(`line`,{x1:24,y1:n+Ne-4,x2:i+r-10,y2:n+Ne-4,className:`kdx-divider`}),e.steps.map((e,t)=>(0,x.jsx)(`text`,{x:28,y:n+Ne+t*Pe+14,fontSize:11.5,className:`kdx-mono`,xmlSpace:`preserve`,children:e},t)),l&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`line`,{x1:a,y1:n+o,x2:a,y2:l.y-2,className:`kdx-channel`,markerEnd:`url(#kdx-arrow-dn)`}),t&&(0,x.jsxs)(`g`,{children:[(0,x.jsx)(`rect`,{x:a+8,y:(n+o+l.y)/2-9.5,width:t.length*6.6+14,height:18,rx:8,className:`kdx-pill`}),(0,x.jsx)(`text`,{x:a+15,y:(n+o+l.y)/2+3,fontSize:10.5,className:`kdx-chan`,children:t})]})]})]},`${e.title}-${c}`)})]})})}),n&&(0,x.jsx)(`p`,{className:`kdx-caption`,children:n})]})}var x,Me,Ne,Pe,Fe,Ie,Le,Re,ze;function Be(){return(Be=e((()=>{i(),x=a(),Me=14,Ne=28,Pe=19,Fe=12,Ie=40,Le=6.9,Re=e=>e&&e!==`tool`?` kdx-box--${e}`:``,ze=e=>Ne+e.steps.length*Pe+Fe,je.__docgenInfo={description:``,methods:[],displayName:`LanesDiagram`,props:{lanes:{required:!0,tsType:{name:`Array`,elements:[{name:`LaneThread`}],raw:`LaneThread[]`},description:``},handoff:{required:!1,tsType:{name:`string`},description:`Label on the arrow handing off from one lane to the next.`},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function Ve({actors:e,messages:t,caption:n}){let r=He,i=e.map(e=>{let t=Xe(e),n=r+t/2;return r+=t,{...e,cx:n}}),a=r+He,o=e=>We+e*Ge,s=(t.length?o(t.length-1):We)+18,c=s+(n?6:14);return(0,S.jsxs)(`div`,{className:`kdx`,children:[(0,S.jsx)(`div`,{className:`kdx-scroll`,children:(0,S.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(a,520),maxWidth:a},children:(0,S.jsxs)(`svg`,{viewBox:`0 0 ${a} ${c}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Sequence across ${e.map(e=>e.label).join(`, `)}`,children:[(0,S.jsxs)(`defs`,{children:[(0,S.jsx)(`marker`,{id:`kdx-sw-r`,markerWidth:`7`,markerHeight:`7`,refX:`5.5`,refY:`3`,orient:`auto`,children:(0,S.jsx)(`path`,{d:`M0,0 L6,3 L0,6 Z`,className:`kdx-arrow`})}),(0,S.jsx)(`marker`,{id:`kdx-sw-l`,markerWidth:`7`,markerHeight:`7`,refX:`0.5`,refY:`3`,orient:`auto`,children:(0,S.jsx)(`path`,{d:`M6,0 L0,3 L6,6 Z`,className:`kdx-arrow`})})]}),i.map((e,t)=>{let n=Xe(e),r=e.cx-n/2+6,i=n-12;return(0,S.jsxs)(`g`,{children:[(0,S.jsx)(`rect`,{x:r,y:He,width:i,height:Ue,rx:9,className:`kdx-box${Je(e.role)}`}),(0,S.jsx)(`text`,{x:e.cx,y:e.sub?34:41,textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:e.label}),e.sub&&(0,S.jsx)(`text`,{x:e.cx,y:47,textAnchor:`middle`,fontSize:9,className:`kdx-sub${Ye(e.role)}`,children:e.sub}),(0,S.jsx)(`line`,{x1:e.cx,y1:56,x2:e.cx,y2:s,className:`kdx-channel`,opacity:.55})]},`actor-${t}`)}),t.map((e,t)=>{let n=o(t),r=i[Math.min(e.from,i.length-1)],a=i[Math.min(e.to,i.length-1)];if(e.from===e.to)return(0,S.jsxs)(`g`,{children:[(0,S.jsx)(`circle`,{cx:r.cx,cy:n,r:2.6,className:`kdx-node kdx-node--io`}),(0,S.jsx)(`text`,{x:r.cx+12,y:n-3,fontSize:9.5,className:`kdx-note`,children:e.label}),e.detail&&(0,S.jsx)(`text`,{x:r.cx+12,y:n+9,fontSize:9,className:`kdx-chan`,children:e.detail})]},`msg-${t}`);let s=a.cx>r.cx,c=s?r.cx+3:r.cx-3,l=s?a.cx-3:a.cx+3,u=(r.cx+a.cx)/2;return(0,S.jsxs)(`g`,{children:[(0,S.jsx)(`line`,{x1:c,y1:n,x2:l,y2:n,className:`kdx-channel`,markerEnd:s?`url(#kdx-sw-r)`:`url(#kdx-sw-l)`}),(0,S.jsx)(`text`,{x:u,y:n-5,textAnchor:`middle`,fontSize:9.5,className:`kdx-chan`,children:e.label}),e.detail&&(0,S.jsx)(`text`,{x:u,y:n+11,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:e.detail})]},`msg-${t}`)})]})})}),n&&(0,S.jsx)(`p`,{className:`kdx-caption`,children:n})]})}var S,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe;function Ze(){return(Ze=e((()=>{i(),S=a(),He=16,Ue=40,We=56,Ge=38,Ke=7.2,qe=150,Je=e=>e&&e!==`tool`?` kdx-box--${e}`:``,Ye=e=>e&&e!==`tool`?` kdx-sub--${e}`:``,Xe=e=>Math.max(qe,Math.round(Math.max(e.label.length,(e.sub??``).length)*Ke)+28),Ve.__docgenInfo={description:``,methods:[],displayName:`SwimlaneDiagram`,props:{actors:{required:!0,tsType:{name:`Array`,elements:[{name:`SwimlaneActor`}],raw:`SwimlaneActor[]`},description:``},messages:{required:!0,tsType:{name:`Array`,elements:[{name:`SwimlaneMessage`}],raw:`SwimlaneMessage[]`},description:``},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function Qe({rungs:e,caption:t}){let n=e.length,r=Math.max(34,...e.map(e=>Math.round(e.grade.length*it)+14)),i=Math.max(60,...e.map(e=>Math.round(Math.max(e.name.length*nt,(e.gloss??``).length*rt)))),a=at+r+10+i+12,o=e=>w+(n-1-e)*et,s=e=>w+e*(a+tt),c=e=>o(e)+$e/2,l=w+n*a+(n-1)*tt+w,u=w+(n-1)*et+$e+w;return(0,C.jsxs)(`div`,{className:`kdx`,children:[(0,C.jsx)(`div`,{className:`kdx-scroll`,children:(0,C.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(l,460),maxWidth:l},children:(0,C.jsxs)(`svg`,{viewBox:`0 0 ${l} ${u}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Axis ladder: ${e.map(e=>`${e.grade} ${e.name}`).join(` then `)}`,children:[(0,C.jsx)(`defs`,{children:(0,C.jsx)(`marker`,{id:`kdx-arrow-lad`,markerWidth:`7`,markerHeight:`7`,refX:`5.5`,refY:`3`,orient:`auto`,children:(0,C.jsx)(`path`,{d:`M0,0 L6,3 L0,6 Z`,className:`kdx-arrow`})})}),e.map((t,n)=>{let i=s(n),l=o(n),u=c(n),d=e[n+1],f=i+at+r/2,p=i+at+r+10;return(0,C.jsxs)(`g`,{children:[d&&(0,C.jsx)(`line`,{x1:i+a,y1:u,x2:s(n+1)-4,y2:c(n+1),className:`kdx-channel`,markerEnd:`url(#kdx-arrow-lad)`}),(0,C.jsx)(`rect`,{x:i,y:l,width:a,height:$e,rx:9,className:`kdx-box`}),(0,C.jsx)(`rect`,{x:i+at,y:l+13,width:r,height:20,rx:6,className:`kdx-box kdx-box--io`}),(0,C.jsx)(`text`,{x:f,y:u+3.5,textAnchor:`middle`,fontSize:11,className:`kdx-sub kdx-sub--io`,children:t.grade}),(0,C.jsx)(`text`,{x:p,y:t.gloss?l+20:u+4,fontSize:12,className:`kdx-label`,children:t.name}),t.gloss&&(0,C.jsx)(`text`,{x:p,y:l+34,fontSize:9.5,className:`kdx-note`,children:t.gloss})]},`${t.grade}-${n}`)})]})})}),t&&(0,C.jsx)(`p`,{className:`kdx-caption`,children:t})]})}var C,w,$e,et,tt,nt,rt,it,at;function ot(){return(ot=e((()=>{i(),C=a(),w=14,$e=46,et=28,tt=24,nt=7,rt=6,it=7.4,at=10,Qe.__docgenInfo={description:``,methods:[],displayName:`AxisLadderDiagram`,props:{rungs:{required:!0,tsType:{name:`Array`,elements:[{name:`AxisRung`}],raw:`AxisRung[]`},description:``},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function st({families:e,caption:t}){let n=e.map(e=>Math.max(120,Math.round(e.name.length*pt)+24,Math.round(e.tagline.length*mt)+24,...e.axes.map(e=>Math.round(e.label.length*ht)+14+bt(e.range)+24))),r=ct,i=e.map((e,t)=>{let i={f:e,x:r,w:n[t],role:_t[t%_t.length]};return r+=n[t]+lt,i}),a=r-lt+ct,o=e=>ut+e.axes.length*dt+ft,s=Math.max(...e.map(o))+28;return(0,T.jsxs)(`div`,{className:`kdx`,children:[(0,T.jsx)(`div`,{className:`kdx-scroll`,children:(0,T.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(a,520),maxWidth:a},children:(0,T.jsx)(`svg`,{viewBox:`0 0 ${a} ${s}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Axis families: ${e.map(e=>e.name).join(`, `)}`,children:i.map(({f:e,x:t,w:n,role:r},i)=>(0,T.jsxs)(`g`,{children:[(0,T.jsx)(`rect`,{x:t,y:ct,width:n,height:o(e),rx:10,className:`kdx-box${vt(r)}`}),(0,T.jsx)(`text`,{x:t+12,y:34,fontSize:13.5,className:`kdx-label`,style:{fill:`var(--kdx-${r})`},children:e.name}),(0,T.jsx)(`text`,{x:t+12,y:47,fontSize:9.5,className:`kdx-note`,children:e.tagline}),(0,T.jsx)(`line`,{x1:t+10,y1:52,x2:t+n-10,y2:52,className:`kdx-divider`}),e.axes.map((e,i)=>{let a=54+i*dt+dt/2,o=bt(e.range),s=t+n-12-o;return(0,T.jsxs)(`g`,{children:[(0,T.jsx)(`text`,{x:t+14,y:a+3.5,fontSize:11,className:`kdx-label`,children:e.label}),(0,T.jsx)(`rect`,{x:s,y:a-10,width:o,height:20,rx:6,className:`kdx-box${vt(r)}`}),(0,T.jsx)(`text`,{x:s+o/2,y:a+3,textAnchor:`middle`,fontSize:9.5,className:`kdx-sub${yt(r)}`,children:e.range})]},`${e.label}-${i}`)})]},`${e.name}-${i}`))})})}),t&&(0,T.jsx)(`p`,{className:`kdx-caption`,children:t})]})}var T,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt;function xt(){return(xt=e((()=>{i(),T=a(),ct=14,lt=18,ut=40,dt=26,ft=12,pt=7.6,mt=6,ht=7,gt=6.6,_t=[`io`,`qa`,`annotate`,`translate`],vt=e=>` kdx-box--${e}`,yt=e=>` kdx-sub--${e}`,bt=e=>Math.round(e.length*gt)+14,st.__docgenInfo={description:``,methods:[],displayName:`AxisFamiliesDiagram`,props:{families:{required:!0,tsType:{name:`Array`,elements:[{name:`AxisFamily`}],raw:`AxisFamily[]`},description:``},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function St({steps:e,caption:t}){let n=e.length,r=e.some(e=>e.sub)?42:32,i=e=>Math.max(72,Math.round(Math.max(e.label.length*wt,(e.sub??``).length*Tt))+24),a=Math.max(...e.map(i)),o=Math.max(120,(a+40)*n/(2*Math.PI)),s=o+a/2+Ct,c=2*s,l=2*s,u=2*Math.PI/n,d=e=>-Math.PI/2+e*u,f=e=>[s+o*Math.cos(e),s+o*Math.sin(e)],p=(a/2+6)/o;return(0,E.jsxs)(`div`,{className:`kdx`,children:[(0,E.jsx)(`div`,{className:`kdx-scroll`,children:(0,E.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(c,320),maxWidth:Math.min(c,440)},children:(0,E.jsxs)(`svg`,{viewBox:`0 0 ${c} ${l}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Cycle: ${e.map(e=>e.label).join(` then `)}, then back to start`,children:[(0,E.jsx)(`defs`,{children:(0,E.jsx)(`marker`,{id:`kdx-arrow-cyc`,markerWidth:`7`,markerHeight:`7`,refX:`5.5`,refY:`3`,orient:`auto`,children:(0,E.jsx)(`path`,{d:`M0,0 L6,3 L0,6 Z`,className:`kdx-arrow`})})}),e.map((e,t)=>{let[n,r]=f(d(t)+p),[i,a]=f(d(t)+u-p);return(0,E.jsx)(`path`,{d:`M${n},${r} A ${o} ${o} 0 0 1 ${i},${a}`,className:`kdx-channel`,markerEnd:`url(#kdx-arrow-cyc)`},`arc-${t}`)}),e.map((e,t)=>{let[n,a]=f(d(t)),o=i(e);return(0,E.jsxs)(`g`,{children:[(0,E.jsx)(`rect`,{x:n-o/2,y:a-r/2,width:o,height:r,rx:9,className:`kdx-box`}),(0,E.jsx)(`text`,{x:n,y:e.sub?a-1:a+4,textAnchor:`middle`,fontSize:11.5,className:`kdx-label`,children:e.label}),e.sub&&(0,E.jsx)(`text`,{x:n,y:a+11,textAnchor:`middle`,fontSize:8.5,className:`kdx-note`,children:e.sub})]},`${e.label}-${t}`)})]})})}),t&&(0,E.jsx)(`p`,{className:`kdx-caption`,children:t})]})}var E,Ct,wt,Tt;function Et(){return(Et=e((()=>{i(),E=a(),Ct=16,wt=7,Tt=6,St.__docgenInfo={description:``,methods:[],displayName:`CycleDiagram`,props:{steps:{required:!0,tsType:{name:`Array`,elements:[{name:`CycleStep`}],raw:`CycleStep[]`},description:``},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function Dt({boxes:e,edges:t=[],caption:n}){let r=Math.max(...e.map(e=>e.col))+1,i=Array.from({length:r},(t,n)=>e.map((e,t)=>({b:e,i:t})).filter(e=>e.b.col===n)),a=i.map(e=>Math.max(0,...e.map(({b:e})=>Ut(e)))),o=[],s=Ot;for(let e=0;e<r;e++)o.push(s),s+=a[e]+kt;let c=s-kt+Ot,l=i.map(e=>e.reduce((e,{b:t})=>e+Vt(t),0)+Math.max(0,e.length-1)*At),u=Math.max(...l),d=Ot+(e.some(e=>e.self)?Ft:0),f=d+u+Ot,p=[];i.forEach((e,t)=>{let n=d+(u-l[t])/2;e.forEach(({b:e,i:r})=>{let i=Vt(e);p[r]={x:o[t],y:n,w:a[t],h:i},n+=i+At})});let m=new Map;return(0,D.jsxs)(`div`,{className:`kdx`,children:[(0,D.jsx)(`div`,{className:`kdx-scroll`,children:(0,D.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(c,520),maxWidth:c},children:(0,D.jsxs)(`svg`,{viewBox:`0 0 ${c} ${f}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Types: ${e.map(e=>e.name).join(`, `)}`,children:[(0,D.jsxs)(`defs`,{children:[(0,D.jsx)(`marker`,{id:`kdx-arrow-type-r`,markerWidth:`8`,markerHeight:`8`,refX:`5`,refY:`3`,orient:`auto`,children:(0,D.jsx)(`path`,{d:`M0,0 L6,3 L0,6 Z`,className:`kdx-arrow`})}),(0,D.jsx)(`marker`,{id:`kdx-arrow-type-d`,markerWidth:`8`,markerHeight:`8`,refX:`3`,refY:`5.5`,orient:`auto`,children:(0,D.jsx)(`path`,{d:`M0,0 L6,0 L3,6 Z`,className:`kdx-arrow`})})]}),t.map((e,t)=>{let n=p[Math.min(e.from,p.length-1)],r=p[Math.min(e.to,p.length-1)],i=n.y+n.h/2,a=r.y+r.h/2,o=n.x+n.w,s=r.x,c=m.get(e.from)??0;m.set(e.from,c+1);let l=o+(s-o)*(.34+c%3*.16),u=(e.label??``).length*5.8+12;return(0,D.jsxs)(`g`,{children:[(0,D.jsx)(`path`,{d:`M${o},${i} H${l} V${a} H${s-3}`,className:`kdx-channel`,markerEnd:`url(#kdx-arrow-type-r)`}),e.label&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(`rect`,{x:s-8-u,y:a-18,width:u,height:16,rx:7,className:`kdx-pill`}),(0,D.jsx)(`text`,{x:s-15,y:a-7,textAnchor:`end`,fontSize:9,className:`kdx-chan`,children:e.label})]})]},`edge-${t}`)}),e.map((e,t)=>{let{x:n,y:r,w:i,h:a}=p[t],o=e.fields??[],s=r+Bt(e)-3;return(0,D.jsxs)(`g`,{children:[e.self&&(0,D.jsxs)(D.Fragment,{children:[(0,D.jsx)(`path`,{d:`M${n+i*.3},${r} V${r-14} H${n+i*.7} V${r-3}`,className:`kdx-loop`,markerEnd:`url(#kdx-arrow-type-d)`}),(0,D.jsx)(`text`,{x:n+i/2,y:r-19,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:e.self})]}),(0,D.jsx)(`rect`,{x:n,y:r,width:i,height:a,rx:10,className:`kdx-box${Rt(e.role)}`}),(0,D.jsx)(`text`,{x:n+12,y:r+19,fontSize:13,className:`kdx-label`,children:e.name}),e.sub&&(0,D.jsx)(`text`,{x:n+12,y:r+30,fontSize:9.5,className:`kdx-sub${zt(e.role)}`,children:e.sub}),o.length>0&&(0,D.jsx)(`line`,{x1:n+10,y1:s,x2:n+i-10,y2:s,className:`kdx-divider`}),o.map((t,a)=>{let o=r+Bt(e)+a*Nt+Nt/2+3;return(0,D.jsxs)(`g`,{children:[(0,D.jsx)(`text`,{x:n+14,y:o,fontSize:10.5,className:`kdx-mono`,children:t.name}),(0,D.jsx)(`text`,{x:n+i-14,y:o,textAnchor:`end`,fontSize:10.5,className:`kdx-sub`,children:t.type})]},`${t.name}-${a}`)})]},`${e.name}-${t}`)})]})})}),n&&(0,D.jsx)(`p`,{className:`kdx-caption`,children:n})]})}var D,Ot,kt,At,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt,Vt,Ht,Ut;function Wt(){return(Wt=e((()=>{i(),D=a(),Ot=14,kt=86,At=18,jt=28,Mt=12,Nt=18,Pt=10,Ft=26,It=7.6,Lt=6.6,Rt=e=>e&&e!==`tool`?` kdx-box--${e}`:``,zt=e=>e&&e!==`tool`?` kdx-sub--${e}`:``,Bt=e=>jt+(e.sub?Mt:0),Vt=e=>Bt(e)+(e.fields?.length??0)*Nt+Pt,Ht=e=>Math.round((e.name.length+e.type.length)*Lt)+44,Ut=e=>Math.max(130,Math.round(e.name.length*It)+28,Math.round((e.sub??``).length*Lt)+28,...(e.fields??[]).map(Ht)),Dt.__docgenInfo={description:``,methods:[],displayName:`TypeDiagram`,props:{boxes:{required:!0,tsType:{name:`Array`,elements:[{name:`TypeBox`}],raw:`TypeBox[]`},description:``},edges:{required:!1,tsType:{name:`Array`,elements:[{name:`TypeEdge`}],raw:`TypeEdge[]`},description:``,defaultValue:{value:`[]`,computed:!1}},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function Gt({nodes:e,caption:t}){let n=Jt,r=e.map(e=>{let t=tn(e),r={n:e,x:n,w:t};return n+=t+Yt,r}),i=n-Yt+Jt,a=e.some(e=>e.kind===`gate`&&e.hold),o=Math.max(0,...e.map(e=>e.kind===`gate`&&e.hold?e.hold.length*5.6+20:0)),s=Math.max(i,o+32);return(0,O.jsxs)(`div`,{className:`kdx`,children:[(0,O.jsx)(`div`,{className:`kdx-scroll`,children:(0,O.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(s,520),maxWidth:s},children:(0,O.jsxs)(`svg`,{viewBox:`0 0 ${s} ${88+(a?72:0)+(t?4:14)}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Source-first loop: ${e.map(e=>e.label).join(` then `)}`,children:[(0,O.jsxs)(`defs`,{children:[(0,O.jsx)(`marker`,{id:`kdx-gl-arrow`,markerWidth:`7`,markerHeight:`7`,refX:`5.5`,refY:`3`,orient:`auto`,children:(0,O.jsx)(`path`,{d:`M0,0 L6,3 L0,6 Z`,className:`kdx-arrow`})}),(0,O.jsx)(`marker`,{id:`kdx-gl-hold`,markerWidth:`8`,markerHeight:`8`,refX:`5`,refY:`3`,orient:`auto`,children:(0,O.jsx)(`path`,{d:`M0,0 L6,3 L0,6 Z`,className:`kdx-hold-t`})})]}),r.map((e,t)=>{let n=r[t+1],i=n&&(0,O.jsx)(`line`,{x1:e.x+e.w,y1:54,x2:n.x-4,y2:54,className:`kdx-channel`,markerEnd:`url(#kdx-gl-arrow)`});return(0,O.jsxs)(`g`,{children:[(0,O.jsx)(Kt,{placed:e,cy:54}),i]},`${e.n.label}-${t}`)})]})})}),t&&(0,O.jsx)(`p`,{className:`kdx-caption`,children:t})]})}function Kt({placed:e,cy:t}){let{n,x:r,w:i}=e,a=r+i/2,o=t-k/2;if(n.kind===`gate`)return(0,O.jsx)(qt,{n,x:r,w:i,cx:a,cy:t,top:o});if(n.kind===`done`)return(0,O.jsxs)(`g`,{children:[(0,O.jsx)(`rect`,{x:r,y:o,width:i,height:k,rx:10,className:`kdx-box kdx-box--io`}),(0,O.jsx)(`text`,{x:a,y:t+5,textAnchor:`middle`,fontSize:13,className:`kdx-gate-t`,children:n.label})]});let s=n.steps??[],c=n.role?` kdx-phase--${n.role}`:``,l=s.length?o+18:t+4;return(0,O.jsxs)(`g`,{children:[(0,O.jsx)(`rect`,{x:r,y:o,width:i,height:k,rx:10,className:`kdx-phase${c}`}),(0,O.jsx)(`text`,{x:a,y:l,textAnchor:`middle`,fontSize:12,className:`kdx-phase-t`,children:n.label}),s.map((e,t)=>(0,O.jsx)(`text`,{x:a,y:o+32+t*12,textAnchor:`middle`,fontSize:8.5,className:`kdx-phase-step`,children:e},t))]})}function qt({n:e,x:t,w:n,cx:r,cy:i,top:a}){let o=a+k,s=[`M${t+10},${a}`,`H${t+n-10}`,`Q${t+n},${a} ${t+n},${a+10}`,`V${a+k*.62}`,`L${r},${o}`,`L${t},${a+k*.62}`,`V${a+10}`,`Q${t},${a} ${t+10},${a}`,`Z`].join(` `),c=e.sub?i-2:i+3;return(0,O.jsxs)(`g`,{children:[(0,O.jsx)(`path`,{d:s,className:`kdx-gate-fill`}),(0,O.jsx)(`path`,{d:s,className:`kdx-gate`}),(0,O.jsx)(`path`,{d:`M${r-16},${a+15} l6,6 l12,-13`,className:`kdx-gate-check`,transform:`translate(0, ${e.sub?-2:2})`}),(0,O.jsx)(`text`,{x:r,y:c+8,textAnchor:`middle`,fontSize:11,className:`kdx-gate-t`,children:e.label}),e.sub&&(0,O.jsx)(`text`,{x:r,y:c+20,textAnchor:`middle`,fontSize:8.5,className:`kdx-gate-sub`,children:e.sub}),e.hold&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(`path`,{d:`M${r},${o} V${o+Qt}`,className:`kdx-hold`,markerEnd:`url(#kdx-gl-hold)`}),(0,O.jsx)(`text`,{x:r,y:o+Qt+14,textAnchor:`middle`,fontSize:9,className:`kdx-hold-t`,children:e.hold})]})]})}var O,Jt,k,Yt,Xt,Zt,Qt,$t,en,tn;function nn(){return(nn=e((()=>{i(),O=a(),Jt=16,k=68,Yt=40,Xt=6.6,Zt=6.2,Qt=46,$t=e=>e.length*Xt,en=e=>e.length*Zt,tn=e=>{if(e.kind===`phase`){let t=Math.max($t(e.label),...(e.steps??[]).map(en));return Math.max(150,t+28)}return e.kind===`gate`?Math.max(120,$t(e.label)+40,en(e.sub??``)+40):Math.max(96,$t(e.label)+30)},Gt.__docgenInfo={description:``,methods:[],displayName:`GatedLoopDiagram`,props:{nodes:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`LoopPhase | LoopGate | LoopDone`,elements:[{name:`LoopPhase`},{name:`LoopGate`},{name:`LoopDone`}]}],raw:`LoopNode[]`},description:``},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function rn(e,t,n){let r=e.x+e.w/2,i=e.y+e.h/2,a=t-r,o=n-i;if(a===0&&o===0)return[r,i];let s=a===0?1/0:e.w/2/Math.abs(a),c=o===0?1/0:e.h/2/Math.abs(o),l=Math.min(s,c);return[r+a*l,i+o*l]}function an({nodes:e,edges:t=[],legend:n,caption:r}){let i=Math.max(...e.map(e=>e.col))+1,a=Array.from({length:i},(t,n)=>Math.max(0,...e.filter(e=>e.col===n).map(dn))),o=[],s=j;for(let e=0;e<i;e++)o.push(s),s+=a[e]+sn;let c=s-sn+j,l=Math.max(...e.map(e=>e.row)),u=e=>j+e*72,d=u(l)+on,f=!!(n?.accent||n?.dashed),p=d+(f?36:0)+j,m=new Map;for(let t of e){let e=dn(t);m.set(t.id,{x:o[t.col]+(a[t.col]-e)/2,y:u(t.row),w:e,h:on})}let ee=t.map(t=>{let n=e.find(e=>e.id===t.from)?.label??t.from,r=e.find(e=>e.id===t.to)?.label??t.to;return t.label?`${n} ${t.label} ${r}`:`${n} to ${r}`}).join(`; `);return(0,A.jsxs)(`div`,{className:`kdx`,children:[(0,A.jsx)(`div`,{className:`kdx-scroll`,children:(0,A.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(c,520),maxWidth:c},children:(0,A.jsxs)(`svg`,{viewBox:`0 0 ${c} ${p}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Relations: ${ee}`,children:[(0,A.jsx)(`defs`,{children:(0,A.jsx)(`marker`,{id:`kdx-arrow-rel`,markerWidth:`7`,markerHeight:`7`,refX:`5.5`,refY:`3`,orient:`auto`,children:(0,A.jsx)(`path`,{d:`M0,0 L6,3 L0,6 Z`,className:`kdx-arrow`})})}),t.map((e,t)=>{let n=m.get(e.from),r=m.get(e.to);if(!n||!r)return null;let[i,a]=rn(n,r.x+r.w/2,r.y+r.h/2),[o,s]=rn(r,n.x+n.w/2,n.y+n.h/2),c=(i+o)/2,l=(a+s)/2,u=(e.label??``).length*un+12;return(0,A.jsxs)(`g`,{children:[(0,A.jsx)(`path`,{d:`M${i},${a} L${o},${s}`,className:`kdx-channel`,style:e.dashed?{strokeDasharray:`4 3`}:void 0,markerEnd:`url(#kdx-arrow-rel)`}),e.label&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`rect`,{x:c-u/2,y:l-8,width:u,height:16,rx:7,className:`kdx-pill`}),(0,A.jsx)(`text`,{x:c,y:l+3.5,textAnchor:`middle`,fontSize:9,className:`kdx-chan`,children:e.label})]})]},`edge-${t}`)}),e.map(e=>{let t=m.get(e.id);return(0,A.jsxs)(`g`,{children:[(0,A.jsx)(`rect`,{x:t.x,y:t.y,width:t.w,height:t.h,rx:8,className:e.accent?`kdx-box kdx-box--io`:`kdx-box`}),(0,A.jsx)(`text`,{x:t.x+t.w/2,y:t.y+(e.sub?18:25),textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:e.label}),e.sub&&(0,A.jsx)(`text`,{x:t.x+t.w/2,y:t.y+32,textAnchor:`middle`,fontSize:9.5,className:e.accent?`kdx-sub kdx-mono kdx-sub--io`:`kdx-note kdx-mono`,children:e.sub})]},e.id)}),f&&(0,A.jsxs)(`g`,{transform:`translate(${j}, ${d+14})`,children:[n?.accent&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`rect`,{x:0,y:2,width:22,height:14,rx:4,className:`kdx-box kdx-box--io`}),(0,A.jsx)(`text`,{x:30,y:13,fontSize:10,className:`kdx-note`,children:n.accent})]}),n?.dashed&&(0,A.jsxs)(`g`,{transform:`translate(${n?.accent?n.accent.length*5.6+56:0}, 0)`,children:[(0,A.jsx)(`line`,{x1:0,y1:9,x2:26,y2:9,className:`kdx-channel`,style:{strokeDasharray:`4 3`}}),(0,A.jsx)(`text`,{x:34,y:13,fontSize:10,className:`kdx-note`,children:n.dashed})]})]})]})})}),r&&(0,A.jsx)(`p`,{className:`kdx-caption`,children:r})]})}var A,j,on,sn,cn,ln,un,dn;function fn(){return(fn=e((()=>{i(),A=a(),j=16,on=42,sn=96,cn=7,ln=5.8,un=5.6,dn=e=>Math.round(Math.max(e.label.length*cn,(e.sub??``).length*ln))+24,an.__docgenInfo={description:``,methods:[],displayName:`RelationGraphDiagram`,props:{nodes:{required:!0,tsType:{name:`Array`,elements:[{name:`RelationNode`}],raw:`RelationNode[]`},description:``},edges:{required:!1,tsType:{name:`Array`,elements:[{name:`RelationEdge`}],raw:`RelationEdge[]`},description:``,defaultValue:{value:`[]`,computed:!1}},legend:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ accent?: string; dashed?: string }`,signature:{properties:[{key:`accent`,value:{name:`string`,required:!1}},{key:`dashed`,value:{name:`string`,required:!1}}]}},description:`Legend lines for the accent outline and the dashed edge.`},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function pn({rungs:e,fallthrough:t,missLabel:n=`no`,hitLabel:r=`yes`,caption:i}){let a=(e,t)=>Math.max(e.length*_n,(t??``).length*5.4)+28,o=Math.max(150,...e.map(e=>a(e.label,e.sub)),a(t.label,t.sub)),s=Math.max(130,...e.map(e=>a(e.outcome,e.outcomeSub))),c=P+o+gn,l=c+s+P,u=e=>hn+e*78,d=u(e.length)+N+(i?6:12),f=P+o/2;return(0,M.jsxs)(`div`,{className:`kdx`,children:[(0,M.jsx)(`div`,{className:`kdx-scroll`,children:(0,M.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(l,420),maxWidth:l},children:(0,M.jsxs)(`svg`,{viewBox:`0 0 ${l} ${d}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Tests in order: ${e.map(e=>`${e.label} gives ${e.outcome}`).join(`, then `)}, else ${t.label}`,children:[(0,M.jsxs)(`defs`,{children:[(0,M.jsx)(`marker`,{id:`kdx-rl-d`,markerWidth:`8`,markerHeight:`8`,refX:`3`,refY:`5.5`,orient:`auto`,children:(0,M.jsx)(`path`,{d:`M0,0 L6,0 L3,6 Z`,className:`kdx-arrow`})}),(0,M.jsx)(`marker`,{id:`kdx-rl-r`,markerWidth:`8`,markerHeight:`8`,refX:`5`,refY:`3`,orient:`auto`,children:(0,M.jsx)(`path`,{d:`M0,0 L6,3 L0,6 Z`,className:`kdx-arrow`})})]}),e.map((e,t)=>{let i=u(t),a=i+N/2,l=u(t+1);return(0,M.jsxs)(`g`,{children:[(0,M.jsx)(mn,{x:P,y:i,w:o,label:e.label,sub:e.sub,role:e.role}),(0,M.jsx)(`line`,{x1:P+o,y1:a,x2:c-2,y2:a,className:`kdx-channel`,markerEnd:`url(#kdx-rl-r)`}),(0,M.jsx)(`text`,{x:P+o+gn/2,y:a-5,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:r}),(0,M.jsx)(mn,{x:c,y:i,w:s,label:e.outcome,sub:e.outcomeSub,role:`translate`}),(0,M.jsx)(`line`,{x1:f,y1:i+N,x2:f,y2:l-2,className:`kdx-channel`,markerEnd:`url(#kdx-rl-d)`}),(0,M.jsx)(`text`,{x:f+8,y:(i+N+l)/2+3,fontSize:9,className:`kdx-note`,children:n})]},`${e.label}-${t}`)}),(0,M.jsx)(mn,{x:P,y:u(e.length),w:o,label:t.label,sub:t.sub,role:`io`})]})})}),i&&(0,M.jsx)(`p`,{className:`kdx-caption`,children:i})]})}function mn({x:e,y:t,w:n,label:r,sub:i,role:a}){let o=e+n/2;return(0,M.jsxs)(`g`,{children:[(0,M.jsx)(`rect`,{x:e,y:t,width:n,height:N,rx:9,className:`kdx-box${vn(a)}`}),(0,M.jsx)(`text`,{x:o,y:i?t+19:t+26,textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:r}),i&&(0,M.jsx)(`text`,{x:o,y:t+33,textAnchor:`middle`,fontSize:9,className:`kdx-sub`,children:i})]})}var M,N,hn,P,gn,_n,vn;function yn(){return(yn=e((()=>{i(),M=a(),N=44,hn=10,P=12,gn=70,_n=6.6,vn=e=>e&&e!==`tool`?` kdx-box--${e}`:``,pn.__docgenInfo={description:``,methods:[],displayName:`ReuseLadderDiagram`,props:{rungs:{required:!0,tsType:{name:`Array`,elements:[{name:`ReuseRung`}],raw:`ReuseRung[]`},description:``},fallthrough:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{ label: string; sub?: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`sub`,value:{name:`string`,required:!1}}]}},description:`Where a block that passed no rung goes.`},missLabel:{required:!1,tsType:{name:`string`},description:`Label on each downward edge (default "no").`,defaultValue:{value:`"no"`,computed:!1}},hitLabel:{required:!1,tsType:{name:`string`},description:`Label on each rightward edge (default "yes").`,defaultValue:{value:`"yes"`,computed:!1}},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}var F,bn,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,xn,$,Sn,Cn;function wn(){return(wn=e((()=>{t(),pe(),ne(),l(),Ae(),p(),Be(),Ze(),u(),ot(),xt(),Et(),f(),Wt(),nn(),fn(),yn(),s(),F=a(),bn={title:`Diagrams/Components`,decorators:[o],parameters:{layout:`fullscreen`}},I={name:`ArchitectureDiagram (hero)`,render:()=>(0,F.jsx)(ae,{animated:!0})},L={name:`PipelineDiagram (linear)`,render:()=>(0,F.jsx)(d,{stages:[{label:`RawDocument`},{label:`Reader`,sub:`DataFormat`,role:`io`},{label:`segmentation`,role:`annotate`},{label:`translate`,role:`translate`},{label:`qa`,role:`qa`},{label:`Writer`,sub:`DataFormat`,role:`io`}]})},R={name:`PipelineDiagram (fan-out lanes)`,render:()=>(0,F.jsx)(d,{caption:r(`1VERBHQ5Ml7`,`A stage can fan out into parallel lanes (workers / branches).`),stages:[{label:`Reader`,sub:`DataFormat`,role:`io`},{lanes:[{label:`translate`,sub:`fr`},{label:`translate`,sub:`de`},{label:`translate`,sub:`ja`}],parallelLabel:`fan-out · N goroutines`},{label:`Writer`,sub:`DataFormat`,role:`io`}]})},z={name:`StreamDiagram (Part sequence)`,render:()=>(0,F.jsx)(ee,{title:r(`9iJlDXtj9TU`,`Read(ctx)`),items:[{kind:`PartLayerStart`,detail:`format = "json"`,role:`layer`},{kind:`PartBlock`,detail:`"title"`,depth:1,role:`block`},{kind:`PartLayerStart`,detail:`embedded "html"`,depth:1,role:`layer`,note:`child layer`},{kind:`PartBlock`,detail:`"<b>Hello</b>"`,depth:2,role:`block`},{kind:`PartLayerEnd`,depth:1,role:`end`},{kind:`PartLayerEnd`,role:`end`}]})},B={name:`RoundTripDiagram (extract / merge)`,render:()=>(0,F.jsx)(ge,{forward:[{label:`authored source`,role:`io`},{label:`extract`},{label:`XLIFF / PO`},{label:`translator`}],back:[{label:`kapi merge`,role:`io`},{label:`translated XLIFF / PO`},{label:`returned`}],hub:{label:`project content memory`,sub:`pre-fill · absorb`},forwardLabel:`pre-fill`,backLabel:`absorb`})},V={name:`PhaseFlow (vertical, looping node)`,render:()=>(0,F.jsx)(c,{nodes:[{label:`Your source code`},{label:`i18n/`,sub:`KBF archive`,edge:`neokapi-i18n extract`,role:`io`,loop:[`kapi translate / pseudo / qa`,`accumulate locales in place`]},{label:`public/translations/{locale}.json`,edge:`neokapi-i18n compile`,role:`translate`}]})},H={name:`LanesDiagram (thread handoff)`,render:()=>(0,F.jsx)(je,{handoff:`eventQueue`,lanes:[{title:`Reader Thread`,sub:`filterPool, bounded`,role:`io`,steps:[`read source bytes`,`run the Okapi filter`,`emit events`]},{title:`Writer Thread`,sub:`writerPool, unbounded`,role:`translate`,steps:[`receive events`,`re-assemble the skeleton`,`write target bytes`]}]})},U={name:`SwimlaneDiagram (message passing)`,render:()=>(0,F.jsx)(Ve,{actors:[{label:`Developer`,sub:`kapi CLI`,role:`io`},{label:`Bowrain Server`,role:`translate`},{label:`Translator`,role:`qa`}],messages:[{from:0,to:1,label:`kapi push`},{from:1,to:1,label:`translate / checks`},{from:1,to:2,label:`assign`},{from:2,to:1,label:`review, approve`},{from:0,to:1,label:`kapi pull`}]})},W={name:`RedactionDiagram (marker black-out + category chips)`,render:()=>(0,F.jsx)(m,{original:`Email Sarah Chen the Project Halcyon launch date.`,redact:[{text:`Sarah Chen`,label:`Person`},`Project Halcyon`],translated:`Envoyez à Sarah Chen la date de lancement de Project Halcyon.`,caption:r(`hQt3UOCDdzR`,`A span is either blacked out with a marker (sensitive) or shown as a labeled category chip.`)})},G={name:`AxisLadderDiagram (ascending rungs)`,render:()=>(0,F.jsx)(Qe,{rungs:[{grade:`G0`,name:`opaque`,gloss:`bytes only`},{grade:`G1`,name:`metadata`,gloss:`title, author, page count`},{grade:`G2`,name:`linear text`,gloss:`reading-order characters`},{grade:`G3`,name:`roles`,gloss:`headings, tables, reading order`},{grade:`G4`,name:`geometry`,gloss:`page coords, bounding boxes`}],caption:r(`a2Sa4BDjHMw`,`Structure & Geometry — how much document structure we recover, rung by rung.`)})},K={name:`AxisLadderDiagram (convergence — target lifecycle)`,render:()=>(0,F.jsx)(Qe,{rungs:[{grade:`1`,name:`draft`,gloss:`machine placeholder or fuzzy leverage`},{grade:`2`,name:`translated`,gloss:`a real translation exists`},{grade:`3`,name:`established`,gloss:`a person approved this exact pair`}],caption:r(`gyqNVLDCeRL`,`Target lifecycle — how far a translation has progressed.`)})},q={name:`AxisLadderDiagram (convergence — source readiness)`,render:()=>(0,F.jsx)(Qe,{rungs:[{grade:`1`,name:`written`,gloss:`source content exists`},{grade:`2`,name:`established`,gloss:`a person approved the source`}],caption:r(`fjBVLSiFdpK`,`Source authoring readiness — the source-side counterpart.`)})},J={name:`PlaceGraphDiagram (containment)`,render:()=>(0,F.jsx)(te,{chain:[{id:`world`,name:`World`,type:`world`},{id:`europe`,name:`Europe`,type:`region`},{id:`western-europe`,name:`Western Europe`,type:`region`},{id:`fr`,name:`France`,type:`country`},{id:`fr-ara`,name:`Auvergne-Rhône-Alpes`,type:`subdivision`},{id:`fr-69m`,name:`Métropole de Lyon`,type:`subdivision`},{id:`lyon`,name:`Lyon`,type:`locality`,declared:!0}],siblings:{"fr-69m":[{id:`fr-69`,name:`Rhône`,type:`subdivision`}]},madeOf:[{id:`greater-lyon`,name:`Greater Lyon`,type:`metro`,of:[`fr-69m`,`fr-69`],declared:!0}],caption:r(`j22Z76sTQg6`,`A place sits within one or more places, or is made of places.`)})},Y={name:`AxisFamiliesDiagram (axes grouped by family)`,render:()=>(0,F.jsx)(st,{families:[{name:`Comprehension`,tagline:`how deeply we read it`,axes:[{label:`Engine`,range:`L0–L4`},{label:`Vocabulary`,range:`V0–V3`},{label:`Structure & Geometry`,range:`G0–G4`},{label:`Prose`,range:`P0–P4`}]},{name:`Assurance`,tagline:`how we prove it`,axes:[{label:`Corpus`,range:`C0–C3`},{label:`Security`,range:`S0–S4`}]},{name:`Enablement`,tagline:`how we work with it`,axes:[{label:`Knowledge`,range:`K0–K3`},{label:`Editor`,range:`E0–E4`}]}],caption:r(`gREpfOmtO57`,`The maturity axes group by the question they answer.`)})},X={name:`CycleDiagram (closed runbook loop)`,render:()=>(0,F.jsx)(St,{steps:[{label:`Reconcile`,sub:`ledger vs reality`},{label:`Compute due`,sub:`signals + watermarks`},{label:`Rank & budget`},{label:`Execute`,sub:`with evidence`},{label:`Record`,sub:`ledger commit`},{label:`Reflect`,sub:`learnings`}],caption:r(`a06Judc4Yd9`,`The format-ops runbook is a self-feeding loop; each run records what it consumed.`)})},Z={name:`TypeDiagram (record types and their links)`,render:()=>(0,F.jsx)(Dt,{caption:r(`hrHoW3OH9CJ`,`A type card lists its fields; an edge carries what the link between two types means.`),boxes:[{name:`Layer`,col:0,role:`io`,self:`nests — embedded content`,fields:[{name:`Format`,type:`string`},{name:`ParentID`,type:`string`}]},{name:`Block`,col:1,role:`translate`,fields:[{name:`Translatable`,type:`bool`},{name:`Editions`,type:`map[EditionKey]*Edition`},{name:`Native`,type:`[]EditionKey`},{name:`Overlays`,type:`[]Overlay`}]},{name:`Run`,col:2,fields:[{name:`Text`,type:`*TextRun`},{name:`Ph`,type:`*PlaceholderRun`}]},{name:`Edition`,col:2,role:`translate`,fields:[{name:`Runs`,type:`[]Run`},{name:`Status`,type:`Status`},{name:`Derived`,type:`*Derivation`}]},{name:`Overlay`,col:2,role:`annotate`,fields:[{name:`Type`,type:`OverlayType`},{name:`Spans`,type:`[]Span`}]}],edges:[{from:0,to:1,label:`contains`},{from:1,to:2,label:`each edition's flat run sequence`},{from:1,to:3,label:`one per edition key`},{from:1,to:4,label:`stand-off, on one edition`}]})},Q={name:`GatedLoopDiagram (source-first ship-gates)`,render:()=>(0,F.jsx)(Gt,{nodes:[{kind:`phase`,role:`source`,label:`settle source`,steps:[`term-check + protect`,`voice-check`,`source checks`]},{kind:`gate`,label:`source hold`,sub:`translate_after`,hold:`hold — settle your source first`},{kind:`phase`,role:`translate`,label:`translate approved source`,steps:[`recycle (content memory-first)`,`AI remainder`,`target checks`]},{kind:`gate`,label:`target ship-gate`,sub:`ship_gate`,hold:`wait for review`},{kind:`done`,label:`converged`}],caption:r(`al38Eh7oQ3I`,`Get the source right, gate it, then translate the approved source per locale — a gate that is not met holds the work for a person rather than shipping.`)})},xn={name:`GatedLoopDiagram (source-only — monolingual)`,render:()=>(0,F.jsx)(Gt,{nodes:[{kind:`phase`,role:`source`,label:`settle source`,steps:[`term-check + protect`,`voice-check`,`source checks`]},{kind:`gate`,label:`source hold`,sub:`translate_after`,hold:`hold — settle your source first`},{kind:`done`,label:`on brand`}],caption:r(`leNnYD3Q3sp`,`A monolingual project stops after the first half: settle the source until it reaches translate_after.`)})},$={name:`RelationGraphDiagram (typed relations)`,render:()=>(0,F.jsx)(an,{nodes:[{id:`decision`,label:`decision`,sub:`decision ledger`,col:0,row:0,accent:!0},{id:`term`,label:`term`,sub:`terms store`,col:0,row:1.5,accent:!0},{id:`block`,label:`block`,sub:`block cache`,col:1,row:.75,accent:!0},{id:`collection`,label:`collection`,sub:`recipe`,col:2,row:0,accent:!0},{id:`point`,label:`point`,sub:`recipe`,col:2,row:1.5}],edges:[{from:`decision`,to:`block`,label:`approves`},{from:`term`,to:`block`,label:`used in`},{from:`block`,to:`collection`,label:`in`},{from:`block`,to:`point`,label:`sits at`,dashed:!0},{from:`collection`,to:`point`,label:`sits at`}],legend:{accent:`in the graph copy`,dashed:`not in the graph copy`},caption:r(`e8V8lhRi6Bb`,`Things, the stores that hold them, and the relations between them.`)})},Sn={name:`ReuseLadderDiagram (cascade of tests)`,render:()=>(0,F.jsx)(pn,{rungs:[{label:`exact match`,sub:`plain, structural or general key`,outcome:`fill the target`},{label:`cosmetic edit`,sub:`same words`,outcome:`fill the target`},{label:`prior version`,sub:`governance unchanged`,outcome:`reference to the AI`}],fallthrough:{label:`fresh draft`},caption:r(`gLCYrzCWrXw`,`Automatic reuse: each block takes the first rung it passes.`)})},Cn=[`Architecture`,`Pipeline`,`PipelineFanOut`,`Stream`,`RoundTrip`,`Phases`,`Lanes`,`Swimlane`,`Redaction`,`AxisLadder`,`ConvergenceTargetLadder`,`ConvergenceSourceLadder`,`PlaceGraph`,`AxisFamilies`,`Cycle`,`Types`,`GatedLoop`,`GatedLoopMonolingual`,`RelationGraph`,`ReuseLadder`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "ArchitectureDiagram (hero)",
  render: () => <ArchitectureDiagram animated />
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: "PipelineDiagram (linear)",
  render: () => <PipelineDiagram stages={[{
    label: "RawDocument"
  }, {
    label: "Reader",
    sub: "DataFormat",
    role: "io"
  }, {
    label: "segmentation",
    role: "annotate"
  }, {
    label: "translate",
    role: "translate"
  }, {
    label: "qa",
    role: "qa"
  }, {
    label: "Writer",
    sub: "DataFormat",
    role: "io"
  }]} />
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: "PipelineDiagram (fan-out lanes)",
  render: () => <PipelineDiagram caption="A stage can fan out into parallel lanes (workers / branches)." stages={[{
    label: "Reader",
    sub: "DataFormat",
    role: "io"
  }, {
    lanes: [{
      label: "translate",
      sub: "fr"
    }, {
      label: "translate",
      sub: "de"
    }, {
      label: "translate",
      sub: "ja"
    }],
    parallelLabel: "fan-out · N goroutines"
  }, {
    label: "Writer",
    sub: "DataFormat",
    role: "io"
  }]} />
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "StreamDiagram (Part sequence)",
  render: () => <StreamDiagram title="Read(ctx)" items={[{
    kind: "PartLayerStart",
    detail: 'format = "json"',
    role: "layer"
  }, {
    kind: "PartBlock",
    detail: '"title"',
    depth: 1,
    role: "block"
  }, {
    kind: "PartLayerStart",
    detail: 'embedded "html"',
    depth: 1,
    role: "layer",
    note: "child layer"
  }, {
    kind: "PartBlock",
    detail: '"<b>Hello</b>"',
    depth: 2,
    role: "block"
  }, {
    kind: "PartLayerEnd",
    depth: 1,
    role: "end"
  }, {
    kind: "PartLayerEnd",
    role: "end"
  }]} />
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "RoundTripDiagram (extract / merge)",
  render: () => <RoundTripDiagram forward={[{
    label: "authored source",
    role: "io"
  }, {
    label: "extract"
  }, {
    label: "XLIFF / PO"
  }, {
    label: "translator"
  }]} back={[{
    label: "kapi merge",
    role: "io"
  }, {
    label: "translated XLIFF / PO"
  }, {
    label: "returned"
  }]} hub={{
    label: "project content memory",
    sub: "pre-fill · absorb"
  }} forwardLabel="pre-fill" backLabel="absorb" />
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: "PhaseFlow (vertical, looping node)",
  render: () => <PhaseFlow nodes={[{
    label: "Your source code"
  }, {
    label: "i18n/",
    sub: "KBF archive",
    edge: "neokapi-i18n extract",
    role: "io",
    loop: ["kapi translate / pseudo / qa", "accumulate locales in place"]
  }, {
    label: "public/translations/{locale}.json",
    edge: "neokapi-i18n compile",
    role: "translate"
  }]} />
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "LanesDiagram (thread handoff)",
  render: () => <LanesDiagram handoff="eventQueue" lanes={[{
    title: "Reader Thread",
    sub: "filterPool, bounded",
    role: "io",
    steps: ["read source bytes", "run the Okapi filter", "emit events"]
  }, {
    title: "Writer Thread",
    sub: "writerPool, unbounded",
    role: "translate",
    steps: ["receive events", "re-assemble the skeleton", "write target bytes"]
  }]} />
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: "SwimlaneDiagram (message passing)",
  render: () => <SwimlaneDiagram actors={[{
    label: "Developer",
    sub: "kapi CLI",
    role: "io"
  }, {
    label: "Bowrain Server",
    role: "translate"
  }, {
    label: "Translator",
    role: "qa"
  }]} messages={[{
    from: 0,
    to: 1,
    label: "kapi push"
  }, {
    from: 1,
    to: 1,
    label: "translate / checks"
  }, {
    from: 1,
    to: 2,
    label: "assign"
  }, {
    from: 2,
    to: 1,
    label: "review, approve"
  }, {
    from: 0,
    to: 1,
    label: "kapi pull"
  }]} />
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: "RedactionDiagram (marker black-out + category chips)",
  render: () => <RedactionDiagram original="Email Sarah Chen the Project Halcyon launch date." redact={[{
    text: "Sarah Chen",
    label: "Person"
  }, "Project Halcyon"]} translated="Envoyez à Sarah Chen la date de lancement de Project Halcyon." caption="A span is either blacked out with a marker (sensitive) or shown as a labeled category chip." />
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: "AxisLadderDiagram (ascending rungs)",
  render: () => <AxisLadderDiagram rungs={[{
    grade: "G0",
    name: "opaque",
    gloss: "bytes only"
  }, {
    grade: "G1",
    name: "metadata",
    gloss: "title, author, page count"
  }, {
    grade: "G2",
    name: "linear text",
    gloss: "reading-order characters"
  }, {
    grade: "G3",
    name: "roles",
    gloss: "headings, tables, reading order"
  }, {
    grade: "G4",
    name: "geometry",
    gloss: "page coords, bounding boxes"
  }]} caption="Structure & Geometry — how much document structure we recover, rung by rung." />
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: "AxisLadderDiagram (convergence — target lifecycle)",
  render: () => <AxisLadderDiagram rungs={[{
    grade: "1",
    name: "draft",
    gloss: "machine placeholder or fuzzy leverage"
  }, {
    grade: "2",
    name: "translated",
    gloss: "a real translation exists"
  }, {
    grade: "3",
    name: "established",
    gloss: "a person approved this exact pair"
  }]} caption="Target lifecycle — how far a translation has progressed." />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: "AxisLadderDiagram (convergence — source readiness)",
  render: () => <AxisLadderDiagram rungs={[{
    grade: "1",
    name: "written",
    gloss: "source content exists"
  }, {
    grade: "2",
    name: "established",
    gloss: "a person approved the source"
  }]} caption="Source authoring readiness — the source-side counterpart." />
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: "PlaceGraphDiagram (containment)",
  render: () => <PlaceGraphDiagram chain={[{
    id: "world",
    name: "World",
    type: "world"
  }, {
    id: "europe",
    name: "Europe",
    type: "region"
  }, {
    id: "western-europe",
    name: "Western Europe",
    type: "region"
  }, {
    id: "fr",
    name: "France",
    type: "country"
  }, {
    id: "fr-ara",
    name: "Auvergne-Rhône-Alpes",
    type: "subdivision"
  }, {
    id: "fr-69m",
    name: "Métropole de Lyon",
    type: "subdivision"
  }, {
    id: "lyon",
    name: "Lyon",
    type: "locality",
    declared: true
  }]} siblings={{
    "fr-69m": [{
      id: "fr-69",
      name: "Rhône",
      type: "subdivision"
    }]
  }} madeOf={[{
    id: "greater-lyon",
    name: "Greater Lyon",
    type: "metro",
    of: ["fr-69m", "fr-69"],
    declared: true
  }]} caption="A place sits within one or more places, or is made of places." />
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: "AxisFamiliesDiagram (axes grouped by family)",
  render: () => <AxisFamiliesDiagram families={[{
    name: "Comprehension",
    tagline: "how deeply we read it",
    axes: [{
      label: "Engine",
      range: "L0–L4"
    }, {
      label: "Vocabulary",
      range: "V0–V3"
    }, {
      label: "Structure & Geometry",
      range: "G0–G4"
    }, {
      label: "Prose",
      range: "P0–P4"
    }]
  }, {
    name: "Assurance",
    tagline: "how we prove it",
    axes: [{
      label: "Corpus",
      range: "C0–C3"
    }, {
      label: "Security",
      range: "S0–S4"
    }]
  }, {
    name: "Enablement",
    tagline: "how we work with it",
    axes: [{
      label: "Knowledge",
      range: "K0–K3"
    }, {
      label: "Editor",
      range: "E0–E4"
    }]
  }]} caption="The maturity axes group by the question they answer." />
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: "CycleDiagram (closed runbook loop)",
  render: () => <CycleDiagram steps={[{
    label: "Reconcile",
    sub: "ledger vs reality"
  }, {
    label: "Compute due",
    sub: "signals + watermarks"
  }, {
    label: "Rank & budget"
  }, {
    label: "Execute",
    sub: "with evidence"
  }, {
    label: "Record",
    sub: "ledger commit"
  }, {
    label: "Reflect",
    sub: "learnings"
  }]} caption="The format-ops runbook is a self-feeding loop; each run records what it consumed." />
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: "TypeDiagram (record types and their links)",
  render: () => <TypeDiagram caption="A type card lists its fields; an edge carries what the link between two types means." boxes={[{
    name: "Layer",
    col: 0,
    role: "io",
    self: "nests — embedded content",
    fields: [{
      name: "Format",
      type: "string"
    }, {
      name: "ParentID",
      type: "string"
    }]
  }, {
    name: "Block",
    col: 1,
    role: "translate",
    fields: [{
      name: "Translatable",
      type: "bool"
    }, {
      name: "Editions",
      type: "map[EditionKey]*Edition"
    }, {
      name: "Native",
      type: "[]EditionKey"
    }, {
      name: "Overlays",
      type: "[]Overlay"
    }]
  }, {
    name: "Run",
    col: 2,
    fields: [{
      name: "Text",
      type: "*TextRun"
    }, {
      name: "Ph",
      type: "*PlaceholderRun"
    }]
  }, {
    name: "Edition",
    col: 2,
    role: "translate",
    fields: [{
      name: "Runs",
      type: "[]Run"
    }, {
      name: "Status",
      type: "Status"
    }, {
      name: "Derived",
      type: "*Derivation"
    }]
  }, {
    name: "Overlay",
    col: 2,
    role: "annotate",
    fields: [{
      name: "Type",
      type: "OverlayType"
    }, {
      name: "Spans",
      type: "[]Span"
    }]
  }]} edges={[{
    from: 0,
    to: 1,
    label: "contains"
  }, {
    from: 1,
    to: 2,
    label: "each edition's flat run sequence"
  }, {
    from: 1,
    to: 3,
    label: "one per edition key"
  }, {
    from: 1,
    to: 4,
    label: "stand-off, on one edition"
  }]} />
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: "GatedLoopDiagram (source-first ship-gates)",
  render: () => <GatedLoopDiagram nodes={[{
    kind: "phase",
    role: "source",
    label: "settle source",
    steps: ["term-check + protect", "voice-check", "source checks"]
  }, {
    kind: "gate",
    label: "source hold",
    sub: "translate_after",
    hold: "hold — settle your source first"
  }, {
    kind: "phase",
    role: "translate",
    label: "translate approved source",
    steps: ["recycle (content memory-first)", "AI remainder", "target checks"]
  }, {
    kind: "gate",
    label: "target ship-gate",
    sub: "ship_gate",
    hold: "wait for review"
  }, {
    kind: "done",
    label: "converged"
  }]} caption="Get the source right, gate it, then translate the approved source per locale — a gate that is not met holds the work for a person rather than shipping." />
}`,...Q.parameters?.docs?.source}}},xn.parameters={...xn.parameters,docs:{...xn.parameters?.docs,source:{originalSource:`{
  name: "GatedLoopDiagram (source-only — monolingual)",
  render: () => <GatedLoopDiagram nodes={[{
    kind: "phase",
    role: "source",
    label: "settle source",
    steps: ["term-check + protect", "voice-check", "source checks"]
  }, {
    kind: "gate",
    label: "source hold",
    sub: "translate_after",
    hold: "hold — settle your source first"
  }, {
    kind: "done",
    label: "on brand"
  }]} caption="A monolingual project stops after the first half: settle the source until it reaches translate_after." />
}`,...xn.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: "RelationGraphDiagram (typed relations)",
  render: () => <RelationGraphDiagram nodes={[{
    id: "decision",
    label: "decision",
    sub: "decision ledger",
    col: 0,
    row: 0,
    accent: true
  }, {
    id: "term",
    label: "term",
    sub: "terms store",
    col: 0,
    row: 1.5,
    accent: true
  }, {
    id: "block",
    label: "block",
    sub: "block cache",
    col: 1,
    row: 0.75,
    accent: true
  }, {
    id: "collection",
    label: "collection",
    sub: "recipe",
    col: 2,
    row: 0,
    accent: true
  }, {
    id: "point",
    label: "point",
    sub: "recipe",
    col: 2,
    row: 1.5
  }]} edges={[{
    from: "decision",
    to: "block",
    label: "approves"
  }, {
    from: "term",
    to: "block",
    label: "used in"
  }, {
    from: "block",
    to: "collection",
    label: "in"
  }, {
    from: "block",
    to: "point",
    label: "sits at",
    dashed: true
  }, {
    from: "collection",
    to: "point",
    label: "sits at"
  }]} legend={{
    accent: "in the graph copy",
    dashed: "not in the graph copy"
  }} caption="Things, the stores that hold them, and the relations between them." />
}`,...$.parameters?.docs?.source}}},Sn.parameters={...Sn.parameters,docs:{...Sn.parameters?.docs,source:{originalSource:`{
  name: "ReuseLadderDiagram (cascade of tests)",
  render: () => <ReuseLadderDiagram rungs={[{
    label: "exact match",
    sub: "plain, structural or general key",
    outcome: "fill the target"
  }, {
    label: "cosmetic edit",
    sub: "same words",
    outcome: "fill the target"
  }, {
    label: "prior version",
    sub: "governance unchanged",
    outcome: "reference to the AI"
  }]} fallthrough={{
    label: "fresh draft"
  }} caption="Automatic reuse: each block takes the first rung it passes." />
}`,...Sn.parameters?.docs?.source}}}})))()}wn();export{I as Architecture,Y as AxisFamilies,G as AxisLadder,q as ConvergenceSourceLadder,K as ConvergenceTargetLadder,X as Cycle,Q as GatedLoop,xn as GatedLoopMonolingual,H as Lanes,V as Phases,L as Pipeline,R as PipelineFanOut,J as PlaceGraph,W as Redaction,$ as RelationGraph,Sn as ReuseLadder,B as RoundTrip,z as Stream,U as Swimlane,Z as Types,Cn as __namedExportsOrder,bn as default};