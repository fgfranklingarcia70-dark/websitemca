/* MODELO · estado, caché local, roles y sincronización con Google Sheets */
const H=new URLSearchParams(location.hash.slice(1)),VIEW=H.has("ver"); /* enlace de solo lectura: #ver=1&u=URL&t=TOKEN */
const cfgv=k=>localStorage.getItem(k)||"";
const url=()=>VIEW?(H.get("u")||""):(cfgv("api_url")||API_URL),tok=()=>VIEW?(H.get("t")||""):cfgv("api_key");
const isL=x=>x.lider===1||x.lider==="1"||x.lider===true||/^true$/i.test(x.lider);
const arr=v=>Array.isArray(v)?v:String(v||"").split(",").filter(Boolean);
const norm=j=>({m:(j.m||[]).map(x=>({...x,g:+x.g||0,lider:isL(x)?1:0})),off:(j.off||[]).map(x=>({...x,c:+x.c||0})),dir:j.dir||[],act:j.act||[],asis:(j.asis||[]).map(x=>({...x,e:arr(x.e),p:arr(x.p)})),cfg:{ng:+j.cfg?.ng||4,lc:+j.cfg?.lc||3,ld:+j.cfg?.ld||2,v:2}});
/* Roles: presidente y directiva administran; lector solo ve; local = sin conexión (un solo equipo) */
let ME={rol:"local",nombre:""},ACC=[],LT="",LOADING=false;
const ROL={presidente:"Presidente",directiva:"Directiva",lector:"Solo lectura",local:"Este equipo"};
const canEdit=()=>ME.rol!=="lector",isRoot=()=>ME.rol==="presidente"||ME.rol==="local";
let S=VIEW?seed():(JSON.parse(localStorage.getItem("diaconos")||"null")||seed());S.asis=S.asis||[];if(S.cfg.v!==2){S.cfg.ld=2;S.cfg.v=2}
const cache=()=>{if(VIEW||ME.rol==="lector")return;localStorage.setItem("diaconos",JSON.stringify(S))};
const setST=k=>{const e=$("#sync"),m={local:["Solo en este equipo","var(--mut)"],ok:["Sincronizado con Sheets","var(--ok)"],busy:["Guardando…","var(--g3)"],err:["Sin conexión con Sheets","var(--bad)"],load:["Cargando datos…","var(--g3)"]}[k];e.textContent=m[0];e.dataset.s=k;e.style.setProperty("--st",m[1])};
async function call(b){const r=await fetch(url(),{method:"POST",body:JSON.stringify({...b,k:tok()})}),j=await r.json();if(j.error)throw new Error(j.error==="auth"?"Tu acceso ya no es válido":j.error);return j}
async function sync(b){cache();if(!url())return;setST("busy");try{await call(b);setST("ok")}catch(e){setST("err");toast("No se pudo guardar: "+e.message)}}
async function boot(){if(!url()){ME={rol:"local",nombre:""};if(V==="login")V="panel";render();return setST("local")}
if(!tok()){V=VIEW?"bad":"login";render();return setST("local")}
setST("load");LOADING=VIEW||!S.m.length;render();
try{const j=await(await fetch(url()+"?k="+encodeURIComponent(tok()))).json();LOADING=false;
if(j.error){if(!VIEW)localStorage.removeItem("api_key");V=VIEW?"bad":"login";render();setST("err");toast(j.error==="auth"?"Clave incorrecta o sin acceso":j.error);return}
ME=j.me;ACC=j.acc||[];LT=j.lector||"";S=norm(j);cache();
if(V==="login"||V==="bad"||(ME.rol==="lector"&&!["mio","cal"].includes(V)))V=ME.rol==="lector"?"mio":"panel";
setST("ok");render()}catch(e){LOADING=false;render();setST("err");toast("No se pudo leer la hoja: "+e.message)}}
