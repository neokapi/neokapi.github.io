import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{Zo as t,_u as n,hu as r,s as i}from"./iframe-IqKtXUds.js";import{t as a}from"./react-DhWBMtWe.js";import{t as o}from"./jsx-runtime-IuMkZvhw.js";import{n as s,o as c,r as l,t as u}from"./mockData--PaLlx7l.js";import{n as d,t as f}from"./OutputView-DGxOhekC.js";function p(e){return JSON.parse(JSON.stringify(e))}function m(e){e.kind===`block`&&(delete e.targets,delete e.targetMeta,delete e.overlays,delete e.annotations),e.children?.forEach(m)}function h(){let[e,n]=(0,g.useState)(0),i=e===0?c:b,a=e===0?y:l,o=(0,g.useMemo)(()=>s(i,a),[i,a]);return(0,_.jsxs)(`div`,{className:`flex max-w-3xl flex-col gap-3`,children:[(0,_.jsx)(t,{className:`self-start`,onClick:()=>n(e=>(e+1)%2),children:r(`aYT0pifAnRV`,`Simulate re-run (translate)`)}),(0,_.jsx)(f,{runtime:o,path:`/project/messages.json`,version:e})]})}var g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{n(),g=a(),i(),d(),u(),_=o(),v={title:`Lab/Output View`,parameters:{layout:`padded`}},y=(()=>{let e=p(l);return e.root.forEach(m),e})(),b=`{
  "greeting": "Bonjour, {name} !",
  "cart": {
    "empty": "Votre panier est vide",
    "checkout": "Passer à la caisse"
  },
  "farewell": "À demain"
}
`,x={name:`Blocks / Structure / Native`,render:()=>{let e=s(c,l);return(0,_.jsx)(`div`,{className:`max-w-3xl`,children:(0,_.jsx)(f,{runtime:e,path:`/project/messages.json`})})}},S={name:`Write pulse on re-run`,render:()=>(0,_.jsx)(h,{})},C=[`ThreeViews`,`ChangeAnimation`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: "Blocks / Structure / Native",
  render: () => {
    const runtime = makeMockRuntime(sampleJson, mockTree);
    return <div className="max-w-3xl">
        <OutputView runtime={runtime} path="/project/messages.json" />
      </div>;
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: "Write pulse on re-run",
  render: () => <OutputDemo />
}`,...S.parameters?.docs?.source}}}})))()}w();export{S as ChangeAnimation,x as ThreeViews,C as __namedExportsOrder,v as default};