import{j as a,m as s,J as i,w as r,aV as o,i as d,aA as t}from"./ui-_pyy6ILf.js";import{L as e}from"./vendor-BNmGOV-a.js";const l=()=>a.jsxs("div",{className:"strategy-dashboard",children:[a.jsx("section",{className:"strategy-hero",children:a.jsx("div",{className:"content",children:a.jsxs(s.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},children:[a.jsx("span",{className:"badge",children:"Modo Directivo"}),a.jsx("h1",{children:"Centro de Mando Estratégico"}),a.jsx("p",{children:"Diseña, planifica y visualiza el futuro de tu empresa en un solo lugar."})]})})}),a.jsxs("section",{className:"dashboard-grid container",children:[a.jsxs(e,{to:"/strategy/foda",className:"dash-card foda-card",children:[a.jsx("div",{className:"card-icon",children:a.jsx(i,{size:32})}),a.jsxs("div",{className:"card-content",children:[a.jsx("h3",{children:"Análisis FODA"}),a.jsx("p",{children:"Identifica Fortalezas, Oportunidades, Debilidades y Amenazas."}),a.jsxs("span",{className:"link-text",children:["Abrir Matriz ",a.jsx(r,{size:16})]})]}),a.jsx("div",{className:"card-bg-decoration"})]}),a.jsxs(e,{to:"/strategy/canvas",className:"dash-card canvas-card",children:[a.jsx("div",{className:"card-icon",children:a.jsx(o,{size:32})}),a.jsxs("div",{className:"card-content",children:[a.jsx("h3",{children:"Business Canvas"}),a.jsx("p",{children:"Modela tu negocio: Propuesta de valor, clientes y flujos de ingreso."}),a.jsxs("span",{className:"link-text",children:["Ver Lienzo ",a.jsx(r,{size:16})]})]})]}),a.jsxs(e,{to:"/strategy/gantt",className:"dash-card gantt-card",children:[a.jsx("div",{className:"card-icon",children:a.jsx(d,{size:32})}),a.jsxs("div",{className:"card-content",children:[a.jsx("h3",{children:"Roadmap & Objetivos"}),a.jsx("p",{children:"Proyecta tus metas anuales en un diagrama de Gantt visual."}),a.jsxs("span",{className:"link-text",children:["Ver Proyección ",a.jsx(r,{size:16})]})]})]}),a.jsxs(e,{to:"/strategy/kpis",className:"dash-card kpi-card",children:[a.jsx("div",{className:"card-icon",children:a.jsx(t,{size:32})}),a.jsxs("div",{className:"card-content",children:[a.jsx("h3",{children:"KPIs & Finanzas"}),a.jsx("p",{children:"Visualiza métricas clave, flujo de caja y rentabilidad de tu proyecto."}),a.jsxs("span",{className:"link-text",children:["Ver Tablero ",a.jsx(r,{size:16})]})]})]})]}),a.jsx("style",{children:`
                .strategy-dashboard {
                    min-height: 100vh;
                    background: #0a0a0f;
                    color: white;
                    padding-bottom: 4rem;
                }

                .strategy-hero {
                    padding: 4rem 2rem;
                    text-align: center;
                    background: radial-gradient(circle at top, #1a1a2e 0%, #0a0a0f 100%);
                    border-bottom: 1px solid rgba(255,255,255,0.05);
                }
                .strategy-hero .badge {
                    background: rgba(0, 240, 255, 0.1); color: var(--primary);
                    padding: 5px 12px; border-radius: 20px; font-size: 0.8rem; border: 1px solid rgba(0, 240, 255, 0.2);
                    text-transform: uppercase; letter-spacing: 1px;
                }
                .strategy-hero h1 {
                    font-size: 3rem; margin: 1rem 0;
                    background: linear-gradient(to right, white, #aaa);
                    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
                }
                .strategy-hero p { color: #888; font-size: 1.2rem; max-width: 600px; margin: 0 auto; }

                .dashboard-grid {
                    display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: 2rem; margin-top: -30px; padding: 2rem;
                }

                .dash-card {
                    background: rgba(255,255,255,0.03);
                    border: 1px solid rgba(255,255,255,0.1);
                    border-radius: 16px;
                    padding: 2rem;
                    text-decoration: none; color: white;
                    transition: transform 0.3s, background 0.3s;
                    position: relative; overflow: hidden;
                    display: flex; flex-direction: column; gap: 1rem;
                }
                .dash-card:hover { transform: translateY(-5px); background: rgba(255,255,255,0.05); border-color: rgba(255,255,255,0.2); }

                .card-icon {
                    width: 60px; height: 60px;
                    background: rgba(0,0,0,0.3); border-radius: 12px;
                    display: flex; align-items: center; justify-content: center;
                    color: var(--primary);
                    border: 1px solid rgba(255,255,255,0.05);
                }

                .card-content h3 { font-size: 1.5rem; margin-bottom: 0.5rem; }
                .card-content p { color: #aaa; font-size: 0.95rem; line-height: 1.5; flex: 1; }
                
                .link-text {
                    display: flex; align-items: center; gap: 8px;
                    color: var(--primary); font-weight: bold; margin-top: 1rem;
                    font-size: 0.9rem;
                }

                /* SPECIFIC CARD STYLES */
                .foda-card:hover .card-icon { color: #e74c3c; box-shadow: 0 0 20px rgba(231, 76, 60, 0.2); }
                .canvas-card:hover .card-icon { color: #f1c40f; box-shadow: 0 0 20px rgba(241, 196, 15, 0.2); }
                .gantt-card:hover .card-icon { color: #2ecc71; box-shadow: 0 0 20px rgba(46, 204, 113, 0.2); }
                .kpi-card:hover .card-icon { color: #00F0FF; box-shadow: 0 0 20px rgba(0, 240, 255, 0.2); }

                .locked { opacity: 0.5; cursor: not-allowed; }
            `})]});export{l as default};
