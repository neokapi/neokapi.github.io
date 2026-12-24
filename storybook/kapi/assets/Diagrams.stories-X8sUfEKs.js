import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Zd as t,au as n,iu as r,ou as i,yd as a}from"./iframe-CUUKQz-0.js";import{n as o,t as s}from"./storyEnv-o7nisP8f.js";import{a as c,c as l,d as u,f as d,i as f,l as p,n as m,o as h,r as g,s as ee,t as te,u as ne}from"./PlaceGraphDiagram-BOFx6d-g.js";function _({path:e,dur:t,begin:n,cls:r,r:i=3}){return v.jsxs(`circle`,{r:i,className:`kdx-dot ${r}`,children:[v.jsx(`animateMotion`,{dur:`${t}s`,begin:`${n}s`,repeatCount:`indefinite`,path:e}),v.jsx(`animate`,{attributeName:`opacity`,values:`0;1;1;0`,keyTimes:`0;0.12;0.85;1`,dur:`${t}s`,begin:`${n}s`,repeatCount:`indefinite`})]})}function re({x:e,w:t,role:n,title:r,sub:i}){let a=e+t/2;return v.jsxs(`g`,{children:[v.jsx(`rect`,{x:e,y:164,width:t,height:64,rx:10,className:`kdx-box kdx-box--${n}`}),v.jsx(`text`,{x:a,y:192,textAnchor:`middle`,fontSize:13.5,className:`kdx-label`,children:r}),v.jsx(`text`,{x:a,y:210,textAnchor:`middle`,fontSize:9.5,className:`kdx-sub kdx-sub--${n}`,children:i})]})}function ie({x1:e,x2:t}){return v.jsxs(`g`,{children:[v.jsx(`line`,{x1:e,y1:y,x2:t,y2:y,className:`kdx-channel`}),v.jsx(`text`,{x:(e+t)/2,y:188,textAnchor:`middle`,fontSize:7.5,className:`kdx-chan`,children:r(`2Y2toT16fSw`,`chan`)})]})}function ae({animated:e=!0}){return v.jsx(`div`,{className:`kdx${e?` kdx--animated`:``}`,children:v.jsx(`div`,{className:`kdx-scroll`,children:v.jsx(`div`,{className:`kdx-canvas`,style:{maxWidth:960},children:v.jsxs(`svg`,{viewBox:`0 0 ${oe} ${se}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-labelledby":`kdx-arch-title kdx-arch-desc`,children:[v.jsx(`title`,{id:`kdx-arch-title`,children:r(`fY61jCPxsjO`,`neokapi processing architecture`)}),v.jsx(`desc`,{id:`kdx-arch-desc`,children:r(`jnoLJjTvvRU`,`A streaming pipeline: a format reader at the left edge and a writer at the right that sinks to a file (round-trip) or a content store (overlays); a serial chain of annotate, translate and check tools in the middle, with the translate stage fanning out across parallel goroutines; content-memory, terms and a translation provider (LLM or MT) feeding it from above; and a gRPC plugin band (Okapi bridge, tier-3 segmenter/media/OCR plugins, remote plugins) feeding it from below. Each stage is a goroutine joined by Part channels, and the whole pipeline runs over many documents in parallel.`)}),v.jsx(`rect`,{x:120,y:80,width:770,height:210,rx:18,className:`kdx-ghost`}),v.jsx(`rect`,{x:110,y:88,width:770,height:210,rx:18,className:`kdx-ghost`}),v.jsx(`rect`,{x:100,y:96,width:770,height:210,rx:18,className:`kdx-channel`,fill:`none`,opacity:.4}),v.jsx(`text`,{x:862,y:74,textAnchor:`end`,fontSize:9,className:`kdx-note`,children:r(`4c8lsKwbomK`,`documents in parallel · MaxConcurrency`)}),v.jsxs(`g`,{children:[v.jsx(`rect`,{x:252,y:18,width:124,height:38,rx:8,className:`kdx-chip kdx-chip--resource`}),v.jsx(`text`,{x:314,y:35,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`filPqt6wNVT`,`Terms`)}),v.jsx(`text`,{x:314,y:48,textAnchor:`middle`,fontSize:8,className:`kdx-chip-sub`,children:r(`awT8zLf0NgV`,`term-lookup`)}),v.jsx(`path`,{d:`M314,56 L314,164`,className:`kdx-link kdx-link--resource`}),v.jsx(`rect`,{x:454,y:18,width:124,height:38,rx:8,className:`kdx-chip kdx-chip--resource`}),v.jsx(`text`,{x:516,y:35,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`9YR50ctORII`,`Content Memory`)}),v.jsx(`text`,{x:516,y:48,textAnchor:`middle`,fontSize:8,className:`kdx-chip-sub`,children:r(`1QxllqrtZ3p`,`recycle`)}),v.jsx(`path`,{d:`M516,56 L516,114`,className:`kdx-link kdx-link--resource`}),v.jsx(`rect`,{x:618,y:18,width:132,height:38,rx:8,className:`kdx-chip kdx-chip--resource`}),v.jsx(`text`,{x:684,y:35,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`juiD0aESFbX`,`Provider`)}),v.jsx(`text`,{x:684,y:48,textAnchor:`middle`,fontSize:8,className:`kdx-chip-sub`,children:r(`8XWp9vbNa8T`,`LLM or MT`)}),v.jsx(`path`,{d:`M684,56 L620,116`,className:`kdx-link kdx-link--resource`})]}),v.jsx(`text`,{x:60,y:98,textAnchor:`middle`,fontSize:9.5,className:`kdx-cap`,children:r(`bSFPNE33huo`,`Sources`)}),v.jsx(`text`,{x:111,y:252,textAnchor:`middle`,fontSize:8,className:`kdx-note`,children:r(`s60OYC3RXR`,`source binding · file`)}),de.map((e,t)=>{let n=et(t);return v.jsxs(`g`,{children:[v.jsx(`rect`,{x:14,y:n,width:92,height:28,rx:6,className:`kdx-file`}),v.jsx(`text`,{x:60,y:n+18,textAnchor:`middle`,fontSize:9.5,className:`kdx-file-t`,children:e}),v.jsx(`path`,{d:`M106,${n+14} L116,${y}`,className:`kdx-thin`}),v.jsx(_,{path:`M106,${n+14} L116,${y}`,dur:2.2,begin:t*.4,cls:`kdx-dot--io`,r:2.4})]},e)}),v.jsx(re,{x:116,w:96,role:`io`,title:r(`6ACbqDe4wLY`,`Reader`),sub:`DataFormat`}),v.jsx(ie,{x1:212,x2:248}),v.jsx(_,{path:`M212,196 L248,196`,dur:1.5,begin:0,cls:`kdx-dot--io`}),v.jsx(_,{path:`M212,196 L248,196`,dur:1.5,begin:.75,cls:`kdx-dot--io`}),v.jsx(re,{x:248,w:132,role:`annotate`,title:r(`eejzKyzCTDX`,`Annotate`),sub:`segment · terms · NER`}),v.jsx(ie,{x1:380,x2:412}),v.jsx(`rect`,{x:430,y:114,width:172,height:166,rx:12,className:`kdx-bracket`}),v.jsx(`text`,{x:516,y:106,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:r(`bVScTHjtG7A`,`fan-out · N goroutines`)}),v.jsx(`text`,{x:516,y:296,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:r(`knbHHXtZiDi`,`ordered fan-in`)}),ce.map(e=>{let t=x(e),i=`M412,${y} L440,${t+b/2}`,a=`M592,${t+b/2} L622,${y}`;return v.jsxs(`g`,{children:[v.jsx(`path`,{d:i,className:`kdx-thin kdx-thin--t`}),v.jsx(`path`,{d:a,className:`kdx-thin kdx-thin--t`}),v.jsx(`rect`,{x:le,y:t,width:ue,height:b,rx:7,className:`kdx-worker`}),v.jsx(`rect`,{x:le,y:t,width:ue,height:b,rx:7,className:`kdx-pulse`,style:{animationDelay:`${e*.8}s`}}),v.jsx(`text`,{x:452,y:t+18,fontSize:10.5,className:`kdx-label`,children:r(`9FooG3EmV4M`,`Translate`)}),v.jsx(`text`,{x:582,y:t+18,textAnchor:`end`,fontSize:8,className:`kdx-sub kdx-sub--translate`,children:n(`bHGTgrExB3r`,`goroutine {value}`,{},{value:e+1})})]},e)}),v.jsx(_,{path:`M380,${y} L412,${y} L440,${x(0)+b/2} L592,${x(0)+b/2} L622,${y}`,dur:2.6,begin:.2,cls:`kdx-dot--translate`,r:2.6}),v.jsx(_,{path:`M380,${y} L412,${y} L440,${x(2)+b/2} L592,${x(2)+b/2} L622,${y}`,dur:2.6,begin:1.3,cls:`kdx-dot--translate`,r:2.6}),v.jsx(ie,{x1:622,x2:654}),v.jsx(re,{x:654,w:96,role:`qa`,title:r(`crebUUXnGLq`,`Checks`),sub:`qa · enforce`}),v.jsx(ie,{x1:750,x2:786}),v.jsx(_,{path:`M750,196 L786,196`,dur:1.5,begin:.4,cls:`kdx-dot--io`}),v.jsx(_,{path:`M750,196 L786,196`,dur:1.5,begin:1.15,cls:`kdx-dot--io`}),v.jsx(re,{x:786,w:96,role:`io`,title:r(`Y1JC5S0T1M`,`Writer`),sub:`DataFormat`}),v.jsx(`text`,{x:940,y:98,textAnchor:`middle`,fontSize:9.5,className:`kdx-cap`,children:r(`c0q8wQbjz5p`,`Sink`)}),v.jsx(`text`,{x:888,y:262,textAnchor:`middle`,fontSize:8,className:`kdx-note`,children:r(`5LpkqCgeTIN`,`sink binding · file or store`)}),v.jsx(`path`,{d:`M882,${y} L894,175`,className:`kdx-thin`}),v.jsx(_,{path:`M882,${y} L894,175`,dur:2.2,begin:.6,cls:`kdx-dot--io`,r:2.4}),v.jsx(`rect`,{x:894,y:158,width:92,height:34,rx:7,className:`kdx-file`}),v.jsx(`text`,{x:940,y:174,textAnchor:`middle`,fontSize:11,className:`kdx-file-t`,children:r(`6keU5QTDUXA`,`file`)}),v.jsx(`text`,{x:940,y:185,textAnchor:`middle`,fontSize:7.5,className:`kdx-note`,children:r(`7NzrmNTfQbC`,`round-trip`)}),v.jsx(`path`,{d:`M882,${y} L894,217`,className:`kdx-thin`}),v.jsx(_,{path:`M882,${y} L894,217`,dur:2.2,begin:1.2,cls:`kdx-dot--io`,r:2.4}),v.jsx(`rect`,{x:894,y:200,width:92,height:34,rx:7,className:`kdx-chip kdx-chip--resource`}),v.jsx(`text`,{x:940,y:216,textAnchor:`middle`,fontSize:11,className:`kdx-chip-t`,children:r(`2LW39EVnpyn`,`store`)}),v.jsx(`text`,{x:940,y:227,textAnchor:`middle`,fontSize:7.5,className:`kdx-chip-sub`,children:r(`81vQ29mPavb`,`overlays`)}),v.jsx(`rect`,{x:40,y:360,width:920,height:120,rx:14,className:`kdx-band`}),v.jsx(`text`,{x:60,y:382,fontSize:9.5,className:`kdx-cap`,children:r(`aHNNDJpStjd`,`Plugin system · gRPC subprocess bridge`)}),v.jsx(`rect`,{x:92,y:400,width:176,height:48,rx:9,className:`kdx-chip`}),v.jsx(`text`,{x:180,y:420,textAnchor:`middle`,fontSize:11.5,className:`kdx-chip-t`,children:r(`s4rJ3YsKB1`,`Okapi Bridge`)}),v.jsx(`text`,{x:180,y:435,textAnchor:`middle`,fontSize:8.5,className:`kdx-chip-sub`,children:r(`g2EPoUWlyjB`,`Java filters`)}),v.jsx(`path`,{d:`M180,400 L164,228`,className:`kdx-link kdx-link--plugin`}),v.jsx(`rect`,{x:300,y:400,width:176,height:48,rx:9,className:`kdx-chip`}),v.jsx(`text`,{x:388,y:420,textAnchor:`middle`,fontSize:11.5,className:`kdx-chip-t`,children:r(`bXQ9Nn60fti`,`Tier-3 plugins`)}),v.jsx(`text`,{x:388,y:435,textAnchor:`middle`,fontSize:8.5,className:`kdx-chip-sub`,children:r(`alm2LqYV5Om`,`segmenter · media · OCR`)}),v.jsx(`path`,{d:`M388,400 L314,228`,className:`kdx-link kdx-link--plugin`}),v.jsx(`rect`,{x:560,y:400,width:200,height:48,rx:9,className:`kdx-chip`}),v.jsx(`text`,{x:660,y:420,textAnchor:`middle`,fontSize:11.5,className:`kdx-chip-t`,children:r(`9eL11530bwp`,`Remote / native plugin`)}),v.jsx(`text`,{x:660,y:435,textAnchor:`middle`,fontSize:8.5,className:`kdx-chip-sub`,children:r(`8IZj14wQGSn`,`custom tool · format`)}),v.jsx(`path`,{d:`M660,400 L702,228`,className:`kdx-link kdx-link--plugin`})]})})})})}var v,oe,se,y,ce,le,ue,b,x,de,et;function tt(){return(tt=e((()=>{i(),t(),v=a(),oe=1e3,se=520,y=196,ce=[0,1,2,3],le=440,ue=152,b=28,x=e=>125+e*38,de=[`app.json`,`page.html`,`guide.docx`,`strings.xml`],et=e=>112+e*40})))()}function nt({x:e,y:t,text:n}){let r=n.length*5.6+12;return S.jsxs(`g`,{children:[S.jsx(`rect`,{x:e-r/2,y:t-9,width:r,height:15,rx:7,className:`kdx-pill`}),S.jsx(`text`,{x:e,y:t+2,textAnchor:`middle`,fontSize:8.5,className:`kdx-chan`,children:n})]})}function rt({placed:e,arrow:t}){let n=d(),r=e.length?t===`right`?ct:lt:0,i=r+st/2;return S.jsxs(S.Fragment,{children:[n.defs,e.map((a,o)=>{let s=a.x+a.w/2,c=e[o+1];return S.jsxs(`g`,{children:[S.jsx(`rect`,{x:a.x,y:r,width:a.w,height:st,rx:9,className:`kdx-box${an(a.role)}`}),S.jsx(`text`,{x:s,y:a.sub?i-1:i+4,textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:a.label}),a.sub&&S.jsx(`text`,{x:s,y:i+13,textAnchor:`middle`,fontSize:9,className:`kdx-sub${on(a.role)}`,children:a.sub}),c&&S.jsx(`line`,{x1:t===`right`?a.x+a.w:c.x,y1:i,x2:t===`right`?c.x-4:a.x+a.w+4,y2:i,className:`kdx-channel`,markerEnd:n.url})]},`${a.label}-${o}`)})]})}function it({forward:e,back:t,hub:n,forwardIndex:r=1,backIndex:i=0,forwardLabel:a,backLabel:o,ariaLabel:s=`Round-trip: extract forward, merge back, sharing a content memory`,caption:c,animated:l=!1}){let u=rn(e,tn),d=rn(t,tn),f=Math.max(u.end,d.end)+tn,p=f/2-dt/2,m=f/2,h=u.placed[Math.min(r,u.placed.length-1)],g=d.placed[Math.min(i,d.placed.length-1)],ee=h?h.x+h.w/2:m,te=g?g.x+g.w/2:m;return S.jsxs(`div`,{className:`kdx${l?` kdx--animated`:``}`,children:[S.jsx(`div`,{className:`kdx-scroll`,children:S.jsx(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(f,520),maxWidth:f},children:S.jsxs(`svg`,{viewBox:`0 0 ${f} 290`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":s,children:[S.jsx(`path`,{d:`M${ee},104 L${m},${ut}`,className:`kdx-link kdx-link--resource`}),a&&S.jsx(nt,{x:(ee+m)/2,y:115,text:a}),S.jsx(`path`,{d:`M${m},180 L${te},${lt}`,className:`kdx-link kdx-link--resource`}),o&&S.jsx(nt,{x:(te+m)/2,y:197,text:o}),S.jsx(rt,{placed:u.placed,arrow:`right`}),S.jsx(rt,{placed:d.placed,arrow:`left`}),S.jsx(`rect`,{x:p,y:ut,width:dt,height:en,rx:10,className:`kdx-hub`}),S.jsx(`text`,{x:m,y:n.sub?150:157,textAnchor:`middle`,fontSize:12.5,className:`kdx-label`,children:n.label}),n.sub&&S.jsx(`text`,{x:m,y:166,textAnchor:`middle`,fontSize:9,className:`kdx-sub`,style:{fill:`var(--kdx-resource)`},children:n.sub})]})})}),c&&S.jsx(`p`,{className:`kdx-caption`,children:c})]})}var S,at,ot,st,ct,lt,ut,dt,en,tn,nn,rn,an,on;function sn(){return(sn=e((()=>{t(),u(),S=a(),at=44,ot=7.2,st=50,ct=54,lt=214,ut=126,dt=150,en=54,tn=36,nn=e=>Math.max(84,Math.round(Math.max((e.label??``).length,(e.sub??``).length)*ot)+26),rn=(e,t)=>{let n=t;return{placed:e.map(e=>{let t=nn(e),r={...e,x:n,w:t};return n+=t+at,r}),end:n-at}},an=e=>e&&e!==`tool`?` kdx-box--${e}`:``,on=e=>e&&e!==`tool`?` kdx-sub--${e}`:``})))()}function cn({lanes:e,handoff:t,caption:n}){let r=d(),i=t?t.length*6.6+14:0,a=Math.max(260,i+16,...e.map(e=>Math.max(e.title.length*7.6+(e.sub?e.sub.length*nr+24:0)+28,...e.steps.map(e=>e.length*nr+28)))),o=ln,s=o+a/2,c=s+8+i>o+a?s-i/2:s+8,l=ln,u=e.map(e=>{let t=ir(e),n={l:e,y:l,h:t};return l+=t+tr,n}),f=l-tr+ln,p=a+28;return C.jsxs(`div`,{className:`kdx`,children:[C.jsx(`div`,{className:`kdx-scroll`,children:C.jsx(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(p,460),maxWidth:p},children:C.jsxs(`svg`,{viewBox:`0 0 ${p} ${f}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Concurrent lanes: ${e.map(e=>e.title).join(`, `)}`,children:[r.defs,u.map(({l:e,y:n,h:l},d)=>{let f=u[d+1];return C.jsxs(`g`,{children:[C.jsx(`rect`,{x:o,y:n,width:a,height:l,rx:10,className:`kdx-box${rr(e.role)}`}),C.jsx(`text`,{x:28,y:n+19,fontSize:14,className:`kdx-label`,children:e.title}),e.sub&&C.jsx(`text`,{x:o+a-12,y:n+19,textAnchor:`end`,fontSize:10.5,className:`kdx-chip-sub`,children:e.sub}),C.jsx(`line`,{x1:24,y1:n+un-4,x2:o+a-10,y2:n+un-4,className:`kdx-divider`}),e.steps.map((e,t)=>C.jsx(`text`,{x:28,y:n+un+t*dn+14,fontSize:11.5,className:`kdx-mono`,xmlSpace:`preserve`,children:e},t)),f&&C.jsxs(C.Fragment,{children:[C.jsx(`line`,{x1:s,y1:n+l,x2:s,y2:f.y-2,className:`kdx-channel`,markerEnd:r.url}),t&&C.jsxs(`g`,{children:[C.jsx(`rect`,{x:c,y:(n+l+f.y)/2-9.5,width:i,height:18,rx:8,className:`kdx-pill`}),C.jsx(`text`,{x:c+7,y:(n+l+f.y)/2+3,fontSize:10.5,className:`kdx-chan`,children:t})]})]})]},`${e.title}-${d}`)})]})})}),n&&C.jsx(`p`,{className:`kdx-caption`,children:n})]})}var C,ln,un,dn,er,tr,nr,rr,ir;function ar(){return(ar=e((()=>{t(),u(),C=a(),ln=14,un=28,dn=19,er=12,tr=40,nr=6.9,rr=e=>e&&e!==`tool`?` kdx-box--${e}`:``,ir=e=>un+e.steps.length*dn+er})))()}function or({actors:e,messages:t,caption:n}){let r=d(),i=e.length-1,a=e.map(()=>0),o=lr,s=t.map(e=>{let t=ai(e.detail),n=o;o+=ur+Math.max(0,t.length-1)*ii;let r=e.from===e.to&&e.from===i&&i>0;if(Math.abs(e.from-e.to)<=1){let n=r?i-1:Math.min(e.from,e.to),o=Math.max(e.label.length,...t.map(e=>e.length));a[n]=Math.max(a[n],o*6+24)}return{...e,lines:t,y:n,inward:r}}),c=[],l=sr;e.forEach((e,t)=>{let n=ri(e),r=Math.max(l+n/2,t>0?c[t-1].cx+a[t-1]:0);c.push({...e,cx:r}),l=r+n/2});let u=sr+(i===0?Math.max(l,c[0].cx+a[0]):l),f=Math.max(lr,o-ur)+18,p=f+(n?6:14);return w.jsxs(`div`,{className:`kdx`,children:[w.jsx(`div`,{className:`kdx-scroll`,children:w.jsx(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(u,520),maxWidth:u},children:w.jsxs(`svg`,{viewBox:`0 0 ${u} ${p}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Sequence across ${e.map(e=>e.label).join(`, `)}`,children:[r.defs,c.map((e,t)=>{let n=ri(e),r=e.cx-n/2+6,i=n-12;return w.jsxs(`g`,{children:[w.jsx(`rect`,{x:r,y:sr,width:i,height:cr,rx:9,className:`kdx-box${ti(e.role)}`}),w.jsx(`text`,{x:e.cx,y:e.sub?34:41,textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:e.label}),e.sub&&w.jsx(`text`,{x:e.cx,y:47,textAnchor:`middle`,fontSize:9,className:`kdx-sub${ni(e.role)}`,children:e.sub}),w.jsx(`line`,{x1:e.cx,y1:56,x2:e.cx,y2:f,className:`kdx-channel`,opacity:.55})]},`actor-${t}`)}),s.map(({from:e,to:t,y:n,label:a,lines:o,inward:s},l)=>{let u=c[Math.min(e,i)],d=c[Math.min(t,i)],f=e===t,p=d.cx>u.cx?3:-3,m=f?u.cx+(s?-12:12):(u.cx+d.cx)/2;return w.jsxs(`g`,{textAnchor:f?s?`end`:`start`:`middle`,children:[f?w.jsx(`circle`,{cx:u.cx,cy:n,r:2.6,className:`kdx-node kdx-node--io`}):w.jsx(`line`,{x1:u.cx+p,y1:n,x2:d.cx-p,y2:n,className:`kdx-channel`,markerEnd:r.url}),w.jsx(`text`,{x:m,y:n-(f?3:5),fontSize:9.5,className:f?`kdx-note`:`kdx-chan`,children:a}),o.map((e,t)=>w.jsx(`text`,{x:m,y:n+(f?9:11)+t*ii,fontSize:9,className:f?`kdx-chan`:`kdx-note`,children:e},t))]},`msg-${l}`)})]})})}),n&&w.jsx(`p`,{className:`kdx-caption`,children:n})]})}var w,sr,cr,lr,ur,dr,ei,ti,ni,ri,ii,ai;function oi(){return(oi=e((()=>{t(),u(),w=a(),sr=16,cr=40,lr=80,ur=38,dr=7.2,ei=150,ti=e=>e&&e!==`tool`?` kdx-box--${e}`:``,ni=e=>e&&e!==`tool`?` kdx-sub--${e}`:``,ri=e=>Math.max(ei,Math.round(Math.max(e.label.length,(e.sub??``).length)*dr)+28),ii=12,ai=e=>{if(!e)return[];if(e.length<=36)return[e];let t=[];for(let n of e.split(/\s+/)){let e=t.at(-1);e&&e.length+n.length<36?t[t.length-1]+=` ${n}`:t.push(n)}return t}})))()}function si({rungs:e,caption:t}){let n=d(),r=e.length,i=Math.max(34,...e.map(e=>Math.round(e.grade.length*ta)+14)),a=Math.max(60,...e.map(e=>Math.round(Math.max(e.name.length*di,(e.gloss??``).length*ea)))),o=na+i+10+a+12,s=e=>E+(r-1-e)*li,c=e=>E+e*(o+ui),l=e=>s(e)+ci/2,u=E+r*o+(r-1)*ui+E,f=E+(r-1)*li+ci+E;return T.jsxs(`div`,{className:`kdx`,children:[T.jsx(`div`,{className:`kdx-scroll`,children:T.jsx(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(u,460),maxWidth:u},children:T.jsxs(`svg`,{viewBox:`0 0 ${u} ${f}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Axis ladder: ${e.map(e=>`${e.grade} ${e.name}`).join(` then `)}`,children:[n.defs,e.map((t,r)=>{let a=c(r),u=s(r),d=l(r),f=e[r+1],p=a+na+i/2,m=a+na+i+10;return T.jsxs(`g`,{children:[f&&T.jsx(`line`,{x1:a+o,y1:d,x2:c(r+1)-4,y2:l(r+1),className:`kdx-channel`,markerEnd:n.url}),T.jsx(`rect`,{x:a,y:u,width:o,height:ci,rx:9,className:`kdx-box`}),T.jsx(`rect`,{x:a+na,y:u+13,width:i,height:20,rx:6,className:`kdx-box kdx-box--io`}),T.jsx(`text`,{x:p,y:d+3.5,textAnchor:`middle`,fontSize:11,className:`kdx-sub kdx-sub--io`,children:t.grade}),T.jsx(`text`,{x:m,y:t.gloss?u+20:d+4,fontSize:12,className:`kdx-label`,children:t.name}),t.gloss&&T.jsx(`text`,{x:m,y:u+34,fontSize:9.5,className:`kdx-note`,children:t.gloss})]},`${t.grade}-${r}`)})]})})}),t&&T.jsx(`p`,{className:`kdx-caption`,children:t})]})}var T,E,ci,li,ui,di,ea,ta,na;function ra(){return(ra=e((()=>{t(),u(),T=a(),E=14,ci=46,li=28,ui=24,di=7,ea=6,ta=7.4,na=10})))()}function ia({families:e,caption:t}){let n=e.map(e=>Math.max(120,Math.round(e.name.length*ua)+24,Math.round(e.tagline.length*da)+24,...e.axes.map(e=>Math.round(e.label.length*eo)+14+ao(e.range)+24))),r=aa,i=e.map((e,t)=>{let i={f:e,x:r,w:n[t],role:no[t%no.length]};return r+=n[t]+oa,i}),a=r-oa+aa,o=e=>sa+e.axes.length*ca+la,s=Math.max(...e.map(o))+28;return D.jsxs(`div`,{className:`kdx`,children:[D.jsx(`div`,{className:`kdx-scroll`,children:D.jsx(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(a,520),maxWidth:a},children:D.jsx(`svg`,{viewBox:`0 0 ${a} ${s}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Axis families: ${e.map(e=>e.name).join(`, `)}`,children:i.map(({f:e,x:t,w:n,role:r},i)=>D.jsxs(`g`,{children:[D.jsx(`rect`,{x:t,y:aa,width:n,height:o(e),rx:10,className:`kdx-box${ro(r)}`}),D.jsx(`text`,{x:t+12,y:34,fontSize:13.5,className:`kdx-label`,style:{fill:`var(--kdx-${r})`},children:e.name}),D.jsx(`text`,{x:t+12,y:47,fontSize:9.5,className:`kdx-note`,children:e.tagline}),D.jsx(`line`,{x1:t+10,y1:52,x2:t+n-10,y2:52,className:`kdx-divider`}),e.axes.map((e,i)=>{let a=54+i*ca+ca/2,o=ao(e.range),s=t+n-12-o;return D.jsxs(`g`,{children:[D.jsx(`text`,{x:t+14,y:a+3.5,fontSize:11,className:`kdx-label`,children:e.label}),D.jsx(`rect`,{x:s,y:a-10,width:o,height:20,rx:6,className:`kdx-box${ro(r)}`}),D.jsx(`text`,{x:s+o/2,y:a+3,textAnchor:`middle`,fontSize:9.5,className:`kdx-sub${io(r)}`,children:e.range})]},`${e.label}-${i}`)})]},`${e.name}-${i}`))})})}),t&&D.jsx(`p`,{className:`kdx-caption`,children:t})]})}var D,aa,oa,sa,ca,la,ua,da,eo,to,no,ro,io,ao;function oo(){return(oo=e((()=>{t(),D=a(),aa=14,oa=18,sa=40,ca=26,la=12,ua=7.6,da=6,eo=7,to=6.6,no=[`io`,`qa`,`annotate`,`translate`],ro=e=>` kdx-box--${e}`,io=e=>` kdx-sub--${e}`,ao=e=>Math.round(e.length*to)+14})))()}function so({steps:e,caption:t}){let n=d(),r=e.length,i=e.some(e=>e.sub)?42:32,a=e=>Math.max(72,Math.round(Math.max(e.label.length*lo,(e.sub??``).length*uo))+24),o=Math.max(...e.map(a)),s=Math.max(120,(o+40)*r/(2*Math.PI)),c=s+o/2+co,l=2*c,u=2*c,f=2*Math.PI/r,p=e=>-Math.PI/2+e*f,m=e=>[c+s*Math.cos(e),c+s*Math.sin(e)],h=(o/2+6)/s;return O.jsxs(`div`,{className:`kdx`,children:[O.jsx(`div`,{className:`kdx-scroll`,children:O.jsx(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(l,320),maxWidth:Math.min(l,440)},children:O.jsxs(`svg`,{viewBox:`0 0 ${l} ${u}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Cycle: ${e.map(e=>e.label).join(` then `)}, then back to start`,children:[n.defs,e.map((e,t)=>{let[r,i]=m(p(t)+h),[a,o]=m(p(t)+f-h);return O.jsx(`path`,{d:`M${r},${i} A ${s} ${s} 0 0 1 ${a},${o}`,className:`kdx-channel`,markerEnd:n.url},`arc-${t}`)}),e.map((e,t)=>{let[n,r]=m(p(t)),o=a(e);return O.jsxs(`g`,{children:[O.jsx(`rect`,{x:n-o/2,y:r-i/2,width:o,height:i,rx:9,className:`kdx-box`}),O.jsx(`text`,{x:n,y:e.sub?r-1:r+4,textAnchor:`middle`,fontSize:11.5,className:`kdx-label`,children:e.label}),e.sub&&O.jsx(`text`,{x:n,y:r+11,textAnchor:`middle`,fontSize:8.5,className:`kdx-note`,children:e.sub})]},`${e.label}-${t}`)})]})})}),t&&O.jsx(`p`,{className:`kdx-caption`,children:t})]})}var O,co,lo,uo;function es(){return(es=e((()=>{t(),u(),O=a(),co=16,lo=7,uo=6})))()}function ts({boxes:e,edges:t=[],caption:n}){let r=d(),i=Math.max(...e.map(e=>e.col))+1,a=Array.from({length:i},(t,n)=>e.map((e,t)=>({b:e,i:t})).filter(e=>e.b.col===n)),o=a.map(e=>Math.max(0,...e.map(({b:e})=>ac(e)))),s=[],c=ns;for(let e=0;e<i;e++)s.push(c),c+=o[e]+rs;let l=c-rs+ns,u=a.map(e=>e.reduce((e,{b:t})=>e+rc(t),0)+Math.max(0,e.length-1)*is),f=Math.max(...u),p=ns+(e.some(e=>e.self)?ls:0),m=p+f+ns,h=[];a.forEach((e,t)=>{let n=p+(f-u[t])/2;e.forEach(({b:e,i:r})=>{let i=rc(e);h[r]={x:s[t],y:n,w:o[t],h:i},n+=i+is})});let g=new Map;return k.jsxs(`div`,{className:`kdx`,children:[k.jsx(`div`,{className:`kdx-scroll`,children:k.jsx(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(l,520),maxWidth:l},children:k.jsxs(`svg`,{viewBox:`0 0 ${l} ${m}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Types: ${e.map(e=>e.name).join(`, `)}`,children:[r.defs,t.map((e,t)=>{let n=h[Math.min(e.from,h.length-1)],i=h[Math.min(e.to,h.length-1)],a=n.y+n.h/2,o=i.y+i.h/2,s=n.x+n.w,c=i.x,l=g.get(e.from)??0;g.set(e.from,l+1);let u=s+(c-s)*(.34+l%3*.16),d=(e.label??``).length*5.8+12;return k.jsxs(`g`,{children:[k.jsx(`path`,{d:`M${s},${a} H${u} V${o} H${c-3}`,className:`kdx-channel`,markerEnd:r.url}),e.label&&k.jsxs(k.Fragment,{children:[k.jsx(`rect`,{x:c-8-d,y:o-18,width:d,height:16,rx:7,className:`kdx-pill`}),k.jsx(`text`,{x:c-15,y:o-7,textAnchor:`end`,fontSize:9,className:`kdx-chan`,children:e.label})]})]},`edge-${t}`)}),e.map((e,t)=>{let{x:n,y:i,w:a,h:o}=h[t],s=e.fields??[],c=i+nc(e)-3;return k.jsxs(`g`,{children:[e.self&&k.jsxs(k.Fragment,{children:[k.jsx(`path`,{d:`M${n+a*.3},${i} V${i-14} H${n+a*.7} V${i-3}`,className:`kdx-loop`,markerEnd:r.url}),k.jsx(`text`,{x:n+a/2,y:i-19,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:e.self})]}),k.jsx(`rect`,{x:n,y:i,width:a,height:o,rx:10,className:`kdx-box${ec(e.role)}`}),k.jsx(`text`,{x:n+12,y:i+19,fontSize:13,className:`kdx-label`,children:e.name}),e.sub&&k.jsx(`text`,{x:n+12,y:i+30,fontSize:9.5,className:`kdx-sub${tc(e.role)}`,children:e.sub}),s.length>0&&k.jsx(`line`,{x1:n+10,y1:c,x2:n+a-10,y2:c,className:`kdx-divider`}),s.map((t,r)=>{let o=i+nc(e)+r*ss+ss/2+3;return k.jsxs(`g`,{children:[k.jsx(`text`,{x:n+14,y:o,fontSize:10.5,className:`kdx-mono`,children:t.name}),k.jsx(`text`,{x:n+a-14,y:o,textAnchor:`end`,fontSize:10.5,className:`kdx-sub`,children:t.type})]},`${t.name}-${r}`)})]},`${e.name}-${t}`)})]})})}),n&&k.jsx(`p`,{className:`kdx-caption`,children:n})]})}var k,ns,rs,is,as,os,ss,cs,ls,us,ds,ec,tc,nc,rc,ic,ac;function oc(){return(oc=e((()=>{t(),u(),k=a(),ns=14,rs=86,is=18,as=28,os=12,ss=18,cs=10,ls=26,us=7.6,ds=6.6,ec=e=>e&&e!==`tool`?` kdx-box--${e}`:``,tc=e=>e&&e!==`tool`?` kdx-sub--${e}`:``,nc=e=>as+(e.sub?os:0),rc=e=>nc(e)+(e.fields?.length??0)*ss+cs,ic=e=>Math.round((e.name.length+e.type.length)*ds)+44,ac=e=>Math.max(130,Math.round(e.name.length*us)+28,Math.round((e.sub??``).length*ds)+28,...(e.fields??[]).map(ic))})))()}function sc({nodes:e,caption:t}){let n=d(),r=uc,i=e.map(e=>{let t=al(e),n={n:e,x:r,w:t};return r+=t+dc,n}),a=r-dc+uc,o=e.some(e=>e.kind===`gate`&&e.hold),s=Math.max(0,...e.map(e=>e.kind===`gate`&&e.hold?e.hold.length*5.6+20:0)),c=Math.max(a,s+32);return A.jsxs(`div`,{className:`kdx`,children:[A.jsx(`div`,{className:`kdx-scroll`,children:A.jsx(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(c,520),maxWidth:c},children:A.jsxs(`svg`,{viewBox:`0 0 ${c} ${88+(o?72:0)+(t?4:14)}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Source-first loop: ${e.map(e=>e.label).join(` then `)}`,children:[n.defs,i.map((e,t)=>{let r=i[t+1],a=r&&A.jsx(`line`,{x1:e.x+e.w,y1:54,x2:r.x-4,y2:54,className:`kdx-channel`,markerEnd:n.url});return A.jsxs(`g`,{children:[A.jsx(cc,{placed:e,cy:54}),a]},`${e.n.label}-${t}`)})]})})}),t&&A.jsx(`p`,{className:`kdx-caption`,children:t})]})}function cc({placed:e,cy:t}){let{n,x:r,w:i}=e,a=r+i/2,o=t-j/2;if(n.kind===`gate`)return A.jsx(lc,{n,x:r,w:i,cx:a,cy:t,top:o});if(n.kind===`done`)return A.jsxs(`g`,{children:[A.jsx(`rect`,{x:r,y:o,width:i,height:j,rx:10,className:`kdx-box kdx-box--io`}),A.jsx(`text`,{x:a,y:t+5,textAnchor:`middle`,fontSize:13,className:`kdx-gate-t`,children:n.label})]});let s=n.steps??[],c=n.role?` kdx-phase--${n.role}`:``,l=s.length?o+18:t+4;return A.jsxs(`g`,{children:[A.jsx(`rect`,{x:r,y:o,width:i,height:j,rx:10,className:`kdx-phase${c}`}),A.jsx(`text`,{x:a,y:l,textAnchor:`middle`,fontSize:12,className:`kdx-phase-t`,children:n.label}),s.map((e,t)=>A.jsx(`text`,{x:a,y:o+32+t*12,textAnchor:`middle`,fontSize:8.5,className:`kdx-phase-step`,children:e},t))]})}function lc({n:e,x:t,w:n,cx:r,cy:i,top:a}){let o=d(`kdx-hold-t`),s=a+j,c=[`M${t+10},${a}`,`H${t+n-10}`,`Q${t+n},${a} ${t+n},${a+10}`,`V${a+j*.62}`,`L${r},${s}`,`L${t},${a+j*.62}`,`V${a+10}`,`Q${t},${a} ${t+10},${a}`,`Z`].join(` `),l=e.sub?i-2:i+3;return A.jsxs(`g`,{children:[A.jsx(`path`,{d:c,className:`kdx-gate-fill`}),A.jsx(`path`,{d:c,className:`kdx-gate`}),A.jsx(`path`,{d:`M${r-16},${a+15} l6,6 l12,-13`,className:`kdx-gate-check`,transform:`translate(0, ${e.sub?-2:2})`}),A.jsx(`text`,{x:r,y:l+8,textAnchor:`middle`,fontSize:11,className:`kdx-gate-t`,children:e.label}),e.sub&&A.jsx(`text`,{x:r,y:l+20,textAnchor:`middle`,fontSize:8.5,className:`kdx-gate-sub`,children:e.sub}),e.hold&&A.jsxs(A.Fragment,{children:[o.defs,A.jsx(`path`,{d:`M${r},${s} V${s+nl}`,className:`kdx-hold`,markerEnd:o.url}),A.jsx(`text`,{x:r,y:s+nl+14,textAnchor:`middle`,fontSize:9,className:`kdx-hold-t`,children:e.hold})]})]})}var A,uc,j,dc,el,tl,nl,rl,il,al;function ol(){return(ol=e((()=>{t(),u(),A=a(),uc=16,j=68,dc=40,el=6.6,tl=6.2,nl=46,rl=e=>e.length*el,il=e=>e.length*tl,al=e=>{if(e.kind===`phase`){let t=Math.max(rl(e.label),...(e.steps??[]).map(il));return Math.max(150,t+28)}return e.kind===`gate`?Math.max(120,rl(e.label)+40,il(e.sub??``)+40):Math.max(96,rl(e.label)+30)}})))()}function sl(e,t,n){let r=e.x+e.w/2,i=e.y+e.h/2,a=t-r,o=n-i;if(a===0&&o===0)return[r,i];let s=a===0?1/0:e.w/2/Math.abs(a),c=o===0?1/0:e.h/2/Math.abs(o),l=Math.min(s,c);return[r+a*l,i+o*l]}function cl({nodes:e,edges:t=[],legend:n,caption:r}){let i=d(),a=Math.max(...e.map(e=>e.col))+1,o=Array.from({length:a},(t,n)=>Math.max(0,...e.filter(e=>e.col===n).map(ru))),s=[],c=ll;for(let e=0;e<a;e++)s.push(c),c+=o[e]+dl;let l=c-dl+ll,u=Math.max(...e.map(e=>e.row)),f=e=>ll+e*72,p=f(u)+ul,m=!!(n?.accent||n?.dashed),h=p+(m?36:0)+ll,g=new Map;for(let t of e){let e=ru(t);g.set(t.id,{x:s[t.col]+(o[t.col]-e)/2,y:f(t.row),w:e,h:ul})}let ee=t.map(t=>{let n=e.find(e=>e.id===t.from)?.label??t.from,r=e.find(e=>e.id===t.to)?.label??t.to;return t.label?`${n} ${t.label} ${r}`:`${n} to ${r}`}).join(`; `);return M.jsxs(`div`,{className:`kdx`,children:[M.jsx(`div`,{className:`kdx-scroll`,children:M.jsx(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(l,520),maxWidth:l},children:M.jsxs(`svg`,{viewBox:`0 0 ${l} ${h}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Relations: ${ee}`,children:[i.defs,t.map((e,t)=>{let n=g.get(e.from),r=g.get(e.to);if(!n||!r)return null;let[a,o]=sl(n,r.x+r.w/2,r.y+r.h/2),[s,c]=sl(r,n.x+n.w/2,n.y+n.h/2),l=(a+s)/2,u=(o+c)/2,d=(e.label??``).length*nu+12;return M.jsxs(`g`,{children:[M.jsx(`path`,{d:`M${a},${o} L${s},${c}`,className:`kdx-channel`,style:e.dashed?{strokeDasharray:`4 3`}:void 0,markerEnd:i.url}),e.label&&M.jsxs(M.Fragment,{children:[M.jsx(`rect`,{x:l-d/2,y:u-8,width:d,height:16,rx:7,className:`kdx-pill`}),M.jsx(`text`,{x:l,y:u+3.5,textAnchor:`middle`,fontSize:9,className:`kdx-chan`,children:e.label})]})]},`edge-${t}`)}),e.map(e=>{let t=g.get(e.id);return M.jsxs(`g`,{children:[M.jsx(`rect`,{x:t.x,y:t.y,width:t.w,height:t.h,rx:8,className:e.accent?`kdx-box kdx-box--io`:`kdx-box`}),M.jsx(`text`,{x:t.x+t.w/2,y:t.y+(e.sub?18:25),textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:e.label}),e.sub&&M.jsx(`text`,{x:t.x+t.w/2,y:t.y+32,textAnchor:`middle`,fontSize:9.5,className:e.accent?`kdx-sub kdx-mono kdx-sub--io`:`kdx-note kdx-mono`,children:e.sub})]},e.id)}),m&&M.jsxs(`g`,{transform:`translate(${ll}, ${p+14})`,children:[n?.accent&&M.jsxs(M.Fragment,{children:[M.jsx(`rect`,{x:0,y:2,width:22,height:14,rx:4,className:`kdx-box kdx-box--io`}),M.jsx(`text`,{x:30,y:13,fontSize:10,className:`kdx-note`,children:n.accent})]}),n?.dashed&&M.jsxs(`g`,{transform:`translate(${n?.accent?n.accent.length*5.6+56:0}, 0)`,children:[M.jsx(`line`,{x1:0,y1:9,x2:26,y2:9,className:`kdx-channel`,style:{strokeDasharray:`4 3`}}),M.jsx(`text`,{x:34,y:13,fontSize:10,className:`kdx-note`,children:n.dashed})]})]})]})})}),r&&M.jsx(`p`,{className:`kdx-caption`,children:r})]})}var M,ll,ul,dl,eu,tu,nu,ru;function iu(){return(iu=e((()=>{t(),u(),M=a(),ll=16,ul=42,dl=96,eu=7,tu=5.8,nu=5.6,ru=e=>Math.round(Math.max(e.label.length*eu,(e.sub??``).length*tu))+24})))()}function au({rungs:e,fallthrough:t,missLabel:n=`no`,hitLabel:r=`yes`,caption:i}){let a=d(),o=(e,t)=>Math.max(e.length*lu,(t??``).length*5.4)+28,s=Math.max(150,...e.map(e=>o(e.label,e.sub)),o(t.label,t.sub)),c=Math.max(130,...e.map(e=>o(e.outcome,e.outcomeSub))),l=F+s+cu,u=l+c+F,f=e=>su+e*78,p=f(e.length)+P+(i?6:12),m=F+s/2;return N.jsxs(`div`,{className:`kdx`,children:[N.jsx(`div`,{className:`kdx-scroll`,children:N.jsx(`div`,{className:`kdx-canvas`,style:{minWidth:Math.min(u,420),maxWidth:u},children:N.jsxs(`svg`,{viewBox:`0 0 ${u} ${p}`,xmlns:`http://www.w3.org/2000/svg`,role:`img`,"aria-label":`Tests in order: ${e.map(e=>`${e.label} gives ${e.outcome}`).join(`, then `)}, else ${t.label}`,children:[a.defs,e.map((e,t)=>{let i=f(t),o=i+P/2,u=f(t+1);return N.jsxs(`g`,{children:[N.jsx(ou,{x:F,y:i,w:s,label:e.label,sub:e.sub,role:e.role}),N.jsx(`line`,{x1:F+s,y1:o,x2:l-2,y2:o,className:`kdx-channel`,markerEnd:a.url}),N.jsx(`text`,{x:F+s+cu/2,y:o-5,textAnchor:`middle`,fontSize:9,className:`kdx-note`,children:r}),N.jsx(ou,{x:l,y:i,w:c,label:e.outcome,sub:e.outcomeSub,role:`translate`}),N.jsx(`line`,{x1:m,y1:i+P,x2:m,y2:u-2,className:`kdx-channel`,markerEnd:a.url}),N.jsx(`text`,{x:m+8,y:(i+P+u)/2+3,fontSize:9,className:`kdx-note`,children:n})]},`${e.label}-${t}`)}),N.jsx(ou,{x:F,y:f(e.length),w:s,label:t.label,sub:t.sub,role:`io`})]})})}),i&&N.jsx(`p`,{className:`kdx-caption`,children:i})]})}function ou({x:e,y:t,w:n,label:r,sub:i,role:a}){let o=e+n/2;return N.jsxs(`g`,{children:[N.jsx(`rect`,{x:e,y:t,width:n,height:P,rx:9,className:`kdx-box${uu(a)}`}),N.jsx(`text`,{x:o,y:i?t+19:t+26,textAnchor:`middle`,fontSize:12,className:`kdx-label`,children:r}),i&&N.jsx(`text`,{x:o,y:t+33,textAnchor:`middle`,fontSize:9,className:`kdx-sub`,children:i})]})}var N,P,su,F,cu,lu,uu;function du(){return(du=e((()=>{t(),u(),N=a(),P=44,su=10,F=12,cu=70,lu=6.6,uu=e=>e&&e!==`tool`?` kdx-box--${e}`:``})))()}var I,ed,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,td,nd,rd,Q,$,id;function ad(){return(ad=e((()=>{i(),tt(),ne(),l(),sn(),h(),ar(),oi(),f(),ra(),oo(),es(),m(),oc(),ol(),iu(),du(),s(),I=a(),ed={title:`Diagrams/Components`,decorators:[o],parameters:{layout:`fullscreen`}},L={name:`ArchitectureDiagram (hero)`,render:()=>I.jsx(ae,{animated:!0})},R={name:`PipelineDiagram (linear)`,render:()=>I.jsx(p,{stages:[{label:`RawDocument`},{label:`Reader`,sub:`DataFormat`,role:`io`},{label:`segmentation`,role:`annotate`},{label:`translate`,role:`translate`},{label:`qa`,role:`qa`},{label:`Writer`,sub:`DataFormat`,role:`io`}]})},z={name:`PipelineDiagram (fan-out lanes)`,render:()=>I.jsx(p,{caption:r(`1VERBHQ5Ml7`,`A stage can fan out into parallel lanes (workers / branches).`),stages:[{label:`Reader`,sub:`DataFormat`,role:`io`},{lanes:[{label:`translate`,sub:`fr`},{label:`translate`,sub:`de`},{label:`translate`,sub:`ja`}],parallelLabel:`fan-out · N goroutines`},{label:`Writer`,sub:`DataFormat`,role:`io`}]})},B={name:`StreamDiagram (Part sequence)`,render:()=>I.jsx(ee,{title:r(`9iJlDXtj9TU`,`Read(ctx)`),items:[{kind:`PartLayerStart`,detail:`format = "json"`,role:`layer`},{kind:`PartBlock`,detail:`"title"`,depth:1,role:`block`},{kind:`PartLayerStart`,detail:`embedded "html"`,depth:1,role:`layer`,note:`child layer`},{kind:`PartBlock`,detail:`"<b>Hello</b>"`,depth:2,role:`block`},{kind:`PartLayerEnd`,depth:1,role:`end`},{kind:`PartLayerEnd`,role:`end`}]})},V={name:`RoundTripDiagram (extract / merge)`,render:()=>I.jsx(it,{forward:[{label:`authored source`,role:`io`},{label:`extract`},{label:`XLIFF / PO`},{label:`translator`}],back:[{label:`kapi merge`,role:`io`},{label:`translated XLIFF / PO`},{label:`returned`}],hub:{label:`project content memory`,sub:`pre-fill · absorb`},forwardLabel:`pre-fill`,backLabel:`absorb`})},H={name:`PhaseFlow (vertical, looping node)`,render:()=>I.jsx(c,{nodes:[{label:`Your source code`},{label:`i18n/`,sub:`KBF archive`,edge:`neokapi-i18n extract`,role:`io`,loop:[`kapi translate / pseudo / qa`,`accumulate locales in place`]},{label:`public/translations/{locale}.json`,edge:`neokapi-i18n compile`,role:`translate`}]})},U={name:`LanesDiagram (thread handoff)`,render:()=>I.jsx(cn,{handoff:`eventQueue`,lanes:[{title:`Reader Thread`,sub:`filterPool, bounded`,role:`io`,steps:[`read source bytes`,`run the Okapi filter`,`emit events`]},{title:`Writer Thread`,sub:`writerPool, unbounded`,role:`translate`,steps:[`receive events`,`re-assemble the skeleton`,`write target bytes`]}]})},W={name:`SwimlaneDiagram (message passing)`,render:()=>I.jsx(or,{actors:[{label:`Developer`,sub:`kapi CLI`,role:`io`},{label:`Bowrain Server`,role:`translate`},{label:`Translator`,role:`qa`}],messages:[{from:0,to:1,label:`kapi push`},{from:1,to:1,label:`translate / checks`},{from:1,to:2,label:`assign`},{from:2,to:1,label:`review, approve`},{from:0,to:1,label:`kapi pull`}]})},G={name:`RedactionDiagram (marker black-out + category chips)`,render:()=>I.jsx(g,{original:`Email Sarah Chen the Project Halcyon launch date.`,redact:[{text:`Sarah Chen`,label:`Person`},`Project Halcyon`],translated:`Envoyez à Sarah Chen la date de lancement de Project Halcyon.`,caption:r(`hQt3UOCDdzR`,`A span is either blacked out with a marker (sensitive) or shown as a labeled category chip.`)})},K={name:`AxisLadderDiagram (ascending rungs)`,render:()=>I.jsx(si,{rungs:[{grade:`G0`,name:`opaque`,gloss:`bytes only`},{grade:`G1`,name:`metadata`,gloss:`title, author, page count`},{grade:`G2`,name:`linear text`,gloss:`reading-order characters`},{grade:`G3`,name:`roles`,gloss:`headings, tables, reading order`},{grade:`G4`,name:`geometry`,gloss:`page coords, bounding boxes`}],caption:r(`a2Sa4BDjHMw`,`Structure & Geometry — how much document structure we recover, rung by rung.`)})},q={name:`AxisLadderDiagram (convergence — target lifecycle)`,render:()=>I.jsx(si,{rungs:[{grade:`1`,name:`draft`,gloss:`machine placeholder or fuzzy leverage`},{grade:`2`,name:`translated`,gloss:`a real translation exists`},{grade:`3`,name:`established`,gloss:`a person approved this exact pair`}],caption:r(`gyqNVLDCeRL`,`Target lifecycle — how far a translation has progressed.`)})},J={name:`AxisLadderDiagram (convergence — source readiness)`,render:()=>I.jsx(si,{rungs:[{grade:`1`,name:`written`,gloss:`source content exists`},{grade:`2`,name:`established`,gloss:`a person approved the source`}],caption:r(`fjBVLSiFdpK`,`Source authoring readiness — the source-side counterpart.`)})},Y={name:`PlaceGraphDiagram (containment)`,render:()=>I.jsx(te,{chain:[{id:`world`,name:`World`,type:`world`},{id:`europe`,name:`Europe`,type:`region`},{id:`western-europe`,name:`Western Europe`,type:`region`},{id:`fr`,name:`France`,type:`country`},{id:`fr-ara`,name:`Auvergne-Rhône-Alpes`,type:`subdivision`},{id:`fr-69m`,name:`Métropole de Lyon`,type:`subdivision`},{id:`lyon`,name:`Lyon`,type:`locality`,declared:!0}],siblings:{"fr-69m":[{id:`fr-69`,name:`Rhône`,type:`subdivision`}]},madeOf:[{id:`greater-lyon`,name:`Greater Lyon`,type:`metro`,of:[`fr-69m`,`fr-69`],declared:!0}],caption:r(`j22Z76sTQg6`,`A place sits within one or more places, or is made of places.`)})},X={name:`AxisFamiliesDiagram (axes grouped by family)`,render:()=>I.jsx(ia,{families:[{name:`Comprehension`,tagline:`how deeply we read it`,axes:[{label:`Engine`,range:`L0–L4`},{label:`Vocabulary`,range:`V0–V3`},{label:`Structure & Geometry`,range:`G0–G4`},{label:`Prose`,range:`P0–P4`}]},{name:`Assurance`,tagline:`how we prove it`,axes:[{label:`Corpus`,range:`C0–C3`},{label:`Security`,range:`S0–S4`}]},{name:`Enablement`,tagline:`how we work with it`,axes:[{label:`Knowledge`,range:`K0–K3`},{label:`Editor`,range:`E0–E4`}]}],caption:r(`gREpfOmtO57`,`The maturity axes group by the question they answer.`)})},Z={name:`CycleDiagram (closed runbook loop)`,render:()=>I.jsx(so,{steps:[{label:`Reconcile`,sub:`ledger vs reality`},{label:`Compute due`,sub:`signals + watermarks`},{label:`Rank & budget`},{label:`Execute`,sub:`with evidence`},{label:`Record`,sub:`ledger commit`},{label:`Reflect`,sub:`learnings`}],caption:r(`a06Judc4Yd9`,`The format-ops runbook is a self-feeding loop; each run records what it consumed.`)})},td={name:`TypeDiagram (record types and their links)`,render:()=>I.jsx(ts,{caption:r(`hrHoW3OH9CJ`,`A type card lists its fields; an edge carries what the link between two types means.`),boxes:[{name:`Layer`,col:0,role:`io`,self:`nests — embedded content`,fields:[{name:`Format`,type:`string`},{name:`ParentID`,type:`string`}]},{name:`Block`,col:1,role:`translate`,fields:[{name:`Translatable`,type:`bool`},{name:`Editions`,type:`map[EditionKey]*Edition`},{name:`Native`,type:`[]EditionKey`},{name:`Overlays`,type:`[]Overlay`}]},{name:`Run`,col:2,fields:[{name:`Text`,type:`*TextRun`},{name:`Ph`,type:`*PlaceholderRun`}]},{name:`Edition`,col:2,role:`translate`,fields:[{name:`Runs`,type:`[]Run`},{name:`Status`,type:`Status`},{name:`Derived`,type:`*Derivation`}]},{name:`Overlay`,col:2,role:`annotate`,fields:[{name:`Type`,type:`OverlayType`},{name:`Spans`,type:`[]Span`}]}],edges:[{from:0,to:1,label:`contains`},{from:1,to:2,label:`each edition's flat run sequence`},{from:1,to:3,label:`one per edition key`},{from:1,to:4,label:`stand-off, on one edition`}]})},nd={name:`GatedLoopDiagram (source-first ship-gates)`,render:()=>I.jsx(sc,{nodes:[{kind:`phase`,role:`source`,label:`settle source`,steps:[`term-check + protect`,`voice-check`,`source checks`]},{kind:`gate`,label:`source hold`,sub:`translate_after`,hold:`hold — settle your source first`},{kind:`phase`,role:`translate`,label:`translate approved source`,steps:[`recycle (content memory-first)`,`AI remainder`,`target checks`]},{kind:`gate`,label:`target ship-gate`,sub:`ship_gate`,hold:`wait for review`},{kind:`done`,label:`converged`}],caption:r(`al38Eh7oQ3I`,`Get the source right, gate it, then translate the approved source per locale — a gate that is not met holds the work for a person rather than shipping.`)})},rd={name:`GatedLoopDiagram (source-only — monolingual)`,render:()=>I.jsx(sc,{nodes:[{kind:`phase`,role:`source`,label:`settle source`,steps:[`term-check + protect`,`voice-check`,`source checks`]},{kind:`gate`,label:`source hold`,sub:`translate_after`,hold:`hold — settle your source first`},{kind:`done`,label:`on brand`}],caption:r(`leNnYD3Q3sp`,`A monolingual project stops after the first half: settle the source until it reaches translate_after.`)})},Q={name:`RelationGraphDiagram (typed relations)`,render:()=>I.jsx(cl,{nodes:[{id:`decision`,label:`decision`,sub:`decision ledger`,col:0,row:0,accent:!0},{id:`term`,label:`term`,sub:`terms store`,col:0,row:1.5,accent:!0},{id:`block`,label:`block`,sub:`block cache`,col:1,row:.75,accent:!0},{id:`collection`,label:`collection`,sub:`recipe`,col:2,row:0,accent:!0},{id:`point`,label:`point`,sub:`recipe`,col:2,row:1.5}],edges:[{from:`decision`,to:`block`,label:`approves`},{from:`term`,to:`block`,label:`used in`},{from:`block`,to:`collection`,label:`in`},{from:`block`,to:`point`,label:`sits at`,dashed:!0},{from:`collection`,to:`point`,label:`sits at`}],legend:{accent:`in the graph copy`,dashed:`not in the graph copy`},caption:r(`e8V8lhRi6Bb`,`Things, the stores that hold them, and the relations between them.`)})},$={name:`ReuseLadderDiagram (cascade of tests)`,render:()=>I.jsx(au,{rungs:[{label:`exact match`,sub:`plain, structural or general key`,outcome:`fill the target`},{label:`cosmetic edit`,sub:`same words`,outcome:`fill the target`},{label:`prior version`,sub:`governance unchanged`,outcome:`reference to the AI`}],fallthrough:{label:`fresh draft`},caption:r(`gLCYrzCWrXw`,`Automatic reuse: each block takes the first rung it passes.`)})},id=[`Architecture`,`Pipeline`,`PipelineFanOut`,`Stream`,`RoundTrip`,`Phases`,`Lanes`,`Swimlane`,`Redaction`,`AxisLadder`,`ConvergenceTargetLadder`,`ConvergenceSourceLadder`,`PlaceGraph`,`AxisFamilies`,`Cycle`,`Types`,`GatedLoop`,`GatedLoopMonolingual`,`RelationGraph`,`ReuseLadder`],L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: "ArchitectureDiagram (hero)",
  render: () => <ArchitectureDiagram animated />,
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: "PipelineDiagram (linear)",
  render: () => (
    <PipelineDiagram
      stages={[
        { label: "RawDocument" },
        { label: "Reader", sub: "DataFormat", role: "io" },
        { label: "segmentation", role: "annotate" },
        { label: "translate", role: "translate" },
        { label: "qa", role: "qa" },
        { label: "Writer", sub: "DataFormat", role: "io" },
      ]}
    />
  ),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "PipelineDiagram (fan-out lanes)",
  render: () => (
    <PipelineDiagram
      caption="A stage can fan out into parallel lanes (workers / branches)."
      stages={[
        { label: "Reader", sub: "DataFormat", role: "io" },
        {
          lanes: [
            { label: "translate", sub: "fr" },
            { label: "translate", sub: "de" },
            { label: "translate", sub: "ja" },
          ],
          parallelLabel: "fan-out · N goroutines",
        },
        { label: "Writer", sub: "DataFormat", role: "io" },
      ]}
    />
  ),
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: "StreamDiagram (Part sequence)",
  render: () => (
    <StreamDiagram
      title="Read(ctx)"
      items={[
        { kind: "PartLayerStart", detail: 'format = "json"', role: "layer" },
        { kind: "PartBlock", detail: '"title"', depth: 1, role: "block" },
        {
          kind: "PartLayerStart",
          detail: 'embedded "html"',
          depth: 1,
          role: "layer",
          note: "child layer",
        },
        {
          kind: "PartBlock",
          detail: '"<b>Hello</b>"',
          depth: 2,
          role: "block",
        },
        { kind: "PartLayerEnd", depth: 1, role: "end" },
        { kind: "PartLayerEnd", role: "end" },
      ]}
    />
  ),
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: "RoundTripDiagram (extract / merge)",
  render: () => (
    <RoundTripDiagram
      forward={[
        { label: "authored source", role: "io" },
        { label: "extract" },
        { label: "XLIFF / PO" },
        { label: "translator" },
      ]}
      back={[
        { label: "kapi merge", role: "io" },
        { label: "translated XLIFF / PO" },
        { label: "returned" },
      ]}
      hub={{ label: "project content memory", sub: "pre-fill · absorb" }}
      forwardLabel="pre-fill"
      backLabel="absorb"
    />
  ),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: "PhaseFlow (vertical, looping node)",
  render: () => (
    <PhaseFlow
      nodes={[
        { label: "Your source code" },
        {
          label: "i18n/",
          sub: "KBF archive",
          edge: "neokapi-i18n extract",
          role: "io",
          loop: ["kapi translate / pseudo / qa", "accumulate locales in place"],
        },
        {
          label: "public/translations/{locale}.json",
          edge: "neokapi-i18n compile",
          role: "translate",
        },
      ]}
    />
  ),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: "LanesDiagram (thread handoff)",
  render: () => (
    <LanesDiagram
      handoff="eventQueue"
      lanes={[
        {
          title: "Reader Thread",
          sub: "filterPool, bounded",
          role: "io",
          steps: ["read source bytes", "run the Okapi filter", "emit events"],
        },
        {
          title: "Writer Thread",
          sub: "writerPool, unbounded",
          role: "translate",
          steps: ["receive events", "re-assemble the skeleton", "write target bytes"],
        },
      ]}
    />
  ),
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: "SwimlaneDiagram (message passing)",
  render: () => (
    <SwimlaneDiagram
      actors={[
        { label: "Developer", sub: "kapi CLI", role: "io" },
        { label: "Bowrain Server", role: "translate" },
        { label: "Translator", role: "qa" },
      ]}
      messages={[
        { from: 0, to: 1, label: "kapi push" },
        { from: 1, to: 1, label: "translate / checks" },
        { from: 1, to: 2, label: "assign" },
        { from: 2, to: 1, label: "review, approve" },
        { from: 0, to: 1, label: "kapi pull" },
      ]}
    />
  ),
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: "RedactionDiagram (marker black-out + category chips)",
  render: () => (
    <RedactionDiagram
      original="Email Sarah Chen the Project Halcyon launch date."
      redact={[{ text: "Sarah Chen", label: "Person" }, "Project Halcyon"]}
      translated="Envoyez à Sarah Chen la date de lancement de Project Halcyon."
      caption="A span is either blacked out with a marker (sensitive) or shown as a labeled category chip."
    />
  ),
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: "AxisLadderDiagram (ascending rungs)",
  render: () => (
    <AxisLadderDiagram
      rungs={[
        { grade: "G0", name: "opaque", gloss: "bytes only" },
        { grade: "G1", name: "metadata", gloss: "title, author, page count" },
        { grade: "G2", name: "linear text", gloss: "reading-order characters" },
        {
          grade: "G3",
          name: "roles",
          gloss: "headings, tables, reading order",
        },
        { grade: "G4", name: "geometry", gloss: "page coords, bounding boxes" },
      ]}
      caption="Structure & Geometry — how much document structure we recover, rung by rung."
    />
  ),
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: "AxisLadderDiagram (convergence — target lifecycle)",
  render: () => (
    <AxisLadderDiagram
      rungs={[
        {
          grade: "1",
          name: "draft",
          gloss: "machine placeholder or fuzzy leverage",
        },
        { grade: "2", name: "translated", gloss: "a real translation exists" },
        {
          grade: "3",
          name: "established",
          gloss: "a person approved this exact pair",
        },
      ]}
      caption="Target lifecycle — how far a translation has progressed."
    />
  ),
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: "AxisLadderDiagram (convergence — source readiness)",
  render: () => (
    <AxisLadderDiagram
      rungs={[
        { grade: "1", name: "written", gloss: "source content exists" },
        {
          grade: "2",
          name: "established",
          gloss: "a person approved the source",
        },
      ]}
      caption="Source authoring readiness — the source-side counterpart."
    />
  ),
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: "PlaceGraphDiagram (containment)",
  render: () => (
    <PlaceGraphDiagram
      chain={[
        { id: "world", name: "World", type: "world" },
        { id: "europe", name: "Europe", type: "region" },
        { id: "western-europe", name: "Western Europe", type: "region" },
        { id: "fr", name: "France", type: "country" },
        { id: "fr-ara", name: "Auvergne-Rhône-Alpes", type: "subdivision" },
        { id: "fr-69m", name: "Métropole de Lyon", type: "subdivision" },
        { id: "lyon", name: "Lyon", type: "locality", declared: true },
      ]}
      siblings={{ "fr-69m": [{ id: "fr-69", name: "Rhône", type: "subdivision" }] }}
      madeOf={[
        {
          id: "greater-lyon",
          name: "Greater Lyon",
          type: "metro",
          of: ["fr-69m", "fr-69"],
          declared: true,
        },
      ]}
      caption="A place sits within one or more places, or is made of places."
    />
  ),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: "AxisFamiliesDiagram (axes grouped by family)",
  render: () => (
    <AxisFamiliesDiagram
      families={[
        {
          name: "Comprehension",
          tagline: "how deeply we read it",
          axes: [
            { label: "Engine", range: "L0–L4" },
            { label: "Vocabulary", range: "V0–V3" },
            { label: "Structure & Geometry", range: "G0–G4" },
            { label: "Prose", range: "P0–P4" },
          ],
        },
        {
          name: "Assurance",
          tagline: "how we prove it",
          axes: [
            { label: "Corpus", range: "C0–C3" },
            { label: "Security", range: "S0–S4" },
          ],
        },
        {
          name: "Enablement",
          tagline: "how we work with it",
          axes: [
            { label: "Knowledge", range: "K0–K3" },
            { label: "Editor", range: "E0–E4" },
          ],
        },
      ]}
      caption="The maturity axes group by the question they answer."
    />
  ),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: "CycleDiagram (closed runbook loop)",
  render: () => (
    <CycleDiagram
      steps={[
        { label: "Reconcile", sub: "ledger vs reality" },
        { label: "Compute due", sub: "signals + watermarks" },
        { label: "Rank & budget" },
        { label: "Execute", sub: "with evidence" },
        { label: "Record", sub: "ledger commit" },
        { label: "Reflect", sub: "learnings" },
      ]}
      caption="The format-ops runbook is a self-feeding loop; each run records what it consumed."
    />
  ),
}`,...Z.parameters?.docs?.source}}},td.parameters={...td.parameters,docs:{...td.parameters?.docs,source:{originalSource:`{
  name: "TypeDiagram (record types and their links)",
  render: () => (
    <TypeDiagram
      caption="A type card lists its fields; an edge carries what the link between two types means."
      boxes={[
        {
          name: "Layer",
          col: 0,
          role: "io",
          self: "nests — embedded content",
          fields: [
            { name: "Format", type: "string" },
            { name: "ParentID", type: "string" },
          ],
        },
        {
          name: "Block",
          col: 1,
          role: "translate",
          fields: [
            { name: "Translatable", type: "bool" },
            { name: "Editions", type: "map[EditionKey]*Edition" },
            { name: "Native", type: "[]EditionKey" },
            { name: "Overlays", type: "[]Overlay" },
          ],
        },
        {
          name: "Run",
          col: 2,
          fields: [
            { name: "Text", type: "*TextRun" },
            { name: "Ph", type: "*PlaceholderRun" },
          ],
        },
        {
          name: "Edition",
          col: 2,
          role: "translate",
          fields: [
            { name: "Runs", type: "[]Run" },
            { name: "Status", type: "Status" },
            { name: "Derived", type: "*Derivation" },
          ],
        },
        {
          name: "Overlay",
          col: 2,
          role: "annotate",
          fields: [
            { name: "Type", type: "OverlayType" },
            { name: "Spans", type: "[]Span" },
          ],
        },
      ]}
      edges={[
        { from: 0, to: 1, label: "contains" },
        { from: 1, to: 2, label: "each edition's flat run sequence" },
        { from: 1, to: 3, label: "one per edition key" },
        { from: 1, to: 4, label: "stand-off, on one edition" },
      ]}
    />
  ),
}`,...td.parameters?.docs?.source}}},nd.parameters={...nd.parameters,docs:{...nd.parameters?.docs,source:{originalSource:`{
  name: "GatedLoopDiagram (source-first ship-gates)",
  render: () => (
    <GatedLoopDiagram
      nodes={[
        {
          kind: "phase",
          role: "source",
          label: "settle source",
          steps: ["term-check + protect", "voice-check", "source checks"],
        },
        {
          kind: "gate",
          label: "source hold",
          sub: "translate_after",
          hold: "hold — settle your source first",
        },
        {
          kind: "phase",
          role: "translate",
          label: "translate approved source",
          steps: ["recycle (content memory-first)", "AI remainder", "target checks"],
        },
        {
          kind: "gate",
          label: "target ship-gate",
          sub: "ship_gate",
          hold: "wait for review",
        },
        { kind: "done", label: "converged" },
      ]}
      caption="Get the source right, gate it, then translate the approved source per locale — a gate that is not met holds the work for a person rather than shipping."
    />
  ),
}`,...nd.parameters?.docs?.source}}},rd.parameters={...rd.parameters,docs:{...rd.parameters?.docs,source:{originalSource:`{
  name: "GatedLoopDiagram (source-only — monolingual)",
  render: () => (
    <GatedLoopDiagram
      nodes={[
        {
          kind: "phase",
          role: "source",
          label: "settle source",
          steps: ["term-check + protect", "voice-check", "source checks"],
        },
        {
          kind: "gate",
          label: "source hold",
          sub: "translate_after",
          hold: "hold — settle your source first",
        },
        { kind: "done", label: "on brand" },
      ]}
      caption="A monolingual project stops after the first half: settle the source until it reaches translate_after."
    />
  ),
}`,...rd.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  name: "RelationGraphDiagram (typed relations)",
  render: () => (
    <RelationGraphDiagram
      nodes={[
        { id: "decision", label: "decision", sub: "decision ledger", col: 0, row: 0, accent: true },
        { id: "term", label: "term", sub: "terms store", col: 0, row: 1.5, accent: true },
        { id: "block", label: "block", sub: "block cache", col: 1, row: 0.75, accent: true },
        { id: "collection", label: "collection", sub: "recipe", col: 2, row: 0, accent: true },
        { id: "point", label: "point", sub: "recipe", col: 2, row: 1.5 },
      ]}
      edges={[
        { from: "decision", to: "block", label: "approves" },
        { from: "term", to: "block", label: "used in" },
        { from: "block", to: "collection", label: "in" },
        { from: "block", to: "point", label: "sits at", dashed: true },
        { from: "collection", to: "point", label: "sits at" },
      ]}
      legend={{ accent: "in the graph copy", dashed: "not in the graph copy" }}
      caption="Things, the stores that hold them, and the relations between them."
    />
  ),
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  name: "ReuseLadderDiagram (cascade of tests)",
  render: () => (
    <ReuseLadderDiagram
      rungs={[
        {
          label: "exact match",
          sub: "plain, structural or general key",
          outcome: "fill the target",
        },
        { label: "cosmetic edit", sub: "same words", outcome: "fill the target" },
        { label: "prior version", sub: "governance unchanged", outcome: "reference to the AI" },
      ]}
      fallthrough={{ label: "fresh draft" }}
      caption="Automatic reuse: each block takes the first rung it passes."
    />
  ),
}`,...$.parameters?.docs?.source}}}})))()}ad();export{L as Architecture,X as AxisFamilies,K as AxisLadder,J as ConvergenceSourceLadder,q as ConvergenceTargetLadder,Z as Cycle,nd as GatedLoop,rd as GatedLoopMonolingual,U as Lanes,H as Phases,R as Pipeline,z as PipelineFanOut,Y as PlaceGraph,G as Redaction,Q as RelationGraph,$ as ReuseLadder,V as RoundTrip,B as Stream,W as Swimlane,td as Types,id as __namedExportsOrder,ed as default};