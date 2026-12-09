/* NÚCLEO · utilidades compartidas */

const $=(s,e=document)=>e.querySelector(s),MES="Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre".split(" ");
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9),usd=n=>new Intl.NumberFormat("es-SV",{style:"currency",currency:"USD"}).format(n||0);
const fdate=s=>s?new Date(s+"T00:00").toLocaleDateString("es",{day:"numeric",month:"long",year:"numeric"}):"";
const toast=m=>{const t=$("#toast");t.textContent=m;t.className="on";clearTimeout(toast.t);toast.t=setTimeout(()=>t.className="",2400)};
const dl=(name,blob)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),999)};
