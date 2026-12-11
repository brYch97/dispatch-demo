import{R as n,j as a,m as c}from"./main.esm-ttAXALcP.js";import{G as p,A as u}from"./GridExampleRunner-q3tHG1Oy.js";import{P as y}from"./PageHeader-DiVyPK82.js";import{u as g}from"./useTheme-DuvqRX2x.js";import{D as x}from"./Dropdown-BIl7MFIf.js";import{D as S}from"./catalog-BMXpbdnN.js";import"./monacoEditor-luECOzfm.js";import"./GridLivePreview-DqcZ9BwK.js";import"./MemoryTaskStore-c0be2qAR.js";import"./Grid-BvZxkdVF.js";import"./RuntimeHost-BNM_BiQE.js";import"./Panel-yB5IZdOJ.js";import"./createCellSelectionModule-CHlVdZZU.js";import"./index.esm-BHtR6YRZ.js";import"./createMemoryRecord-CEFCplBW.js";import"./createRowSelectionModule-CWA467yz.js";import"./Ribbon-DUqF1tbB.js";import"./metadata-CAOWr1zb.js";import"./tickets-DwbE9iYb.js";import"./QuickFindAdapter-DCZSwKTG.js";import"./XrmForm-HB1aE10s.js";import"./Stack-BhbBzBGI.js";import"./theming-BK3OqsiH.js";const h=t=>c({root:{padding:"24px 24px 48px",display:"flex",flexDirection:"column",gap:24,color:t.semanticColors.bodyText},starter:{minWidth:280}}),D=`import { Grid, createEditingModule, createSortingModule, DatasetControl } from '@talxis/base-controls'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

//three contacts in memory; ask the assistant to turn them into anything
const createProvider = () => new MemoryDataProvider({
    dataSource: [
        { id: '1', name: 'Ada Lovelace', email: 'ada@example.com', city: 'London' },
        { id: '2', name: 'Grace Hopper', email: 'grace@example.com', city: 'New York' },
        { id: '3', name: 'Alan Turing', email: 'alan@example.com', city: 'Manchester' },
    ],
    columns: [
        { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 180 },
        { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 220 },
        { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    ],
    metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'contact' },
})

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createProvider() })} height='480px'>
    <DatasetControl.Body>
        <Grid.ClientSide modules={[createEditingModule(), createSortingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,P=[{name:"GridExample.tsx",code:D}],E=["Turn this into a CRM: companies with an industry, a revenue column with a total and a status in colour",'Add a view switcher with "All contacts" and "London only"',"Open a contact in a side panel with a form when its name is clicked","Show the contacts as pins on a map","Build a project plan with a task tree and a Gantt chart"],T=t=>{const e=g(),r=n.useMemo(()=>h(e),[e]),[s,m]=n.useState("blank"),d=t.demos.find(o=>o.id===s);return a.jsxs("div",{className:r.root,children:[a.jsx(y,{title:"Playground",iconName:"TestBeaker",lead:"Describe an app, or write it. It runs right here.",children:a.jsx(x,{className:r.starter,label:"Start from",selectedKey:s,options:[{key:"blank",text:"A blank list"},...t.demos.map(o=>({key:o.id,text:o.title}))],onChange:(o,l)=>m(String(l.key))})}),a.jsx(f,{starter:d},s)]})},w=()=>({}),f=t=>{const{starter:e}=t,r=(e?.useRunnerExtras??w)();return a.jsx(p,{...r,seedCode:e?.files??P,dataset:e?.dataset,tabs:e?.dataset?["preview","code","data"]:["preview","code"],editorHeight:"640px",assistant:{suggestions:e?.suggestions??E,knowledge:u}})},q={title:"Playground"},i={name:"Playground",render:()=>a.jsx(T,{demos:S})};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  render: () => <PlaygroundPage demos={DEMOS} />
}`,...i.parameters?.docs?.source}}};const J=["Playground"];export{i as Playground,J as __namedExportsOrder,q as default};
