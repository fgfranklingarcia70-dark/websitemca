/* MODELO · asistencia: quiénes se esperan y porcentajes */
const roster=t=>t==="Directiva"?S.dir.map(d=>({id:d.id,n:d.n,sub:d.cargo})):S.m.filter(x=>x.est==="Activo"&&x.pais==="En el país").map(x=>({id:x.id,n:x.n,sub:x.tipo}));
const asisStats=(t,y)=>{const recs=S.asis.filter(r=>r.tipo===t&&(y==="*"||r.f.startsWith(y))),by={},P=Object.fromEntries([...S.m,...S.dir].map(x=>[x.id,x]));
recs.forEach(r=>r.e.forEach(id=>{const o=by[id]??={e:0,p:0};o.e++;if(r.p.includes(id))o.p++}));
const list=Object.entries(by).filter(([id])=>P[id]).map(([id,o])=>({id,n:P[id].n,...o,pc:Math.round(o.p/o.e*100)}));
const E=list.reduce((a,b)=>a+b.e,0),Q=list.reduce((a,b)=>a+b.p,0);return{recs:[...recs].sort((a,b)=>b.f.localeCompare(a.f)),list,avg:E?Math.round(Q/E*100):0}};
