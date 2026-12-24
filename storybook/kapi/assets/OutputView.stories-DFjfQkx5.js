import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Sd as t,ef as n,lu as r,s as i,su as a,ts as o}from"./iframe-CovmDI7c.js";import{n as s,o as c,r as l,t as u}from"./mockData-CuUB6D7O.js";import{n as d,t as f}from"./OutputView-BDWBGzTi.js";function p(e){e.kind===`block`&&(delete e.targets,delete e.targetMeta,delete e.overlays,delete e.annotations),e.children?.forEach(p)}function m(){let[e,t]=h.useState(0),n=e===0?c:y,r=e===0?v:l,i=h.useMemo(()=>s(n,r),[n,r]);return g.jsxs(`div`,{className:`flex max-w-3xl flex-col gap-3`,children:[g.jsx(o,{className:`self-start`,onClick:()=>t(e=>(e+1)%2),children:a(`aYT0pifAnRV`,`Simulate re-run (translate)`)}),g.jsx(f,{runtime:i,path:`/project/messages.json`,version:e})]})}var h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{r(),h=n(),i(),d(),u(),g=t(),_={title:`Lab/Output View`,parameters:{layout:`padded`}},v=(()=>{let e=function(e){return JSON.parse(JSON.stringify(e))}(l);return e.root.forEach(p),e})(),y=`{
  "greeting": "Bonjour, {name} !",
  "cart": {
    "empty": "Votre panier est vide",
    "checkout": "Passer à la caisse"
  },
  "farewell": "À demain"
}
`,b={name:`Blocks / Structure / Native`,render:()=>{let e=s(c,l);return g.jsx(`div`,{className:`max-w-3xl`,children:g.jsx(f,{runtime:e,path:`/project/messages.json`})})}},x={name:`Write pulse on re-run`,render:()=>g.jsx(m,{})},S=[`ThreeViews`,`ChangeAnimation`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: "Blocks / Structure / Native",
  render: () => {
    const runtime = makeMockRuntime(sampleJson, mockTree);
    return (
      <div className="max-w-3xl">
        <OutputView runtime={runtime} path="/project/messages.json" />
      </div>
    );
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Write pulse on re-run",
  render: () => <OutputDemo />,
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as ChangeAnimation,b as ThreeViews,S as __namedExportsOrder,_ as default};