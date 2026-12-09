/* VISTA · imagen de equipos para compartir */
const loadImg=src=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function img(y,mo){try{await Promise.all(["500 90px Newsreader","600 28px Geist","400 27px Geist"].map(f=>document.fonts.load(f)))}catch{}
const s=sch(y,mo),lg=await loadImg(LOGO_DATA),c=document.createElement("canvas");c.width=1080;c.height=1350;const x=c.getContext("2d"),col=["#8a93a6","#2f5bd0","#1c8a6e","#b9751f","#9a4a86"],B="#233776",L="#e2e5ee",G="#69708a",K="#14182b";
x.fillStyle="#fff";x.fillRect(0,0,1080,1350);if(lg)x.drawImage(lg,72,64,112,112);
x.fillStyle=B;x.font="500 40px Newsreader,Georgia,serif";x.fillText("Iglesia Esperanza Viva",204,114);x.fillStyle=G;x.font="400 26px Geist,sans-serif";x.fillText("Misión Centroamericana · Equipo de Diáconos",204,156);
x.fillStyle=L;x.fillRect(72,214,936,2);x.fillStyle=G;x.font="400 28px Geist,sans-serif";x.fillText("Equipos de servicio",72,290);
x.fillStyle=B;x.font="500 118px Newsreader,Georgia,serif";x.fillText(`${MES[mo]} ${y}`,72,408);
[[72,"Limpieza",s.l],[572,"Disciplina",s.d]].forEach(([px,t,g])=>{x.fillStyle=K;x.font="500 50px Newsreader,Georgia,serif";x.fillText(t,px,530);
x.fillStyle=col[g];x.font="600 26px Geist,sans-serif";x.fillText("Grupo "+g,px,572);x.fillStyle=L;x.fillRect(px,596,436,2);
mem(g).slice(0,13).forEach((m,i)=>{const y0=650+i*48,away=m.pais!=="En el país";x.font=(i?"400":"600")+" 27px Geist,sans-serif";x.fillStyle=away?G:K;x.fillText(m.n,px,y0);const w=x.measureText(m.n).width+12;x.font="500 20px Geist,sans-serif";
if(!i){x.fillStyle=B;x.fillText("líder",px+w,y0)}else if(away){x.fillStyle=G;x.fillText("fuera",px+w,y0)}})});
x.fillStyle=L;x.fillRect(72,1280,936,2);x.fillStyle=G;x.font="400 24px Geist,sans-serif";x.fillText("Gracias por servir. Que cada equipo tenga un buen mes.",72,1324);
const d=$("#dlg");d.innerHTML=`<div class="f"><h3>Imagen de ${MES[mo]} ${y}</h3><div id="pv"></div><div class="bar"><button class="ghost" data-a="x">Cerrar</button><button class="ghost" id="dw">Descargar</button><button class="pri" id="sh">Compartir imagen</button></div></div>`;c.style.cssText="width:100%;border-radius:10px;border:1px solid var(--line)";$("#pv").append(c);d.showModal();
$("#dw").onclick=()=>c.toBlob(b=>dl(`equipos-${MES[mo].toLowerCase()}-${y}.png`,b));
$("#sh").onclick=()=>c.toBlob(async b=>{const f=new File([b],`equipos-${MES[mo].toLowerCase()}-${y}.png`,{type:"image/png"});
if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f],title:"Equipos de "+MES[mo]})}catch{}}else{dl(f.name,f);toast("Imagen descargada")}})}
