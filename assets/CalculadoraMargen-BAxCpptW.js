import{j as e,g as F,aM as D,aN as G,aH as H,aD as q,aO as C,X as B,aA as V,a4 as U,i as Y}from"./ui-_pyy6ILf.js";import{r as s}from"./vendor-BNmGOV-a.js";import{T as X}from"./ToolLayout-DpCq1ZQj.js";import{B as S}from"./index-DOZAaes0.js";import"./AdSpace-Chg5xl54.js";import"./firebase-lVPKVBIY.js";const ee=()=>{const[n,b]=s.useState("standard"),[c,M]=s.useState(!0),[d,m]=s.useState("math"),[j,E]=s.useState(""),[l,u]=s.useState([{id:1,name:"",cost:""}]),[o,g]=s.useState({hours:"",rate:""}),[f,z]=s.useState(0),[v,R]=s.useState(""),[N,T]=s.useState("160"),[y,x]=s.useState(!1),[w,A]=s.useState(""),[p,h]=s.useState(null);s.useEffect(()=>{if(n==="maker"){const a=l.reduce((t,i)=>t+(parseFloat(i.cost)||0),0),r=(parseFloat(o.hours)||0)*(parseFloat(o.rate)||0);z(a+r)}},[l,o,n]);const $=()=>{let a=0;n==="standard"?a=parseFloat(j):a=f;const r=parseFloat(w);if(isNaN(a)||a<=0)return alert("Por favor ingresa un costo válido.");if(isNaN(r))return alert("Por favor ingresa un margen válido.");if(r>=100)return alert("El margen no puede ser 100% o superior");const t=a/(1-r/100),i=t-a,P=i/a*100;h({price:Math.round(t).toLocaleString("es-CL"),profit:Math.round(i).toLocaleString("es-CL"),markup:Math.round(P),marginPercent:r,costBase:Math.round(a).toLocaleString("es-CL")})},L=()=>u([...l,{id:Date.now(),name:"",cost:""}]),O=a=>u(l.filter(r=>r.id!==a)),k=(a,r,t)=>{u(l.map(i=>i.id===a?{...i,[r]:t}:i))},I=()=>{const a=parseFloat(v),r=parseFloat(N);if(a&&r){const t=Math.round(a/r);g({...o,rate:t.toString()}),x(!1)}};return e.jsxs(X,{title:"Calculadora de Margen Estratégica",children:[e.jsxs("div",{className:"margin-tool-wrapper",children:[e.jsxs("div",{className:"tool-controls",children:[e.jsxs("div",{className:"mode-switcher-compact",children:[e.jsxs("button",{className:`mode-btn ${n==="standard"?"active":""}`,onClick:()=>{b("standard"),h(null)},children:[e.jsx(F,{size:16})," Rápido"]}),e.jsxs("button",{className:`mode-btn ${n==="maker"?"active":""}`,onClick:()=>{b("maker"),h(null)},children:[e.jsx(D,{size:16})," Artesano"]})]}),e.jsxs("button",{className:`toggle-help-btn ${c?"active":""}`,onClick:()=>M(!c),children:[e.jsx(G,{size:18})," ",c?"Ocultar Guía":"Ver Guía y Ejemplos"]})]}),e.jsxs("div",{className:`calculator-layout ${c?"split-view":"centered-view"}`,children:[e.jsxs("div",{className:"glass-card calculator-input fade-in",children:[e.jsx("h3",{className:"section-title",children:n==="standard"?"Revendedor / Compra-Venta":"Creador / Fabricante"}),n==="standard"?e.jsxs("div",{className:"form-group",children:[e.jsx("label",{children:"COSTO TOTAL ($)"}),e.jsxs("div",{className:"input-with-icon",children:[e.jsx("span",{className:"currency",children:"$"}),e.jsx("input",{type:"number",className:"form-input",value:j,onChange:a=>E(a.target.value),placeholder:"Ej: 25.000"})]}),e.jsx("small",{className:"input-hint",children:"Costo de compra del producto listo."})]}):e.jsxs("div",{className:"maker-form",children:[e.jsx("h3",{className:"sub-header",children:"1. Materiales"}),e.jsxs("div",{className:"materials-list",children:[l.map((a,r)=>e.jsxs("div",{className:"material-row",children:[e.jsx("input",{placeholder:`Item ${r+1}`,className:"mat-name",value:a.name,onChange:t=>k(a.id,"name",t.target.value)}),e.jsx("input",{type:"number",placeholder:"$ Costo",className:"mat-cost",value:a.cost,onChange:t=>k(a.id,"cost",t.target.value)}),l.length>1&&e.jsx("button",{onClick:()=>O(a.id),className:"btn-icon",children:e.jsx(H,{size:16})})]},a.id)),e.jsxs("button",{onClick:L,className:"btn-text-add",children:[e.jsx(q,{size:16})," Agregar fila"]})]}),e.jsxs("div",{className:"labor-header-group mt-4",children:[e.jsx("h3",{className:"sub-header mb-0",children:"2. Mano de Obra"}),e.jsxs("button",{className:"help-link",onClick:()=>x(!y),children:[e.jsx(C,{size:14})," Calcular mi valor hora"]})]}),y&&e.jsxs("div",{className:"rate-popup-inline",children:[e.jsxs("div",{className:"popup-header",children:[e.jsx("span",{children:"Calculadora Rápida"}),e.jsx("button",{onClick:()=>x(!1),children:e.jsx(B,{size:14})})]}),e.jsxs("div",{className:"popup-body",children:[e.jsx("input",{placeholder:"Sueldo deseado (ej: 800.000)",type:"number",value:v,onChange:a=>R(a.target.value)}),e.jsx("input",{placeholder:"Horas mes (ej: 160)",type:"number",value:N,onChange:a=>T(a.target.value)}),e.jsx(S,{size:"sm",onClick:I,children:"Aplicar Valor"})]})]}),e.jsxs("div",{className:"labor-grid",children:[e.jsxs("div",{className:"form-group mb-0",children:[e.jsx("label",{children:"TUS HORAS"}),e.jsx("div",{className:"input-with-icon",children:e.jsx("input",{type:"number",value:o.hours,onChange:a=>g({...o,hours:a.target.value}),placeholder:"0"})})]}),e.jsxs("div",{className:"form-group mb-0",children:[e.jsx("label",{children:"VALOR HORA ($)"}),e.jsx("div",{className:"input-with-icon",children:e.jsx("input",{type:"number",value:o.rate,onChange:a=>g({...o,rate:a.target.value}),placeholder:"5000"})})]})]}),e.jsxs("div",{className:"cost-summary mt-4",children:[e.jsx("span",{children:"Costo Base (Mat + MO):"}),e.jsxs("span",{className:"cost-val",children:["$",f.toLocaleString("es-CL")]})]})]}),e.jsxs("div",{className:"form-group mt-4",children:[e.jsx("label",{children:"MARGEN EMPRESA (%)"}),e.jsxs("div",{className:"input-with-icon",children:[e.jsx("input",{type:"number",className:"form-input",value:w,onChange:a=>A(a.target.value),placeholder:"Ej: 30"}),e.jsx("span",{className:"percent",children:"%"})]})]}),e.jsxs(S,{onClick:$,className:"btn-main-calc",children:[e.jsx(V,{size:20})," Calcular Precio"]}),p&&e.jsxs("div",{className:"big-result-card bounce-in",children:[e.jsxs("div",{className:"result-main",children:[e.jsx("label",{children:"PRECIO DE VENTA"}),e.jsxs("div",{className:"main-price",children:["$",p.price]})]}),e.jsxs("div",{className:"result-stats",children:[e.jsxs("div",{className:"stat-item",children:[e.jsx("span",{className:"stat-label",children:"Costo"}),e.jsxs("span",{className:"stat-value",children:["$",p.costBase]})]}),e.jsxs("div",{className:"stat-item",children:[e.jsx("span",{className:"stat-label",children:"Ganancia"}),e.jsxs("span",{className:"stat-value profit",children:["+$",p.profit]})]})]})]})]}),c&&e.jsxs("div",{className:"guide-panel fade-in-right",children:[e.jsxs("div",{className:"guide-tabs",children:[e.jsx("button",{className:`g-tab ${d==="math"?"active":""}`,onClick:()=>m("math"),children:"La Fórmula"}),e.jsx("button",{className:`g-tab ${d==="salary"?"active":""}`,onClick:()=>m("salary"),children:"Sueldos"}),e.jsx("button",{className:`g-tab ${d==="growth"?"active":""}`,onClick:()=>m("growth"),children:"Estrategia"})]}),e.jsxs("div",{className:"guide-content",children:[d==="math"&&e.jsxs(e.Fragment,{children:[e.jsxs("h4",{children:[e.jsx(U,{size:18})," Matemáticas del Margen"]}),e.jsx("p",{children:"Muchos cometen el error de sumar el porcentaje (Markup). Aquí te mostramos por qué está mal con un ejemplo práctico:"}),e.jsxs("div",{className:"example-box",children:[e.jsx("strong",{children:"Ejemplo: Producto Costo $10.000"}),e.jsxs("div",{className:"ex-row bad",children:[e.jsx("span",{children:"❌ Markup (+30%)"}),e.jsx("span",{children:"$10.000 + $3.000 = $13.000"}),e.jsx("small",{children:"Ganancia real sobre venta: 23% (Muy poco)"})]}),e.jsxs("div",{className:"ex-row good",children:[e.jsx("span",{children:"✅ Margen (30%)"}),e.jsx("span",{children:"$10.000 / 0.70 = $14.285"}),e.jsx("small",{children:"Ganancia real sobre venta: 30% (Correcto)"})]})]}),e.jsxs("p",{className:"guide-tip",children:[e.jsx("strong",{children:"Regla de oro:"})," Si quieres que te quede el 30% en el bolsillo del total vendido, debes DIVIDIR, no sumar."]})]}),d==="salary"&&e.jsxs(e.Fragment,{children:[e.jsxs("h4",{children:[e.jsx(C,{size:18})," Tu Sueldo vs Tu Ganancia"]}),e.jsx("p",{children:"El error #1 de las PyMEs es mezclar las platas. Aquí tienes cómo separarlas:"}),e.jsxs("div",{className:"concept-list",children:[e.jsxs("div",{className:"c-item",children:[e.jsx("div",{className:"c-head",children:"💰 Mano de Obra (Sueldo)"}),e.jsx("p",{children:"Es un COSTO. Te pagas a ti mismo por las horas trabajadas. Con esto pagas tu arriendo personal y comida."})]}),e.jsxs("div",{className:"c-item highlight",children:[e.jsx("div",{className:"c-head",children:"📈 Margen (Utilidad)"}),e.jsx("p",{children:"Es ganancia para la EMPRESA. No se toca para gastos personales. Sirve para crecer, comprar máquinas o publicidad."})]})]})]}),d==="growth"&&e.jsxs(e.Fragment,{children:[e.jsxs("h4",{children:[e.jsx(Y,{size:18})," Modelos de Negocio"]}),e.jsx("p",{children:"Dependiendo de qué haces, tu foco debe cambiar:"}),e.jsxs("div",{className:"strategy-cards",children:[e.jsxs("div",{className:"s-card",children:[e.jsx("h5",{children:"🛒 Revendedor"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Tu riesgo es el stock parado."}),e.jsx("li",{children:"Mejora tus compras y rota rápido el inventario."})]})]}),e.jsxs("div",{className:"s-card",children:[e.jsx("h5",{children:"🔨 Artesano / Maker"}),e.jsxs("ul",{children:[e.jsx("li",{children:"Tu riesgo es trabajar gratis."}),e.jsx("li",{children:"Cronometra tus tiempos. Si tardas 5 horas y cobras 2, pierdes dinero."})]})]})]})]})]})]})]})]}),e.jsx("style",{children:`
                /* LAYOUT SYSTEMS */
                .tool-container { max-width: 1200px !important; margin: 0 auto; transition: max-width 0.4s; }
                .margin-tool-wrapper { width: 100%; position: relative; padding-bottom: 2rem; }
                
                .tool-controls {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1.5rem;
                    background: rgba(255,255,255,0.03);
                    padding: 10px 20px;
                    border-radius: 50px;
                    border: 1px solid rgba(255,255,255,0.05);
                }

                .toggle-help-btn {
                    background: none; border: none; color: var(--primary); font-weight: 600; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 0.9rem;
                    text-transform: uppercase; letter-spacing: 1px;
                }
                .toggle-help-btn:hover { text-decoration: underline; }
                
                .mode-switcher-compact { display: flex; background: rgba(0,0,0,0.3); border-radius: 30px; padding: 4px; border: 1px solid rgba(255,255,255,0.1); }
                .mode-btn { background: none; border: none; color: #888; padding: 8px 16px; border-radius: 20px; cursor: pointer; display: flex; align-items: center; gap: 6px; font-size: 0.85rem; font-weight: 600; transition: all 0.2s; }
                .mode-btn.active { background: var(--primary); color: black; box-shadow: 0 2px 10px rgba(0, 240, 255, 0.2); }

                /* GRID SYSTEM */
                .calculator-layout {
                    display: grid;
                    gap: 2rem;
                    transition: all 0.4s ease;
                }
                .calculator-layout.centered-view {
                    grid-template-columns: 1fr;
                    max-width: 500px;
                    margin: 0 auto;
                }
                .calculator-layout.split-view {
                    grid-template-columns: 1fr 1fr;
                }

                /* GLASS CARD */
                .glass-card { background: rgba(255, 255, 255, 0.03); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 20px; padding: 2rem; box-shadow: 0 10px 30px rgba(0,0,0,0.2); }
                
                /* GUIDE PANEL */
                .guide-panel {
                    background: rgba(15, 23, 42, 0.6);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 20px;
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    height: fit-content;
                }
                .guide-tabs { display: flex; gap: 10px; margin-bottom: 1.5rem; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 1rem; }
                .g-tab { background: none; border: none; color: #666; font-weight: 600; cursor: pointer; padding: 5px 10px; border-radius: 8px; transition: all 0.2s; }
                .g-tab:hover { color: white; background: rgba(255,255,255,0.05); }
                .g-tab.active { color: var(--primary); background: rgba(0, 240, 255, 0.1); }

                .guide-content h4 { color: white; display: flex; align-items: center; gap: 10px; font-size: 1.2rem; margin-bottom: 1rem; }
                .guide-content p { color: #aaa; font-size: 0.9rem; line-height: 1.6; margin-bottom: 1.5rem; }

                .example-box { background: rgba(0,0,0,0.2); padding: 1rem; border-radius: 12px; border-left: 3px solid var(--primary); margin-bottom: 1rem; }
                .ex-row { display: flex; flex-direction: column; padding: 8px; border-radius: 6px; margin-top: 8px; }
                .ex-row.bad { background: rgba(255, 95, 86, 0.1); border: 1px solid rgba(255, 95, 86, 0.2); }
                .ex-row.good { background: rgba(46, 204, 113, 0.1); border: 1px solid rgba(46, 204, 113, 0.2); }
                .ex-row span { font-size: 0.85rem; color: white; display: block; }
                .ex-row small { font-size: 0.75rem; color: #ccc; margin-top: 4px; }

                .concept-list { display: flex; flex-direction: column; gap: 1rem; }
                .c-item { background: rgba(255,255,255,0.02); padding: 1rem; border-radius: 10px; }
                .c-item.highlight { border: 1px solid rgba(0,240,255,0.3); background: rgba(0,240,255,0.05); }
                .c-head { font-weight: bold; color: white; margin-bottom: 0.5rem; }
                
                .strategy-cards { display: grid; gap: 1rem; }
                .s-card { background: rgba(255,255,255,0.02); padding: 1rem; border-radius: 10px; }
                .s-card h5 { color: white; margin-bottom: 0.5rem; }
                .s-card ul { padding-left: 1.2rem; margin: 0; color: #999; font-size: 0.85rem; }
                .s-card li { margin-bottom: 4px; }

                /* HELPERS & ANIMATIONS */
                .section-title { font-size: 1rem; text-transform: uppercase; letter-spacing: 2px; color: var(--text-accent); margin-bottom: 1.5rem; text-align: center; }
                .input-with-icon { display: flex; align-items: center; background: rgba(0,0,0,0.3); border: 1px solid var(--border); border-radius: 10px; padding: 0 1rem; transition: border-color 0.3s; }
                .input-with-icon:focus-within { border-color: var(--primary); }
                .input-with-icon input { flex: 1; background: transparent; border: none; padding: 0.8rem; color: white; font-size: 1rem; outline: none; }
                .currency, .percent { color: var(--primary); font-weight: bold; margin-right: 8px; }
                .btn-main-calc { width: 100%; margin-top: 1.5rem; }

                .rate-popup-inline {
                    background: var(--bg-secondary);
                    border: 1px solid var(--primary);
                    padding: 15px;
                    border-radius: 12px;
                    margin-bottom: 1.5rem;
                    animation: fadeIn 0.3s ease;
                }
                .popup-header { display: flex; justify-content: space-between; margin-bottom: 10px; color: var(--primary); font-weight: bold; font-size: 0.85rem; }
                .popup-body { display: flex; flex-direction: column; gap: 8px; }
                .popup-body input { background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.2); padding: 8px; color: white; border-radius: 6px; font-size: 0.9rem; }

                .material-row, .mat-name, .mat-cost { margin-bottom: 5px; }
                .mat-name, .mat-cost { padding: 8px; background: rgba(0,0,0,0.3); border: 1px solid rgba(255,255,255,0.1); border-radius: 6px; color: white; }
                .mat-name { width: 60%; } .mat-cost { width: 30%; }
                .material-row { display: flex; gap: 5px; align-items: center; }
                
                .labor-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 10px; }
                .form-group label { display: block; font-size: 0.7rem; color: #888; font-weight: bold; margin-bottom: 5px; }
                
                .fade-in-right { animation: fadeInRight 0.5s ease; }
                @keyframes fadeInRight { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
                .fade-in { animation: fadeIn 0.5s ease; }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

                .big-result-card { margin-top: 2rem; background: linear-gradient(135deg, rgba(0, 240, 255, 0.1), rgba(0, 240, 255, 0.02)); border: 1px solid rgba(0, 240, 255, 0.2); padding: 1.5rem; border-radius: 15px; text-align: center; }
                .main-price { font-size: 2.2rem; font-weight: 800; color: var(--primary); margin: 0.5rem 0 1.5rem; }
                .result-stats { display: flex; justify-content: space-around; border-top: 1px solid rgba(255,255,255,0.05); padding-top: 1rem; }
                .stat-value { font-weight: bold; color: white; }
                .stat-value.profit { color: #2ecc71; }
                
                @media (max-width: 900px) {
                    .calculator-layout.split-view { grid-template-columns: 1fr; }
                    .guide-panel { order: 2; }
                }
            `})]})};export{ee as default};
