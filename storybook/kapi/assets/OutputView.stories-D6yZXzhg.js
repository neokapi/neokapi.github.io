import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Jo as t,Kd as n,au as r,md as i,ru as a,s as o}from"./iframe-UgzfbQMv.js";import{n as s,o as c,r as l,t as u}from"./mockData-CuUB6D7O.js";import{n as d,t as f}from"./OutputView-BmEeflZ2.js";function p(e){e.kind===`block`&&(delete e.targets,delete e.targetMeta,delete e.overlays,delete e.annotations),e.children?.forEach(p)}function m(){let[e,n]=h.useState(0),r=e===0?c:y,i=e===0?v:l,o=h.useMemo(()=>s(r,i),[r,i]);return g.jsxs(`div`,{className:`flex max-w-3xl flex-col gap-3`,children:[g.jsx(t,{className:`self-start`,onClick:()=>n(e=>(e+1)%2),children:a(`aYT0pifAnRV`,`Simulate re-run (translate)`)}),g.jsx(f,{runtime:o,path:`/project/messages.json`,version:e})]})}var h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{r(),h=n(),o(),d(),u(),g=i(),_={title:`Lab/Output View`,parameters:{layout:`padded`}},v=(()=>{let e=function(e){return JSON.parse(JSON.stringify(e))}(l);return e.root.forEach(p),e})(),y=`{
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