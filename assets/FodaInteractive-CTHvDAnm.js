import{j as e,aP as u,aA as b,aE as g,a as f,A as h,m as j,X as v,aD as y}from"./ui-_pyy6ILf.js";import{r as x}from"./vendor-BNmGOV-a.js";import{T as q}from"./ToolLayout-DpCq1ZQj.js";import"./index-DOZAaes0.js";import"./AdSpace-Chg5xl54.js";import"./firebase-lVPKVBIY.js";const z={restaurante:{fortalezas:["Comida casera auténtica","Ubicación céntrica","Personal amable"],debilidades:["Local pequeño","Sin delivery propio","Poco marketing en redes"],oportunidades:["Crear menú ejecutivo","Alianzas con oficinas cercanas","Vender por apps"],amenazas:["Competencia de franquicias","Aumento costo insumos","Obras en la calle"]},tienda:{fortalezas:["Productos exclusivos","Buena atención post-venta"],debilidades:["Stock limitado","Web lenta"],oportunidades:["Importar nuevas marcas","Vender en Instagram Live"],amenazas:["Guerra de precios online","Robos hormiga"]}},S=()=>{const[s,c]=x.useState(()=>{const a=localStorage.getItem("arqfloweb_foda_data");return a?JSON.parse(a):{fortalezas:[],debilidades:[],oportunidades:[],amenazas:[]}});x.useEffect(()=>{localStorage.setItem("arqfloweb_foda_data",JSON.stringify(s))},[s]);const[t,i]=x.useState({f:"",d:"",o:"",a:""}),d=(a,r)=>{t[r].trim()&&(c(o=>({...o,[a]:[...o[a],{id:Date.now(),text:t[r]}]})),i(o=>({...o,[r]:""})))},l=(a,r)=>{c(o=>({...o,[a]:o[a].filter(n=>n.id!==r)}))},p=a=>{if(window.confirm("¿Cargar ejemplo? Esto borrará tus datos actuales.")){const r=z[a];c({fortalezas:r.fortalezas.map((o,n)=>({id:n+"f",text:o})),debilidades:r.debilidades.map((o,n)=>({id:n+"d",text:o})),oportunidades:r.oportunidades.map((o,n)=>({id:n+"o",text:o})),amenazas:r.amenazas.map((o,n)=>({id:n+"a",text:o}))})}};return e.jsxs(q,{title:"Análisis FODA Interactivo",wide:!0,children:[e.jsxs("div",{className:"foda-container",children:[e.jsxs("div",{className:"foda-tools",children:[e.jsxs("div",{className:"toolbox-card",children:[e.jsxs("h3",{children:[e.jsx(u,{size:18})," Inspiración"]}),e.jsx("p",{children:"¿No sabes por dónde empezar? Carga una plantilla:"}),e.jsxs("div",{className:"preset-buttons",children:[e.jsx("button",{onClick:()=>p("restaurante"),children:"🏢 Restaurante"}),e.jsx("button",{onClick:()=>p("tienda"),children:"🛍️ Tienda Retail"})]})]}),e.jsxs("div",{className:"toolbox-card help-card",children:[e.jsx("h3",{children:"¿Qué es esto?"}),e.jsxs("p",{children:["El FODA te ayuda a saber dónde estás parado. Las Fortalezas y Debilidades son ",e.jsx("strong",{children:"INTERNAS"})," (tú las controlas), las Oportunidades y Amenazas son ",e.jsx("strong",{children:"EXTERNAS"})," (el mercado)."]})]})]}),e.jsxs("div",{className:"foda-matrix",children:[e.jsxs("div",{className:"matrix-row",children:[e.jsx(m,{title:"Fortalezas",icon:b,color:"#2ecc71",items:s.fortalezas,inputVal:t.f,onInputChange:a=>i({...t,f:a}),onAdd:()=>d("fortalezas","f"),onRemove:a=>l("fortalezas",a),hint:"Lo que haces mejor que nadie. (Interno)"}),e.jsx(m,{title:"Debilidades",icon:g,color:"#e74c3c",items:s.debilidades,inputVal:t.d,onInputChange:a=>i({...t,d:a}),onAdd:()=>d("debilidades","d"),onRemove:a=>l("debilidades",a),hint:"Lo que te frena o te falta. (Interno)"})]}),e.jsxs("div",{className:"matrix-row",children:[e.jsx(m,{title:"Oportunidades",icon:u,color:"#f1c40f",items:s.oportunidades,inputVal:t.o,onInputChange:a=>i({...t,o:a}),onAdd:()=>d("oportunidades","o"),onRemove:a=>l("oportunidades",a),hint:"Tendencias que puedes aprovechar. (Externo)"}),e.jsx(m,{title:"Amenazas",icon:f,color:"#9b59b6",items:s.amenazas,inputVal:t.a,onInputChange:a=>i({...t,a}),onAdd:()=>d("amenazas","a"),onRemove:a=>l("amenazas",a),hint:"Peligros del entorno o competencia. (Externo)"})]})]})]}),e.jsx("style",{children:`
                .foda-container {
                    display: grid;
                    grid-template-columns: 250px 1fr;
                    gap: 2rem;
                    max-width: 1200px;
                    margin: 0 auto;
                }
                
                .toolbox-card {
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.1);
                    padding: 1.5rem;
                    border-radius: 12px;
                    margin-bottom: 1rem;
                }
                .toolbox-card h3 { display: flex; align-items: center; gap: 8px; font-size: 1rem; margin-bottom: 10px; color: white; }
                .toolbox-card p { font-size: 0.85rem; color: #aaa; margin-bottom: 1rem; line-height: 1.5; }
                
                .preset-buttons { display: flex; flex-direction: column; gap: 8px; }
                .preset-buttons button {
                    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
                    color: white; padding: 10px; border-radius: 8px; cursor: pointer; text-align: left;
                    transition: all 0.2s;
                }
                .preset-buttons button:hover { background: var(--primary); color: black; }
                
                .help-card { background: rgba(0, 240, 255, 0.05); border-color: rgba(0, 240, 255, 0.2); }

                /* MATRIX STYLES */
                .foda-matrix { display: flex; flex-direction: column; gap: 20px; }
                .matrix-row { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
                
                .quadrant {
                    background: rgba(20, 20, 30, 0.8);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 16px;
                    padding: 1.5rem;
                    border-top: 4px solid var(--q-color);
                    display: flex; flex-direction: column;
                    min-height: 300px;
                }
                
                .quad-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; }
                .q-title { display: flex; align-items: center; gap: 10px; font-size: 1.2rem; font-weight: bold; color: white; }
                .q-hint { font-size: 0.75rem; color: #666; font-style: italic; }

                .q-list { flex: 1; display: flex; flex-direction: column; gap: 8px; margin-bottom: 1rem; }
                .q-item {
                    background: rgba(255,255,255,0.05);
                    padding: 8px 12px; border-radius: 8px;
                    display: flex; justify-content: space-between; align-items: center;
                    border-left: 2px solid var(--q-color);
                    font-size: 0.9rem;
                }
                .btn-del { background: none; border: none; color: #666; cursor: pointer; opacity: 0; transition: opacity 0.2s; }
                .q-item:hover .btn-del { opacity: 1; }
                .btn-del:hover { color: #e74c3c; }

                .q-input { display: flex; gap: 8px; }
                .q-input input {
                    flex: 1;
                    background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1);
                    color: white; padding: 10px; border-radius: 8px; outline: none;
                }
                .q-input input:focus { border-color: var(--q-color); }
                .btn-add { background: var(--q-color); border: none; width: 40px; border-radius: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; color: black; }

                @media (max-width: 900px) {
                    .foda-container { grid-template-columns: 1fr; }
                    .matrix-row { grid-template-columns: 1fr; }
                }
            `})]})},m=({title:s,icon:c,color:t,items:i,inputVal:d,onInputChange:l,onAdd:p,onRemove:a,hint:r})=>e.jsxs("div",{className:"quadrant",style:{"--q-color":t},children:[e.jsxs("div",{className:"quad-header",children:[e.jsxs("div",{className:"q-title",children:[e.jsx(c,{size:20,color:t})," ",s]}),e.jsx("div",{className:"q-count",style:{color:t,fontWeight:"bold"},children:i.length})]}),e.jsxs("div",{className:"q-list",children:[e.jsx(h,{children:i.map(o=>e.jsxs(j.div,{className:"q-item",initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},exit:{opacity:0,x:-10},children:[e.jsx("span",{children:o.text}),e.jsx("button",{className:"btn-del",onClick:()=>a(o.id),children:e.jsx(v,{size:14})})]},o.id))}),i.length===0&&e.jsx("span",{className:"q-hint",style:{alignSelf:"center",marginTop:"20px",opacity:.5},children:r})]}),e.jsxs("div",{className:"q-input",children:[e.jsx("input",{placeholder:"Escribe y presiona Enter...",value:d,onChange:o=>l(o.target.value),onKeyDown:o=>o.key==="Enter"&&p()}),e.jsx("button",{className:"btn-add",onClick:p,children:e.jsx(y,{size:20})})]})]});export{S as default};
