import{j as e,aP as L,X as z,P,aQ as N,aR as R,aH as A,aD as D,al as U}from"./ui-_pyy6ILf.js";import{r as l}from"./vendor-BNmGOV-a.js";import{T as O}from"./ToolLayout-DpCq1ZQj.js";import{B as $}from"./index-DOZAaes0.js";import"./AdSpace-Chg5xl54.js";import"./firebase-lVPKVBIY.js";const B=()=>{const[d,g]=l.useState("modern"),[n,w]=l.useState(null),[y,C]=l.useState(!0),[s,b]=l.useState({nombre:"Tu Empresa Creativa",rut:"76.xxx.xxx-k",direccion:"Av. Providencia 1234, Of 505",contacto:"+56 9 1234 5678",web:"www.tuweb.com"}),[i,u]=l.useState({nombre:"Cliente Ejemplo S.A.",rut:"96.xxx.xxx-k",direccion:"Santiago Centro",fecha:new Date().toISOString().split("T")[0]}),[o,m]=l.useState([{desc:"Servicio Principal (Ej: Desarrollo Web)",details:'Tip: Describe los entregables clave aquí. Ej: "Incluye Home, Contacto, Diseño Responsive y SEO básico".',cant:1,precio:35e4,image:null},{desc:"Servicio Secundario (Ej: Hosting Anual)",details:"Tip: Separa los costos recurrentes o materiales.",cant:1,precio:6e4,image:null}]),[p,S]=l.useState("Validez de la oferta: 15 días hábiles. Forma de pago: 50% al inicio, 50% contra entrega."),k=a=>{const t=a.target.files[0];if(t){const r=new FileReader;r.onloadend=()=>w(r.result),r.readAsDataURL(t)}},I=()=>m([...o,{desc:"",details:"",cant:1,precio:0,image:null}]),T=a=>m(o.filter((t,r)=>r!==a)),x=(a,t,r)=>{const c=[...o];c[a][t]=r,m(c)},E=(a,t)=>{const r=t.target.files[0];if(r){const c=new FileReader;c.onloadend=()=>{const v=[...o];v[a].image=c.result,m(v)},c.readAsDataURL(r)}},h=()=>o.reduce((a,t)=>a+t.cant*t.precio,0),j=()=>Math.round(h()/1.19),f=()=>h()-j();return e.jsxs(O,{title:"Generador de Presupuestos PRO",children:[e.jsxs("div",{className:"budget-split-view no-print notranslate",translate:"no",children:[e.jsxs("div",{className:"budget-editor",children:[y&&e.jsxs("div",{className:"tips-card",children:[e.jsxs("div",{className:"tips-header",children:[e.jsxs("span",{children:[e.jsx(L,{size:16})," Tips para un Presupuesto Irresistible"]}),e.jsx("button",{onClick:()=>C(!1),className:"btn-close-tips",children:e.jsx(z,{size:14})})]}),e.jsxs("ul",{className:"tips-list",children:[e.jsxs("li",{children:[e.jsx("strong",{children:"Claridad:"})," Detalla lo que incluyes."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Visual:"})," ¡Nuevo! Ahora puedes subir fotos a cada item."]}),e.jsxs("li",{children:[e.jsx("strong",{children:"Color:"})," El PDF ahora imprime con colores de alta calidad."]})]})]}),e.jsxs("div",{className:"editor-section",children:[e.jsxs("h3",{children:[e.jsx(P,{size:18})," Estilo de Plantilla"]}),e.jsxs("div",{className:"template-selector",children:[e.jsx("button",{className:`tpl-btn ${d==="modern"?"active":""}`,onClick:()=>g("modern"),children:"Moderno"}),e.jsx("button",{className:`tpl-btn ${d==="classic"?"active":""}`,onClick:()=>g("classic"),children:"Clásico"}),e.jsx("button",{className:`tpl-btn ${d==="construction"?"active":""}`,onClick:()=>g("construction"),children:"Obra"})]})]}),e.jsxs("div",{className:"editor-section",children:[e.jsxs("h3",{children:[e.jsx(N,{size:18})," Datos de tu Empresa"]}),e.jsxs("div",{className:"logo-upload",children:[e.jsxs("label",{className:"btn-upload",children:[e.jsx(R,{size:16})," Subir Logotipo",e.jsx("input",{type:"file",accept:"image/*",onChange:k,hidden:!0})]}),n&&e.jsx("img",{src:n,alt:"Logo",className:"mini-logo-preview"})]}),e.jsx("input",{className:"form-input mt-2",placeholder:"Ej: Arqfloweb Consultores",value:s.nombre,onChange:a=>b({...s,nombre:a.target.value})}),e.jsx("input",{className:"form-input mt-2",placeholder:"RUT Empresa",value:s.rut,onChange:a=>b({...s,rut:a.target.value})}),e.jsx("input",{className:"form-input mt-2",placeholder:"Dirección Comercial",value:s.direccion,onChange:a=>b({...s,direccion:a.target.value})})]}),e.jsxs("div",{className:"editor-section",children:[e.jsx("h3",{children:"Datos del Cliente"}),e.jsx("input",{className:"form-input",placeholder:"Nombre o Razón Social del Cliente",value:i.nombre,onChange:a=>u({...i,nombre:a.target.value})}),e.jsx("input",{className:"form-input mt-2",placeholder:"RUT Cliente",value:i.rut,onChange:a=>u({...i,rut:a.target.value})}),e.jsx("input",{type:"date",className:"form-input mt-2",value:i.fecha,onChange:a=>u({...i,fecha:a.target.value})})]}),e.jsxs("div",{className:"editor-section",children:[e.jsx("h3",{children:"Items"}),o.map((a,t)=>e.jsxs("div",{className:"item-card-editor",children:[e.jsxs("div",{className:"item-header",children:[e.jsx("input",{className:"form-input",placeholder:"Título Item",value:a.desc,onChange:r=>x(t,"desc",r.target.value)}),e.jsx("button",{onClick:()=>T(t),className:"btn-icon-danger",children:e.jsx(A,{size:16})})]}),e.jsx("textarea",{className:"form-input mt-2",placeholder:"Detalles...",rows:"2",value:a.details,onChange:r=>x(t,"details",r.target.value)}),e.jsxs("div",{className:"item-controls mt-2",children:[e.jsxs("label",{className:"btn-mini-upload",children:[e.jsx(N,{size:14})," ",a.image?"Cambiar Imagen":"Añadir Imagen",e.jsx("input",{type:"file",accept:"image/*",onChange:r=>E(t,r),hidden:!0})]}),a.image&&e.jsx("span",{className:"image-status-ok",children:"Imagen cargada"})]}),e.jsxs("div",{className:"item-math mt-3",children:[e.jsxs("div",{className:"math-field",children:[e.jsx("label",{children:"Cant."}),e.jsx("input",{type:"number",className:"form-input",value:a.cant,onChange:r=>x(t,"cant",parseInt(r.target.value)||0)})]}),e.jsxs("div",{className:"math-field",children:[e.jsx("label",{children:"Precio Unitario ($)"}),e.jsx("input",{type:"number",className:"form-input",placeholder:"0",value:a.precio,onChange:r=>x(t,"precio",parseFloat(r.target.value)||0)})]})]})]},t)),e.jsxs("button",{onClick:I,className:"btn-add-item",children:[e.jsx(D,{size:16})," Agregar Item"]})]}),e.jsxs("div",{className:"editor-section",children:[e.jsx("h3",{children:"Notas"}),e.jsx("textarea",{className:"form-input",placeholder:"Condiciones...",rows:"3",value:p,onChange:a=>S(a.target.value)})]}),e.jsxs($,{onClick:()=>window.print(),style:{width:"100%",marginTop:"1rem"},children:[e.jsx(U,{size:18})," Imprimir PDF"]})]}),e.jsxs("div",{className:"budget-preview-container",children:[e.jsx("div",{className:"preview-label",children:"Documento Digital (Vista Previa)"}),e.jsx("div",{className:"paper-scaler",children:e.jsxs("div",{className:`preview-paper template-${d}`,children:[e.jsxs("div",{className:"paper-header",children:[e.jsxs("div",{className:"paper-brand",children:[n&&e.jsx("img",{src:n,alt:"Logo",className:"paper-logo"}),e.jsxs("div",{className:"brand-text",children:[e.jsx("h1",{children:s.nombre||"Tu Empresa"}),e.jsx("p",{children:s.rut}),e.jsx("p",{children:s.direccion})]})]}),e.jsxs("div",{className:"paper-meta",children:[e.jsx("h2",{children:"PRESUPUESTO"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Fecha:"})," ",i.fecha]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Cliente:"})," ",i.nombre]}),e.jsxs("p",{children:[e.jsx("strong",{children:"RUT:"})," ",i.rut]})]})]}),e.jsxs("table",{className:"paper-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"th-desc",children:"Descripción"}),e.jsx("th",{className:"th-center",children:"Cant."}),e.jsx("th",{className:"th-right",children:"Precio"}),e.jsx("th",{className:"th-right",children:"Total"})]})}),e.jsx("tbody",{children:o.map((a,t)=>e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{className:"td-title",children:a.desc||"Item "+(t+1)}),a.details&&e.jsx("div",{className:"td-details",children:a.details}),a.image&&e.jsx("img",{src:a.image,className:"td-image-preview",alt:"Item"})]}),e.jsx("td",{className:"td-center",children:a.cant}),e.jsxs("td",{className:"td-right",children:["$",a.precio.toLocaleString()]}),e.jsxs("td",{className:"td-right",children:["$",(a.cant*a.precio).toLocaleString()]})]},t))})]}),e.jsxs("div",{className:"paper-body-bottom",children:[p&&e.jsxs("div",{className:"paper-notes",children:[e.jsx("strong",{children:"Notas:"}),e.jsx("p",{children:p})]}),e.jsxs("div",{className:"paper-totals",children:[e.jsxs("div",{className:"total-row",children:[e.jsx("span",{children:"Neto:"}),e.jsxs("span",{children:["$",j().toLocaleString()]})]}),e.jsxs("div",{className:"total-row",children:[e.jsx("span",{children:"IVA (19%):"}),e.jsxs("span",{children:["$",f().toLocaleString()]})]}),e.jsxs("div",{className:"total-row main",children:[e.jsx("span",{children:"TOTAL:"}),e.jsxs("span",{children:["$",h().toLocaleString()]})]})]})]})]})})]})]}),e.jsxs("div",{className:`print-only template-${d} notranslate`,translate:"no",children:[e.jsxs("div",{className:"paper-header",children:[e.jsxs("div",{className:"paper-brand",children:[n&&e.jsx("img",{src:n,alt:"Logo",className:"paper-logo"}),e.jsxs("div",{className:"brand-text",children:[e.jsx("h1",{children:s.nombre||"Tu Empresa"}),e.jsx("p",{children:s.rut}),e.jsx("p",{children:s.direccion})]})]}),e.jsxs("div",{className:"paper-meta",children:[e.jsx("h2",{children:"PRESUPUESTO"}),e.jsxs("p",{children:[e.jsx("strong",{children:"Fecha:"})," ",i.fecha]}),e.jsxs("p",{children:[e.jsx("strong",{children:"Cliente:"})," ",i.nombre]}),e.jsxs("p",{children:[e.jsx("strong",{children:"RUT:"})," ",i.rut]})]})]}),e.jsxs("table",{className:"paper-table",children:[e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{className:"th-desc",children:"Descripción"}),e.jsx("th",{className:"th-center",children:"Cant."}),e.jsx("th",{className:"th-right",children:"Precio"}),e.jsx("th",{className:"th-right",children:"Total"})]})}),e.jsx("tbody",{children:o.map((a,t)=>e.jsxs("tr",{children:[e.jsxs("td",{children:[e.jsx("div",{className:"td-title",children:a.desc}),a.details&&e.jsx("div",{className:"td-details",children:a.details}),a.image&&e.jsx("img",{src:a.image,className:"td-image-print",alt:"Item"})]}),e.jsx("td",{className:"td-center",children:a.cant}),e.jsxs("td",{className:"td-right",children:["$",a.precio.toLocaleString()]}),e.jsxs("td",{className:"td-right",children:["$",(a.cant*a.precio).toLocaleString()]})]},t))})]}),e.jsxs("div",{className:"paper-body-bottom",children:[p&&e.jsxs("div",{className:"paper-notes",children:[e.jsx("strong",{children:"Notas:"}),e.jsx("p",{children:p})]}),e.jsxs("div",{className:"paper-totals",children:[e.jsxs("div",{className:"total-row",children:[e.jsx("span",{children:"Neto:"}),e.jsxs("span",{children:["$",j().toLocaleString()]})]}),e.jsxs("div",{className:"total-row",children:[e.jsx("span",{children:"IVA (19%):"}),e.jsxs("span",{children:["$",f().toLocaleString()]})]}),e.jsxs("div",{className:"total-row main",children:[e.jsx("span",{children:"TOTAL:"}),e.jsxs("span",{children:["$",h().toLocaleString()]})]})]})]})]}),e.jsx("style",{children:`
                /* CRITICAL OVERRIDE: BREAK OUT OF 600px LIMIT */
                .tool-container {
                    max-width: 100% !important; /* Force full width */
                    padding: 0 20px !important;
                }

                /* LAYOUT STRATEGY: MAXIMIZE SCREEN USAGE */
                .budget-split-view {
                    display: grid;
                    grid-template-columns: 1fr 1fr; /* Dividir pantalla en 2 mitades iguales */
                    gap: 1rem;
                    width: 100%;
                    height: calc(100vh - 120px); /* Usar altura disponible */
                    overflow: hidden; /* Evitar scroll en el body principal */
                }

                /* Mobile/Small Laptop Fallback */
                @media (max-width: 1200px) {
                    .budget-split-view {
                        display: block; /* Volver a flujo normal */
                        height: auto;
                        overflow: visible;
                    }
                    .budget-editor { margin-bottom: 2rem; width: 100%; height: auto; }
                    .budget-preview-container { width: 100%; height: auto; min-height: 500px; }
                }
                
                .budget-editor {
                    background: var(--bg-secondary);
                    padding: 1.5rem;
                    border-radius: 12px;
                    border: 1px solid var(--border);
                    height: 100%;
                    overflow-y: auto; /* Scroll interno independiente */
                }

                .budget-preview-container {
                    background: #525659;
                    border-radius: 12px;
                    height: 100%;
                    overflow-y: auto; /* Scroll interno independiente */
                    display: flex;
                    justify-content: center;
                    padding-top: 2rem;
                    padding-bottom: 2rem;
                }

                /* Template Selector */
                .template-selector { display: flex; gap: 10px; flex-wrap: wrap; }
                
                /* PREVIEW SCALING */
                .paper-scaler { 
                    transform-origin: top center; 
                    transition: transform 0.2s; 
                    margin-bottom: 2rem;
                }
                
                @media (max-width: 1600px) { .paper-scaler { transform: scale(0.9); } }
                @media (max-width: 1400px) { .paper-scaler { transform: scale(0.8); } }
                @media (max-width: 1200px) { .paper-scaler { transform: scale(0.7); margin-bottom: -20%; } }

                .tips-card { background: rgba(20,20,30,0.8); border-left: 4px solid #ffbd2e; border-radius: 8px; padding: 1rem; margin-bottom: 1.5rem; }
                .tips-list li { color: #ccc; font-size: 0.8rem; margin-bottom: 0.4rem; }
                
                .editor-section { 
                    margin-bottom: 2rem; 
                    background: rgba(255,255,255,0.03); 
                    padding: 1.2rem; 
                    border-radius: 12px; 
                }
                .editor-section h3 { 
                    font-size: 0.9rem; 
                    text-transform: uppercase; 
                    letter-spacing: 1px; 
                    color: var(--text-accent); 
                    margin-bottom: 1.2rem; 
                    display: flex; 
                    align-items: center; 
                    gap: 8px; 
                }
                
                .item-card-editor { 
                    background: rgba(0,0,0,0.2); 
                    padding: 1.2rem; 
                    border-radius: 10px; 
                    margin-bottom: 1.5rem; 
                    border-left: 4px solid var(--primary); 
                }
                
                .item-math { display: flex; gap: 15px; }
                .math-field { display: flex; flex-direction: column; gap: 5px; flex: 1; }
                .math-field label { font-size: 11px; color: var(--text-secondary); text-transform: uppercase; }

                .btn-icon-danger { color: #ff5f56; background: rgba(255,95,86,0.1); border:none; width: 28px; height: 28px; border-radius: 6px; cursor: pointer; display: flex; align-items: center; justify-content: center;}
                
                .preview-label {
                    position: absolute; top: 10px; left: 20px;
                    background: rgba(0,0,0,0.3); padding: 4px 12px;
                    border-radius: 20px; font-size: 11px; color: #888;
                    border: 1px solid rgba(255,255,255,0.1);
                }

                .btn-mini-upload { 
                    display: inline-flex; align-items: center; gap: 6px; 
                    background: rgba(255,255,255,0.08); padding: 6px 12px; 
                    border-radius: 6px; font-size: 12px; cursor: pointer; color: #ccc;
                    transition: all 0.2s;
                    border: 1px solid rgba(255,255,255,0.1);
                }
                .btn-mini-upload:hover { background: rgba(255,255,255,0.15); color: white; border-color: var(--primary); }
                .image-status-ok { color: #2ecc71; font-size: 11px; margin-left: 8px; }
                
                .preview-paper {
                    width: 21.59cm; height: 27.94cm; /* Letter */
                    padding: 1.5cm;
                    background-color: white !important;
                    color: black !important;
                    box-shadow: 0 0 20px rgba(0,0,0,0.5);
                    position: relative;
                }
                .preview-paper * { box-sizing: border-box; }
                .paper-table { width: 100%; border-collapse: collapse; margin: 20px 0; table-layout: fixed; }
                .paper-table th { text-align: left; padding: 8px; font-size: 11px; text-transform: uppercase; color: black; border-bottom: 2px solid black; }
                .paper-table td { padding: 10px 8px; vertical-align: top; color: black; border-bottom: 1px solid #eee; }
                .th-desc { width: 50%; } .th-center { width: 10%; text-align: center; } .th-right { width: 20%; text-align: right; }
                .td-center { text-align: center; } .td-right { text-align: right; }
                .td-image-preview, .td-image-print { display: block; max-width: 120px; max-height: 100px; margin-top: 8px; border-radius: 4px; object-fit: contain; }
                .paper-body-bottom { display: flex; justify-content: space-between; margin-top: 2rem; align-items: flex-start; }
                .paper-notes { width: 60%; font-size: 11px; background: #f9f9f9; padding: 10px; border-radius: 4px; }
                .paper-totals { width: 35%; }
                .total-row { display: flex; justify-content: space-between; font-size: 13px; margin-bottom: 4px; }
                .total-row.main { font-weight: bold; font-size: 16px; border-top: 2px solid black; padding-top: 8px; margin-top: 8px; }

                /* COLOR & STYLES INJECTION */
                .template-modern .paper-header { border-bottom: 4px solid #2563eb; padding-bottom: 20px; margin-bottom: 40px; display: flex; justify-content: space-between; }
                .template-modern h1 { font-family: 'Helvetica', sans-serif; font-weight: 800; font-size: 28px; color: #1e293b !important; text-transform: uppercase; margin: 0; }
                .template-modern h2 { color: #2563eb !important; letter-spacing: 2px; font-size: 14px; margin-bottom: 5px; }
                .template-modern .paper-table th { background-color: #f1f5f9 !important; color: #334155 !important; border-bottom: 2px solid #2563eb !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                .template-modern .total-row.main { color: #2563eb !important; border-top-color: #2563eb !important; }

                .template-classic .paper-header { text-align: center; border-bottom: 1px solid #ccc; padding-bottom: 30px; margin-bottom: 40px; }
                .template-classic h1 { font-family: 'Times New Roman', serif; font-size: 34px; color: #111 !important; margin-bottom: 5px; }
                .template-classic .paper-table th { border-bottom: 1px solid #000; font-family: serif; font-style: italic; background: none !important; }

                .template-construction .paper-header { background-color: #fff7ed !important; border-left: 8px solid #f97316 !important; padding: 20px; display: grid; grid-template-columns: 2fr 1fr; gap: 20px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                .template-construction h1 { font-family: 'Impact', sans-serif; font-size: 30px; color: #333 !important; letter-spacing: 1px; }
                .template-construction .paper-table th { background-color: #2c3e50 !important; color: white !important; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
                
                /* Print Logic */
                .print-only { display: none; }
                @media print {
                    @page { size: letter; margin: 0; }
                    body { background: white; }
                    body * { visibility: hidden; }
                    .print-only, .print-only * { visibility: visible; }
                    .print-only { position: absolute; left: 0; top: 0; width: 100%; height: 100%; padding: 0; background: white; }
                    .td-image-print { max-width: 150px; }
                    .no-print { display: none !important; }
                    -webkit-print-color-adjust: exact;
                    print-color-adjust: exact;
                }

                /* Template Selector */
                .template-selector { display: flex; gap: 10px; flex-wrap: wrap; }

                /* PREVIEW SCALING */
                .paper-scaler {
                    transform-origin: top center;
                    transition: transform 0.2s;
                    margin-bottom: 2rem;
                }

                /* Safe Scaling for Laptop Vertical View */
                @media (max-width: 900px) { .paper-scaler { transform: scale(0.65); margin-bottom: -30%; } }
                @media (max-width: 600px) { .paper-scaler { transform: scale(0.45); margin-bottom: -50%; } }
            `})]})};export{B as default};
