/* MODELO · reglas de rotación, líderes y reunión mensual */
/* ---------- Lógica de rotación ---------- */
const grp=(y,mo,k)=>{const n=S.cfg.ng,i=(y-2026)*12+mo-11;return((S.cfg[k]-1+i)%n+n)%n+1};
const sch=(y,mo)=>({l:grp(y,mo,"lc"),d:grp(y,mo,"ld")});
const mem=g=>{const a=S.m.filter(x=>+x.g===g&&x.est==="Activo"),i=a.findIndex(isL);if(i>0)a.unshift(...a.splice(i,1));return a};
const fixLead=r=>{const ch=[r];if(+r.lider&&+r.g>0)S.m.forEach(x=>{if(x!==r&&+x.g===+r.g&&isL(x)){x.lider=0;ch.push(x)}});return ch};
const turnos=(id,y)=>{const o=[];for(let mo=0;mo<12;mo++){const s=sch(y,mo);[["Limpieza",s.l],["Disciplina",s.d]].forEach(([t,g])=>{const i=mem(g).findIndex(x=>x.id===id);if(i>=0)o.push({mo,t,g,lider:i===0})})}return o};
const ss=(y,m)=>{const d=new Date(y,m,1);return new Date(y,m,1+(7-d.getDay())%7+7)};
const nextMeet=()=>{const n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate());let a=ss(t.getFullYear(),t.getMonth());return a<t?ss(t.getFullYear(),t.getMonth()+1):a};
