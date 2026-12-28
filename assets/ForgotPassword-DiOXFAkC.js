import{j as e,m as x,ab as u,a9 as b,a4 as h,aj as f}from"./ui-_pyy6ILf.js";import{r as n,L as o}from"./vendor-BNmGOV-a.js";import{u as E,B as s}from"./index-DOZAaes0.js";import"./firebase-lVPKVBIY.js";const v={},C=()=>{const[l,c]=n.useState(""),[t,d]=n.useState(""),[r,p]=n.useState(""),[i,m]=n.useState(!1),{resetPassword:j}=E(),y=typeof window<"u"&&window.process&&window.process.versions&&window.process.versions.electron||typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().indexOf(" electron/")>-1||v&&!1,g=async a=>{a.preventDefault();try{p(""),d(""),m(!0),await j(l),p("¡LISTO! REVISA TU BANDEJA DE ENTRADA PARA RESTABLECER LA CONTRASEÑA.")}catch(w){d("ERROR AL ENVIAR EL CORREO: "+w.message.toUpperCase())}m(!1)};return y?e.jsxs("div",{className:"arena-login-container",children:[e.jsxs(x.div,{className:"arena-auth-card",initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{duration:.5},children:[e.jsxs("div",{className:"arena-header",children:[e.jsx("div",{className:"arena-logo-badge",children:e.jsx(u,{size:24,color:"#E63946"})}),e.jsx("h2",{className:"arena-title",children:"RECUPERAR ACCESO"}),e.jsx("p",{className:"arena-subtitle",children:"GYMASTER ELITE • SEGURIDAD DE CUENTA"}),e.jsx("div",{className:"arena-divider-accent"})]}),t&&e.jsxs("div",{className:"arena-error-box",children:[e.jsx(b,{size:16}),e.jsx("span",{children:t.toUpperCase()})]}),r&&e.jsxs("div",{className:"arena-success-box",children:[e.jsx(h,{size:16}),e.jsx("span",{children:r.toUpperCase()})]}),r?e.jsx("div",{style:{textAlign:"center",marginTop:"1rem"},children:e.jsx(o,{to:"/login",children:e.jsx(s,{className:"arena-submit-btn",variant:"outline",children:"VOLVER AL LOGIN"})})}):e.jsxs("form",{onSubmit:g,className:"arena-form",children:[e.jsxs("div",{className:"arena-input-group",children:[e.jsx("label",{children:"CORREO ELECTRÓNICO"}),e.jsx("input",{type:"email",required:!0,value:l,onChange:a=>c(a.target.value),placeholder:"tu@email.com",autoComplete:"email"})]}),e.jsx(s,{disabled:i,className:"arena-submit-btn",type:"submit",variant:"primary",children:i?"ENVIANDO...":"RESTABLECER CONTRASEÑA"})]}),e.jsx("div",{className:"arena-footer",children:e.jsxs(o,{to:"/login",className:"arena-back-link",children:[e.jsx(f,{size:14,style:{marginRight:"8px"}})," VOLVER AL LOGIN"]})}),e.jsxs("div",{className:"arena-server-status",children:[e.jsx("span",{className:"arena-status-dot active"}),e.jsx("span",{children:"PROTOCOLO DE RECUPERACIÓN ARQFLOWEB ACTIVO"})]})]}),e.jsx("style",{children:`
                    .arena-login-container {
                        display: flex; align-items: center; justify-content: center;
                        min-height: 100vh; background: radial-gradient(circle at center, #121212 0%, #080808 100%);
                        padding: 2rem;
                    }
                    .arena-auth-card {
                        background: rgba(20, 20, 20, 0.95); backdrop-filter: blur(10px);
                        padding: 3rem; border-radius: 4px; border: 1px solid #2A2A2A;
                        width: 100%; max-width: 440px; box-shadow: 0 30px 60px rgba(0,0,0,0.8);
                        position: relative;
                    }
                    .arena-auth-card::before {
                        content: ''; position: absolute; top: 0; left: 0; width: 4px; height: 100%;
                        background: #E63946;
                    }
                    .arena-header { text-align: center; margin-bottom: 2.5rem; }
                    .arena-logo-badge {
                        width: 60px; height: 60px; background: rgba(230, 57, 70, 0.1);
                        border: 1px solid #E63946; border-radius: 4px; display: flex;
                        align-items: center; justify-content: center; margin: 0 auto 1.5rem;
                    }
                    .arena-title {
                        font-size: 1.75rem; font-weight: 900; color: white;
                        letter-spacing: 2px; margin: 0; font-style: italic;
                    }
                    .arena-subtitle {
                        font-size: 0.75rem; color: #64748B; font-weight: 800;
                        letter-spacing: 2px; margin-top: 8px;
                    }
                    .arena-divider-accent { width: 40px; height: 4px; background: #E63946; margin: 1.5rem auto 0; }
                    .arena-error-box {
                        background: rgba(230, 57, 70, 0.1); border: 1px solid rgba(230, 57, 70, 0.3);
                        color: #E63946; padding: 1rem; border-radius: 4px; font-size: 0.8rem;
                        font-weight: 900; display: flex; align-items: center; gap: 12px; margin-bottom: 2rem;
                    }
                    .arena-success-box {
                        background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.3);
                        color: #10b981; padding: 1rem; border-radius: 4px; font-size: 0.8rem;
                        font-weight: 900; display: flex; align-items: center; gap: 12px; margin-bottom: 2rem;
                    }
                    .arena-form { display: flex; flex-direction: column; gap: 1.5rem; }
                    .arena-input-group label {
                        display: block; font-size: 0.75rem; font-weight: 900; color: #64748B;
                        margin-bottom: 8px; letter-spacing: 1px;
                    }
                    .arena-input-group input {
                        width: 100%; background: #1a1a1a; border: 1px solid #2A2A2A; padding: 14px;
                        color: white; border-radius: 2px; outline: none; font-family: inherit; transition: all 0.3s;
                    }
                    .arena-input-group input:focus {
                        border-color: #00F0FF; box-shadow: 0 0 10px rgba(0, 240, 255, 0.2); background: #222;
                    }
                    .arena-submit-btn {
                        margin-top: 1rem; padding: 16px !important; font-weight: 900 !important;
                        letter-spacing: 2px !important; background: #E63946 !important;
                        border: none !important; border-radius: 2px !important; color: white !important;
                    }
                    .arena-footer { margin-top: 2.5rem; text-align: center; font-size: 0.8rem; }
                    .arena-back-link {
                        display: flex; align-items: center; justify-content: center;
                        color: #444 !important; font-weight: 900; letter-spacing: 1px;
                        transition: color 0.3s; text-decoration: none;
                    }
                    .arena-back-link:hover { color: #E63946 !important; }
                    .arena-server-status {
                        margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid #2A2A2A;
                        display: flex; align-items: center; justify-content: center; gap: 10px;
                        font-size: 0.65rem; font-weight: 900; color: #444; letter-spacing: 1px;
                    }
                    .arena-status-dot { width: 6px; height: 6px; border-radius: 50%; background: #444; }
                    .arena-status-dot.active { background: #10b981; box-shadow: 0 0 5px #10b981; }
                `})]}):e.jsxs("div",{className:"page-container",style:{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"80vh",padding:"2rem"},children:[e.jsxs(x.div,{className:"auth-card",initial:{opacity:0,scale:.9},animate:{opacity:1,scale:1},children:[e.jsxs("div",{className:"text-center mb-4",children:[e.jsx(u,{size:48,color:"#fbbf24",style:{marginBottom:"1rem"}}),e.jsx("h2",{className:"text-gradient-yellow",children:"Recuperar Acceso"}),e.jsx("p",{className:"text-secondary",children:"Enviaremos un correo para restablecer tu clave"})]}),t&&e.jsxs("div",{className:"auth-error",children:[e.jsx(b,{size:16})," ",t]}),r&&e.jsxs("div",{className:"auth-success",children:[e.jsx(h,{size:16})," ",r]}),r?e.jsx("div",{style:{textAlign:"center",marginTop:"1rem"},children:e.jsx(o,{to:"/login",children:e.jsx(s,{className:"w-100 yellow-btn",children:"Volver al Login"})})}):e.jsxs("form",{onSubmit:g,className:"auth-form",children:[e.jsxs("div",{className:"form-group",children:[e.jsx("label",{children:"Correo Electrónico"}),e.jsx("input",{type:"email",required:!0,value:l,onChange:a=>c(a.target.value),placeholder:"tu@email.com"})]}),e.jsx(s,{disabled:i,className:"w-100 yellow-btn",type:"submit",style:{marginTop:"1rem"},children:i?"Enviando...":"Restablecer Contraseña"})]}),e.jsx("div",{className:"auth-footer",children:e.jsxs(o,{to:"/login",style:{display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",color:"#fbbf24"},children:[e.jsx(f,{size:16})," Volver al Login"]})})]}),e.jsx("style",{children:`
                .auth-card {
                    background: #151515; padding: 2.5rem; border-radius: 20px;
                    border: 1px solid #333; width: 100%; max-width: 400px;
                    box-shadow: 0 10px 40px rgba(0,0,0,0.5);
                }
                .text-gradient-yellow {
                    background: linear-gradient(90deg, #fff, #fbbf24);
                    -webkit-background-clip: text; background-clip: text;
                    -webkit-text-fill-color: transparent;
                }
                .auth-form { display: flex; flex-direction: column; gap: 1rem; }
                .form-group label { display: block; color: #888; margin-bottom: 0.5rem; font-size: 0.9rem; }
                .form-group input {
                    width: 100%; padding: 12px; border-radius: 8px; border: 1px solid #333;
                    background: #222; color: white; outline: none; transition: border-color 0.3s;
                }
                .form-group input:focus { border-color: #fbbf24; }
                .yellow-btn { background: #fbbf24 !important; color: #000 !important; border: none !important; font-weight: bold !important; }
                .auth-error {
                    background: rgba(255, 95, 86, 0.1); color: #FF5F56; padding: 10px;
                    border-radius: 6px; font-size: 0.9rem; margin-bottom: 1rem; display: flex; align-items: center; gap: 8px;
                }
                .auth-success {
                    background: rgba(16, 185, 129, 0.1); color: #10b981; padding: 10px;
                    border-radius: 6px; font-size: 0.9rem; margin-bottom: 1rem; display: flex; align-items: center; gap: 8px;
                }
                .w-100 { width: 100%; }
                .auth-footer { text-align: center; margin-top: 1.5rem; color: #888; font-size: 0.9rem; }
                .auth-footer a { color: #fbbf24; text-decoration: none; }
                .auth-footer a:hover { text-decoration: underline; }
            `})]})};export{C as default};
