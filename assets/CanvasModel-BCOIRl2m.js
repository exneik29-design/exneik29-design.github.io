import{j as e,aN as g,aS as u,aF as h,aT as x,aH as v,aU as b,e as f,ax as k}from"./ui-_pyy6ILf.js";import{r as n}from"./vendor-BNmGOV-a.js";import{T as w}from"./ToolLayout-DpCq1ZQj.js";import"./AdSpace-Chg5xl54.js";const y=[{id:"segmentos",title:"1. Segmentos de Clientes",gridArea:"cs",icon:"👥",hint:"¿Quiénes son tus clientes más importantes?",placeholder:`Ej: 
- Mujeres de 25-35 años interesadas en yoga.
- Pequeñas empresas de contabilidad.
- Gamers que buscan alto rendimiento.`},{id:"propuesta",title:"2. Propuesta de Valor",gridArea:"vp",icon:"🎁",hint:"¿Qué problema resuelves y por qué te eligen a ti?",placeholder:`Ej: 
- La pizza más rápida o es gratis.
- Diseño web premium en 24 horas.
- Plataforma todo-en-uno que ahorra 10 horas semanales.`},{id:"canales",title:"3. Canales",gridArea:"ch",icon:"🚚",hint:"¿Cómo entregas tu producto/servicio al cliente?",placeholder:`Ej: 
- Tienda online (Shopify).
- Redes sociales (Instagram, TikTok).
- Equipo de ventas directo.`},{id:"relaciones",title:"4. Relación Clientes",gridArea:"cr",icon:"❤️",hint:"¿Cómo interactúas con ellos?",placeholder:`Ej: 
- Asistencia personalizada 1 a 1.
- Autoservicio automatizado.
- Comunidad exclusiva en Discord.`},{id:"ingresos",title:"5. Fuentes de Ingresos",gridArea:"rev",icon:"💰",hint:"¿Por qué valor están dispuestos a pagar tus clientes?",placeholder:`Ej: 
- Venta directa de productos.
- Suscripción mensual (SaaS).
- Publicidad / Freemium.`},{id:"recursos",title:"6. Recursos Clave",gridArea:"kr",icon:"🔋",hint:"¿Qué activos (físicos, intelectuales, humanos) necesitas?",placeholder:`Ej: 
- Servidores y dominio web.
- Patentes o marca registrada.
- Capital humano (Desarrolladores, Diseñadores).`},{id:"actividades",title:"7. Actividades Clave",gridArea:"ka",icon:"⚙️",hint:"¿Qué acciones críticas debes realizar para operar?",placeholder:`Ej: 
- Desarrollo y mantenimiento del software.
- Gestión de la cadena de suministro.
- Marketing y creación de contenido.`},{id:"socios",title:"8. Socios Clave",gridArea:"kp",icon:"🤝",hint:"¿Quiénes son tus proveedores y aliados estratégicos?",placeholder:`Ej: 
- Proveedores de materia prima.
- Alianza con empresa de logística (DHL).
- Influencers para promoción.`},{id:"costos",title:"9. Estructura de Costos",gridArea:"cost",icon:"📉",hint:"¿Cuáles son los costos más importantes de tu modelo?",placeholder:`Ej: 
- Nómina de empleados.
- Alquiler de oficina/local.
- Costos de marketing (Ads).
- Licencias de software.`}],S=()=>{const[t,l]=n.useState(()=>{const a=localStorage.getItem("arqfloweb_canvas_data");return a?JSON.parse(a):{socios:"",actividades:"",recursos:"",propuesta:"",relaciones:"",canales:"",segmentos:"",costos:"",ingresos:""}});n.useEffect(()=>{localStorage.setItem("arqfloweb_canvas_data",JSON.stringify(t))},[t]);const[s,c]=n.useState(!0),d=(a,o)=>{l(r=>({...r,[a]:o}))},p=()=>{confirm("¿Borrar todo el lienzo?")&&l({socios:"",actividades:"",recursos:"",propuesta:"",relaciones:"",canales:"",segmentos:"",costos:"",ingresos:""})},m=()=>{const a=`
            <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
            <head>
                <meta charset="UTF-8">
                <style>
                    table { border-collapse: collapse; width: 100%; font-family: Arial, sans-serif; }
                    td { border: 1px solid black; vertical-align: top; padding: 10px; }
                    .header { font-weight: bold; background-color: #f0f0f0; display: block; margin-bottom: 5px; font-size: 14px; }
                    .content { white-space: pre-wrap; font-size: 12px; }
                </style>
            </head>
            <body>
                <table>
                    <!-- Row 1 & 2 combined logic -->
                    <tr>
                        <!-- Socios (Tall) -->
                        <td rowspan="2" colspan="2" style="height: 300px;">
                            <span class="header">🤝 Socios Clave</span>
                            <div class="content">${t.socios}</div>
                        </td>
                        
                        <!-- Actividades (Upper) -->
                        <td colspan="2" style="height: 150px;">
                            <span class="header">⚙️ Actividades Clave</span>
                            <div class="content">${t.actividades}</div>
                        </td>

                        <!-- Propuesta (Tall) -->
                        <td rowspan="2" colspan="2">
                            <span class="header">🎁 Propuesta de Valor</span>
                            <div class="content">${t.propuesta}</div>
                        </td>

                        <!-- Relaciones (Upper) -->
                        <td colspan="2">
                            <span class="header">❤️ Relación Clientes</span>
                            <div class="content">${t.relaciones}</div>
                        </td>

                        <!-- Segmentos (Tall) -->
                        <td rowspan="2" colspan="2">
                            <span class="header">👥 Segmentos de Clientes</span>
                            <div class="content">${t.segmentos}</div>
                        </td>
                    </tr>
                    
                    <tr>
                        <!-- Recursos (Lower) -->
                        <td colspan="2" style="height: 150px;">
                            <span class="header">🔋 Recursos Clave</span>
                            <div class="content">${t.recursos}</div>
                        </td>
                        
                        <!-- Canales (Lower) -->
                        <td colspan="2">
                            <span class="header">🚚 Canales</span>
                            <div class="content">${t.canales}</div>
                        </td>
                    </tr>

                    <tr>
                        <!-- Costos (Footer Left) -->
                        <td colspan="5" style="height: 100px;">
                            <span class="header">📉 Estructura de Costos</span>
                            <div class="content">${t.costos}</div>
                        </td>
                        
                        <!-- Ingresos (Footer Right) -->
                        <td colspan="5">
                            <span class="header">💰 Fuentes de Ingresos</span>
                            <div class="content">${t.ingresos}</div>
                        </td>
                    </tr>
                </table>
            </body>
            </html>
        `,o=new Blob([a],{type:"application/vnd.ms-excel"}),r=URL.createObjectURL(o),i=document.createElement("a");i.href=r,i.download="Modelo_Canvas_Arqfloweb.xls",i.click(),URL.revokeObjectURL(r)};return e.jsxs(w,{title:"Modelo de Negocio Canvas",wide:!0,children:[e.jsxs("div",{className:"canvas-wrapper",children:[e.jsxs("div",{className:"tutorial-section",children:[e.jsxs("button",{className:"tutorial-toggle",onClick:()=>c(!s),children:[e.jsx(g,{size:18}),e.jsx("span",{children:s?"Ocultar Guía Rápida":"¿Cómo se usa? (Ver Guía)"}),s?e.jsx(u,{size:16}):e.jsx(h,{size:16})]}),s&&e.jsx("div",{className:"tutorial-content",children:e.jsxs("div",{className:"tutorial-grid",children:[e.jsxs("div",{className:"tut-step",children:[e.jsx("span",{className:"tut-num",children:"1"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Concepto:"}),e.jsxs("p",{children:["El Canvas resume tu modelo de negocio en ",e.jsx("strong",{children:"9 bloques"}),". Te ayuda a entender cómo crea, entrega y captura valor tu empresa."]})]})]}),e.jsxs("div",{className:"tut-step",children:[e.jsx("span",{className:"tut-num",children:"2"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Orden Recomendado:"}),e.jsxs("p",{children:["Empieza por la ",e.jsx("strong",{children:"Derecha"})," (Mercado y Valor) y termina por la ",e.jsx("strong",{children:"Izquierda"})," (Operaciones y Costos). Sigue la numeración de los títulos."]})]})]}),e.jsxs("div",{className:"tut-step",children:[e.jsx("span",{className:"tut-num",children:"3"}),e.jsxs("div",{children:[e.jsx("strong",{children:"Consejo Pro:"}),e.jsx("p",{children:'No escribas párrafos largos. Usa "punto y lista" para ser conciso. Los ejemplos en gris (placeholders) desaparecerán al escribir.'})]})]})]})})]}),e.jsxs("div",{className:"canvas-toolbar",children:[e.jsxs("p",{className:"canvas-intro",children:[e.jsx(x,{size:16,style:{display:"inline",marginRight:"5px"}}),"Diseña tu estructura empresarial."]}),e.jsxs("div",{className:"canvas-actions",children:[e.jsxs("button",{className:"btn-action",onClick:p,children:[e.jsx(v,{size:16})," Limpiar"]}),e.jsxs("button",{className:"btn-action",onClick:m,title:"Descargar Excel",children:[e.jsx(b,{size:16})," Excel"]}),e.jsxs("button",{className:"btn-action primary",onClick:()=>window.print(),children:[e.jsx(f,{size:16})," Imprimir / PDF"]})]})]}),e.jsx("div",{className:"canvas-grid",children:y.map(a=>e.jsxs("div",{className:"canvas-block",style:{gridArea:a.gridArea},children:[e.jsxs("div",{className:"block-header",children:[e.jsx("span",{className:"block-title",children:a.title}),e.jsxs("div",{className:"tooltip-container",children:[e.jsx(k,{size:14,className:"help-icon"}),e.jsx("span",{className:"tooltip",children:a.hint})]})]}),e.jsx("textarea",{className:"block-input",placeholder:a.placeholder,value:t[a.id],onChange:o=>d(a.id,o.target.value)})]},a.id))})]}),e.jsx("style",{children:`
                .canvas-wrapper { max-width: 1400px; margin: 0 auto; }
                
                /* TUTORIAL STYLES */
                .tutorial-section { margin-bottom: 2rem; }
                .tutorial-toggle {
                    display: flex; align-items: center; gap: 10px;
                    background: none; border: none; color: var(--primary);
                    cursor: pointer; font-family: inherit; font-weight: bold; font-size: 1rem;
                    padding: 0; margin-bottom: 1rem;
                }
                .tutorial-toggle:hover { text-decoration: underline; }
                
                .tutorial-content {
                    background: rgba(0, 240, 255, 0.05); border-left: 3px solid var(--primary);
                    padding: 1.5rem; border-radius: 0 12px 12px 0;
                    animation: fadeIn 0.3s ease;
                }
                @keyframes fadeIn { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: translateY(0); } }
                .tutorial-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
                .tut-step { display: flex; gap: 15px; }
                .tut-num { 
                    background: var(--primary); color: black; width: 24px; height: 24px; 
                    border-radius: 50%; display: flex; align-items: center; justify-content: center; 
                    font-weight: bold; flex-shrink: 0;
                }
                .tut-step p { color: #ccc; font-size: 0.9rem; margin-top: 5px; line-height: 1.4; }
                .tut-step strong { color: white; }

                @media (max-width: 800px) { .tutorial-grid { grid-template-columns: 1fr; gap: 1rem; } }

                .canvas-toolbar {
                    display: flex; justify-content: space-between; align-items: center;
                    margin-bottom: 1.5rem; background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 12px; border: 1px solid rgba(255,255,255,0.05);
                }
                .canvas-intro { color: #aaa; font-size: 0.9rem; margin: 0; }
                .canvas-actions { display: flex; gap: 10px; }
                .btn-action {
                    background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.1);
                    color: white; padding: 8px 16px; border-radius: 6px; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 0.85rem;
                }
                .btn-action:hover { background: rgba(255,255,255,0.1); }
                .btn-action.primary { background: var(--primary); color: black; border-color: var(--primary); font-weight: bold; }
                
                /* CANVAS GRID LAYOUT */
                .canvas-grid {
                    display: grid;
                    gap: 15px;
                    grid-template-columns: repeat(10, 1fr); 
                    grid-template-rows: repeat(2, minmax(280px, auto)) minmax(150px, auto);
                    grid-template-areas:
                        "kp kp ka ka vp vp cr cr cs cs"
                        "kp kp kr kr vp vp ch ch cs cs"
                        "cost cost cost cost cost rev rev rev rev rev";
                }

                .canvas-block {
                    background: rgba(20, 20, 30, 0.6);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 8px;
                    padding: 1rem;
                    display: flex; flex-direction: column;
                    transition: all 0.2s;
                    position: relative;
                }
                .canvas-block:focus-within { border-color: var(--primary); background: rgba(20, 20, 30, 0.9); box-shadow: 0 4px 20px rgba(0,0,0,0.3); z-index: 2; }
                
                .block-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
                .block-title { font-weight: bold; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.5px; color: #ddd; display: flex; align-items: center; gap: 8px; }
                
                .help-icon { color: #666; cursor: help; }
                .tooltip-container { position: relative; }
                .tooltip {
                    visibility: hidden; position: absolute; bottom: 100%; right: 0;
                    background: #333; color: white; padding: 8px 12px; border-radius: 6px; font-size: 0.75rem; width: 200px;
                    opacity: 0; transition: opacity 0.2s; pointer-events: none; z-index: 10;
                    box-shadow: 0 4px 10px rgba(0,0,0,0.5);
                }
                .tooltip-container:hover .tooltip { visibility: visible; opacity: 1; }

                .block-input {
                    flex: 1; background: transparent; border: none; color: white; resize: none;
                    font-family: inherit; font-size: 0.9rem; line-height: 1.5;
                }
                .block-input:focus { outline: none; }
                .block-input::placeholder { color: rgba(255,255,255,0.2); font-style: italic; font-size: 0.85rem; }
                
                @media (max-width: 1100px) {
                   .canvas-grid {
                        grid-template-columns: 1fr 1fr;
                        grid-template-rows: auto;
                        grid-template-areas: 
                            "kp ka" "kp kr" "vp vp" "cr cs" "ch cs" "cost cost" "rev rev";
                   } 
                }
                @media (max-width: 600px) {
                    .canvas-grid { display: flex; flex-direction: column; }
                    .canvas-block { min-height: 200px; }
                }

                /* PRINT STYLES */
                @media print {
                    @page { size: landscape; margin: 5mm; }
                    nav, footer, .canvas-toolbar, .tutorial-section, .tool-back, .help-icon, .badge-pill { display: none !important; }
                    body { background: white !important; color: black !important; padding: 0 !important; margin: 0 !important; overflow: visible !important; }
                    .tool-page { padding: 0 !important; background: none !important; margin: 0 !important; }
                    .tool-container, .tool-workspace, .canvas-wrapper { max-width: 100% !important; width: 100% !important; margin: 0 !important; padding: 0 !important; }
                    .tool-workspace h1 { font-size: 16pt !important; margin-bottom: 5mm !important; color: black !important; text-align: left !important; }
                    
                    .canvas-grid { 
                        display: grid !important; 
                        grid-template-columns: repeat(10, 1fr) !important;
                        grid-template-rows: repeat(2, 1fr) 0.6fr !important;
                        grid-template-areas:
                            "kp kp ka ka vp vp cr cr cs cs"
                            "kp kp kr kr vp vp ch ch cs cs"
                            "cost cost cost cost cost rev rev rev rev rev" !important;
                        gap: 2mm !important;
                        width: 100% !important;
                        height: 170mm !important; 
                    }
                    .canvas-block { 
                        background: white !important; 
                        border: 1px solid #000 !important; 
                        color: black !important; 
                        padding: 4mm !important;
                        box-shadow: none !important;
                    }
                    .block-title { color: black !important; font-size: 9pt !important; transform: none !important; font-weight: bold !important; }
                    .block-input { 
                        color: black !important; 
                        font-size: 10pt !important; 
                        overflow: hidden !important;
                        height: 100% !important;
                        margin-top: 2mm !important;
                    }
                    .block-input::placeholder { color: transparent !important; }
                }
            `})]})};export{S as default};
