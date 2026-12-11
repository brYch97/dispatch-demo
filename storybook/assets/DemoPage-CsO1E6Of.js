import{R as i,j as s,m as g}from"./main.esm-ttAXALcP.js";import{a as v,G as b}from"./GridExampleRunner-BGExtjnn.js";import{P as w,s as h}from"./PageHeader-DiVyPK82.js";import{L as N}from"./LicenceNote-DUaeRa9e.js";import{u as f,T as p}from"./useTheme-DuvqRX2x.js";import{A as C}from"./Panel-yB5IZdOJ.js";import{S as l}from"./Stack-BhbBzBGI.js";import{L as x}from"./Grid-BvZxkdVF.js";const m=e=>e.some(o=>/Map.Leaflet/.test(o.code)),P=(e,o)=>e.some(t=>t.code.includes(`from '${o}'`)),y=e=>JSON.stringify(e,null,2)+`
`,T=e=>{const o=m(e.files);return y({name:e.name,private:!0,version:"0.0.0",type:"module",scripts:{dev:"vite",build:"tsc --noEmit && vite build"},dependencies:{"@fluentui/react":"8.121.5","@talxis/base-controls":"latest",...P(e.files,"dayjs")?{dayjs:"^1.11.10"}:{},...o?{leaflet:"^1.9.4"}:{},react:"^17.0.2","react-dom":"^17.0.2"},devDependencies:{"@types/powerapps-component-framework":"^1.3.14","@types/react":"^17.0.94","@types/react-dom":"^17.0.26","@types/xrm":"^9.0.81","@vitejs/plugin-react":"^4.7.0",typescript:"^5.9.3",vite:"^5.4.21"}})},S=y({compilerOptions:{target:"ES2020",module:"ESNext",moduleResolution:"Bundler",jsx:"react-jsx",strict:!0,noEmit:!0,skipLibCheck:!0,esModuleInterop:!0,resolveJsonModule:!0,lib:["ES2021","DOM","DOM.Iterable"],types:["powerapps-component-framework","xrm"]},include:["src"]}),k=`import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({ plugins: [react()] })
`,A=e=>`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${e}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"><\/script>
  </body>
</html>
`,E=e=>{const o=m(e.files)?`import 'leaflet/dist/leaflet.css'
`:"",t=e.appProps?`
const APP_PROPS = ${JSON.stringify(e.appProps,null,4)} as const
`:"",n=e.appProps?" {...APP_PROPS}":"";return`import ReactDOM from 'react-dom'
import { App } from '@talxis/base-controls'
${o}import { GridExample } from './GridExample'
${t}
//the library supports React 16.8 and 17, so it mounts with ReactDOM.render
ReactDOM.render(<App>
    <GridExample${n} />
</App>, document.getElementById('root'))
`},M=e=>[{name:"package.json",language:"json",purpose:"React 17 and Fluent UI 8.121.5, the versions the library supports.",code:T(e)},{name:"tsconfig.json",language:"json",purpose:"Adds the type packages the column types use.",code:S},{name:"vite.config.ts",language:"typescript",purpose:"The React plugin, nothing else.",code:k},{name:"index.html",language:"html",purpose:"The page the app mounts into.",code:A(e.name)},{name:"src/main.tsx",language:"typescript",purpose:m(e.files)?"The app inside App, and Leaflet's CSS.":"The app inside App, which gives every control what it needs.",code:E(e)},...e.files.map((o,t)=>({name:`src/${o.name}`,language:"typescript",purpose:t===0?"The app, as on the Code tab.":"The app's own file, as on the Code tab.",code:o.code}))],O=e=>g({bar:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,marginBottom:4},purpose:{minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",color:e.semanticColors.bodyText}}),R=()=>{},G=e=>{const o=f(),t=i.useMemo(()=>O(o),[o]),[n,d]=i.useState(e.files[0].name),[r,u]=i.useState(),a=e.files.find(c=>c.name===n)??e.files[0],j=async()=>{await navigator.clipboard?.writeText(a.code),u(a.name),window.setTimeout(()=>u(c=>c===a.name?void 0:c),1500)};return s.jsxs("div",{children:[s.jsxs("div",{className:t.bar,children:[s.jsx(p,{className:t.purpose,children:a.purpose}),s.jsx(C,{iconProps:{iconName:r===a.name?"CheckMark":"Copy"},text:r===a.name?"Copied":"Copy file",onClick:j})]}),s.jsx(v,{files:e.files,activeFile:a.name,onActiveFileChange:d,onChange:R,height:"440px",readOnly:!0})]})},$=()=>({}),F=e=>g({root:{maxWidth:1600,margin:"0 auto",padding:"24px 24px 48px",color:e.semanticColors.bodyText,"@media (max-width: 640px)":{padding:"16px 12px 32px"}},subtext:{color:e.semanticColors.bodyText},runner:{minHeight:600},sectionTitle:{...e.fonts.large,margin:0,fontWeight:600},code:{fontFamily:"Consolas, Menlo, monospace",fontSize:12},nav:{borderTop:`1px solid ${e.semanticColors.bodyDivider}`,paddingTop:16}}),I=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,"-"),U=e=>{const o=f(),{demo:t}=e,n=i.useMemo(()=>F(o),[o]),d=(t.useRunnerExtras??$)(),r=i.useMemo(()=>M({name:I(t.title),files:t.files,appProps:t.appProps}),[t]);return s.jsxs(l,{className:n.root,tokens:{childrenGap:24},children:[s.jsx(w,{title:t.title,iconName:t.iconName,lead:t.pitch,children:s.jsx(p,{className:n.subtext,children:t.features.join(" · ")})}),s.jsx(N,{files:t.files}),s.jsx("section",{className:n.runner,"aria-label":t.title,children:s.jsx(b,{...d,seedCode:t.files,dataset:t.dataset,tabs:t.dataset?["preview","code","data"]:["preview","code"],demo:t.demo,assistant:{suggestions:t.suggestions,knowledge:t.knowledge}})}),s.jsxs(l,{as:"section","aria-label":"Your app",tokens:{childrenGap:8},children:[s.jsxs(l,{horizontal:!0,wrap:!0,verticalAlign:"baseline",horizontalAlign:"space-between",tokens:{childrenGap:8},children:[s.jsx("h2",{className:n.sectionTitle,children:"Your app"}),s.jsx(p,{className:`${n.code} ${n.subtext}`,children:"npm install && npm run dev"})]}),s.jsxs(p,{className:n.subtext,children:["Built with ",s.jsx("span",{className:n.code,children:t.builtWith.join(", ")})]}),s.jsx(G,{files:r})]}),s.jsxs(l,{horizontal:!0,horizontalAlign:"space-between",className:n.nav,children:[e.previous?s.jsxs(x,{href:h(e.previous.id),target:"_top",children:["← ",e.previous.title]}):s.jsx("span",{}),e.next?s.jsxs(x,{href:h(e.next.id),target:"_top",children:[e.next.title," →"]}):s.jsx("span",{})]})]})};export{U as D};
