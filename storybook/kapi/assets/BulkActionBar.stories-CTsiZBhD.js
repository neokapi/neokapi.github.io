import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{$d as t,Ft as n,Pt as r,fu as i,uu as a,xd as o}from"./iframe-DIbGrDfd.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{i(),s=t(),n(),c=o(),l={title:`Resource Browser/BulkActionBar`,component:r,tags:[`autodocs`],parameters:{docs:{description:{component:`Floating bottom bar that appears when items are selected. Shows selection count and bulk action buttons. Delete requires a two-click confirmation.`}}}},u={args:{selectedCount:3,onDelete:()=>{},onDeselectAll:()=>{}}},d={args:{selectedCount:42,onDelete:()=>{},onDeselectAll:()=>{}}},f={args:{selectedCount:12,onDelete:()=>{},onAnnotateEntities:()=>{},onDeselectAll:()=>{}}},p={args:{selectedCount:5,onDelete:()=>{},confirmDelete:!0,onDeselectAll:()=>{}}},m={render:function(){let[e,t]=s.useState(!1),[n,i]=s.useState(7);return c.jsxs(`div`,{children:[c.jsx(`p`,{className:`mb-4 text-sm text-muted-foreground`,children:a(`9rXhARHSq1W`,`Click Delete to see the confirmation state. Click Cancel or Deselect all to reset.`)}),c.jsx(r,{selectedCount:n,onDelete:()=>{e?(i(0),t(!1)):t(!0)},confirmDelete:e,onAnnotateEntities:()=>{},onDeselectAll:()=>{i(0),t(!1)}})]})}},h=[`FewSelected`,`ManySelected`,`WithAnnotateEntities`,`ConfirmDelete`,`Interactive`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    selectedCount: 3,
    onDelete: () => {},
    onDeselectAll: () => {},
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selectedCount: 42,
    onDelete: () => {},
    onDeselectAll: () => {},
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    selectedCount: 12,
    onDelete: () => {},
    onAnnotateEntities: () => {},
    onDeselectAll: () => {},
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    selectedCount: 5,
    onDelete: () => {},
    confirmDelete: true,
    onDeselectAll: () => {},
  },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: function InteractiveBulkAction() {
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [count, setCount] = useState(7);

    return (
      <div>
        <p className="mb-4 text-sm text-muted-foreground">
          Click Delete to see the confirmation state. Click Cancel or Deselect all to reset.
        </p>
        <BulkActionBar
          selectedCount={count}
          onDelete={() => {
            if (confirmDelete) {
              setCount(0);
              setConfirmDelete(false);
            } else {
              setConfirmDelete(true);
            }
          }}
          confirmDelete={confirmDelete}
          onAnnotateEntities={() => {}}
          onDeselectAll={() => {
            setCount(0);
            setConfirmDelete(false);
          }}
        />
      </div>
    );
  },
}`,...m.parameters?.docs?.source},description:{story:`Interactive demo showing the full delete confirmation flow.`,...m.parameters?.docs?.description}}}})))()}g();export{p as ConfirmDelete,u as FewSelected,m as Interactive,d as ManySelected,f as WithAnnotateEntities,h as __namedExportsOrder,l as default};