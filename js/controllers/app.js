/* CONTROLADOR · eventos y arranque */
document.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b||b.tagName==="SELECT")return;const a=b.dataset.a;if(!canEdit()&&!OPEN.has(a))return toast("Tu acceso es de solo lectura");A[a]?.(b.dataset.i,b)});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&e.target.id==="lk")A.login()});
document.addEventListener("input",e=>{const t=e.target;if(t.id==="q"){F.q=t.value;$("#tb").innerHTML=rows()}});
document.addEventListener("change",e=>{const t=e.target;if(t.id==="fe"||t.id==="ft"){F[t.id==="fe"?"e":"t"]=t.value;$("#tb").innerHTML=rows()}else if(t.id==="yo"){localStorage.setItem("yo",t.value);render()}else if(t.id==="ay"){AF.y=t.value;render()}else if(t.dataset.a==="cfg"&&canEdit())A.cfg(0,t)});
boot();
