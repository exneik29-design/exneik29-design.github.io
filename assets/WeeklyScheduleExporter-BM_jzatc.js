import{j as e,af as D,ay as L,ac as $,e as N,al as O,s as W,ae as P,ak as T}from"./ui-_pyy6ILf.js";import{r as m,R as C}from"./vendor-BNmGOV-a.js";import U from"./html2canvas.esm-DXEQVQnt.js";import{a as B}from"./index-DOZAaes0.js";const f=["Lunes","Martes","Miércoles","Jueves","Viernes","Sábado","Domingo"],Q=({onClose:M})=>{const{gymSettings:n,schedules:d,attendances:h,disciplines:F,members:G}=B(),u=m.useRef(null),[c,w]=m.useState("all"),[b,y]=m.useState(!1),[_,q]=m.useState(!1),l=n?.name||"Nuestro Gimnasio",I=n?.portalSlug||(n?.gymId?n.gymId.replace(/^gym_/,""):"mi_gimnasio"),p=`${typeof window<"u"&&window.location.origin&&window.location.origin.includes("arqfloweb.com")?window.location.origin:"https://arqfloweb.com"}/p/${I}`,v=`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(p)}`,j=C.useMemo(()=>d?c==="all"?d:d.filter(t=>(t.discipline||t.name||"").toLowerCase()===c.toLowerCase()):[],[d,c]),x=C.useMemo(()=>{const t={Lunes:[],Martes:[],Miércoles:[],Jueves:[],Viernes:[],Sábado:[],Domingo:[]};return new Date().toISOString().split("T")[0],j.forEach(i=>{const o=i.days||["Lunes","Miércoles","Viernes"],a=Number(i.capacity||i.maxCapacity||20),g=(h?.filter(r=>r.scheduleId===i.id||r.className===i.name||r.className===i.discipline)||[]).length,z=Math.max(0,a-g);o.forEach(r=>{const S=f.find(R=>R.toLowerCase()===r.toLowerCase())||r;t[S]&&t[S].push({...i,capacity:a,takenCount:g,availableCount:z,time:i.startTime||i.time||"00:00"})})}),Object.keys(t).forEach(i=>{t[i].sort((o,a)=>(o.time||"").localeCompare(a.time||""))}),t},[j,h]),k=async()=>{if(u.current){y(!0);try{const i=(await U(u.current,{scale:2,useCORS:!0,backgroundColor:"#030508",logging:!1})).toDataURL("image/png"),o=document.createElement("a");o.href=i,o.download=`Calendario-Semanal-${l.replace(/\s+/g,"_")}.png`,o.click()}catch(t){console.error("Error generando imagen PNG:",t),alert("No se pudo generar la imagen del calendario.")}finally{y(!1)}}},E=()=>{const t=window.open("","_blank","width=1000,height=800");if(!t)return alert("Por favor habilita las ventanas emergentes para imprimir.");const i=`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Calendario Semanal - ${l}</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, sans-serif; background: #030508; color: #fff; padding: 24px; }
          .header { text-align: center; margin-bottom: 24px; border-bottom: 2px solid #00F0FF; padding-bottom: 16px; }
          h1 { color: #fff; margin: 0; font-size: 2rem; }
          .subtitle { color: #00F0FF; font-weight: bold; letter-spacing: 1px; }
          .grid { display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; }
          .day-col { background: #0a0d14; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; padding: 12px; }
          .day-title { font-weight: 800; color: #00F0FF; font-size: 0.9rem; text-align: center; margin-bottom: 12px; border-bottom: 1px solid rgba(0,240,255,0.3); padding-bottom: 6px; }
          .card { background: #121824; border-radius: 8px; padding: 8px; margin-bottom: 8px; border-left: 3px solid #7000FF; }
          .class-name { font-weight: 700; font-size: 0.85rem; color: #fff; }
          .class-time { font-size: 0.75rem; color: #94a3b8; margin-top: 2px; }
          .status { font-size: 0.75rem; font-weight: bold; margin-top: 4px; }
          .free { color: #10b981; }
          .full { color: #ef4444; }
          .footer { margin-top: 24px; text-align: center; display: flex; justify-content: space-between; align-items: center; background: #0a0d14; padding: 16px; border-radius: 12px; }
        </style>
      </head>
      <body>
        <div class="header">
          <h1>${l}</h1>
          <div class="subtitle">CALENDARIO SEMANAL DE CLASES Y CUPOS DISPONIBLES</div>
        </div>

        <div class="grid">
          ${f.map(o=>`
            <div class="day-col">
              <div class="day-title">${o.toUpperCase()}</div>
              ${(x[o]||[]).length===0?'<div style="font-size:0.75rem; opacity:0.4; text-align:center; padding:10px;">Sin clases</div>':""}
              ${(x[o]||[]).map(a=>`
                <div class="card">
                  <div class="class-name">${a.discipline||a.name||"Clase"}</div>
                  <div class="class-time">⏰ ${a.time} hrs</div>
                  <div class="status ${a.availableCount>0?"free":"full"}">
                    ${a.availableCount>0?`🟢 ${a.availableCount} Disponibles`:"🔴 LLENO"}
                  </div>
                </div>
              `).join("")}
            </div>
          `).join("")}
        </div>

        <div class="footer">
          <div>
            <strong>📲 Agendamiento Online:</strong> ${p}
          </div>
          <img src="${v}" style="width:70px; height:70px; border-radius:8px;" />
        </div>
        <script>window.onload = function() { window.print(); };<\/script>
      </body>
      </html>
    `;t.document.open(),t.document.write(i),t.document.close()},A=()=>{let t=`🗓️ *CALENDARIO DE CLASES Y CUPOS - ${l}*

`;f.forEach(o=>{const a=x[o];a&&a.length>0&&(t+=`📌 *${o.toUpperCase()}*:
`,a.forEach(s=>{const g=s.availableCount>0?`🟢 (${s.availableCount} disponibles)`:"🔴 (Lleno)";t+=`  • ${s.time}h - ${s.discipline||s.name} ${g}
`}),t+=`
`)}),t+=`📲 *Reserva tu cupo en nuestro portal:* ${p}`;const i=`https://wa.me/?text=${encodeURIComponent(t)}`;window.open(i,"_blank")};return e.jsxs("div",{style:{background:"#05070A",border:"1px solid rgba(0, 240, 255, 0.3)",borderRadius:"20px",padding:"24px",color:"#fff"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"16px",marginBottom:"24px",borderBottom:"1px solid rgba(255,255,255,0.1)",paddingBottom:"16px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[e.jsx(D,{size:28,color:"#00F0FF"}),e.jsxs("div",{children:[e.jsx("h3",{style:{margin:0,fontSize:"1.4rem",fontWeight:800,color:"#fff"},children:"Generador de Calendario Semanal"}),e.jsx("p",{style:{margin:0,fontSize:"0.85rem",color:"#94a3b8"},children:"Exporta en imagen PNG o imprime la parrilla semanal de horarios con horas tomadas y cupos disponibles."})]})]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[e.jsx(L,{size:16,color:"#00F0FF"}),e.jsxs("select",{value:c,onChange:t=>w(t.target.value),style:{background:"#0a0d14",color:"#fff",border:"1px solid rgba(0,240,255,0.3)",padding:"8px 12px",borderRadius:"8px",fontSize:"0.85rem"},children:[e.jsx("option",{value:"all",children:"Todas las Disciplinas"}),F?.map(t=>e.jsx("option",{value:t.name,children:t.name},t.id))]})]}),e.jsxs("div",{style:{display:"flex",gap:"10px"},children:[e.jsxs("button",{onClick:k,disabled:b,style:{background:"linear-gradient(90deg, #7000FF, #00F0FF)",color:"#fff",border:"none",padding:"10px 18px",borderRadius:"10px",fontWeight:800,cursor:"pointer",display:"flex",alignItems:"center",gap:"6px"},children:[b?e.jsx($,{className:"animate-spin",size:16}):e.jsx(N,{size:16}),b?"Generando PNG...":"Descargar Imagen (PNG)"]}),e.jsxs("button",{onClick:E,style:{background:"rgba(255, 255, 255, 0.05)",color:"#fff",border:"1px solid rgba(255, 255, 255, 0.15)",padding:"10px 16px",borderRadius:"10px",fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(O,{size:16})," Imprimir Afiche"]}),e.jsxs("button",{onClick:A,style:{background:"#25D366",color:"#fff",border:"none",padding:"10px 16px",borderRadius:"10px",fontWeight:700,cursor:"pointer",display:"flex",alignItems:"center",gap:"6px"},children:[e.jsx(W,{size:16})," WhatsApp"]})]})]}),e.jsxs("div",{ref:u,style:{background:"linear-gradient(145deg, #030508 0%, #0a0e17 100%)",border:"2px solid rgba(0, 240, 255, 0.3)",borderRadius:"20px",padding:"24px",boxShadow:"0 0 40px rgba(0, 240, 255, 0.1)"},children:[e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px",borderBottom:"2px solid #00F0FF",paddingBottom:"16px"},children:[e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"16px"},children:[n?.logoBase64?e.jsx("img",{src:n.logoBase64,alt:"Logo",style:{width:"60px",height:"60px",borderRadius:"12px",objectFit:"cover",border:"1px solid #00F0FF"}}):e.jsx("div",{style:{width:"56px",height:"56px",background:"linear-gradient(135deg, #7000FF, #00F0FF)",borderRadius:"12px",display:"flex",alignItems:"center",justifyContent:"center"},children:e.jsx(P,{size:28,color:"#fff"})}),e.jsxs("div",{children:[e.jsx("h2",{style:{margin:0,fontSize:"1.6rem",fontWeight:800,color:"#fff",letterSpacing:"-0.5px"},children:l}),e.jsx("span",{style:{fontSize:"0.85rem",color:"#00F0FF",fontWeight:800,textTransform:"uppercase",letterSpacing:"1px"},children:"HORARIOS Y DISPONIBILIDAD DE CLASES • SEMANA ACTUAL"})]})]}),e.jsxs("div",{style:{textAlign:"right"},children:[e.jsx("span",{style:{fontSize:"0.75rem",color:"#94a3b8",display:"block"},children:"Portal Oficial de Agendamiento"}),e.jsx("strong",{style:{fontSize:"0.85rem",color:"#00F0FF"},children:p})]})]}),e.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(130px, 1fr))",gap:"12px"},children:f.map(t=>{const i=x[t]||[];return e.jsxs("div",{style:{background:"rgba(255, 255, 255, 0.02)",border:"1px solid rgba(255, 255, 255, 0.08)",borderRadius:"14px",padding:"12px",display:"flex",flexDirection:"column",gap:"10px"},children:[e.jsx("div",{style:{textAlign:"center",fontWeight:800,fontSize:"0.85rem",color:"#00F0FF",borderBottom:"1px solid rgba(0, 240, 255, 0.2)",paddingBottom:"6px",textTransform:"uppercase"},children:t}),i.length===0?e.jsx("div",{style:{textAlign:"center",opacity:.3,fontSize:"0.75rem",padding:"16px 0"},children:"Sin Clases"}):i.map((o,a)=>{const s=o.availableCount<=0;return e.jsxs("div",{style:{background:s?"rgba(239, 68, 68, 0.1)":"rgba(112, 0, 255, 0.1)",borderLeft:s?"4px solid #ef4444":"4px solid #10b981",borderRadius:"8px",padding:"8px 10px",display:"flex",flexDirection:"column",gap:"2px"},children:[e.jsx("strong",{style:{fontSize:"0.85rem",color:"#fff",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:o.discipline||o.name||"Clase"}),e.jsxs("div",{style:{fontSize:"0.75rem",color:"#94a3b8",display:"flex",alignItems:"center",gap:"4px"},children:[e.jsx(T,{size:12,color:"#00F0FF"}),e.jsxs("span",{children:[o.time," hrs"]})]}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"4px",fontSize:"0.7rem"},children:[e.jsxs("span",{style:{opacity:.6},children:["Reservas: ",o.takenCount]}),e.jsx("span",{style:{fontWeight:800,color:s?"#ef4444":"#10b981"},children:s?"🔴 LLENO":`🟢 ${o.availableCount} Libres`})]})]},a)})]},t)})}),e.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"20px",paddingTop:"16px",borderTop:"1px solid rgba(255, 255, 255, 0.08)"},children:[e.jsxs("div",{style:{fontSize:"0.8rem",color:"#cbd5e1"},children:[e.jsx("strong",{style:{color:"#00F0FF"},children:"📲 Escanea con tu Smartphone:"})," Inscríbete y reserva tu cupo en tiempo real."]}),e.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",background:"#fff",padding:"6px 12px",borderRadius:"10px"},children:[e.jsx("img",{src:v,alt:"QR Portal",style:{width:"48px",height:"48px",display:"block"}}),e.jsx("span",{style:{color:"#000",fontWeight:800,fontSize:"0.75rem"},children:"AGENDAR EN LÍNEA"})]})]})]})]})};export{Q as W};
