import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ad as t,Hl as n,Qu as r,Ul as i,Vl as a,ao as o,co as s,io as c,no as l,oo as u,ro as d,so as f}from"./iframe-Bqi1WHmp.js";var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{i(),p=t(),s(),m=r(),h={parameters:{docs:{description:{component:`The shared searchable-select primitive (base-ui). Type to search, keyboard-navigate,
pick one. Used as the base for the locale add-picker and other searchable selectors.`}}},title:`UI/Combobox`,tags:[`autodocs`],decorators:[e=>m.jsx(`div`,{style:{maxWidth:320,padding:16},children:m.jsx(e,{})})]},g=[{value:`en-US`,label:`English (US)`},{value:`fr-FR`,label:`French (France)`},{value:`de-DE`,label:`German (Germany)`},{value:`ja-JP`,label:`Japanese (Japan)`},{value:`zh-CN`,label:`Chinese (Simplified)`}],_={render:()=>m.jsxs(l,{children:[m.jsx(o,{placeholder:a(`baZaXFRT6I4`,`Search locales...`)}),m.jsx(d,{children:m.jsxs(f,{children:[m.jsx(c,{children:a(`korYG0mE3Sx`,`No locales found.`)}),g.map(e=>m.jsx(u,{value:e.value,children:e.label},e.value))]})})]})},v={render:()=>m.jsxs(l,{children:[m.jsx(o,{placeholder:a(`baZaXFRT6I4`,`Search locales...`),showClear:!0}),m.jsx(d,{children:m.jsxs(f,{children:[m.jsx(c,{children:a(`korYG0mE3Sx`,`No locales found.`)}),g.map(e=>m.jsx(u,{value:e.value,children:e.label},e.value))]})})]})},y={render:()=>{let[e,t]=p.useState(`fr-FR`),[r,i]=p.useState(``),s=g.filter(e=>e.label.toLowerCase().includes(r.toLowerCase()));return m.jsxs(`div`,{className:`flex flex-col gap-2`,children:[m.jsxs(l,{value:e,onValueChange:t,onInputValueChange:e=>i(e),children:[m.jsx(o,{placeholder:a(`3XQmSBie5Bx`,`Pick a locale...`),showClear:!0}),m.jsx(d,{children:m.jsxs(f,{children:[m.jsx(c,{children:a(`2ZWAt806DBQ`,`No matching locales.`)}),s.map(e=>m.jsx(u,{value:e.value,children:e.label},e.value))]})})]}),m.jsx(`p`,{className:`text-xs text-muted-foreground`,children:n(`2uuGCuXx2hN`,`Selected: {value}`,{},{value:e??a(`3asjkyTAcYi`,`(none)`)})})]})}},b=[`Default`,`WithClear`,`Controlled`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Combobox>
      <ComboboxInput placeholder="Search locales..." />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No locales found.</ComboboxEmpty>
          {locales.map((locale) => (
            <ComboboxItem key={locale.value} value={locale.value}>
              {locale.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Combobox>
      <ComboboxInput placeholder="Search locales..." showClear />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No locales found.</ComboboxEmpty>
          {locales.map((locale) => (
            <ComboboxItem key={locale.value} value={locale.value}>
              {locale.label}
            </ComboboxItem>
          ))}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [value, setValue] = useState<string | null>("fr-FR");
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [search, setSearch] = useState("");
    const shown = locales.filter((l) => l.label.toLowerCase().includes(search.toLowerCase()));
    return (
      <div className="flex flex-col gap-2">
        <Combobox
          value={value}
          onValueChange={setValue}
          onInputValueChange={(text: string) => setSearch(text)}
        >
          <ComboboxInput placeholder="Pick a locale..." showClear />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxEmpty>No matching locales.</ComboboxEmpty>
              {shown.map((locale) => (
                <ComboboxItem key={locale.value} value={locale.value}>
                  {locale.label}
                </ComboboxItem>
              ))}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <p className="text-xs text-muted-foreground">Selected: {value ?? "(none)"}</p>
      </div>
    );
  },
}`,...y.parameters?.docs?.source},description:{story:`Controlled single-select with client-side filtering (the add-picker pattern).`,...y.parameters?.docs?.description}}}})))()}x();export{y as Controlled,_ as Default,v as WithClear,b as __namedExportsOrder,h as default};