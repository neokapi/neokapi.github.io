import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$r as t,Eo as n,Jo as r,Kr as i,Qr as a,Td as o,To as s,Xo as c,Yr as l,Zr as u,as as d,cs as f,ds as p,fs as m,gu as h,ls as g,ms as _,mu as v,os as y,ps as b,qr as x,rf as S,ss as C,us as w}from"./iframe-DhxP9-t4.js";var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{h(),T=S(),_(),n(),c(),t(),E=o(),D={title:`Foundations/Form Primitives`,tags:[`autodocs`],parameters:{docs:{description:{component:`Composable form layout primitives. Use these to build any form UI — from simple config editors to complex schema-driven forms. Follows the shadcn naming convention (FormItem, FormLabel, etc.) without requiring react-hook-form.`}}}},O={name:`FormItem — Basic Field`,render:()=>{let[e,t]=T.useState(``);return E.jsx(`div`,{className:`max-w-xs`,children:E.jsxs(w,{children:[E.jsx(p,{children:v(`4Y8TX3rHqVp`,`Project Name`)}),E.jsx(y,{children:v(`1yIDsqy6noQ`,`A short identifier for your project.`)}),E.jsx(d,{children:E.jsx(s,{value:e,placeholder:v(`4QUy826CdW`,`my-project`),onChange:e=>t(e.target.value)})})]})})}},k={name:`FormItem — With Validation Error`,render:()=>E.jsx(`div`,{className:`max-w-xs`,children:E.jsxs(w,{children:[E.jsx(p,{children:v(`hyLgTeUbWut`,`Email`)}),E.jsx(d,{children:E.jsx(s,{defaultValue:`not-an-email`,className:`border-destructive`})}),E.jsx(m,{children:v(`jCyk0kH0Pzy`,`Please enter a valid email address.`)})]})})},A={name:`FormItem — Modified from Preset`,render:()=>E.jsxs(`div`,{className:`max-w-xs space-y-2`,children:[E.jsxs(w,{modified:!0,children:[E.jsx(p,{children:v(`2kdeSav6mEk`,`Threshold`)}),E.jsx(y,{children:v(`3sl1HbYv5LE`,`Minimum match score (0–100). Value differs from preset.`)}),E.jsx(d,{children:E.jsx(s,{type:`number`,defaultValue:`85`})})]}),E.jsxs(w,{children:[E.jsx(p,{children:v(`6ntcmKZguUZ`,`Max Results`)}),E.jsx(y,{children:v(`9rLRJRDwuDR`,`Unmodified field for comparison.`)}),E.jsx(d,{children:E.jsx(s,{type:`number`,defaultValue:`100`})})]})]})},j={name:`FormItem — Disabled`,render:()=>E.jsx(`div`,{className:`max-w-xs`,children:E.jsxs(w,{disabled:!0,children:[E.jsx(p,{disabled:!0,children:v(`if05Ssw6rwN`,`Output Path`)}),E.jsx(y,{children:v(`lCqQuFteb6D`,`Disabled when auto-detect is on.`)}),E.jsx(d,{children:E.jsx(s,{defaultValue:`/output/report.html`,disabled:!0})})]})})},M={name:`FormItem — With Expandable Help`,render:()=>E.jsx(`div`,{className:`max-w-xs`,children:E.jsxs(w,{children:[E.jsx(p,{children:v(`9EZcOEMyBlD`,`Extraction Rules`)}),E.jsx(d,{children:E.jsx(s,{defaultValue:`.*`,className:`font-mono`})}),E.jsx(f,{description:v(`h0ruBkJ7EzS`,`Regex patterns that determine which JSON paths are extracted for translation.`),notes:[`Patterns are matched against the full JSON path (e.g., $.messages[*].text).`,`Use .* to extract all string values.`],dependencies:[{property:`extractAll`,condition:`must be false`}]})]})})},N={name:`FormToggle — Boolean Field`,render:()=>{let[e,t]=T.useState(!0);return E.jsxs(`div`,{className:`max-w-xs space-y-2`,children:[E.jsx(b,{checked:e,onCheckedChange:t,label:v(`9NMi05bFf0m`,`Check Leading Whitespace`),description:v(`dbmU2nsp5HF`,`Flag text units where leading whitespace differs between source and target.`)}),E.jsx(b,{checked:!1,onCheckedChange:()=>{},label:v(`eBZc533LybD`,`Disabled Toggle`),description:v(`jZNvT710F53`,`This toggle is disabled.`),disabled:!0}),E.jsx(b,{checked:!0,onCheckedChange:()=>{},label:v(`aJuygEZCIjY`,`Modified Toggle`),description:v(`k8om81eNWsG`,`Value differs from active preset.`),modified:!0})]})}},P={name:`FormToggle — Compact Mode`,render:()=>{let[e,t]=T.useState(!0),[n,r]=T.useState(!1),[i,a]=T.useState(!0);return E.jsxs(`div`,{className:`max-w-xs space-y-0.5`,children:[E.jsx(b,{checked:e,onCheckedChange:t,label:v(`1OfMGl9deJQ`,`Leading whitespace`),compact:!0}),E.jsx(b,{checked:n,onCheckedChange:r,label:v(`3dyKIKeWP6S`,`Trailing whitespace`),compact:!0}),E.jsx(b,{checked:i,onCheckedChange:a,label:v(`43E4Kf1WqHT`,`Empty target`),compact:!0})]})}},F={name:`FormInputAction — Path Picker`,render:()=>E.jsx(`div`,{className:`max-w-sm`,children:E.jsxs(w,{children:[E.jsx(p,{children:v(`3Au5BDx2Ln0`,`Report File Path`)}),E.jsx(y,{children:v(`ikGWU5lQXWw`,`Path of the report file to generate.`)}),E.jsxs(g,{children:[E.jsx(s,{defaultValue:"${rootDir}/check-report.html",className:`flex-1 font-mono text-xs h-8`}),E.jsx(r,{variant:`outline`,size:`sm`,className:`h-8 text-xs shrink-0`,children:v(`6Uv0cbOJfHL`,`Browse`)})]})]})})},I={name:`FormInputAction — Multiple Actions`,render:()=>E.jsx(`div`,{className:`max-w-sm`,children:E.jsxs(w,{children:[E.jsx(p,{children:v(`6PAXWlCbGME`,`Memory File`)}),E.jsxs(g,{children:[E.jsx(s,{defaultValue:`/data/project.tmx`,className:`flex-1 font-mono text-xs h-8`}),E.jsx(r,{variant:`outline`,size:`sm`,className:`h-8 text-xs shrink-0`,children:v(`6Uv0cbOJfHL`,`Browse`)}),E.jsx(r,{variant:`ghost`,size:`sm`,className:`h-8 text-xs shrink-0`,children:v(`1VM9tuFMsF2`,`Clear`)})]})]})})},L={name:`FormFieldGroup — Non-Collapsible`,render:()=>E.jsx(`div`,{className:`max-w-xs`,children:E.jsx(C,{label:v(`ai6ubL5PhIR`,`General Settings`),children:E.jsxs(`div`,{className:`space-y-2`,children:[E.jsxs(w,{children:[E.jsx(p,{children:v(`7FAPLVXTDKm`,`Name`)}),E.jsx(d,{children:E.jsx(s,{defaultValue:`My Project`})})]}),E.jsxs(w,{children:[E.jsx(p,{children:v(`3lWU1aDvO2P`,`Description`)}),E.jsx(d,{children:E.jsx(s,{placeholder:v(`c8stXFE5q1q`,`Optional description...`)})})]})]})})})},R={name:`FormFieldGroup — Collapsible`,render:()=>E.jsxs(`div`,{className:`max-w-xs space-y-4`,children:[E.jsx(C,{label:v(`7npTEtMZjb0`,`Whitespace Checks`),collapsible:!0,children:E.jsxs(`div`,{className:`space-y-1`,children:[E.jsx(b,{checked:!0,onCheckedChange:()=>{},label:v(`1OfMGl9deJQ`,`Leading whitespace`),compact:!0}),E.jsx(b,{checked:!0,onCheckedChange:()=>{},label:v(`3dyKIKeWP6S`,`Trailing whitespace`),compact:!0}),E.jsx(b,{checked:!1,onCheckedChange:()=>{},label:v(`6lpKuSRgLdr`,`Double spaces`),compact:!0})]})}),E.jsx(C,{label:v(`2MFfUkhYNR6`,`Content Checks`),collapsible:!0,defaultCollapsed:!0,children:E.jsxs(`div`,{className:`space-y-1`,children:[E.jsx(b,{checked:!0,onCheckedChange:()=>{},label:v(`43E4Kf1WqHT`,`Empty target`),compact:!0}),E.jsx(b,{checked:!0,onCheckedChange:()=>{},label:v(`4rJzQhRTdtr`,`Target same as source`),compact:!0})]})}),E.jsx(C,{label:v(`gUkROzsRP3P`,`Output`),collapsible:!0,defaultCollapsed:!0,children:E.jsx(`div`,{className:`space-y-2`,children:E.jsxs(w,{children:[E.jsx(p,{children:v(`5GjD3gmPnhU`,`Report Path`)}),E.jsxs(g,{children:[E.jsx(s,{defaultValue:"${rootDir}/check-report.html",className:`flex-1 font-mono text-xs h-8`}),E.jsx(r,{variant:`outline`,size:`sm`,className:`h-8 text-xs shrink-0`,children:v(`6Uv0cbOJfHL`,`Browse`)})]})]})})})]})},z={name:`Composed — Mini Config Editor`,render:()=>{let[e,t]=T.useState(!1),[n,o]=T.useState(`95`),[c,f]=T.useState(`html`);return E.jsxs(`div`,{className:`max-w-sm space-y-4`,children:[E.jsx(C,{label:v(`50azxThwcK`,`Content Memory`),children:E.jsxs(`div`,{className:`space-y-2`,children:[E.jsx(b,{checked:e,onCheckedChange:t,label:v(`7Xk6TF3krbK`,`Use Content Memory`),description:v(`birJFqOdqV9`,`Leverage existing translations for pre-population.`)}),E.jsxs(w,{disabled:!e,children:[E.jsx(p,{disabled:!e,children:v(`6PAXWlCbGME`,`Memory File`)}),E.jsxs(g,{children:[E.jsx(s,{defaultValue:`/data/project.tmx`,disabled:!e,className:`flex-1 font-mono text-xs h-8`}),E.jsx(r,{variant:`outline`,size:`sm`,disabled:!e,className:`h-8 text-xs shrink-0`,children:v(`6Uv0cbOJfHL`,`Browse`)})]})]}),E.jsxs(w,{disabled:!e,children:[E.jsx(p,{disabled:!e,children:v(`hGECAcLpCGf`,`Match Threshold`)}),E.jsx(y,{children:v(`bPwqzsotEr3`,`Minimum similarity score (0–100).`)}),E.jsx(d,{children:E.jsx(s,{type:`number`,min:0,max:100,value:n,disabled:!e,className:`h-8 text-xs`,onChange:e=>o(e.target.value)})})]})]})}),E.jsx(C,{label:v(`gUkROzsRP3P`,`Output`),collapsible:!0,children:E.jsx(`div`,{className:`space-y-2`,children:E.jsxs(w,{children:[E.jsx(p,{children:v(`4KdoVZ43ht4`,`Report Format`)}),E.jsx(d,{children:E.jsxs(i,{value:c,onValueChange:f,children:[E.jsx(u,{className:`h-8 text-xs`,children:E.jsx(a,{})}),E.jsxs(x,{children:[E.jsx(l,{value:`html`,children:v(`fOvqy0zGD6V`,`HTML file`)}),E.jsx(l,{value:`tsv`,children:v(`l3r5p0PMJkD`,`Tab-delimited file`)}),E.jsx(l,{value:`xml`,children:v(`kGHQLDqmEcD`,`XML file`)})]})]})})]})})})]})}},B=[`BasicField`,`FieldWithError`,`FieldWithModifiedIndicator`,`DisabledField`,`FieldWithHelp`,`Toggle`,`ToggleCompact`,`InputWithAction`,`InputWithMultipleActions`,`FieldGroup`,`CollapsibleGroup`,`ComposedConfigEditor`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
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