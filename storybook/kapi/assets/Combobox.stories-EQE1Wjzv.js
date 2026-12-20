import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$l as t,Gd as n,Ql as r,_o as i,do as a,eu as o,fo as s,go as c,ho as l,mo as u,pd as d,po as f}from"./iframe-CQGD10J9.js";var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{o(),p=n(),i(),m=d(),h={parameters:{docs:{description:{component:`The shared searchable-select primitive (base-ui). Type to search, keyboard-navigate,
pick one. Used as the base for the locale add-picker and other searchable selectors.`}}},title:`UI/Combobox`,tags:[`autodocs`],decorators:[e=>(0,m.jsx)(`div`,{style:{maxWidth:320,padding:16},children:(0,m.jsx)(e,{})})]},g=[{value:`en-US`,label:`English (US)`},{value:`fr-FR`,label:`French (France)`},{value:`de-DE`,label:`German (Germany)`},{value:`ja-JP`,label:`Japanese (Japan)`},{value:`zh-CN`,label:`Chinese (Simplified)`}],_={render:()=>(0,m.jsxs)(a,{children:[(0,m.jsx)(u,{placeholder:r(`baZaXFRT6I4`,`Search locales...`)}),(0,m.jsx)(s,{children:(0,m.jsxs)(c,{children:[(0,m.jsx)(f,{children:r(`korYG0mE3Sx`,`No locales found.`)}),g.map(e=>(0,m.jsx)(l,{value:e.value,children:e.label},e.value))]})})]})},v={render:()=>(0,m.jsxs)(a,{children:[(0,m.jsx)(u,{placeholder:r(`baZaXFRT6I4`,`Search locales...`),showClear:!0}),(0,m.jsx)(s,{children:(0,m.jsxs)(c,{children:[(0,m.jsx)(f,{children:r(`korYG0mE3Sx`,`No locales found.`)}),g.map(e=>(0,m.jsx)(l,{value:e.value,children:e.label},e.value))]})})]})},y={render:()=>{let[e,n]=(0,p.useState)(`fr-FR`),[i,o]=(0,p.useState)(``),d=g.filter(e=>e.label.toLowerCase().includes(i.toLowerCase()));return(0,m.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,m.jsxs)(a,{value:e,onValueChange:n,onInputValueChange:e=>o(e),children:[(0,m.jsx)(u,{placeholder:r(`3XQmSBie5Bx`,`Pick a locale...`),showClear:!0}),(0,m.jsx)(s,{children:(0,m.jsxs)(c,{children:[(0,m.jsx)(f,{children:r(`2ZWAt806DBQ`,`No matching locales.`)}),d.map(e=>(0,m.jsx)(l,{value:e.value,children:e.label},e.value))]})})]}),(0,m.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:t(`2uuGCuXx2hN`,`Selected: {value}`,{},{value:e??r(`3asjkyTAcYi`,`(none)`)})})]})}},b=[`Default`,`WithClear`,`Controlled`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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