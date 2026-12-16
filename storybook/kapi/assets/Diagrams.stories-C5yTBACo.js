import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{_u as t,gu as n,hu as r}from"./iframe-DFKEEx2h.js";import{t as i}from"./react-DhWBMtWe.js";import{t as a}from"./jsx-runtime-IuMkZvhw.js";import{n as o,t as s}from"./storyEnv-DLrbn7Uo.js";import{a as c,c as l,d as u,f as d,i as f,l as p,n as m,o as h,r as g,s as ee,t as te,u as ne}from"./PlaceGraphDiagram-HSz0oyGe.js";function _({path:e,dur:t,begin:n,cls:r,r:i=3}){return(0,v.jsxs)(`circle`,{r:i,className:`kdx-dot ${r}`,children:[(0,v.jsx)(`animateMotion`,{dur:`${t}s`,begin:`${n}s`,repeatCount:`indefinite`,path:e}),(0,v.jsx)(`animate`,{attributeName:`opacity`,values:`0;1;1;0`,keyTimes:`0;0.12;0.85;1`,dur:`${t}s`,begin:`${n}s`,repeatCount:`indefinite`})]})}function re({x:e,w:t,role:n,title:r,sub:i}){let a=e+t/2;return(0,v.jsxs)(`g`,{children:[(0,v.jsx)(`rect`,{x:e,y:164,width:t,height:64,rx:10,className:`kdx-box kdx-box--${n}`}),(0,v.jsx)(`text`,{x:a,y:192,textAnchor:`middle`,fontSize:13.5,className:`kdx-label`,children:r}),(0,v.jsx)(`text`,{x:a,y:210,textAnchor:`middle`,fontSize:9.5,className:`kdx-sub kdx-sub--${n}`,children:i})]})}function ie({x1:e,x2:t}){return(0,v.jsxs)(`g`,{children:[(0,v.jsx)(`line`,{x1:e,y1:y,x2:t,y2:y,className:`kdx-channel`}),(0,v.jsx)(`text`,{x:(e+t)/2,y:188,textAnchor:`middle`,fontSize:7.5,className:`kdx-chan`,children:r(`2Y2toT16fSw`,`chan`)})]})}function ae({animated:e=!0}){return(0,v.jsx)(`div`,{className:`kdx${e?` kdx--animated`:``}`,children:(0,v.jsx)(`div`,{className:`kdx-scroll`,children:(0,v.jsx)(`div`,{className:`kdx-canvas`,style:{maxWidth:960},children:(0,v.jsxs)(`svg`,{viewBox:`0 0 ${oe} ${se}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-labelledby":`kdx-arch-title kdx-arch-desc`,children:[(0,v.jsx)(`title`,{id:`kdx-arch-title`,children:r(`fY61jCPxsjO`,`neokapi processing architecture`)}),(0,v.jsx)(`desc`,{id:`kdx-arch-desc`,children:r(`jnoLJjTvvRU`,`A streaming pipeline: a format reader at the left edge and a writer at the right that sinks to a file (round-trip) or a content store (overlays); a serial chain of annotate, translate and check tools in the middle, with the translate stage fanning out across parallel goroutines; content-memory, terms and a translation provider (LLM or MT) feeding it from above; and a gRPC plugin band (Okapi bridge, tier-3 segmenter/media/OCR plugins, remote plugins) feeding it from below. Each stage is a goroutine joined by Part channels, and the whole pipeline runs over many documents in parallel.`)}),(0,v.jsx)(`rect`,{x:120,y:80,width:770,height:210,rx:18,className:`kdx-ghost`}),(0,v.jsx)(`rect`,{x:110,y:88,width:770,height:210,rx:18,className:`kdx-ghost`}),(0,v.jsx)(`rect`,{x:100,y:96,width:770,height:210,rx:18,className:`kdx-channel`,fill:`none`,opacity:.4}),(0,v.jsx)(`text`,{x:862,y:74,textAnchor:`end`,fontSize:9,className:`kdx-note`,children:r(`4c8lsKwbomK`,`documents in parallel · MaxConcurrency`)}),(0,v.jsxs)(`g`,{children:[(0,v.jsx)(`rect`,{x:252,y:18,width:124,height:38,rx:8,className:`kdx-chip kdx-chip--resource`}),(0,v.jsx)(`text`,{x:314,y:35,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`filPqt6wNVT`,`Terms`)}),(0,v.jsx)(`text`,{x:314,y:48,textAnchor:`middle`,fontSize:8,className:`kdx-chip-sub`,children:r(`awT8zLf0NgV`,`term-lookup`)}),(0,v.jsx)(`path`,{d:`M314,56 L314,164`,className:`kdx-link kdx-link--resource`}),(0,v.jsx)(`rect`,{x:454,y:18,width:124,height:38,rx:8,className:`kdx-chip kdx-chip--resource`}),(0,v.jsx)(`text`,{x:516,y:35,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`9YR50ctORII`,`Content Memory`)}),(0,v.jsx)(`text`,{x:516,y:48,textAnchor:`middle`,fontSize:8,className:`kdx-chip-sub`,children:r(`1QxllqrtZ3p`,`recycle`)}),(0,v.jsx)(`path`,{d:`M516,56 L516,114`,className:`kdx-link kdx-link--resource`}),(0,v.jsx)(`rect`,{x:618,y:18,width:132,height:38,rx:8,className:`kdx-chip kdx-chip--resource`}),(0,v.jsx)(`text`,{x:684,y:35,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`juiD0aESFbX`,`Provider`)}),(0,v.jsx)(`text`,{x:684,y:48,textAnchor:`middle`,fontSize:8,className:`kdx-chip-sub`,children:r(`8XWp9vbNa8T`,`LLM or MT`)}),(0,v.jsx)(`path`,{d:`M684,56 L620,116`,className:`kdx-link kdx-link--resource`})]}),(0,v.jsx)(`text`,{x:60,y:98,textAnchor:`middle`,fontSize:9.5,className:`kdx-cap`,children:r(`bSFPNE33huo`,`Sources`)}),(0,v.jsx)(`text`,{x:111,y:252,textAnchor:`middle`,fontSize:8,className:`kdx-note`,children:r(`s60OYC3RXR`,`source binding · file`)}),de.map((e,t)=>{let n=fe(t);return(0,v.jsxs)(`g`,{children:[(0,v.jsx)(`rect`,{x:14,y:n,width:92,height:28,rx:6,className:`kdx-file`}),(0,v.jsx)(`text`,{x:60,y:n+18,textAnchor:`middle`,fontSize:9.5,className:`kdx-file-t`,children:e}),(0,v.jsx)(`path`,{d:`M106,${n+14} L116,${y}`,className:`kdx-thin`}),(0,v.jsx)(_,{path:`M106,${n+14} L116,${y}`,dur:2.2,begin:t*.4,cls:`kdx-dot--io`,r:2.4})]},e)}),(0,v.jsx)(re,{x:116,w:96,role:`io`,title:r(`6ACbqDe4wLY`,`Reader`),sub:`DataFormat`}),(0,v.jsx)(ie,{x1:212,x2:248}),(0,v.jsx)(_,{path:`M212,196 L248,196`,dur:1.5,begin:0,cls:`kdx-dot--io`}),(0,v.jsx)(_,{path:`M212,196 L248,196`,dur:1.5,begin:.75,cls:`kdx-dot--io`}),(0,v.jsx)(re,{x:248,w:132,role:`annotate`,title:r(`eejzKyzCTDX`,`Annotate`),sub:`segment · terms · NER`}),(0,v.jsx)(ie,{x1:380,x2:412}),(0,v.jsx)(`rect`,{x:430,y:114,width:172,height:166,rx:12,className:`kdx-bracket`}),(0,v.jsx)(`text`,{x:516,y:106,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:r(`bVScTHjtG7A`,`fan-out · N goroutines`)}),(0,v.jsx)(`text`,{x:516,y:296,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:r(`knbHHXtZiDi`,`ordered fan-in`)}),ce.map(e=>{let t=x(e),i=`M412,${y} L440,${t+b/2}`,a=`M592,${t+b/2} L622,${y}`;return(0,v.jsxs)(`g`,{children:[(0,v.jsx)(`path`,{d:i,className:`kdx-thin kdx-thin--t`}),(0,v.jsx)(`path`,{d:a,className:`kdx-thin kdx-thin--t`}),(0,v.jsx)(`rect`,{x:le,y:t,width:ue,height:b,rx:7,className:`kdx-worker`}),(0,v.jsx)(`rect`,{x:le,y:t,width:ue,height:b,rx:7,className:`kdx-pulse`,style:{animationDelay:`${e*.8}s`}}),(0,v.jsx)(`text`,{x:452,y:t+18,fontSize:10.5,className:`kdx-label`,children:r(`9FooG3EmV4M`,`Translate`)}),(0,v.jsx)(`text`,{x:582,y:t+18,textAnchor:`end`,fontSize:8,className:`kdx-sub kdx-sub--translate`,children:n(`bHGTgrExB3r`,`goroutine {value}`,{},{value:e+1})})]},e)}),(0,v.jsx)(_,{path:`M380,${y} L412,${y} L440,${x(0)+b/2} L592,${x(0)+b/2} L622,${y}`,dur:2.6,begin:.2,cls:`kdx-dot--translate`,r:2.6}),(0,v.jsx)(_,{path:`M380,${y} L412,${y} L440,${x(2)+b/2} L592,${x(2)+b/2} L622,${y}`,dur:2.6,begin:1.3,cls:`kdx-dot--translate`,r:2.6}),(0,v.jsx)(ie,{x1:622,x2:654}),(0,v.jsx)(re,{x:654,w:96,role:`qa`,title:r(`crebUUXnGLq`,`Checks`),sub:`qa · enforce`}),(0,v.jsx)(ie,{x1:750,x2:786}),(0,v.jsx)(_,{path:`M750,196 L786,196`,dur:1.5,begin:.4,cls:`kdx-dot--io`}),(0,v.jsx)(_,{path:`M750,196 L786,196`,dur:1.5,begin:1.15,cls:`kdx-dot--io`}),(0,v.jsx)(re,{x:786,w:96,role:`io`,title:r(`Y1JC5S0T1M`,`Writer`),sub:`DataFormat`}),(0,v.jsx)(`text`,{x:940,y:98,textAnchor:`middle`,fontSize:9.5,className:`kdx-cap`,children:r(`c0q8wQbjz5p`,`Sink`)}),(0,v.jsx)(`text`,{x:888,y:262,textAnchor:`middle`,fontSize:8,className:`kdx-note`,children:r(`5LpkqCgeTIN`,`sink binding · file or store`)}),(0,v.jsx)(`path`,{d:`M882,${y} L894,175`,className:`kdx-thin`}),(0,v.jsx)(_,{path:`M882,${y} L894,175`,dur:2.2,begin:.6,cls:`kdx-dot--io`,r:2.4}),(0,v.jsx)(`rect`,{x:894,y:158,width:92,height:34,rx:7,className:`kdx-file`}),(0,v.jsx)(`text`,{x:940,y:174,textAnchor:`middle`,fontSize:11,className:`kdx-file-t`,children:r(`6keU5QTDUXA`,`file`)}),(0,v.jsx)(`text`,{x:940,y:185,textAnchor:`middle`,fontSize:7.5,className:`kdx-note`,children:r(`7NzrmNTfQbC`,`round-trip`)}),(0,v.jsx)(`path`,{d:`M882,${y} L894,217`,className:`kdx-thin`}),(0,v.jsx)(_,{path:`M882,${y} L894,217`,dur:2.2,begin:1.2,cls:`kdx-dot--io`,r:2.4}),(0,v.jsx)(`rect`,{x:894,y:200,width:92,height:34,rx:7,className:`kdx-chip kdx-chip--resource`}),(0,v.jsx)(`text`,{x:940,y:216,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`2LW39EVnpyn`,`store`)}),(0,v.jsx)(`text`,{x:940,y:227,textAnchor:`middle`,fontSize:7.5,className:`kdx-chip-sub`,children:r(`81vQ29mPavb`,`overlays`)}),(0,v.jsx)(`rect`,{x:40,y:360,width:920,height:120,rx:14,className:`kdx-band`}),(0,v.jsx)(`text`,{x:60,y:382,fontSize:9.5,className:`kdx-cap`,children:r(`aHNNDJpStjd`,`Plugin system · gRPC subprocess bridge`)}),(0,v.jsx)(`rect`,{x:92,y:400,width:176,height:48,rx:9,className:`kdx-chip`}),(0,v.jsx)(`text`,{x:180,y:420,textAnchor:`middle`,fontSize:11.5,className:`kdx-chip-t`,children:r(`s4rJ3YsKB1`,`Okapi Bridge`)}),(0,v.jsx)(`text`,{x:180,y:435,textAnchor:`middle`,fontSize:8.5,className:`kdx-chip-sub`,children:r(`g2EPoUWlyjB`,`Java filters`)}),(0,v.jsx)(`path`,{d:`M180,400 L164,228`,className:`kdx-link kdx-link--plugin`}),(0,v.jsx)(`rect`,{x:300,y:400,width:176,height:48,rx:9,className:`kdx-chip`}),(0,v.jsx)(`text`,{x:388,y:420,textAnchor:`middle`,fontSize:11.5,className:`kdx-chip-t`,children:r(`bXQ9Nn60fti`,`Tier-3 plugins`)}),(0,v.jsx)(`text`,{x:388,y:435,textAnchor:`middle`,fontSize:8.5,className:`kdx-chip-sub`,children:r(`alm2LqYV5Om`,`segmenter · media · OCR`)}),(0,v.jsx)(`path`,{d:`M388,400 L314,228`,className:`kdx-link kdx-link--plugin`}),(0,v.jsx)(`rect`,{x:560,y:400,width:200,height:48,rx:9,className:`kdx-chip`}),(0,v.jsx)(`text`,{x:660,y:420,textAnchor:`middle`,fontSize:11.5,className:`kdx-chip-t`,children:r(`9eL11530bwp`,`Remote / native plugin`)}),(0,v.jsx)(`text`,{x:660,y:435,textAnchor:`middle`,fontSize:8.5,className:`kdx-chip-sub`,children:r(`8IZj14wQGSn`,`custom tool · format`)}),(0,v.jsx)(`path`,{d:`M660,400 L702,228`,className:`kdx-link kdx-link--plugin`})]})})})})}var v,oe,se,y,ce,le,ue,b,x,de,fe;function pe(){return(pe=e((()=>{t(),i(),v=a(),oe=1e3,se=520,y=196,ce=[0,1,2,3],le=440,ue=152,b=28,x=e=>125+e*38,de=[`app.json`,`page.html`,`guide.docx`,`strings.xml`],fe=e=>112+e*40,ae.__docgenInfo={description:``,methods:[],displayName:`ArchitectureDiagram`,props:{animated:{required:!1,tsType:{name:`boolean`},description:`Animate the flowing Parts and the fan-out pulse. Default true.`,defaultValue:{value:`true`,computed:!1}}}}})))()}function me({x:e,y:t,text:n}){let r=n.length*5.6+12;return(0,S.jsxs)(`g`,{children:[(0,S.jsx)(`rect`,{x:e-r/2,y:t-9,width:r,height:15,rx:7,className:`kdx-pill`}),(0,S.jsx)(`text`,{x:e,y:t+2,textAnchor:`middle`,fontSize:8.5,className:`kdx-chan`,children:n})]})}function he({placed:e,arrow:t}){let n=d(),r=e.length?t===`right`?be:xe:0,i=r+ye/2;return(0,S.jsxs)(S.Fragment,{children:[n.defs,e.map((a,o)=>{let s=a.x+a.w/2,c=e[o+1];return(0,S.jsxs)(`g`,{children:[(0,S.jsx)(`rect`,{x:a.x,y:r,width:a.w,height:ye,rx:9,className:`kdx-box${Oe(a.role)}`}),(0,S.jsx)(`text`,{x:s,y:a.sub?i-1:i+4,textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:a.label}),a.sub&&(0,S.jsx)(`text`,{x:s,y:i+13,textAnchor:`middle`,fontSize:9,className:`kdx-sub${ke(a.role)}`,children:a.sub}),c&&(0,S.jsx)(`line`,{x1:t===`right`?a.x+a.w:c.x,y1:i,x2:t===`right`?c.x-4:a.x+a.w+4,y2:i,className:`kdx-channel`,markerEnd:n.url})]},`${a.label}-${o}`)})]})}function ge({forward:e,back:t,hub:n,forwardIndex:r=1,backIndex:i=0,forwardLabel:a,backLabel:o,ariaLabel:s=`Round-trip: extract forward, merge back, sharing a content memory`,caption:c,animated:l=!1}){let u=De(e,Te),d=De(t,Te),f=Math.max(u.end,d.end)+Te,p=f/2-Ce/2,m=f/2,h=u.placed[Math.min(r,u.placed.length-1)],g=d.placed[Math.min(i,d.placed.length-1)],ee=h?h.x+h.w/2:m,te=g?g.x+g.w/2:m;return(0,S.jsxs)(`div`,{className:`kdx${l?` kdx--animated`:``}`,children:[(0,S.jsx)(`div`,{className:`kdx-scroll`,children:(0,S.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(f,520),maxWidth:f},children:(0,S.jsxs)(`svg`,{viewBox:`0 0 ${f} 290`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":s,children:[(0,S.jsx)(`path`,{d:`M${ee},104 L${m},${Se}`,className:`kdx-link kdx-link--resource`}),a&&(0,S.jsx)(me,{x:(ee+m)/2,y:115,text:a}),(0,S.jsx)(`path`,{d:`M${m},180 L${te},${xe}`,className:`kdx-link kdx-link--resource`}),o&&(0,S.jsx)(me,{x:(te+m)/2,y:197,text:o}),(0,S.jsx)(he,{placed:u.placed,arrow:`right`}),(0,S.jsx)(he,{placed:d.placed,arrow:`left`}),(0,S.jsx)(`rect`,{x:p,y:Se,width:Ce,height:we,rx:10,className:`kdx-hub`}),(0,S.jsx)(`text`,{x:m,y:n.sub?150:157,textAnchor:`middle`,fontSize:12.5,className:`kdx-label`,children:n.label}),n.sub&&(0,S.jsx)(`text`,{x:m,y:166,textAnchor:`middle`,fontSize:9,className:`kdx-sub`,style:{fill:`var(--kdx-resource)`},children:n.sub})]})})}),c&&(0,S.jsx)(`p`,{className:`kdx-caption`,children:c})]})}var S,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,De,Oe,ke;function Ae(){return(Ae=e((()=>{i(),u(),S=a(),_e=44,ve=7.2,ye=50,be=54,xe=214,Se=126,Ce=150,we=54,Te=36,Ee=e=>Math.max(84,Math.round(Math.max((e.label??``).length,(e.sub??``).length)*ve)+26),De=(e,t)=>{let n=t;return{placed:e.map(e=>{let t=Ee(e),r={...e,x:n,w:t};return n+=t+_e,r}),end:n-_e}},Oe=e=>e&&e!==`tool`?` kdx-box--${e}`:``,ke=e=>e&&e!==`tool`?` kdx-sub--${e}`:``,ge.__docgenInfo={description:``,methods:[],displayName:`RoundTripDiagram`,props:{forward:{required:!0,tsType:{name:`Array`,elements:[{name:`PipelineStage`}],raw:`PipelineStage[]`},description:`Top row, left→right (right-pointing arrows).`},back:{required:!0,tsType:{name:`Array`,elements:[{name:`PipelineStage`}],raw:`PipelineStage[]`},description:`Bottom row, displayed left→right with left-pointing (return) arrows.`},hub:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{ label: string; sub?: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`sub`,value:{name:`string`,required:!1}}]}},description:``},forwardIndex:{required:!1,tsType:{name:`number`},description:"Index in `forward` whose stage links down to the hub. Default 1.",defaultValue:{value:`1`,computed:!1}},backIndex:{required:!1,tsType:{name:`number`},description:"Index in `back` whose stage links up from the hub. Default 0.",defaultValue:{value:`0`,computed:!1}},forwardLabel:{required:!1,tsType:{name:`string`},description:`Label on the forward→hub edge (e.g. "pre-fill").`},backLabel:{required:!1,tsType:{name:`string`},description:`Label on the hub→back edge (e.g. "absorb").`},ariaLabel:{required:!1,tsType:{name:`string`},description:`Accessible name for the SVG. Override when the diagram depicts something
other than the default extract and merge round trip.`,defaultValue:{value:`"Round-trip: extract forward, merge back, sharing a content memory"`,computed:!1}},caption:{required:!1,tsType:{name:`string`},description:``},animated:{required:!1,tsType:{name:`boolean`},description:``,defaultValue:{value:`false`,computed:!1}}}}})))()}function je({lanes:e,handoff:t,caption:n}){let r=d(),i=t?t.length*6.6+14:0,a=Math.max(260,i+16,...e.map(e=>Math.max(e.title.length*7.6+(e.sub?e.sub.length*Le+24:0)+28,...e.steps.map(e=>e.length*Le+28)))),o=Me,s=o+a/2,c=s+8+i>o+a?s-i/2:s+8,l=Me,u=e.map(e=>{let t=ze(e),n={l:e,y:l,h:t};return l+=t+Ie,n}),f=l-Ie+Me,p=a+28;return(0,C.jsxs)(`div`,{className:`kdx`,children:[(0,C.jsx)(`div`,{className:`kdx-scroll`,children:(0,C.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(p,460),maxWidth:p},children:(0,C.jsxs)(`svg`,{viewBox:`0 0 ${p} ${f}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Concurrent lanes: ${e.map(e=>e.title).join(`, `)}`,children:[r.defs,u.map(({l:e,y:n,h:l},d)=>{let f=u[d+1];return(0,C.jsxs)(`g`,{children:[(0,C.jsx)(`rect`,{x:o,y:n,width:a,height:l,rx:10,className:`kdx-box${Re(e.role)}`}),(0,C.jsx)(`text`,{x:28,y:n+19,fontSize:14,className:`kdx-label`,children:e.title}),e.sub&&(0,C.jsx)(`text`,{x:o+a-12,y:n+19,textAnchor:`end`,fontSize:10.5,className:`kdx-chip-sub`,children:e.sub}),(0,C.jsx)(`line`,{x1:24,y1:n+Ne-4,x2:o+a-10,y2:n+Ne-4,className:`kdx-divider`}),e.steps.map((e,t)=>(0,C.jsx)(`text`,{x:28,y:n+Ne+t*Pe+14,fontSize:11.5,className:`kdx-mono`,xmlSpace:`preserve`,children:e},t)),f&&(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(`line`,{x1:s,y1:n+l,x2:s,y2:f.y-2,className:`kdx-channel`,markerEnd:r.url}),t&&(0,C.jsxs)(`g`,{children:[(0,C.jsx)(`rect`,{x:c,y:(n+l+f.y)/2-9.5,width:i,height:18,rx:8,className:`kdx-pill`}),(0,C.jsx)(`text`,{x:c+7,y:(n+l+f.y)/2+3,fontSize:10.5,className:`kdx-chan`,children:t})]})]})]},`${e.title}-${d}`)})]})})}),n&&(0,C.jsx)(`p`,{className:`kdx-caption`,children:n})]})}var C,Me,Ne,Pe,Fe,Ie,Le,Re,ze;function Be(){return(Be=e((()=>{i(),u(),C=a(),Me=14,Ne=28,Pe=19,Fe=12,Ie=40,Le=6.9,Re=e=>e&&e!==`tool`?` kdx-box--${e}`:``,ze=e=>Ne+e.steps.length*Pe+Fe,je.__docgenInfo={description:``,methods:[],displayName:`LanesDiagram`,props:{lanes:{required:!0,tsType:{name:`Array`,elements:[{name:`LaneThread`}],raw:`LaneThread[]`},description:``},handoff:{required:!1,tsType:{name:`string`},description:`Label on the arrow handing off from one lane to the next.`},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function Ve({actors:e,messages:t,caption:n}){let r=d(),i=e.length-1,a=e.map(()=>0),o=We,s=t.map(e=>{let t=Qe(e.detail),n=o;o+=Ge+Math.max(0,t.length-1)*Ze;let r=e.from===e.to&&e.from===i&&i>0;if(Math.abs(e.from-e.to)<=1){let n=r?i-1:Math.min(e.from,e.to),o=Math.max(e.label.length,...t.map(e=>e.length));a[n]=Math.max(a[n],o*6+24)}return{...e,lines:t,y:n,inward:r}}),c=[],l=He;e.forEach((e,t)=>{let n=Xe(e),r=Math.max(l+n/2,t>0?c[t-1].cx+a[t-1]:0);c.push({...e,cx:r}),l=r+n/2});let u=He+(i===0?Math.max(l,c[0].cx+a[0]):l),f=Math.max(We,o-Ge)+18,p=f+(n?6:14);return(0,w.jsxs)(`div`,{className:`kdx`,children:[(0,w.jsx)(`div`,{className:`kdx-scroll`,children:(0,w.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(u,520),maxWidth:u},children:(0,w.jsxs)(`svg`,{viewBox:`0 0 ${u} ${p}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Sequence across ${e.map(e=>e.label).join(`, `)}`,children:[r.defs,c.map((e,t)=>{let n=Xe(e),r=e.cx-n/2+6,i=n-12;return(0,w.jsxs)(`g`,{children:[(0,w.jsx)(`rect`,{x:r,y:He,width:i,height:Ue,rx:9,className:`kdx-box${Je(e.role)}`}),(0,w.jsx)(`text`,{x:e.cx,y:e.sub?34:41,textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:e.label}),e.sub&&(0,w.jsx)(`text`,{x:e.cx,y:47,textAnchor:`middle`,fontSize:9,className:`kdx-sub${Ye(e.role)}`,children:e.sub}),(0,w.jsx)(`line`,{x1:e.cx,y1:56,x2:e.cx,y2:f,className:`kdx-channel`,opacity:.55})]},`actor-${t}`)}),s.map(({from:e,to:t,y:n,label:a,lines:o,inward:s},l)=>{let u=c[Math.min(e,i)],d=c[Math.min(t,i)],f=e===t,p=d.cx>u.cx?3:-3,m=f?u.cx+(s?-12:12):(u.cx+d.cx)/2;return(0,w.jsxs)(`g`,{textAnchor:f?s?`end`:`start`:`middle`,children:[f?(0,w.jsx)(`circle`,{cx:u.cx,cy:n,r:2.6,className:`kdx-node kdx-node--io`}):(0,w.jsx)(`line`,{x1:u.cx+p,y1:n,x2:d.cx-p,y2:n,className:`kdx-channel`,markerEnd:r.url}),(0,w.jsx)(`text`,{x:m,y:n-(f?3:5),fontSize:9.5,className:f?`kdx-note`:`kdx-chan`,children:a}),o.map((e,t)=>(0,w.jsx)(`text`,{x:m,y:n+(f?9:11)+t*Ze,fontSize:9,className:f?`kdx-chan`:`kdx-note`,children:e},t))]},`msg-${l}`)})]})})}),n&&(0,w.jsx)(`p`,{className:`kdx-caption`,children:n})]})}var w,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe;function $e(){return($e=e((()=>{i(),u(),w=a(),He=16,Ue=40,We=80,Ge=38,Ke=7.2,qe=150,Je=e=>e&&e!==`tool`?` kdx-box--${e}`:``,Ye=e=>e&&e!==`tool`?` kdx-sub--${e}`:``,Xe=e=>Math.max(qe,Math.round(Math.max(e.label.length,(e.sub??``).length)*Ke)+28),Ze=12,Qe=e=>{if(!e)return[];if(e.length<=36)return[e];let t=[];for(let n of e.split(/\s+/)){let e=t.at(-1);e&&e.length+n.length<36?t[t.length-1]+=` ${n}`:t.push(n)}return t},Ve.__docgenInfo={description:``,methods:[],displayName:`SwimlaneDiagram`,props:{actors:{required:!0,tsType:{name:`Array`,elements:[{name:`SwimlaneActor`}],raw:`SwimlaneActor[]`},description:``},messages:{required:!0,tsType:{name:`Array`,elements:[{name:`SwimlaneMessage`}],raw:`SwimlaneMessage[]`},description:``},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function et({rungs:e,caption:t}){let n=d(),r=e.length,i=Math.max(34,...e.map(e=>Math.round(e.grade.length*ot)+14)),a=Math.max(60,...e.map(e=>Math.round(Math.max(e.name.length*it,(e.gloss??``).length*at)))),o=st+i+10+a+12,s=e=>E+(r-1-e)*nt,c=e=>E+e*(o+rt),l=e=>s(e)+tt/2,u=E+r*o+(r-1)*rt+E,f=E+(r-1)*nt+tt+E;return(0,T.jsxs)(`div`,{className:`kdx`,children:[(0,T.jsx)(`div`,{className:`kdx-scroll`,children:(0,T.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(u,460),maxWidth:u},children:(0,T.jsxs)(`svg`,{viewBox:`0 0 ${u} ${f}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Axis ladder: ${e.map(e=>`${e.grade} ${e.name}`).join(` then `)}`,children:[n.defs,e.map((t,r)=>{let a=c(r),u=s(r),d=l(r),f=e[r+1],p=a+st+i/2,m=a+st+i+10;return(0,T.jsxs)(`g`,{children:[f&&(0,T.jsx)(`line`,{x1:a+o,y1:d,x2:c(r+1)-4,y2:l(r+1),className:`kdx-channel`,markerEnd:n.url}),(0,T.jsx)(`rect`,{x:a,y:u,width:o,height:tt,rx:9,className:`kdx-box`}),(0,T.jsx)(`rect`,{x:a+st,y:u+13,width:i,height:20,rx:6,className:`kdx-box kdx-box--io`}),(0,T.jsx)(`text`,{x:p,y:d+3.5,textAnchor:`middle`,fontSize:11,className:`kdx-sub kdx-sub--io`,children:t.grade}),(0,T.jsx)(`text`,{x:m,y:t.gloss?u+20:d+4,fontSize:12,className:`kdx-label`,children:t.name}),t.gloss&&(0,T.jsx)(`text`,{x:m,y:u+34,fontSize:9.5,className:`kdx-note`,children:t.gloss})]},`${t.grade}-${r}`)})]})})}),t&&(0,T.jsx)(`p`,{className:`kdx-caption`,children:t})]})}var T,E,tt,nt,rt,it,at,ot,st;function ct(){return(ct=e((()=>{i(),u(),T=a(),E=14,tt=46,nt=28,rt=24,it=7,at=6,ot=7.4,st=10,et.__docgenInfo={description:``,methods:[],displayName:`AxisLadderDiagram`,props:{rungs:{required:!0,tsType:{name:`Array`,elements:[{name:`AxisRung`}],raw:`AxisRung[]`},description:``},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function lt({families:e,caption:t}){let n=e.map(e=>Math.max(120,Math.round(e.name.length*ht)+24,Math.round(e.tagline.length*gt)+24,...e.axes.map(e=>Math.round(e.label.length*_t)+14+St(e.range)+24))),r=ut,i=e.map((e,t)=>{let i={f:e,x:r,w:n[t],role:yt[t%yt.length]};return r+=n[t]+dt,i}),a=r-dt+ut,o=e=>ft+e.axes.length*pt+mt,s=Math.max(...e.map(o))+28;return(0,D.jsxs)(`div`,{className:`kdx`,children:[(0,D.jsx)(`div`,{className:`kdx-scroll`,children:(0,D.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(a,520),maxWidth:a},children:(0,D.jsx)(`svg`,{viewBox:`0 0 ${a} ${s}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Axis families: ${e.map(e=>e.name).join(`, `)}`,children:i.map(({f:e,x:t,w:n,role:r},i)=>(0,D.jsxs)(`g`,{children:[(0,D.jsx)(`rect`,{x:t,y:ut,width:n,height:o(e),rx:10,className:`kdx-box${bt(r)}`}),(0,D.jsx)(`text`,{x:t+12,y:34,fontSize:13.5,className:`kdx-label`,style:{fill:`var(--kdx-${r})`},children:e.name}),(0,D.jsx)(`text`,{x:t+12,y:47,fontSize:9.5,className:`kdx-note`,children:e.tagline}),(0,D.jsx)(`line`,{x1:t+10,y1:52,x2:t+n-10,y2:52,className:`kdx-divider`}),e.axes.map((e,i)=>{let a=54+i*pt+pt/2,o=St(e.range),s=t+n-12-o;return(0,D.jsxs)(`g`,{children:[(0,D.jsx)(`text`,{x:t+14,y:a+3.5,fontSize:11,className:`kdx-label`,children:e.label}),(0,D.jsx)(`rect`,{x:s,y:a-10,width:o,height:20,rx:6,className:`kdx-box${bt(r)}`}),(0,D.jsx)(`text`,{x:s+o/2,y:a+3,textAnchor:`middle`,fontSize:9.5,className:`kdx-sub${xt(r)}`,children:e.range})]},`${e.label}-${i}`)})]},`${e.name}-${i}`))})})}),t&&(0,D.jsx)(`p`,{className:`kdx-caption`,children:t})]})}var D,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St;function Ct(){return(Ct=e((()=>{i(),D=a(),ut=14,dt=18,ft=40,pt=26,mt=12,ht=7.6,gt=6,_t=7,vt=6.6,yt=[`io`,`qa`,`annotate`,`translate`],bt=e=>` kdx-box--${e}`,xt=e=>` kdx-sub--${e}`,St=e=>Math.round(e.length*vt)+14,lt.__docgenInfo={description:``,methods:[],displayName:`AxisFamiliesDiagram`,props:{families:{required:!0,tsType:{name:`Array`,elements:[{name:`AxisFamily`}],raw:`AxisFamily[]`},description:``},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function wt({steps:e,caption:t}){let n=d(),r=e.length,i=e.some(e=>e.sub)?42:32,a=e=>Math.max(72,Math.round(Math.max(e.label.length*Et,(e.sub??``).length*Dt))+24),o=Math.max(...e.map(a)),s=Math.max(120,(o+40)*r/(2*Math.PI)),c=s+o/2+Tt,l=2*c,u=2*c,f=2*Math.PI/r,p=e=>-Math.PI/2+e*f,m=e=>[c+s*Math.cos(e),c+s*Math.sin(e)],h=(o/2+6)/s;return(0,O.jsxs)(`div`,{className:`kdx`,children:[(0,O.jsx)(`div`,{className:`kdx-scroll`,children:(0,O.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(l,320),maxWidth:Math.min(l,440)},children:(0,O.jsxs)(`svg`,{viewBox:`0 0 ${l} ${u}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Cycle: ${e.map(e=>e.label).join(` then `)}, then back to start`,children:[n.defs,e.map((e,t)=>{let[r,i]=m(p(t)+h),[a,o]=m(p(t)+f-h);return(0,O.jsx)(`path`,{d:`M${r},${i} A ${s} ${s} 0 0 1 ${a},${o}`,className:`kdx-channel`,markerEnd:n.url},`arc-${t}`)}),e.map((e,t)=>{let[n,r]=m(p(t)),o=a(e);return(0,O.jsxs)(`g`,{children:[(0,O.jsx)(`rect`,{x:n-o/2,y:r-i/2,width:o,height:i,rx:9,className:`kdx-box`}),(0,O.jsx)(`text`,{x:n,y:e.sub?r-1:r+4,textAnchor:`middle`,fontSize:11.5,className:`kdx-label`,children:e.label}),e.sub&&(0,O.jsx)(`text`,{x:n,y:r+11,textAnchor:`middle`,fontSize:8.5,className:`kdx-note`,children:e.sub})]},`${e.label}-${t}`)})]})})}),t&&(0,O.jsx)(`p`,{className:`kdx-caption`,children:t})]})}var O,Tt,Et,Dt;function Ot(){return(Ot=e((()=>{i(),u(),O=a(),Tt=16,Et=7,Dt=6,wt.__docgenInfo={description:``,methods:[],displayName:`CycleDiagram`,props:{steps:{required:!0,tsType:{name:`Array`,elements:[{name:`CycleStep`}],raw:`CycleStep[]`},description:``},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function kt({boxes:e,edges:t=[],caption:n}){let r=d(),i=Math.max(...e.map(e=>e.col))+1,a=Array.from({length:i},(t,n)=>e.map((e,t)=>({b:e,i:t})).filter(e=>e.b.col===n)),o=a.map(e=>Math.max(0,...e.map(({b:e})=>Gt(e)))),s=[],c=At;for(let e=0;e<i;e++)s.push(c),c+=o[e]+jt;let l=c-jt+At,u=a.map(e=>e.reduce((e,{b:t})=>e+Ut(t),0)+Math.max(0,e.length-1)*Mt),f=Math.max(...u),p=At+(e.some(e=>e.self)?Lt:0),m=p+f+At,h=[];a.forEach((e,t)=>{let n=p+(f-u[t])/2;e.forEach(({b:e,i:r})=>{let i=Ut(e);h[r]={x:s[t],y:n,w:o[t],h:i},n+=i+Mt})});let g=new Map;return(0,k.jsxs)(`div`,{className:`kdx`,children:[(0,k.jsx)(`div`,{className:`kdx-scroll`,children:(0,k.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(l,520),maxWidth:l},children:(0,k.jsxs)(`svg`,{viewBox:`0 0 ${l} ${m}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Types: ${e.map(e=>e.name).join(`, `)}`,children:[r.defs,t.map((e,t)=>{let n=h[Math.min(e.from,h.length-1)],i=h[Math.min(e.to,h.length-1)],a=n.y+n.h/2,o=i.y+i.h/2,s=n.x+n.w,c=i.x,l=g.get(e.from)??0;g.set(e.from,l+1);let u=s+(c-s)*(.34+l%3*.16),d=(e.label??``).length*5.8+12;return(0,k.jsxs)(`g`,{children:[(0,k.jsx)(`path`,{d:`M${s},${a} H${u} V${o} H${c-3}`,className:`kdx-channel`,markerEnd:r.url}),e.label&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`rect`,{x:c-8-d,y:o-18,width:d,height:16,rx:7,className:`kdx-pill`}),(0,k.jsx)(`text`,{x:c-15,y:o-7,textAnchor:`end`,fontSize:9,className:`kdx-chan`,children:e.label})]})]},`edge-${t}`)}),e.map((e,t)=>{let{x:n,y:i,w:a,h:o}=h[t],s=e.fields??[],c=i+Ht(e)-3;return(0,k.jsxs)(`g`,{children:[e.self&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(`path`,{d:`M${n+a*.3},${i} V${i-14} H${n+a*.7} V${i-3}`,className:`kdx-loop`,markerEnd:r.url}),(0,k.jsx)(`text`,{x:n+a/2,y:i-19,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:e.self})]}),(0,k.jsx)(`rect`,{x:n,y:i,width:a,height:o,rx:10,className:`kdx-box${Bt(e.role)}`}),(0,k.jsx)(`text`,{x:n+12,y:i+19,fontSize:13,className:`kdx-label`,children:e.name}),e.sub&&(0,k.jsx)(`text`,{x:n+12,y:i+30,fontSize:9.5,className:`kdx-sub${Vt(e.role)}`,children:e.sub}),s.length>0&&(0,k.jsx)(`line`,{x1:n+10,y1:c,x2:n+a-10,y2:c,className:`kdx-divider`}),s.map((t,r)=>{let o=i+Ht(e)+r*Ft+Ft/2+3;return(0,k.jsxs)(`g`,{children:[(0,k.jsx)(`text`,{x:n+14,y:o,fontSize:10.5,className:`kdx-mono`,children:t.name}),(0,k.jsx)(`text`,{x:n+a-14,y:o,textAnchor:`end`,fontSize:10.5,className:`kdx-sub`,children:t.type})]},`${t.name}-${r}`)})]},`${e.name}-${t}`)})]})})}),n&&(0,k.jsx)(`p`,{className:`kdx-caption`,children:n})]})}var k,At,jt,Mt,Nt,Pt,Ft,It,Lt,Rt,zt,Bt,Vt,Ht,Ut,Wt,Gt;function Kt(){return(Kt=e((()=>{i(),u(),k=a(),At=14,jt=86,Mt=18,Nt=28,Pt=12,Ft=18,It=10,Lt=26,Rt=7.6,zt=6.6,Bt=e=>e&&e!==`tool`?` kdx-box--${e}`:``,Vt=e=>e&&e!==`tool`?` kdx-sub--${e}`:``,Ht=e=>Nt+(e.sub?Pt:0),Ut=e=>Ht(e)+(e.fields?.length??0)*Ft+It,Wt=e=>Math.round((e.name.length+e.type.length)*zt)+44,Gt=e=>Math.max(130,Math.round(e.name.length*Rt)+28,Math.round((e.sub??``).length*zt)+28,...(e.fields??[]).map(Wt)),kt.__docgenInfo={description:``,methods:[],displayName:`TypeDiagram`,props:{boxes:{required:!0,tsType:{name:`Array`,elements:[{name:`TypeBox`}],raw:`TypeBox[]`},description:``},edges:{required:!1,tsType:{name:`Array`,elements:[{name:`TypeEdge`}],raw:`TypeEdge[]`},description:``,defaultValue:{value:`[]`,computed:!1}},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function qt({nodes:e,caption:t}){let n=d(),r=Xt,i=e.map(e=>{let t=rn(e),n={n:e,x:r,w:t};return r+=t+Zt,n}),a=r-Zt+Xt,o=e.some(e=>e.kind===`gate`&&e.hold),s=Math.max(0,...e.map(e=>e.kind===`gate`&&e.hold?e.hold.length*5.6+20:0)),c=Math.max(a,s+32);return(0,A.jsxs)(`div`,{className:`kdx`,children:[(0,A.jsx)(`div`,{className:`kdx-scroll`,children:(0,A.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(c,520),maxWidth:c},children:(0,A.jsxs)(`svg`,{viewBox:`0 0 ${c} ${88+(o?72:0)+(t?4:14)}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Source-first loop: ${e.map(e=>e.label).join(` then `)}`,children:[n.defs,i.map((e,t)=>{let r=i[t+1],a=r&&(0,A.jsx)(`line`,{x1:e.x+e.w,y1:54,x2:r.x-4,y2:54,className:`kdx-channel`,markerEnd:n.url});return(0,A.jsxs)(`g`,{children:[(0,A.jsx)(Jt,{placed:e,cy:54}),a]},`${e.n.label}-${t}`)})]})})}),t&&(0,A.jsx)(`p`,{className:`kdx-caption`,children:t})]})}function Jt({placed:e,cy:t}){let{n,x:r,w:i}=e,a=r+i/2,o=t-j/2;if(n.kind===`gate`)return(0,A.jsx)(Yt,{n,x:r,w:i,cx:a,cy:t,top:o});if(n.kind===`done`)return(0,A.jsxs)(`g`,{children:[(0,A.jsx)(`rect`,{x:r,y:o,width:i,height:j,rx:10,className:`kdx-box kdx-box--io`}),(0,A.jsx)(`text`,{x:a,y:t+5,textAnchor:`middle`,fontSize:13,className:`kdx-gate-t`,children:n.label})]});let s=n.steps??[],c=n.role?` kdx-phase--${n.role}`:``,l=s.length?o+18:t+4;return(0,A.jsxs)(`g`,{children:[(0,A.jsx)(`rect`,{x:r,y:o,width:i,height:j,rx:10,className:`kdx-phase${c}`}),(0,A.jsx)(`text`,{x:a,y:l,textAnchor:`middle`,fontSize:12,className:`kdx-phase-t`,children:n.label}),s.map((e,t)=>(0,A.jsx)(`text`,{x:a,y:o+32+t*12,textAnchor:`middle`,fontSize:8.5,className:`kdx-phase-step`,children:e},t))]})}function Yt({n:e,x:t,w:n,cx:r,cy:i,top:a}){let o=d(`kdx-hold-t`),s=a+j,c=[`M${t+10},${a}`,`H${t+n-10}`,`Q${t+n},${a} ${t+n},${a+10}`,`V${a+j*.62}`,`L${r},${s}`,`L${t},${a+j*.62}`,`V${a+10}`,`Q${t},${a} ${t+10},${a}`,`Z`].join(` `),l=e.sub?i-2:i+3;return(0,A.jsxs)(`g`,{children:[(0,A.jsx)(`path`,{d:c,className:`kdx-gate-fill`}),(0,A.jsx)(`path`,{d:c,className:`kdx-gate`}),(0,A.jsx)(`path`,{d:`M${r-16},${a+15} l6,6 l12,-13`,className:`kdx-gate-check`,transform:`translate(0, ${e.sub?-2:2})`}),(0,A.jsx)(`text`,{x:r,y:l+8,textAnchor:`middle`,fontSize:11,className:`kdx-gate-t`,children:e.label}),e.sub&&(0,A.jsx)(`text`,{x:r,y:l+20,textAnchor:`middle`,fontSize:8.5,className:`kdx-gate-sub`,children:e.sub}),e.hold&&(0,A.jsxs)(A.Fragment,{children:[o.defs,(0,A.jsx)(`path`,{d:`M${r},${s} V${s+en}`,className:`kdx-hold`,markerEnd:o.url}),(0,A.jsx)(`text`,{x:r,y:s+en+14,textAnchor:`middle`,fontSize:9,className:`kdx-hold-t`,children:e.hold})]})]})}var A,Xt,j,Zt,Qt,$t,en,tn,nn,rn;function an(){return(an=e((()=>{i(),u(),A=a(),Xt=16,j=68,Zt=40,Qt=6.6,$t=6.2,en=46,tn=e=>e.length*Qt,nn=e=>e.length*$t,rn=e=>{if(e.kind===`phase`){let t=Math.max(tn(e.label),...(e.steps??[]).map(nn));return Math.max(150,t+28)}return e.kind===`gate`?Math.max(120,tn(e.label)+40,nn(e.sub??``)+40):Math.max(96,tn(e.label)+30)},qt.__docgenInfo={description:``,methods:[],displayName:`GatedLoopDiagram`,props:{nodes:{required:!0,tsType:{name:`Array`,elements:[{name:`union`,raw:`LoopPhase | LoopGate | LoopDone`,elements:[{name:`LoopPhase`},{name:`LoopGate`},{name:`LoopDone`}]}],raw:`LoopNode[]`},description:``},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function on(e,t,n){let r=e.x+e.w/2,i=e.y+e.h/2,a=t-r,o=n-i;if(a===0&&o===0)return[r,i];let s=a===0?1/0:e.w/2/Math.abs(a),c=o===0?1/0:e.h/2/Math.abs(o),l=Math.min(s,c);return[r+a*l,i+o*l]}function sn({nodes:e,edges:t=[],legend:n,caption:r}){let i=d(),a=Math.max(...e.map(e=>e.col))+1,o=Array.from({length:a},(t,n)=>Math.max(0,...e.filter(e=>e.col===n).map(pn))),s=[],c=N;for(let e=0;e<a;e++)s.push(c),c+=o[e]+ln;let l=c-ln+N,u=Math.max(...e.map(e=>e.row)),f=e=>N+e*72,p=f(u)+cn,m=!!(n?.accent||n?.dashed),h=p+(m?36:0)+N,g=new Map;for(let t of e){let e=pn(t);g.set(t.id,{x:s[t.col]+(o[t.col]-e)/2,y:f(t.row),w:e,h:cn})}let ee=t.map(t=>{let n=e.find(e=>e.id===t.from)?.label??t.from,r=e.find(e=>e.id===t.to)?.label??t.to;return t.label?`${n} ${t.label} ${r}`:`${n} to ${r}`}).join(`; `);return(0,M.jsxs)(`div`,{className:`kdx`,children:[(0,M.jsx)(`div`,{className:`kdx-scroll`,children:(0,M.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(l,520),maxWidth:l},children:(0,M.jsxs)(`svg`,{viewBox:`0 0 ${l} ${h}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Relations: ${ee}`,children:[i.defs,t.map((e,t)=>{let n=g.get(e.from),r=g.get(e.to);if(!n||!r)return null;let[a,o]=on(n,r.x+r.w/2,r.y+r.h/2),[s,c]=on(r,n.x+n.w/2,n.y+n.h/2),l=(a+s)/2,u=(o+c)/2,d=(e.label??``).length*fn+12;return(0,M.jsxs)(`g`,{children:[(0,M.jsx)(`path`,{d:`M${a},${o} L${s},${c}`,className:`kdx-channel`,style:e.dashed?{strokeDasharray:`4 3`}:void 0,markerEnd:i.url}),e.label&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`rect`,{x:l-d/2,y:u-8,width:d,height:16,rx:7,className:`kdx-pill`}),(0,M.jsx)(`text`,{x:l,y:u+3.5,textAnchor:`middle`,fontSize:9,className:`kdx-chan`,children:e.label})]})]},`edge-${t}`)}),e.map(e=>{let t=g.get(e.id);return(0,M.jsxs)(`g`,{children:[(0,M.jsx)(`rect`,{x:t.x,y:t.y,width:t.w,height:t.h,rx:8,className:e.accent?`kdx-box kdx-box--io`:`kdx-box`}),(0,M.jsx)(`text`,{x:t.x+t.w/2,y:t.y+(e.sub?18:25),textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:e.label}),e.sub&&(0,M.jsx)(`text`,{x:t.x+t.w/2,y:t.y+32,textAnchor:`middle`,fontSize:9.5,className:e.accent?`kdx-sub kdx-mono kdx-sub--io`:`kdx-note kdx-mono`,children:e.sub})]},e.id)}),m&&(0,M.jsxs)(`g`,{transform:`translate(${N}, ${p+14})`,children:[n?.accent&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`rect`,{x:0,y:2,width:22,height:14,rx:4,className:`kdx-box kdx-box--io`}),(0,M.jsx)(`text`,{x:30,y:13,fontSize:10,className:`kdx-note`,children:n.accent})]}),n?.dashed&&(0,M.jsxs)(`g`,{transform:`translate(${n?.accent?n.accent.length*5.6+56:0}, 0)`,children:[(0,M.jsx)(`line`,{x1:0,y1:9,x2:26,y2:9,className:`kdx-channel`,style:{strokeDasharray:`4 3`}}),(0,M.jsx)(`text`,{x:34,y:13,fontSize:10,className:`kdx-note`,children:n.dashed})]})]})]})})}),r&&(0,M.jsx)(`p`,{className:`kdx-caption`,children:r})]})}var M,N,cn,ln,un,dn,fn,pn;function mn(){return(mn=e((()=>{i(),u(),M=a(),N=16,cn=42,ln=96,un=7,dn=5.8,fn=5.6,pn=e=>Math.round(Math.max(e.label.length*un,(e.sub??``).length*dn))+24,sn.__docgenInfo={description:``,methods:[],displayName:`RelationGraphDiagram`,props:{nodes:{required:!0,tsType:{name:`Array`,elements:[{name:`RelationNode`}],raw:`RelationNode[]`},description:``},edges:{required:!1,tsType:{name:`Array`,elements:[{name:`RelationEdge`}],raw:`RelationEdge[]`},description:``,defaultValue:{value:`[]`,computed:!1}},legend:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{ accent?: string; dashed?: string }`,signature:{properties:[{key:`accent`,value:{name:`string`,required:!1}},{key:`dashed`,value:{name:`string`,required:!1}}]}},description:`Legend lines for the accent outline and the dashed edge.`},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}function hn({rungs:e,fallthrough:t,missLabel:n=`no`,hitLabel:r=`yes`,caption:i}){let a=d(),o=(e,t)=>Math.max(e.length*yn,(t??``).length*5.4)+28,s=Math.max(150,...e.map(e=>o(e.label,e.sub)),o(t.label,t.sub)),c=Math.max(130,...e.map(e=>o(e.outcome,e.outcomeSub))),l=I+s+vn,u=l+c+I,f=e=>_n+e*78,p=f(e.length)+F+(i?6:12),m=I+s/2;return(0,P.jsxs)(`div`,{className:`kdx`,children:[(0,P.jsx)(`div`,{className:`kdx-scroll`,children:(0,P.jsx)(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(u,420),maxWidth:u},children:(0,P.jsxs)(`svg`,{viewBox:`0 0 ${u} ${p}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Tests in order: ${e.map(e=>`${e.label} gives ${e.outcome}`).join(`, then `)}, else ${t.label}`,children:[a.defs,e.map((e,t)=>{let i=f(t),o=i+F/2,u=f(t+1);return(0,P.jsxs)(`g`,{children:[(0,P.jsx)(gn,{x:I,y:i,w:s,label:e.label,sub:e.sub,role:e.role}),(0,P.jsx)(`line`,{x1:I+s,y1:o,x2:l-2,y2:o,className:`kdx-channel`,markerEnd:a.url}),(0,P.jsx)(`text`,{x:I+s+vn/2,y:o-5,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:r}),(0,P.jsx)(gn,{x:l,y:i,w:c,label:e.outcome,sub:e.outcomeSub,role:`translate`}),(0,P.jsx)(`line`,{x1:m,y1:i+F,x2:m,y2:u-2,className:`kdx-channel`,markerEnd:a.url}),(0,P.jsx)(`text`,{x:m+8,y:(i+F+u)/2+3,fontSize:9,className:`kdx-note`,children:n})]},`${e.label}-${t}`)}),(0,P.jsx)(gn,{x:I,y:f(e.length),w:s,label:t.label,sub:t.sub,role:`io`})]})})}),i&&(0,P.jsx)(`p`,{className:`kdx-caption`,children:i})]})}function gn({x:e,y:t,w:n,label:r,sub:i,role:a}){let o=e+n/2;return(0,P.jsxs)(`g`,{children:[(0,P.jsx)(`rect`,{x:e,y:t,width:n,height:F,rx:9,className:`kdx-box${bn(a)}`}),(0,P.jsx)(`text`,{x:o,y:i?t+19:t+26,textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:r}),i&&(0,P.jsx)(`text`,{x:o,y:t+33,textAnchor:`middle`,fontSize:9,className:`kdx-sub`,children:i})]})}var P,F,_n,I,vn,yn,bn;function xn(){return(xn=e((()=>{i(),u(),P=a(),F=44,_n=10,I=12,vn=70,yn=6.6,bn=e=>e&&e!==`tool`?` kdx-box--${e}`:``,hn.__docgenInfo={description:``,methods:[],displayName:`ReuseLadderDiagram`,props:{rungs:{required:!0,tsType:{name:`Array`,elements:[{name:`ReuseRung`}],raw:`ReuseRung[]`},description:``},fallthrough:{required:!0,tsType:{name:`signature`,type:`object`,raw:`{ label: string; sub?: string }`,signature:{properties:[{key:`label`,value:{name:`string`,required:!0}},{key:`sub`,value:{name:`string`,required:!1}}]}},description:`Where a block that passed no rung goes.`},missLabel:{required:!1,tsType:{name:`string`},description:`Label on each downward edge (default "no").`,defaultValue:{value:`"no"`,computed:!1}},hitLabel:{required:!1,tsType:{name:`string`},description:`Label on each rightward edge (default "yes").`,defaultValue:{value:`"yes"`,computed:!1}},caption:{required:!1,tsType:{name:`string`},description:``}}}})))()}var L,Sn,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,Cn,wn,Tn,$,En,Dn;function On(){return(On=e((()=>{t(),pe(),ne(),l(),Ae(),h(),Be(),$e(),f(),ct(),Ct(),Ot(),m(),Kt(),an(),mn(),xn(),s(),L=a(),Sn={title:`Diagrams/Components`,decorators:[o],parameters:{layout:`fullscreen`}},R={name:`ArchitectureDiagram (hero)`,render:()=>(0,L.jsx)(ae,{animated:!0})},z={name:`PipelineDiagram (linear)`,render:()=>(0,L.jsx)(p,{stages:[{label:`RawDocument`},{label:`Reader`,sub:`DataFormat`,role:`io`},{label:`segmentation`,role:`annotate`},{label:`translate`,role:`translate`},{label:`qa`,role:`qa`},{label:`Writer`,sub:`DataFormat`,role:`io`}]})},B={name:`PipelineDiagram (fan-out lanes)`,render:()=>(0,L.jsx)(p,{caption:r(`1VERBHQ5Ml7`,`A stage can fan out into parallel lanes (workers / branches).`),stages:[{label:`Reader`,sub:`DataFormat`,role:`io`},{lanes:[{label:`translate`,sub:`fr`},{label:`translate`,sub:`de`},{label:`translate`,sub:`ja`}],parallelLabel:`fan-out · N goroutines`},{label:`Writer`,sub:`DataFormat`,role:`io`}]})},V={name:`StreamDiagram (Part sequence)`,render:()=>(0,L.jsx)(ee,{title:r(`9iJlDXtj9TU`,`Read(ctx)`),items:[{kind:`PartLayerStart`,detail:`format = "json"`,role:`layer`},{kind:`PartBlock`,detail:`"title"`,depth:1,role:`block`},{kind:`PartLayerStart`,detail:`embedded "html"`,depth:1,role:`layer`,note:`child layer`},{kind:`PartBlock`,detail:`"<b>Hello</b>"`,depth:2,role:`block`},{kind:`PartLayerEnd`,depth:1,role:`end`},{kind:`PartLayerEnd`,role:`end`}]})},H={name:`RoundTripDiagram (extract / merge)`,render:()=>(0,L.jsx)(ge,{forward:[{label:`authored source`,role:`io`},{label:`extract`},{label:`XLIFF / PO`},{label:`translator`}],back:[{label:`kapi merge`,role:`io`},{label:`translated XLIFF / PO`},{label:`returned`}],hub:{label:`project content memory`,sub:`pre-fill · absorb`},forwardLabel:`pre-fill`,backLabel:`absorb`})},U={name:`PhaseFlow (vertical, looping node)`,render:()=>(0,L.jsx)(c,{nodes:[{label:`Your source code`},{label:`i18n/`,sub:`KBF archive`,edge:`neokapi-i18n extract`,role:`io`,loop:[`kapi translate / pseudo / qa`,`accumulate locales in place`]},{label:`public/translations/{locale}.json`,edge:`neokapi-i18n compile`,role:`translate`}]})},W={name:`LanesDiagram (thread handoff)`,render:()=>(0,L.jsx)(je,{handoff:`eventQueue`,lanes:[{title:`Reader Thread`,sub:`filterPool, bounded`,role:`io`,steps:[`read source bytes`,`run the Okapi filter`,`emit events`]},{title:`Writer Thread`,sub:`writerPool, unbounded`,role:`translate`,steps:[`receive events`,`re-assemble the skeleton`,`write target bytes`]}]})},G={name:`SwimlaneDiagram (message passing)`,render:()=>(0,L.jsx)(Ve,{actors:[{label:`Developer`,sub:`kapi CLI`,role:`io`},{label:`Bowrain Server`,role:`translate`},{label:`Translator`,role:`qa`}],messages:[{from:0,to:1,label:`kapi push`},{from:1,to:1,label:`translate / checks`},{from:1,to:2,label:`assign`},{from:2,to:1,label:`review, approve`},{from:0,to:1,label:`kapi pull`}]})},K={name:`RedactionDiagram (marker black-out + category chips)`,render:()=>(0,L.jsx)(g,{original:`Email Sarah Chen the Project Halcyon launch date.`,redact:[{text:`Sarah Chen`,label:`Person`},`Project Halcyon`],translated:`Envoyez à Sarah Chen la date de lancement de Project Halcyon.`,caption:r(`hQt3UOCDdzR`,`A span is either blacked out with a marker (sensitive) or shown as a labeled category chip.`)})},q={name:`AxisLadderDiagram (ascending rungs)`,render:()=>(0,L.jsx)(et,{rungs:[{grade:`G0`,name:`opaque`,gloss:`bytes only`},{grade:`G1`,name:`metadata`,gloss:`title, author, page count`},{grade:`G2`,name:`linear text`,gloss:`reading-order characters`},{grade:`G3`,name:`roles`,gloss:`headings, tables, reading order`},{grade:`G4`,name:`geometry`,gloss:`page coords, bounding boxes`}],caption:r(`a2Sa4BDjHMw`,`Structure & Geometry — how much document structure we recover, rung by rung.`)})},J={name:`AxisLadderDiagram (convergence — target lifecycle)`,render:()=>(0,L.jsx)(et,{rungs:[{grade:`1`,name:`draft`,gloss:`machine placeholder or fuzzy leverage`},{grade:`2`,name:`translated`,gloss:`a real translation exists`},{grade:`3`,name:`established`,gloss:`a person approved this exact pair`}],caption:r(`gyqNVLDCeRL`,`Target lifecycle — how far a translation has progressed.`)})},Y={name:`AxisLadderDiagram (convergence — source readiness)`,render:()=>(0,L.jsx)(et,{rungs:[{grade:`1`,name:`written`,gloss:`source content exists`},{grade:`2`,name:`established`,gloss:`a person approved the source`}],caption:r(`fjBVLSiFdpK`,`Source authoring readiness — the source-side counterpart.`)})},X={name:`PlaceGraphDiagram (containment)`,render:()=>(0,L.jsx)(te,{chain:[{id:`world`,name:`World`,type:`world`},{id:`europe`,name:`Europe`,type:`region`},{id:`western-europe`,name:`Western Europe`,type:`region`},{id:`fr`,name:`France`,type:`country`},{id:`fr-ara`,name:`Auvergne-Rhône-Alpes`,type:`subdivision`},{id:`fr-69m`,name:`Métropole de Lyon`,type:`subdivision`},{id:`lyon`,name:`Lyon`,type:`locality`,declared:!0}],siblings:{"fr-69m":[{id:`fr-69`,name:`Rhône`,type:`subdivision`}]},madeOf:[{id:`greater-lyon`,name:`Greater Lyon`,type:`metro`,of:[`fr-69m`,`fr-69`],declared:!0}],caption:r(`j22Z76sTQg6`,`A place sits within one or more places, or is made of places.`)})},Z={name:`AxisFamiliesDiagram (axes grouped by family)`,render:()=>(0,L.jsx)(lt,{families:[{name:`Comprehension`,tagline:`how deeply we read it`,axes:[{label:`Engine`,range:`L0–L4`},{label:`Vocabulary`,range:`V0–V3`},{label:`Structure & Geometry`,range:`G0–G4`},{label:`Prose`,range:`P0–P4`}]},{name:`Assurance`,tagline:`how we prove it`,axes:[{label:`Corpus`,range:`C0–C3`},{label:`Security`,range:`S0–S4`}]},{name:`Enablement`,tagline:`how we work with it`,axes:[{label:`Knowledge`,range:`K0–K3`},{label:`Editor`,range:`E0–E4`}]}],caption:r(`gREpfOmtO57`,`The maturity axes group by the question they answer.`)})},Q={name:`CycleDiagram (closed runbook loop)`,render:()=>(0,L.jsx)(wt,{steps:[{label:`Reconcile`,sub:`ledger vs reality`},{label:`Compute due`,sub:`signals + watermarks`},{label:`Rank & budget`},{label:`Execute`,sub:`with evidence`},{label:`Record`,sub:`ledger commit`},{label:`Reflect`,sub:`learnings`}],caption:r(`a06Judc4Yd9`,`The format-ops runbook is a self-feeding loop; each run records what it consumed.`)})},Cn={name:`TypeDiagram (record types and their links)`,render:()=>(0,L.jsx)(kt,{caption:r(`hrHoW3OH9CJ`,`A type card lists its fields; an edge carries what the link between two types means.`),boxes:[{name:`Layer`,col:0,role:`io`,self:`nests — embedded content`,fields:[{name:`Format`,type:`string`},{name:`ParentID`,type:`string`}]},{name:`Block`,col:1,role:`translate`,fields:[{name:`Translatable`,type:`bool`},{name:`Editions`,type:`map[EditionKey]*Edition`},{name:`Native`,type:`[]EditionKey`},{name:`Overlays`,type:`[]Overlay`}]},{name:`Run`,col:2,fields:[{name:`Text`,type:`*TextRun`},{name:`Ph`,type:`*PlaceholderRun`}]},{name:`Edition`,col:2,role:`translate`,fields:[{name:`Runs`,type:`[]Run`},{name:`Status`,type:`Status`},{name:`Derived`,type:`*Derivation`}]},{name:`Overlay`,col:2,role:`annotate`,fields:[{name:`Type`,type:`OverlayType`},{name:`Spans`,type:`[]Span`}]}],edges:[{from:0,to:1,label:`contains`},{from:1,to:2,label:`each edition's flat run sequence`},{from:1,to:3,label:`one per edition key`},{from:1,to:4,label:`stand-off, on one edition`}]})},wn={name:`GatedLoopDiagram (source-first ship-gates)`,render:()=>(0,L.jsx)(qt,{nodes:[{kind:`phase`,role:`source`,label:`settle source`,steps:[`term-check + protect`,`voice-check`,`source checks`]},{kind:`gate`,label:`source hold`,sub:`translate_after`,hold:`hold — settle your source first`},{kind:`phase`,role:`translate`,label:`translate approved source`,steps:[`recycle (content memory-first)`,`AI remainder`,`target checks`]},{kind:`gate`,label:`target ship-gate`,sub:`ship_gate`,hold:`wait for review`},{kind:`done`,label:`converged`}],caption:r(`al38Eh7oQ3I`,`Get the source right, gate it, then translate the approved source per locale — a gate that is not met holds the work for a person rather than shipping.`)})},Tn={name:`GatedLoopDiagram (source-only — monolingual)`,render:()=>(0,L.jsx)(qt,{nodes:[{kind:`phase`,role:`source`,label:`settle source`,steps:[`term-check + protect`,`voice-check`,`source checks`]},{kind:`gate`,label:`source hold`,sub:`translate_after`,hold:`hold — settle your source first`},{kind:`done`,label:`on brand`}],caption:r(`leNnYD3Q3sp`,`A monolingual project stops after the first half: settle the source until it reaches translate_after.`)})},$={name:`RelationGraphDiagram (typed relations)`,render:()=>(0,L.jsx)(sn,{nodes:[{id:`decision`,label:`decision`,sub:`decision ledger`,col:0,row:0,accent:!0},{id:`term`,label:`term`,sub:`terms store`,col:0,row:1.5,accent:!0},{id:`block`,label:`block`,sub:`block cache`,col:1,row:.75,accent:!0},{id:`collection`,label:`collection`,sub:`recipe`,col:2,row:0,accent:!0},{id:`point`,label:`point`,sub:`recipe`,col:2,row:1.5}],edges:[{from:`decision`,to:`block`,label:`approves`},{from:`term`,to:`block`,label:`used in`},{from:`block`,to:`collection`,label:`in`},{from:`block`,to:`point`,label:`sits at`,dashed:!0},{from:`collection`,to:`point`,label:`sits at`}],legend:{accent:`in the graph copy`,dashed:`not in the graph copy`},caption:r(`e8V8lhRi6Bb`,`Things, the stores that hold them, and the relations between them.`)})},En={name:`ReuseLadderDiagram (cascade of tests)`,render:()=>(0,L.jsx)(hn,{rungs:[{label:`exact match`,sub:`plain, structural or general key`,outcome:`fill the target`},{label:`cosmetic edit`,sub:`same words`,outcome:`fill the target`},{label:`prior version`,sub:`governance unchanged`,outcome:`reference to the AI`}],fallthrough:{label:`fresh draft`},caption:r(`gLCYrzCWrXw`,`Automatic reuse: each block takes the first rung it passes.`)})},Dn=[`Architecture`,`Pipeline`,`PipelineFanOut`,`Stream`,`RoundTrip`,`Phases`,`Lanes`,`Swimlane`,`Redaction`,`AxisLadder`,`ConvergenceTargetLadder`,`ConvergenceSourceLadder`,`PlaceGraph`,`AxisFamilies`,`Cycle`,`Types`,`GatedLoop`,`GatedLoopMonolingual`,`RelationGraph`,`ReuseLadder`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: "ArchitectureDiagram (hero)",
  render: () => <ArchitectureDiagram animated />
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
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
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: "RedactionDiagram (marker black-out + category chips)",
  render: () => <RedactionDiagram original="Email Sarah Chen the Project Halcyon launch date." redact={[{
    text: "Sarah Chen",
    label: "Person"
  }, "Project Halcyon"]} translated="Envoyez à Sarah Chen la date de lancement de Project Halcyon." caption="A span is either blacked out with a marker (sensitive) or shown as a labeled category chip." />
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}},Cn.parameters={...Cn.parameters,docs:{...Cn.parameters?.docs,source:{originalSource:`{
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
}`,...Cn.parameters?.docs?.source}}},wn.parameters={...wn.parameters,docs:{...wn.parameters?.docs,source:{originalSource:`{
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
}`,...wn.parameters?.docs?.source}}},Tn.parameters={...Tn.parameters,docs:{...Tn.parameters?.docs,source:{originalSource:`{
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
}`,...Tn.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}},En.parameters={...En.parameters,docs:{...En.parameters?.docs,source:{originalSource:`{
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
}`,...En.parameters?.docs?.source}}}})))()}On();export{R as Architecture,Z as AxisFamilies,q as AxisLadder,Y as ConvergenceSourceLadder,J as ConvergenceTargetLadder,Q as Cycle,wn as GatedLoop,Tn as GatedLoopMonolingual,W as Lanes,U as Phases,z as Pipeline,B as PipelineFanOut,X as PlaceGraph,K as Redaction,$ as RelationGraph,En as ReuseLadder,H as RoundTrip,V as Stream,G as Swimlane,Cn as Types,Dn as __namedExportsOrder,Sn as default};