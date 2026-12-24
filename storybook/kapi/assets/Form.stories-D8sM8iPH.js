import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$r as t,Co as n,Jr as r,Ko as i,Wd as a,Yr as o,Zr as s,as as c,cs as l,ds as u,ei as d,fd as f,is as p,ls as m,ns as h,os as g,qo as _,rs as v,ru as y,ss as b,ti as x,tu as S,us as C,wo as w}from"./iframe--wvDcSrD.js";var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{y(),T=a(),u(),w(),_(),x(),E=f(),D={title:`Foundations/Form Primitives`,tags:[`autodocs`],parameters:{docs:{description:{component:`Composable form layout primitives. Use these to build any form UI — from simple config editors to complex schema-driven forms. Follows the shadcn naming convention (FormItem, FormLabel, etc.) without requiring react-hook-form.`}}}},O={name:`FormItem — Basic Field`,render:()=>{let[e,t]=T.useState(``);return E.jsx(`div`,{className:`max-w-xs`,children:E.jsxs(b,{children:[E.jsx(l,{children:S(`4Y8TX3rHqVp`,`Project Name`)}),E.jsx(v,{children:S(`1yIDsqy6noQ`,`A short identifier for your project.`)}),E.jsx(h,{children:E.jsx(n,{value:e,placeholder:S(`4QUy826CdW`,`my-project`),onChange:e=>t(e.target.value)})})]})})}},k={name:`FormItem — With Validation Error`,render:()=>E.jsx(`div`,{className:`max-w-xs`,children:E.jsxs(b,{children:[E.jsx(l,{children:S(`hyLgTeUbWut`,`Email`)}),E.jsx(h,{children:E.jsx(n,{defaultValue:`not-an-email`,className:`border-destructive`})}),E.jsx(m,{children:S(`jCyk0kH0Pzy`,`Please enter a valid email address.`)})]})})},A={name:`FormItem — Modified from Preset`,render:()=>E.jsxs(`div`,{className:`max-w-xs space-y-2`,children:[E.jsxs(b,{modified:!0,children:[E.jsx(l,{children:S(`2kdeSav6mEk`,`Threshold`)}),E.jsx(v,{children:S(`3sl1HbYv5LE`,`Minimum match score (0–100). Value differs from preset.`)}),E.jsx(h,{children:E.jsx(n,{type:`number`,defaultValue:`85`})})]}),E.jsxs(b,{children:[E.jsx(l,{children:S(`6ntcmKZguUZ`,`Max Results`)}),E.jsx(v,{children:S(`9rLRJRDwuDR`,`Unmodified field for comparison.`)}),E.jsx(h,{children:E.jsx(n,{type:`number`,defaultValue:`100`})})]})]})},j={name:`FormItem — Disabled`,render:()=>E.jsx(`div`,{className:`max-w-xs`,children:E.jsxs(b,{disabled:!0,children:[E.jsx(l,{disabled:!0,children:S(`if05Ssw6rwN`,`Output Path`)}),E.jsx(v,{children:S(`lCqQuFteb6D`,`Disabled when auto-detect is on.`)}),E.jsx(h,{children:E.jsx(n,{defaultValue:`/output/report.html`,disabled:!0})})]})})},M={name:`FormItem — With Expandable Help`,render:()=>E.jsx(`div`,{className:`max-w-xs`,children:E.jsxs(b,{children:[E.jsx(l,{children:S(`9EZcOEMyBlD`,`Extraction Rules`)}),E.jsx(h,{children:E.jsx(n,{defaultValue:`.*`,className:`font-mono`})}),E.jsx(c,{description:S(`h0ruBkJ7EzS`,`Regex patterns that determine which JSON paths are extracted for translation.`),notes:[`Patterns are matched against the full JSON path (e.g., $.messages[*].text).`,`Use .* to extract all string values.`],dependencies:[{property:`extractAll`,condition:`must be false`}]})]})})},N={name:`FormToggle — Boolean Field`,render:()=>{let[e,t]=T.useState(!0);return E.jsxs(`div`,{className:`max-w-xs space-y-2`,children:[E.jsx(C,{checked:e,onCheckedChange:t,label:S(`9NMi05bFf0m`,`Check Leading Whitespace`),description:S(`dbmU2nsp5HF`,`Flag text units where leading whitespace differs between source and target.`)}),E.jsx(C,{checked:!1,onCheckedChange:()=>{},label:S(`eBZc533LybD`,`Disabled Toggle`),description:S(`jZNvT710F53`,`This toggle is disabled.`),disabled:!0}),E.jsx(C,{checked:!0,onCheckedChange:()=>{},label:S(`aJuygEZCIjY`,`Modified Toggle`),description:S(`k8om81eNWsG`,`Value differs from active preset.`),modified:!0})]})}},P={name:`FormToggle — Compact Mode`,render:()=>{let[e,t]=T.useState(!0),[n,r]=T.useState(!1),[i,a]=T.useState(!0);return E.jsxs(`div`,{className:`max-w-xs space-y-0.5`,children:[E.jsx(C,{checked:e,onCheckedChange:t,label:S(`1OfMGl9deJQ`,`Leading whitespace`),compact:!0}),E.jsx(C,{checked:n,onCheckedChange:r,label:S(`3dyKIKeWP6S`,`Trailing whitespace`),compact:!0}),E.jsx(C,{checked:i,onCheckedChange:a,label:S(`43E4Kf1WqHT`,`Empty target`),compact:!0})]})}},F={name:`FormInputAction — Path Picker`,render:()=>E.jsx(`div`,{className:`max-w-sm`,children:E.jsxs(b,{children:[E.jsx(l,{children:S(`3Au5BDx2Ln0`,`Report File Path`)}),E.jsx(v,{children:S(`ikGWU5lQXWw`,`Path of the report file to generate.`)}),E.jsxs(g,{children:[E.jsx(n,{defaultValue:"${rootDir}/check-report.html",className:`flex-1 font-mono text-xs h-8`}),E.jsx(i,{variant:`outline`,size:`sm`,className:`h-8 text-xs shrink-0`,children:S(`6Uv0cbOJfHL`,`Browse`)})]})]})})},I={name:`FormInputAction — Multiple Actions`,render:()=>E.jsx(`div`,{className:`max-w-sm`,children:E.jsxs(b,{children:[E.jsx(l,{children:S(`6PAXWlCbGME`,`Memory File`)}),E.jsxs(g,{children:[E.jsx(n,{defaultValue:`/data/project.tmx`,className:`flex-1 font-mono text-xs h-8`}),E.jsx(i,{variant:`outline`,size:`sm`,className:`h-8 text-xs shrink-0`,children:S(`6Uv0cbOJfHL`,`Browse`)}),E.jsx(i,{variant:`ghost`,size:`sm`,className:`h-8 text-xs shrink-0`,children:S(`1VM9tuFMsF2`,`Clear`)})]})]})})},L={name:`FormFieldGroup — Non-Collapsible`,render:()=>E.jsx(`div`,{className:`max-w-xs`,children:E.jsx(p,{label:S(`ai6ubL5PhIR`,`General Settings`),children:E.jsxs(`div`,{className:`space-y-2`,children:[E.jsxs(b,{children:[E.jsx(l,{children:S(`7FAPLVXTDKm`,`Name`)}),E.jsx(h,{children:E.jsx(n,{defaultValue:`My Project`})})]}),E.jsxs(b,{children:[E.jsx(l,{children:S(`3lWU1aDvO2P`,`Description`)}),E.jsx(h,{children:E.jsx(n,{placeholder:S(`c8stXFE5q1q`,`Optional description...`)})})]})]})})})},R={name:`FormFieldGroup — Collapsible`,render:()=>E.jsxs(`div`,{className:`max-w-xs space-y-4`,children:[E.jsx(p,{label:S(`7npTEtMZjb0`,`Whitespace Checks`),collapsible:!0,children:E.jsxs(`div`,{className:`space-y-1`,children:[E.jsx(C,{checked:!0,onCheckedChange:()=>{},label:S(`1OfMGl9deJQ`,`Leading whitespace`),compact:!0}),E.jsx(C,{checked:!0,onCheckedChange:()=>{},label:S(`3dyKIKeWP6S`,`Trailing whitespace`),compact:!0}),E.jsx(C,{checked:!1,onCheckedChange:()=>{},label:S(`6lpKuSRgLdr`,`Double spaces`),compact:!0})]})}),E.jsx(p,{label:S(`2MFfUkhYNR6`,`Content Checks`),collapsible:!0,defaultCollapsed:!0,children:E.jsxs(`div`,{className:`space-y-1`,children:[E.jsx(C,{checked:!0,onCheckedChange:()=>{},label:S(`43E4Kf1WqHT`,`Empty target`),compact:!0}),E.jsx(C,{checked:!0,onCheckedChange:()=>{},label:S(`4rJzQhRTdtr`,`Target same as source`),compact:!0})]})}),E.jsx(p,{label:S(`gUkROzsRP3P`,`Output`),collapsible:!0,defaultCollapsed:!0,children:E.jsx(`div`,{className:`space-y-2`,children:E.jsxs(b,{children:[E.jsx(l,{children:S(`5GjD3gmPnhU`,`Report Path`)}),E.jsxs(g,{children:[E.jsx(n,{defaultValue:"${rootDir}/check-report.html",className:`flex-1 font-mono text-xs h-8`}),E.jsx(i,{variant:`outline`,size:`sm`,className:`h-8 text-xs shrink-0`,children:S(`6Uv0cbOJfHL`,`Browse`)})]})]})})})]})},z={name:`Composed — Mini Config Editor`,render:()=>{let[e,a]=T.useState(!1),[c,u]=T.useState(`95`),[f,m]=T.useState(`html`);return E.jsxs(`div`,{className:`max-w-sm space-y-4`,children:[E.jsx(p,{label:S(`50azxThwcK`,`Content Memory`),children:E.jsxs(`div`,{className:`space-y-2`,children:[E.jsx(C,{checked:e,onCheckedChange:a,label:S(`7Xk6TF3krbK`,`Use Content Memory`),description:S(`birJFqOdqV9`,`Leverage existing translations for pre-population.`)}),E.jsxs(b,{disabled:!e,children:[E.jsx(l,{disabled:!e,children:S(`6PAXWlCbGME`,`Memory File`)}),E.jsxs(g,{children:[E.jsx(n,{defaultValue:`/data/project.tmx`,disabled:!e,className:`flex-1 font-mono text-xs h-8`}),E.jsx(i,{variant:`outline`,size:`sm`,disabled:!e,className:`h-8 text-xs shrink-0`,children:S(`6Uv0cbOJfHL`,`Browse`)})]})]}),E.jsxs(b,{disabled:!e,children:[E.jsx(l,{disabled:!e,children:S(`hGECAcLpCGf`,`Match Threshold`)}),E.jsx(v,{children:S(`bPwqzsotEr3`,`Minimum similarity score (0–100).`)}),E.jsx(h,{children:E.jsx(n,{type:`number`,min:0,max:100,value:c,disabled:!e,className:`h-8 text-xs`,onChange:e=>u(e.target.value)})})]})]})}),E.jsx(p,{label:S(`gUkROzsRP3P`,`Output`),collapsible:!0,children:E.jsx(`div`,{className:`space-y-2`,children:E.jsxs(b,{children:[E.jsx(l,{children:S(`4KdoVZ43ht4`,`Report Format`)}),E.jsx(h,{children:E.jsxs(r,{value:f,onValueChange:m,children:[E.jsx(t,{className:`h-8 text-xs`,children:E.jsx(d,{})}),E.jsxs(o,{children:[E.jsx(s,{value:`html`,children:S(`fOvqy0zGD6V`,`HTML file`)}),E.jsx(s,{value:`tsv`,children:S(`l3r5p0PMJkD`,`Tab-delimited file`)}),E.jsx(s,{value:`xml`,children:S(`kGHQLDqmEcD`,`XML file`)})]})]})})]})})})]})}},B=[`BasicField`,`FieldWithError`,`FieldWithModifiedIndicator`,`DisabledField`,`FieldWithHelp`,`Toggle`,`ToggleCompact`,`InputWithAction`,`InputWithMultipleActions`,`FieldGroup`,`CollapsibleGroup`,`ComposedConfigEditor`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: "FormItem — Basic Field",
  render: () => {
    const [value, setValue] = useState("");
    return (
      <div className="max-w-xs">
        <FormItem>
          <FormLabel>Project Name</FormLabel>
          <FormDescription>A short identifier for your project.</FormDescription>
          <FormControl>
            <Input
              value={value}
              placeholder="my-project"
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
            />
          </FormControl>
        </FormItem>
      </div>
    );
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: "FormItem — With Validation Error",
  render: () => (
    <div className="max-w-xs">
      <FormItem>
        <FormLabel>Email</FormLabel>
        <FormControl>
          <Input defaultValue="not-an-email" className="border-destructive" />
        </FormControl>
        <FormMessage>Please enter a valid email address.</FormMessage>
      </FormItem>
    </div>
  ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: "FormItem — Modified from Preset",
  render: () => (
    <div className="max-w-xs space-y-2">
      <FormItem modified>
        <FormLabel>Threshold</FormLabel>
        <FormDescription>Minimum match score (0–100). Value differs from preset.</FormDescription>
        <FormControl>
          <Input type="number" defaultValue="85" />
        </FormControl>
      </FormItem>
      <FormItem>
        <FormLabel>Max Results</FormLabel>
        <FormDescription>Unmodified field for comparison.</FormDescription>
        <FormControl>
          <Input type="number" defaultValue="100" />
        </FormControl>
      </FormItem>
    </div>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: "FormItem — Disabled",
  render: () => (
    <div className="max-w-xs">
      <FormItem disabled>
        <FormLabel disabled>Output Path</FormLabel>
        <FormDescription>Disabled when auto-detect is on.</FormDescription>
        <FormControl>
          <Input defaultValue="/output/report.html" disabled />
        </FormControl>
      </FormItem>
    </div>
  ),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: "FormItem — With Expandable Help",
  render: () => (
    <div className="max-w-xs">
      <FormItem>
        <FormLabel>Extraction Rules</FormLabel>
        <FormControl>
          <Input defaultValue=".*" className="font-mono" />
        </FormControl>
        <FormHelpText
          description="Regex patterns that determine which JSON paths are extracted for translation."
          notes={[
            "Patterns are matched against the full JSON path (e.g., $.messages[*].text).",
            "Use .* to extract all string values.",
          ]}
          dependencies={[{ property: "extractAll", condition: "must be false" }]}
        />
      </FormItem>
    </div>
  ),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: "FormToggle — Boolean Field",
  render: () => {
    const [checked, setChecked] = useState(true);
    return (
      <div className="max-w-xs space-y-2">
        <FormToggle
          checked={checked}
          onCheckedChange={setChecked}
          label="Check Leading Whitespace"
          description="Flag text units where leading whitespace differs between source and target."
        />
        <FormToggle
          checked={false}
          onCheckedChange={() => {}}
          label="Disabled Toggle"
          description="This toggle is disabled."
          disabled
        />
        <FormToggle
          checked={true}
          onCheckedChange={() => {}}
          label="Modified Toggle"
          description="Value differs from active preset."
          modified
        />
      </div>
    );
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: "FormToggle — Compact Mode",
  render: () => {
    const [a, setA] = useState(true);
    const [b, setB] = useState(false);
    const [c, setC] = useState(true);
    return (
      <div className="max-w-xs space-y-0.5">
        <FormToggle checked={a} onCheckedChange={setA} label="Leading whitespace" compact />
        <FormToggle checked={b} onCheckedChange={setB} label="Trailing whitespace" compact />
        <FormToggle checked={c} onCheckedChange={setC} label="Empty target" compact />
      </div>
    );
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: "FormInputAction — Path Picker",
  render: () => (
    <div className="max-w-sm">
      <FormItem>
        <FormLabel>Report File Path</FormLabel>
        <FormDescription>Path of the report file to generate.</FormDescription>
        <FormInputAction>
          <Input
            defaultValue="\${rootDir}/check-report.html"
            className="flex-1 font-mono text-xs h-8"
          />
          <Button variant="outline" size="sm" className="h-8 text-xs shrink-0">
            Browse
          </Button>
        </FormInputAction>
      </FormItem>
    </div>
  ),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: "FormInputAction — Multiple Actions",
  render: () => (
    <div className="max-w-sm">
      <FormItem>
        <FormLabel>Memory File</FormLabel>
        <FormInputAction>
          <Input defaultValue="/data/project.tmx" className="flex-1 font-mono text-xs h-8" />
          <Button variant="outline" size="sm" className="h-8 text-xs shrink-0">
            Browse
          </Button>
          <Button variant="ghost" size="sm" className="h-8 text-xs shrink-0">
            Clear
          </Button>
        </FormInputAction>
      </FormItem>
    </div>
  ),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: "FormFieldGroup — Non-Collapsible",
  render: () => (
    <div className="max-w-xs">
      <FormFieldGroup label="General Settings">
        <div className="space-y-2">
          <FormItem>
            <FormLabel>Name</FormLabel>
            <FormControl>
              <Input defaultValue="My Project" />
            </FormControl>
          </FormItem>
          <FormItem>
            <FormLabel>Description</FormLabel>
            <FormControl>
              <Input placeholder="Optional description..." />
            </FormControl>
          </FormItem>
        </div>
      </FormFieldGroup>
    </div>
  ),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: "FormFieldGroup — Collapsible",
  render: () => (
    <div className="max-w-xs space-y-4">
      <FormFieldGroup label="Whitespace Checks" collapsible>
        <div className="space-y-1">
          <FormToggle
            checked={true}
            onCheckedChange={() => {}}
            label="Leading whitespace"
            compact
          />
          <FormToggle
            checked={true}
            onCheckedChange={() => {}}
            label="Trailing whitespace"
            compact
          />
          <FormToggle checked={false} onCheckedChange={() => {}} label="Double spaces" compact />
        </div>
      </FormFieldGroup>

      <FormFieldGroup label="Content Checks" collapsible defaultCollapsed>
        <div className="space-y-1">
          <FormToggle checked={true} onCheckedChange={() => {}} label="Empty target" compact />
          <FormToggle
            checked={true}
            onCheckedChange={() => {}}
            label="Target same as source"
            compact
          />
        </div>
      </FormFieldGroup>

      <FormFieldGroup label="Output" collapsible defaultCollapsed>
        <div className="space-y-2">
          <FormItem>
            <FormLabel>Report Path</FormLabel>
            <FormInputAction>
              <Input
                defaultValue="\${rootDir}/check-report.html"
                className="flex-1 font-mono text-xs h-8"
              />
              <Button variant="outline" size="sm" className="h-8 text-xs shrink-0">
                Browse
              </Button>
            </FormInputAction>
          </FormItem>
        </div>
      </FormFieldGroup>
    </div>
  ),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: "Composed — Mini Config Editor",
  render: () => {
    const [useMemory, setUseMemory] = useState(false);
    const [threshold, setThreshold] = useState("95");
    const [format, setFormat] = useState("html");

    return (
      <div className="max-w-sm space-y-4">
        <FormFieldGroup label="Content Memory">
          <div className="space-y-2">
            <FormToggle
              checked={useMemory}
              onCheckedChange={setUseMemory}
              label="Use Content Memory"
              description="Leverage existing translations for pre-population."
            />

            <FormItem disabled={!useMemory}>
              <FormLabel disabled={!useMemory}>Memory File</FormLabel>
              <FormInputAction>
                <Input
                  defaultValue="/data/project.tmx"
                  disabled={!useMemory}
                  className="flex-1 font-mono text-xs h-8"
                />
                <Button
                  variant="outline"
                  size="sm"
                  disabled={!useMemory}
                  className="h-8 text-xs shrink-0"
                >
                  Browse
                </Button>
              </FormInputAction>
            </FormItem>

            <FormItem disabled={!useMemory}>
              <FormLabel disabled={!useMemory}>Match Threshold</FormLabel>
              <FormDescription>Minimum similarity score (0–100).</FormDescription>
              <FormControl>
                <Input
                  type="number"
                  min={0}
                  max={100}
                  value={threshold}
                  disabled={!useMemory}
                  className="h-8 text-xs"
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setThreshold(e.target.value)
                  }
                />
              </FormControl>
            </FormItem>
          </div>
        </FormFieldGroup>

        <FormFieldGroup label="Output" collapsible>
          <div className="space-y-2">
            <FormItem>
              <FormLabel>Report Format</FormLabel>
              <FormControl>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="html">HTML file</SelectItem>
                    <SelectItem value="tsv">Tab-delimited file</SelectItem>
                    <SelectItem value="xml">XML file</SelectItem>
                  </SelectContent>
                </Select>
              </FormControl>
            </FormItem>
          </div>
        </FormFieldGroup>
      </div>
    );
  },
}`,...z.parameters?.docs?.source}}}})))()}V();export{O as BasicField,R as CollapsibleGroup,z as ComposedConfigEditor,j as DisabledField,L as FieldGroup,k as FieldWithError,M as FieldWithHelp,A as FieldWithModifiedIndicator,F as InputWithAction,I as InputWithMultipleActions,N as Toggle,P as ToggleCompact,B as __namedExportsOrder,D as default};