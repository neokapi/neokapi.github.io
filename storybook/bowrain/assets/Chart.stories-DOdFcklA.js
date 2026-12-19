import{n as e}from"./rolldown-runtime-ltQkTZr0.js";import{t}from"./jsx-runtime-mpJRzLmx.js";import{Qr as n,at as r,ct as i,it as a,ot as o,t as s}from"./src-Dv-wdcGQ.js";import{a as c,i as l,o as u,r as d}from"./CartesianChart-B4Tc_2wO.js";import{i as f,n as p,r as m,t as h}from"./BarChart-Doy2NOhN.js";var g,_,v,y,b,x,S;function C(){return(C=e((()=>{s(),f(),p(),u(),l(),g=t(),_={title:`Foundations/Chart`,component:a,tags:[`autodocs`],decorators:[e=>(0,g.jsx)(`div`,{style:{maxWidth:500,padding:16},children:(0,g.jsx)(e,{})})]},v=[{month:`Jan`,translated:186,established:80},{month:`Feb`,translated:305,established:200},{month:`Mar`,translated:237,established:120},{month:`Apr`,translated:73,established:190},{month:`May`,translated:209,established:130}],y={translated:{label:`Translated`,color:`var(--chart-1)`},established:{label:`Approved`,color:`var(--chart-2)`}},b={render:()=>(0,g.jsx)(a,{config:y,children:(0,g.jsxs)(h,{data:v,children:[(0,g.jsx)(c,{dataKey:`month`}),(0,g.jsx)(d,{}),(0,g.jsx)(m,{dataKey:`translated`,fill:`var(--color-translated)`,radius:4}),(0,g.jsx)(m,{dataKey:`established`,fill:`var(--color-established)`,radius:4})]})})},x={render:()=>(0,g.jsx)(a,{config:y,children:(0,g.jsxs)(h,{data:v,children:[(0,g.jsx)(c,{dataKey:`month`}),(0,g.jsx)(d,{}),(0,g.jsx)(i,{content:(0,g.jsx)(o,{})}),(0,g.jsx)(n,{content:(0,g.jsx)(r,{})}),(0,g.jsx)(m,{dataKey:`translated`,fill:`var(--color-translated)`,radius:4}),(0,g.jsx)(m,{dataKey:`established`,fill:`var(--color-established)`,radius:4})]})})},S=[`Default`,`WithTooltipAndLegend`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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