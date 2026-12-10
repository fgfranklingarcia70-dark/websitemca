/* CONTROLADOR · acciones del usuario */
const A={x:()=>$("#dlg").close(),
add(_,b){const k=b.dataset.k,t=new Date().toISOString().slice(0,10),def=k==="m"?{tipo:"Diácono",est:"Activo",pais:"En el país",g:0,lider:0}:k==="off"?{f:t,t:"Ofrenda general"}:k==="act"?{f:t}:{};
form("Nuevo "+C[k].t,C[k].f(),def,o=>{const r={id:uid(),...o};S[k].unshift(r);FLASH=r.id;toast("Guardado");sync({a:"up",t:k,rows:k==="m"?fixLead(r):[r]});render()})},
edit(i,b){const k=b.dataset.k,r=S[k].find(x=>x.id===i);form("Editar "+C[k].t,C[k].f(),r,o=>{Object.assign(r,o);FLASH=r.id;toast("Cambios guardados");sync({a:"up",t:k,rows:k==="m"?fixLead(r):[r]});render()})},
async del(i,b){const k=b.dataset.k,r=S[k].find(x=>x.id===i),n=k==="off"?"la ofrenda de "+usd(r.c)+" del "+fdate(r.f):k==="asis"?"la reunión del "+fdate(r.f):k==="act"?"el acta «"+(r.tit||fdate(r.f))+"»":r.n||r.cargo||"este registro";
if(await ask("Eliminar","¿Eliminar "+n+"? Esta acción no se puede deshacer.","Eliminar",true)){S[k]=S[k].filter(x=>x.id!==i);toast("Eliminado");sync({a:"del",t:k,id:i});render()}},
tog(i,b){const x=S.m.find(r=>r.id===i),k=b.dataset.k;x[k]=k==="est"?(x.est==="Activo"?"No activo":"Activo"):k==="sexo"?(x.sexo==="Masculino"?"Femenino":"Masculino"):(x.pais==="En el país"?"Fuera del país":"En el país");FLASH=i;sync({a:"up",t:"m",rows:[x]});render()},
lead(i){const x=S.m.find(r=>r.id===i);x.lider=1;toast(x.n+" es la persona líder del grupo "+x.g);sync({a:"up",t:"m",rows:fixLead(x)});render()},
go(v){const f=()=>{V=v;render()};document.startViewTransition&&!matchMedia("(prefers-reduced-motion:reduce)").matches?document.startViewTransition(f):f()},yr(v){Y=+v;render()},
img:(_,b)=>img(+b.dataset.y,+b.dataset.m),
ics(){const p=n=>String(n).padStart(2,"0"),f=d=>`${d.getFullYear()}${p(d.getMonth()+1)}${p(d.getDate())}`,n=new Date(),fin=new Date(n.getFullYear(),n.getMonth()+1,0);
const ev=(id,r,t,d,al)=>`BEGIN:VEVENT\r\nUID:${id}@diaconos\r\nDTSTAMP:20260101T000000Z\r\nDTSTART;VALUE=DATE:${f(d)}\r\nRRULE:${r}\r\nSUMMARY:${t}\r\n${al?`BEGIN:VALARM\r\nTRIGGER:-P3D\r\nACTION:DISPLAY\r\nDESCRIPTION:${t}\r\nEND:VALARM\r\n`:""}END:VEVENT\r\n`;
dl("recordatorios-diaconos.ics",new Blob([`BEGIN:VCALENDAR\r\nVERSION:2.0\r\nPRODID:-//Diaconos//ES\r\n`+ev("reunion","FREQ=MONTHLY;BYDAY=2SU","Reunión oficial de diáconos",nextMeet(),1)+ev("equipos","FREQ=MONTHLY;BYMONTHDAY=-1","Enviar imagen de equipos del próximo mes",fin,0)+"END:VCALENDAR"],{type:"text/calendar"}));toast("Archivo listo: ábrelo para agregarlo a tu calendario")},
cfg(_,b){S.cfg[b.dataset.k]=+b.value;toast("Rotación actualizada");sync({a:"cfg",cfg:S.cfg})},
conn(){localStorage.setItem("api_url",$("#au").value.trim());localStorage.setItem("api_key",$("#ak").value);boot().then(()=>ST()==="Sincronizado con Sheets"&&toast("Conectado con Google Sheets"))},
exp:()=>dl("diaconos-respaldo.json",new Blob([JSON.stringify(S,null,1)],{type:"application/json"})),
imp(){const i=document.createElement("input");i.type="file";i.accept=".json";i.onchange=async()=>{try{S=norm(JSON.parse(await i.files[0].text()));await sync({a:"all",data:S});toast("Respaldo restaurado");render()}catch{toast("El archivo no es un respaldo válido")}};i.click()},
};
const ST=()=>$("#sync").textContent;
