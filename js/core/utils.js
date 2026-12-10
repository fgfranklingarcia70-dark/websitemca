/* NÚCLEO · utilidades compartidas */

const $=(s,e=document)=>e.querySelector(s),MES="Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre".split(" ");
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9),usd=n=>new Intl.NumberFormat("es-SV",{style:"currency",currency:"USD"}).format(n||0);
const fdate=s=>s?new Date(s+"T00:00").toLocaleDateString("es",{day:"numeric",month:"long",year:"numeric"}):"";
const SVGI=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const toast=(m,k)=>{const t=$("#toast"),er=k==="err"||/no se pudo|incorrect|no válido|solo lectura|falta |escribe |ya no es|no hay personas|no es un/i.test(m);
t.innerHTML=(er?SVGI('<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16.5v.01"/>'):SVGI('<path d="m5 12.5 4.5 4.5L19 7.5"/>'))+"<span>"+esc(m)+"</span>";t.className="on "+(er?"err":"ok");clearTimeout(toast.t);toast.t=setTimeout(()=>t.className="",er?4200:2600)};
const copyText=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement("textarea");a.value=t;a.style.cssText="position:fixed;opacity:0";document.body.append(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch{}a.remove();return ok}};
const dl=(name,blob)=>{const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),999)};
