import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./jsx-runtime-tLXMZmm6.js";import{et as n,it as r,nt as i,qr as a,t as o,tt as s}from"./src-D2Ie7u7M.js";import{a as c,i as l,o as u,r as d}from"./CartesianChart-D1bXc4K2.js";import{i as f,n as p,r as m,t as h}from"./BarChart-BLn8wksk.js";var g,_,v,y,b,x,S;function C(){return(C=e((()=>{o(),f(),p(),u(),l(),g=t(),_={title:`Foundations/Chart`,component:n,tags:[`autodocs`],decorators:[e=>g.jsx(`div`,{style:{maxWidth:500,padding:16},children:g.jsx(e,{})})]},v=[{month:`Jan`,translated:186,established:80},{month:`Feb`,translated:305,established:200},{month:`Mar`,translated:237,established:120},{month:`Apr`,translated:73,established:190},{month:`May`,translated:209,established:130}],y={translated:{label:`Translated`,color:`var(--chart-1)`},established:{label:`Approved`,color:`var(--chart-2)`}},b={render:()=>g.jsx(n,{config:y,children:g.jsxs(h,{data:v,children:[g.jsx(c,{dataKey:`month`}),g.jsx(d,{}),g.jsx(m,{dataKey:`translated`,fill:`var(--color-translated)`,radius:4}),g.jsx(m,{dataKey:`established`,fill:`var(--color-established)`,radius:4})]})})},x={render:()=>g.jsx(n,{config:y,children:g.jsxs(h,{data:v,children:[g.jsx(c,{dataKey:`month`}),g.jsx(d,{}),g.jsx(r,{content:g.jsx(i,{})}),g.jsx(a,{content:g.jsx(s,{})}),g.jsx(m,{dataKey:`translated`,fill:`var(--color-translated)`,radius:4}),g.jsx(m,{dataKey:`established`,fill:`var(--color-established)`,radius:4})]})})},S=[`Default`,`WithTooltipAndLegend`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ChartContainer config={config}>
      <BarChart data={data}>
        <XAxis dataKey="month" />
        <YAxis />
        <Bar dataKey="translated" fill="var(--color-translated)" radius={4} />
        <Bar dataKey="established" fill="var(--color-established)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ChartContainer config={config}>
      <BarChart data={data}>
        <XAxis dataKey="month" />
        <YAxis />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="translated" fill="var(--color-translated)" radius={4} />
        <Bar dataKey="established" fill="var(--color-established)" radius={4} />
      </BarChart>
    </ChartContainer>
  ),
}`,...x.parameters?.docs?.source}}}})))()}C();export{b as Default,x as WithTooltipAndLegend,S as __namedExportsOrder,_ as default};