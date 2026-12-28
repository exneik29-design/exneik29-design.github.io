import{j as e,ae as B,$ as N,a5 as A,G as E,W as k,bi as w,y as F,p as L,s as q,Q as G,al as D,e as U}from"./ui-_pyy6ILf.js";import{r as i}from"./vendor-BNmGOV-a.js";import{a as _}from"./index-DOZAaes0.js";import{W as O}from"./WeeklyScheduleExporter-BM_jzatc.js";const Y=()=>{const{gymSettings:r,plans:x,updateGymSettings:S}=_(),s=r?.portalSlug||(r?.gymId?r.gymId.replace(/^gym_/,""):"mi_gimnasio"),n=typeof window<"u"&&window.location.origin&&window.location.origin.includes("arqfloweb.com")?window.location.origin:"https://arqfloweb.com",l=`${n}/p/${s}`,[d,C]=i.useState(""),[g,u]=i.useState(!1),[h,b]=i.useState(!1),[o,p]=i.useState({instagram:r?.socialInstagram||"",facebook:r?.socialFacebook||"",tiktok:r?.socialTiktok||"",whatsapp:r?.socialWhatsapp||r?.phone||""}),[y,v]=i.useState(!1);x?.find(a=>a.id===d);const t=d?`${l}?planId=${d}`:l,I=`¡Hola! 🏋️‍♂️ Inscríbete o renueva tu plan en *${r?.name||"nuestro gimnasio"}* desde nuestro portal oficial.

Conoce nuestros planes, agendamiento de clases y realiza tu pago de forma segura aquí:
👉 ${t}`,[m,j]=i.useState(I),z=()=>{navigator.clipboard.writeText(t),u(!0),setTimeout(()=>u(!1),2500)},R=()=>{navigator.clipboard.writeText(m),b(!0),setTimeout(()=>b(!1),2500)},$=async()=>{v(!0);try{await S({socialInstagram:o.instagram,socialFacebook:o.facebook,socialTiktok:o.tiktok,socialWhatsapp:o.whatsapp}),alert("¡Perfil profesional y redes sociales guardadas con éxito!")}catch(a){console.error(a),alert("Error al guardar datos del perfil.")}finally{v(!1)}},f=`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(t)}`,P=()=>{const a=window.open("","_blank","width=800,height=900");if(!a)return alert("Por favor permite las ventanas emergentes para imprimir.");const c=`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Afiche de Recepción - ${r?.name||"Gimnasio"}</title>
        <style>
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #030508;
            color: #ffffff;
            margin: 0;
            padding: 40px;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            box-sizing: border-box;
          }
          .poster-card {
            background: linear-gradient(145deg, #0a0d14, #121824);
            border: 3px solid #00F0FF;
            border-radius: 28px;
            padding: 48px;
            width: 100%;
            max-width: 520px;
            text-align: center;
            box-shadow: 0 0 50px rgba(0, 240, 255, 0.2);
          }
          .logo {
            width: 90px;
            height: 90px;
            border-radius: 20px;
            object-fit: cover;
            margin-bottom: 16px;
            border: 2px solid #00F0FF;
          }
          h1 {
            font-size: 2.2rem;
            margin: 0 0 8px 0;
            color: #ffffff;
          }
          .subtitle {
            color: #00F0FF;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            font-size: 0.9rem;
            margin-bottom: 24px;
          }
          .qr-box {
            background: #ffffff;
            padding: 20px;
            border-radius: 24px;
            display: inline-block;
            margin: 20px 0;
          }
          .qr-box img {
            width: 240px;
            height: 240px;
            display: block;
          }
          .instructions {
            font-size: 1.1rem;
            line-height: 1.5;
            color: #cbd5e1;
            margin-top: 16px;
          }
          .footer-url {
            margin-top: 24px;
            font-weight: 800;
            color: #00F0FF;
            font-size: 1rem;
            word-break: break-all;
          }
        </style>
      </head>
      <body>
        <div class="poster-card">
          ${r?.logoBase64?`<img src="${r.logoBase64}" class="logo" />`:""}
          <h1>${r?.name||"Nuestro Gimnasio"}</h1>
          <div class="subtitle">PORTAL OFICIAL DE COBROS & INSCRIPCIÓN</div>
          
          <div class="qr-box">
            <img src="${f}" alt="Código QR" />
          </div>

          <div class="instructions">
            <strong>📲 Escanea con tu celular</strong><br/>
            Inscríbete, paga tu membresía y reserva tu clase en segundos.
          </div>

          <div class="footer-url">${t}</div>
        </div>
        <script>
          window.onload = function() { window.print(); };
        <\/script>
      </body>
      </html>
    `;a.document.open(),a.document.write(c),a.document.close()};return e.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"2rem"},children:[e.jsxs("div",{className:"app-card",style:{background:"linear-gradient(135deg, rgba(112, 0, 255, 0.08) 0%, rgba(0, 240, 255, 0.05) 100%)",border:"1px solid rgba(0, 240, 255, 0.3)",borderRadius:"20px",padding:"2rem",position:"relative",overflow:"hidden"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"1rem",marginBottom:"1.5rem"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"16px"},children:[r?.logoBase64?e.jsx("img",{src:r.logoBase64,alt:"Logo",style:{width:"72px",height:"72px",borderRadius:"16px",objectFit:"cover",border:"2px solid #00F0FF",boxShadow:"0 0 15px rgba(0, 240, 255, 0.3)"}}):e.jsx("div",{style:{width:"72px",height:"72px",borderRadius:"16px",background:"linear-gradient(135deg, #7000FF, #00F0FF)",display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx(B,{size:36,color:"#fff"})}),e.jsxs("div",{children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx("h3",{style:{margin:0,fontSize:"1.6rem",fontWeight:800,color:"var(--text-main)"},children:r?.name||"Gimnasio Arqfloweb"}),e.jsx(N,{size:20,color:"#10b981",title:"Portal Oficial Verificado"})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",marginTop:"6px",fontSize:"0.85rem",color:"var(--text-muted)"},children:[e.jsx("span",{style:{display:"flex",alignItems:"center",gap:"4px",color:"#10b981",fontWeight:"bold"},children:"🟢 Portal En Vivo"}),"•",e.jsx("span",{children:r?.address||"Dirección no registrada"})]})]})]}),e.jsx("div",{style:{display:"flex",gap:"8px"},children:e.jsxs("button",{onClick:()=>window.open(t,"_blank"),className:"app-btn-small",style:{background:"rgba(0, 240, 255, 0.1)",color:"#00F0FF",border:"1px solid rgba(0, 240, 255, 0.4)",display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(A,{size:16})," Ver Portal Web ↗"]})})]}),e.jsxs("div",{style:{background:"rgba(0, 0, 0, 0.4)",border:"1px solid rgba(255, 255, 255, 0.1)",borderRadius:"12px",padding:"12px 16px",display:"flex",justify:"space-between",alignItems:"center",flexWrap:"wrap",gap:"10px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",overflow:"hidden"},children:[e.jsx(E,{size:18,color:"#00F0FF"}),e.jsx("span",{style:{fontSize:"0.9rem",color:"var(--text-muted)"},children:"Enlace Oficial de Cobro:"}),e.jsx("strong",{style:{color:"#00F0FF",fontSize:"0.95rem",letterSpacing:"0.3px"},children:t})]}),e.jsxs("button",{onClick:z,style:{background:g?"#10b981":"linear-gradient(90deg, #7000FF, #00F0FF)",color:"#fff",border:"none",padding:"8px 16px",borderRadius:"8px",fontWeight:800,fontSize:"0.85rem",cursor:"pointer",display:"flex",alignItems:"center",gap:"6px",transition:"all 0.2s ease"},children:[g?e.jsx(k,{size:16}):e.jsx(w,{size:16}),g?"¡Copiado!":"Copiar Link de Cobro"]})]}),e.jsxs("div",{style:{marginTop:"12px",background:"rgba(112, 0, 255, 0.08)",border:"1px solid rgba(112, 0, 255, 0.3)",borderRadius:"12px",padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"10px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",overflow:"hidden"},children:[e.jsx(F,{size:18,color:"#7000FF"}),e.jsx("span",{style:{fontSize:"0.9rem",color:"var(--text-muted)"},children:"Ficha de Inscripción Independiente (Sin Menú Arqfloweb):"}),e.jsx("strong",{style:{color:"#fff",fontSize:"0.95rem",letterSpacing:"0.3px"},children:`${n}/inscripcion/${s}`})]}),e.jsxs("div",{style:{display:"flex",gap:"8px"},children:[e.jsx("button",{onClick:()=>{navigator.clipboard.writeText(`${n}/inscripcion/${s}`),alert("¡Link de Ficha de Inscripción copiado al portapapeles!")},style:{background:"rgba(255, 255, 255, 0.05)",color:"#fff",border:"1px solid rgba(255, 255, 255, 0.2)",padding:"8px 14px",borderRadius:"8px",fontWeight:700,fontSize:"0.85rem",cursor:"pointer"},children:"Copiar Ficha"}),e.jsx("button",{onClick:()=>window.open(`${n}/inscripcion/${s}`,"_blank"),style:{background:"linear-gradient(90deg, #7000FF, #00F0FF)",color:"#fff",border:"none",padding:"8px 14px",borderRadius:"8px",fontWeight:800,fontSize:"0.85rem",cursor:"pointer"},children:"Abrir Ficha Limpia ↗"})]})]})]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(320px, 1fr))",gap:"1.5rem"},children:[e.jsxs("div",{className:"app-card",style:{display:"flex",flexDirection:"column",gap:"1.2rem"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px",borderBottom:"1px solid var(--border-color)",paddingBottom:"0.8rem"},children:[e.jsx(L,{color:"#25D366"}),e.jsxs("div",{children:[e.jsx("h3",{style:{margin:0,fontSize:"1.1rem",color:"var(--text-main)"},children:"Compartir Enlace de Cobro por WhatsApp"}),e.jsx("p",{style:{margin:0,fontSize:"0.8rem",color:"var(--text-muted)"},children:"Envía tu portal directamente a tus alumnos o grupos."})]})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",color:"var(--text-muted)",marginBottom:"0.4rem"},children:"Cobro Específico para Plan (Opcional):"}),e.jsxs("select",{className:"app-input",value:d,onChange:a=>{C(a.target.value);const c=x?.find(T=>T.id===a.target.value),W=a.target.value?`${l}?planId=${a.target.value}`:l;j(`¡Hola! 🏋️‍♂️ Adquiere o renueva tu plan *${c?c.name:""}* en *${r?.name||"nuestro gimnasio"}* directamente desde nuestro portal oficial:
👉 ${W}`)},children:[e.jsx("option",{value:"",children:"-- Enlace General del Portal (Todos los planes) --"}),x?.map(a=>e.jsxs("option",{value:a.id,children:[a.name," ($",Number(a.price||a.cost||0).toLocaleString("es-CL"),")"]},a.id))]})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",color:"var(--text-muted)",marginBottom:"0.4rem"},children:"Mensaje Preformateado:"}),e.jsx("textarea",{className:"app-input",style:{height:"110px",resize:"none",fontSize:"0.85rem",lineHeight:"1.4"},value:m,onChange:a=>j(a.target.value)})]}),e.jsxs("div",{style:{display:"flex",gap:"10px"},children:[e.jsxs("button",{onClick:()=>{const a=`https://wa.me/?text=${encodeURIComponent(m)}`;window.open(a,"_blank")},style:{flex:1,background:"#25D366",color:"#fff",border:"none",padding:"10px",borderRadius:"10px",fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:"6px"},children:[e.jsx(q,{size:16})," Compartir en WhatsApp"]}),e.jsxs("button",{onClick:R,style:{background:"rgba(255, 255, 255, 0.05)",color:"var(--text-main)",border:"1px solid var(--border-color)",padding:"10px 14px",borderRadius:"10px",fontWeight:600,cursor:"pointer",display:"flex",alignItems:"center",gap:"6px"},children:[h?e.jsx(k,{size:16,color:"#10b981"}):e.jsx(w,{size:16}),h?"¡Copiado!":"Copiar Texto"]})]})]}),e.jsxs("div",{className:"app-card",style:{display:"flex",flexDirection:"column",alignItems:"center",textAlign:"center",gap:"1rem"},children:[e.jsxs("div",{style:{width:"100%",display:"flex",alignItems:"center",gap:"10px",borderBottom:"1px solid var(--border-color)",paddingBottom:"0.8rem"},children:[e.jsx(G,{color:"#00F0FF"}),e.jsxs("div",{style:{textAlign:"left"},children:[e.jsx("h3",{style:{margin:0,fontSize:"1.1rem",color:"var(--text-main)"},children:"Afiche QR para Recepción"}),e.jsx("p",{style:{margin:0,fontSize:"0.8rem",color:"var(--text-muted)"},children:"Imprime y pega en tu recepción o vitrina."})]})]}),e.jsx("div",{style:{background:"#ffffff",padding:"16px",borderRadius:"16px",boxShadow:"0 0 25px rgba(0, 240, 255, 0.2)"},children:e.jsx("img",{src:f,alt:"QR Portal",style:{width:"150px",height:"150px",display:"block"}})}),e.jsx("div",{style:{fontSize:"0.8rem",color:"var(--text-muted)",maxWidth:"280px"},children:"Los alumnos pueden escanear este código con la cámara de su smartphone para registrarse o pagar."}),e.jsxs("div",{style:{display:"flex",gap:"10px",width:"100%"},children:[e.jsxs("button",{onClick:P,style:{flex:1,background:"linear-gradient(90deg, #7000FF, #00F0FF)",color:"#fff",border:"none",padding:"10px",borderRadius:"10px",fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:"6px"},children:[e.jsx(D,{size:16})," Imprimir Afiche"]}),e.jsxs("a",{href:f,download:`QR-Portal-${s}.png`,target:"_blank",rel:"noopener noreferrer",style:{background:"rgba(255, 255, 255, 0.05)",color:"var(--text-main)",border:"1px solid var(--border-color)",padding:"10px 14px",borderRadius:"10px",fontWeight:600,textDecoration:"none",display:"flex",alignItems:"center",gap:"6px",fontSize:"0.85rem"},children:[e.jsx(U,{size:16})," PNG"]})]})]})]}),e.jsxs("div",{className:"app-card",children:[e.jsxs("h4",{style:{margin:"0 0 1rem 0",color:"var(--accent-primary)",fontSize:"1.05rem",display:"flex",alignItems:"center",gap:"8px"},children:[e.jsx(F,{size:18})," Redes Sociales y Datos de Contacto del Perfil"]}),e.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"1rem",marginBottom:"1rem"},children:[e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",color:"var(--text-muted)",marginBottom:"0.3rem"},children:"Instagram (Usuario o URL)"}),e.jsx("input",{type:"text",className:"app-input",placeholder:"@mi_gimnasio",value:o.instagram,onChange:a=>p({...o,instagram:a.target.value})})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",color:"var(--text-muted)",marginBottom:"0.3rem"},children:"Facebook"}),e.jsx("input",{type:"text",className:"app-input",placeholder:"facebook.com/migimnasio",value:o.facebook,onChange:a=>p({...o,facebook:a.target.value})})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",color:"var(--text-muted)",marginBottom:"0.3rem"},children:"TikTok"}),e.jsx("input",{type:"text",className:"app-input",placeholder:"@migimnasio_oficial",value:o.tiktok,onChange:a=>p({...o,tiktok:a.target.value})})]}),e.jsxs("div",{children:[e.jsx("label",{style:{display:"block",fontSize:"0.8rem",color:"var(--text-muted)",marginBottom:"0.3rem"},children:"WhatsApp de Soporte"}),e.jsx("input",{type:"text",className:"app-input",placeholder:"+56912345678",value:o.whatsapp,onChange:a=>p({...o,whatsapp:a.target.value})})]})]}),e.jsx("button",{onClick:$,disabled:y,className:"app-btn-small",style:{background:"var(--accent-primary)",color:"var(--bg-app)",fontWeight:"bold"},children:y?"Guardando...":"Guardar Redes del Perfil"})]}),e.jsx("div",{children:e.jsx(O,{})})]})};export{Y as P};
