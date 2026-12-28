import{j as e,aD as b,A as h,m as c,aH as f,i as p,a4 as v,ak as j}from"./ui-_pyy6ILf.js";import{r as l}from"./vendor-BNmGOV-a.js";import{T as y}from"./ToolLayout-DpCq1ZQj.js";import"./AdSpace-Chg5xl54.js";const d=["Ene","Feb","Mar","Abr","May","Jun","Jul","Ago","Sep","Oct","Nov","Dic"],S=()=>{const[r,o]=l.useState(()=>{const t=localStorage.getItem("arqfloweb_gantt_data");return t?JSON.parse(t):[{id:1,title:"Lanzamiento Oficial",start:0,duration:2,status:"done",color:"#2ecc71"},{id:2,title:"Campaña Marketing Q1",start:2,duration:3,status:"active",color:"#f1c40f"},{id:3,title:"Desarrollo Módulo Ventas",start:4,duration:4,status:"pending",color:"#3498db"}]}),[a,s]=l.useState({title:"",start:0,duration:3});l.useEffect(()=>{localStorage.setItem("arqfloweb_gantt_data",JSON.stringify(r))},[r]);const g=()=>{if(!a.title.trim())return;const t={id:Date.now(),title:a.title,start:parseInt(a.start),duration:parseInt(a.duration),status:"pending",color:"#9b59b6"};o([...r,t]),s({...a,title:""})},m=t=>{confirm("¿Eliminar objetivo?")&&o(r.filter(i=>i.id!==t))},x=t=>{o(r.map(i=>{if(i.id===t){const n=i.status==="pending"?"active":i.status==="active"?"done":"pending";return{...i,status:n}}return i}))},u=t=>t==="done"?e.jsx(v,{size:14}):t==="active"?e.jsx(j,{size:14}):e.jsx(p,{size:14});return e.jsxs(y,{title:"Roadmap Estratégico (Gantt)",wide:!0,children:[e.jsxs("div",{className:"gantt-container",children:[e.jsxs("div",{className:"gantt-toolbar",children:[e.jsxs("div",{className:"add-form",children:[e.jsx("input",{placeholder:"Nuevo Objetivo (Ej: Abrir Sucursal Norte)",value:a.title,onChange:t=>s({...a,title:t.target.value})}),e.jsx("select",{value:a.start,onChange:t=>s({...a,start:t.target.value}),title:"Mes de Inicio",children:d.map((t,i)=>e.jsx("option",{value:i,children:t},i))}),e.jsx("select",{value:a.duration,onChange:t=>s({...a,duration:t.target.value}),title:"Duración (Meses)",children:[1,2,3,4,5,6,7,8,9,10,11,12].map(t=>e.jsxs("option",{value:t,children:[t," Meses"]},t))}),e.jsxs("button",{className:"btn-add",onClick:g,children:[e.jsx(b,{size:18})," Agregar"]})]}),e.jsxs("div",{className:"meta-info",children:[e.jsxs("span",{children:[e.jsx("div",{className:"dot done"})," Completado"]}),e.jsxs("span",{children:[e.jsx("div",{className:"dot active"})," En Curso"]}),e.jsxs("span",{children:[e.jsx("div",{className:"dot pending"})," Pendiente"]})]})]}),e.jsxs("div",{className:"timeline-grid header-row",children:[e.jsx("div",{className:"col-task",children:"Objetivos Anuales"}),e.jsx("div",{className:"col-months",children:d.map(t=>e.jsx("div",{className:"month-cell",children:t},t))})]}),e.jsxs("div",{className:"timeline-body",children:[e.jsx(h,{children:r.map(t=>e.jsxs(c.div,{className:`timeline-row status-${t.status}`,initial:{opacity:0,x:-20},animate:{opacity:1,x:0},exit:{opacity:0,height:0},children:[e.jsxs("div",{className:"col-task task-info",children:[e.jsx("button",{className:"status-toggle",onClick:()=>x(t.id),title:"Cambiar Estado",children:u(t.status)}),e.jsx("span",{className:"task-title",children:t.title}),e.jsx("button",{className:"btn-del",onClick:()=>m(t.id),children:e.jsx(f,{size:14})})]}),e.jsxs("div",{className:"col-months track-area",children:[d.map((i,n)=>e.jsx("div",{className:"grid-line"},n)),e.jsx(c.div,{className:"gantt-bar",layoutId:`bar-${t.id}`,style:{left:`${t.start/12*100}%`,width:`${t.duration/12*100}%`},whileHover:{scaleY:1.1,zIndex:10},children:e.jsxs("span",{className:"bar-label",children:[t.duration,"m"]})})]})]},t.id))}),r.length===0&&e.jsxs("div",{className:"empty-state",children:[e.jsx(p,{size:48}),e.jsx("p",{children:"No tienes objetivos definidos. ¡Agrega el primero arriba!"})]})]})]}),e.jsx("style",{children:`
                .gantt-container {
                    background: rgba(20, 20, 30, 0.6);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 12px;
                    padding: 1.5rem;
                    min-height: 500px;
                }

                /* TOOLBAR */
                .gantt-toolbar {
                    display: flex; justify-content: space-between; align-items: center;
                    margin-bottom: 2rem;
                    background: rgba(255,255,255,0.03); padding: 1rem; border-radius: 12px;
                }
                .add-form { display: flex; gap: 10px; flex: 1; }
                .add-form input { flex: 1; padding: 10px; background: rgba(0,0,0,0.3); border: 1px solid #444; border-radius: 6px; color: white; }
                .add-form select { padding: 10px; background: #222; border: 1px solid #444; border-radius: 6px; color: white; }
                .btn-add {
                    background: var(--primary); color: black; border: none; padding: 0 1.5rem; border-radius: 6px;
                    font-weight: bold; cursor: pointer; display: flex; align-items: center; gap: 8px;
                }
                .btn-add:hover { filter: brightness(1.1); }

                .meta-info { display: flex; gap: 15px; font-size: 0.8rem; color: #aaa; }
                .meta-info span { display: flex; align-items: center; gap: 6px; }
                .dot { width: 8px; height: 8px; border-radius: 50%; }
                .dot.done { background: #2ecc71; }
                .dot.active { background: #f1c40f; }
                .dot.pending { background: #3498db; }

                /* GRID LAYOUT */
                .timeline-grid { display: grid; grid-template-columns: 250px 1fr; gap: 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
                .header-row { padding-bottom: 10px; font-weight: bold; color: white; text-transform: uppercase; letter-spacing: 1px; font-size: 0.8rem; }
                
                .col-months { display: grid; grid-template-columns: repeat(12, 1fr); position: relative; }
                .month-cell { text-align: center; color: #666; font-size: 0.75rem; border-left: 1px solid rgba(255,255,255,0.05); }

                .timeline-body { display: flex; flex-direction: column; }
                .timeline-row { display: grid; grid-template-columns: 250px 1fr; border-bottom: 1px solid rgba(255,255,255,0.05); transition: background 0.2s; }
                .timeline-row:hover { background: rgba(255,255,255,0.02); }

                .task-info { padding: 15px 10px; display: flex; align-items: center; gap: 10px; border-right: 1px solid rgba(255,255,255,0.1); }
                .task-title { color: white; font-size: 0.9rem; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
                
                .status-toggle { background: none; border: none; cursor: pointer; color: #666; display: flex; }
                .status-active .status-toggle { color: #f1c40f; animation: pulse 2s infinite; }
                .status-done .status-toggle { color: #2ecc71; }
                .status-pending .status-toggle { color: #3498db; }

                .btn-del { background: none; border: none; color: #444; cursor: pointer; opacity: 0; }
                .timeline-row:hover .btn-del { opacity: 1; }
                .btn-del:hover { color: #e74c3c; }

                /* BARS */
                .track-area { position: relative; height: 100%; min-height: 50px; }
                .grid-line { border-left: 1px dashed rgba(255,255,255,0.03); height: 100%; }
                
                .gantt-bar {
                    position: absolute; top: 20%; height: 60%;
                    background: linear-gradient(90deg, var(--primary) 0%, #2ecc71 100%);
                    border-radius: 6px;
                    display: flex; align-items: center; justify-content: center;
                    box-shadow: 0 2px 10px rgba(0,255,100,0.2);
                    cursor: pointer;
                    overflow: hidden;
                }
                .status-active .gantt-bar { background: linear-gradient(90deg, #f1c40f 0%, #e67e22 100%); box-shadow: 0 2px 10px rgba(241,196,15,0.2); }
                .status-done .gantt-bar { background: #2ecc71; opacity: 0.6; filter: grayscale(0.5); }
                .status-pending .gantt-bar { background: #3498db; opacity: 0.8; }
                
                .bar-label { font-size: 0.7rem; color: black; font-weight: bold; opacity: 0; transition: opacity 0.2s; }
                .gantt-bar:hover .bar-label { opacity: 1; }

                .empty-state { padding: 4rem; text-align: center; color: #666; display: flex; flex-direction: column; align-items: center; gap: 1rem; }

                @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.5; } 100% { opacity: 1; } }
                
                @media (max-width: 800px) {
                    .timeline-grid, .timeline-row { display: flex; flex-direction: column; }
                    .col-months { height: 100px; margin-top: 10px; }
                    .task-info { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.05); }
                }
            `})]})};export{S as default};
