import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{_o as t,fo as n,go as r,ho as i,hu as a,mo as o,mu as s,po as c,pu as l,vo as u}from"./iframe-Bq5cTUnZ.js";import{t as d}from"./react-DhWBMtWe.js";import{t as f}from"./jsx-runtime-IuMkZvhw.js";var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{a(),p=d(),u(),m=f(),h={title:`UI/Combobox`,tags:[`autodocs`],decorators:[e=>(0,m.jsx)(`div`,{style:{maxWidth:320,padding:16},children:(0,m.jsx)(e,{})})],parameters:{docs:{description:{component:`The shared searchable-select primitive (base-ui). Type to search, keyboard-navigate,
pick one. Used as the base for the locale add-picker and other searchable selectors.`}}}},g=[{value:`en-US`,label:`English (US)`},{value:`fr-FR`,label:`French (France)`},{value:`de-DE`,label:`German (Germany)`},{value:`ja-JP`,label:`Japanese (Japan)`},{value:`zh-CN`,label:`Chinese (Simplified)`}],_={render:()=>(0,m.jsxs)(n,{children:[(0,m.jsx)(i,{placeholder:l(`baZaXFRT6I4`,`Search locales...`)}),(0,m.jsx)(c,{children:(0,m.jsxs)(t,{children:[(0,m.jsx)(o,{children:l(`korYG0mE3Sx`,`No locales found.`)}),g.map(e=>(0,m.jsx)(r,{value:e.value,children:e.label},e.value))]})})]})},v={render:()=>(0,m.jsxs)(n,{children:[(0,m.jsx)(i,{placeholder:l(`baZaXFRT6I4`,`Search locales...`),showClear:!0}),(0,m.jsx)(c,{children:(0,m.jsxs)(t,{children:[(0,m.jsx)(o,{children:l(`korYG0mE3Sx`,`No locales found.`)}),g.map(e=>(0,m.jsx)(r,{value:e.value,children:e.label},e.value))]})})]})},y={render:()=>{let[e,a]=(0,p.useState)(`fr-FR`),[u,d]=(0,p.useState)(``),f=g.filter(e=>e.label.toLowerCase().includes(u.toLowerCase()));return(0,m.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,m.jsxs)(n,{value:e,onValueChange:a,onInputValueChange:e=>d(e),children:[(0,m.jsx)(i,{placeholder:l(`3XQmSBie5Bx`,`Pick a locale...`),showClear:!0}),(0,m.jsx)(c,{children:(0,m.jsxs)(t,{children:[(0,m.jsx)(o,{children:l(`2ZWAt806DBQ`,`No matching locales.`)}),f.map(e=>(0,m.jsx)(r,{value:e.value,children:e.label},e.value))]})})]}),(0,m.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:s(`2uuGCuXx2hN`,`Selected: {value}`,{},{value:e??l(`3asjkyTAcYi`,`(none)`)})})]})}},b=[`Default`,`WithClear`,`Controlled`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <Combobox>
      <ComboboxInput placeholder="Search locales..." />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No locales found.</ComboboxEmpty>
          {locales.map(locale => <ComboboxItem key={locale.value} value={locale.value}>
              {locale.label}
            </ComboboxItem>)}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <Combobox>
      <ComboboxInput placeholder="Search locales..." showClear />
      <ComboboxContent>
        <ComboboxList>
          <ComboboxEmpty>No locales found.</ComboboxEmpty>
          {locales.map(locale => <ComboboxItem key={locale.value} value={locale.value}>
              {locale.label}
            </ComboboxItem>)}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [value, setValue] = useState<string | null>("fr-FR");
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [search, setSearch] = useState("");
    const shown = locales.filter(l => l.label.toLowerCase().includes(search.toLowerCase()));
    return <div className="flex flex-col gap-2">
        <Combobox value={value} onValueChange={setValue} onInputValueChange={(text: string) => setSearch(text)}>
          <ComboboxInput placeholder="Pick a locale..." showClear />
          <ComboboxContent>
            <ComboboxList>
              <ComboboxEmpty>No matching locales.</ComboboxEmpty>
              {shown.map(locale => <ComboboxItem key={locale.value} value={locale.value}>
                  {locale.label}
                </ComboboxItem>)}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <p className="text-xs text-muted-foreground">Selected: {value ?? "(none)"}</p>
      </div>;
  }
}`,...y.parameters?.docs?.source},description:{story:`Controlled single-select with client-side filtering (the add-picker pattern).`,...y.parameters?.docs?.description}}}})))()}x();export{y as Controlled,_ as Default,v as WithClear,b as __namedExportsOrder,h as default};