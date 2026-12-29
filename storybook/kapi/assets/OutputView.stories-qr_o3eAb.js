import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Iu as t,Ru as n,Tf as r,gs as i,qd as a,s as o}from"./iframe-BwjFF3sS.js";import{n as s,o as c,r as l,t as u}from"./mockData-CuUB6D7O.js";import{n as d,t as f}from"./OutputView-D569zzYR.js";function p(e){e.kind===`block`&&(delete e.targets,delete e.targetMeta,delete e.overlays,delete e.annotations),e.children?.forEach(p)}function m(){let[e,n]=h.useState(0),r=e===0?c:y,a=e===0?v:l,o=h.useMemo(()=>s(r,a),[r,a]);return g.jsxs(`div`,{className:`flex max-w-3xl flex-col gap-3`,children:[g.jsx(i,{className:`self-start`,onClick:()=>n(e=>(e+1)%2),children:t(`aYT0pifAnRV`,`Simulate re-run (translate)`)}),g.jsx(f,{runtime:o,path:`/project/messages.json`,version:e})]})}var h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),h=r(),o(),d(),u(),g=a(),_={title:`Lab/Output View`,parameters:{layout:`padded`}},v=(()=>{let e=function(e){return JSON.parse(JSON.stringify(e))}(l);return e.root.forEach(p),e})(),y=`{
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