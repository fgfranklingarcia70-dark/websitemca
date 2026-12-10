/* VISTA · componentes reutilizables */
const chip=g=>`<span class="chip" style="--gc:var(--g${g})">${g?"Grupo "+g:"Sin grupo"}</span>`;
const ini=n=>n.split(" ").filter(w=>!/^(de|jr)$/i.test(w)).slice(0,2).map(w=>w[0]).join("");
const list=g=>`<ul>${mem(g).map((x,i)=>{const a=x.pais!=="En el país";return`<li class="${a?"away":""} ${i?"":"first"}">${esc(x.n)}${i?"":' <i class="lead">Líder</i>'}${x.tipo==="Colaborador"?" <i>colaborador</i>":""}${a?" <i>fuera del país</i>":""}</li>`}).join("")||"<li>Sin miembros activos</li>"}</ul>`;
function form(title,fields,v,ok){const d=$("#dlg");
d.innerHTML=`<form method="dialog" class="f"><h3>${title}</h3>${fields.map(([k,l,t,o],i)=>`<label>${l}${t==="s"?`<select name="${k}" ${Array.isArray(o[0])&&o[0][0]===""?"required":""}>${o.map(x=>{const[a,b]=Array.isArray(x)?x:[x,x];return`<option value="${a}" ${String(v[k]??"")===String(a)?"selected":""}>${b}</option>`}).join("")}</select>`:t==="t"?`<textarea name="${k}" rows="4">${esc(v[k])}</textarea>`:`<input name="${k}" type="${t||"text"}" value="${esc(v[k])}" ${t==="number"?'step="0.01" min="0"':""} ${i<1||t==="number"?"required":""}>`}</label>`).join("")}<div class="bar"><button type="button" class="ghost" data-a="x">Cancelar</button><button class="pri">Guardar</button></div></form>`;
d.showModal();$("form",d).onsubmit=e=>{const o=Object.fromEntries(new FormData(e.target));if("g"in o)o.g=+o.g;if("lider"in o)o.lider=+o.lider;if("c"in o)o.c=+o.c;ok(o)}}

/* Confirmación propia (reemplaza confirm del navegador). Devuelve una promesa true/false. */
function ask(t,msg,ok="Confirmar",danger=false){return new Promise(res=>{const d=$("#cdlg");d.returnValue="";
d.innerHTML=`<div class="f"><h3>${esc(t)}</h3><p class="msg">${esc(msg)}</p><div class="bar"><button class="ghost" data-c="0">Cancelar</button><button class="pri ${danger?"dng":""}" data-c="1">${esc(ok)}</button></div></div>`;
d.onclose=()=>res(d.returnValue==="1");d.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>d.close(b.dataset.c));d.showModal();d.querySelector("[data-c='1']").focus()})}
/* Esqueleto de carga */
const skeleton=()=>`<div aria-busy="true" aria-label="Cargando datos"><div class="sk sk-h"></div><div class="sk sk-p"></div><div class="sk sk-hero"></div><div class="sk-row">${'<div class="sk sk-fig"></div>'.repeat(4)}</div><div class="grid g2"><div class="sk sk-card"></div><div class="sk sk-card"></div></div></div>`;
