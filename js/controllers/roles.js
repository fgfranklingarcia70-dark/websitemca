/* CONTROLADOR · acceso, roles, asistencia */
const OPEN=new Set(["go","yr","img","x","out","login","ics","copy"]); /* acciones permitidas con acceso de solo lectura */
Object.assign(A,{
login(){const k=$("#lk").value.trim(),u=$("#lu")?.value.trim();if(!k)return toast("Escribe tu clave");if(u)localStorage.setItem("api_url",u);if(!url())return toast("Falta la URL de Apps Script");localStorage.setItem("api_key",k);boot()},
out(){localStorage.removeItem("api_key");localStorage.removeItem("diaconos");location.reload()},
asisNew:()=>asisForm(),asisEdit:i=>asisForm(S.asis.find(r=>r.id===i)),atab(v){AF.t=v;render()},
copy(t){(navigator.clipboard?.writeText(t).then(()=>toast("Copiado"),()=>prompt("Copia el texto:",t)))||prompt("Copia el texto:",t)},
copylink:()=>A.copy(linkLector()),
accAdd(){form("Dar acceso a la directiva",[["nombre","Nombre completo"]],{},async o=>{try{const j=await call({a:"acc_add",nombre:o.nombre});await boot();showKey("Clave de "+o.nombre,"Entrégasela en privado. Con ella podrá administrar el sistema.",j.clave)}catch(e){toast(e.message)}})},
async accReset(i){if(!confirm("¿Generar una clave nueva? La anterior dejará de funcionar."))return;try{const j=await call({a:"acc_reset",id:i});if(i===ME.id)localStorage.setItem("api_key",j.clave);await boot();showKey("Clave nueva","Entrégala en privado a la persona.",j.clave)}catch(e){toast(e.message)}},
async accDel(i){if(!confirm("¿Quitar el acceso a esta persona?"))return;try{await call({a:"acc_del",id:i});await boot();toast("Acceso retirado")}catch(e){toast(e.message)}},
async accTrans(i){const p=ACC.find(x=>x.id===i);if(!confirm("¿Transferir la presidencia a "+p.nombre+"? Pasarás a la directiva y dejarás de gestionar accesos."))return;try{await call({a:"acc_trans",id:i});await boot();toast("Presidencia transferida")}catch(e){toast(e.message)}},
async lecReset(){if(LT&&!confirm("Los enlaces anteriores dejarán de funcionar. ¿Generar uno nuevo?"))return;try{await call({a:"lec_reset"});await boot();toast("Enlace listo para compartir")}catch(e){toast(e.message)}}});
