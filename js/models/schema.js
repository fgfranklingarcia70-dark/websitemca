/* MODELO · definición de colecciones y formularios */
/* ---------- Colecciones ---------- */
const gopt=()=>[[0,"Sin grupo"],...Array.from({length:S.cfg.ng},(_,i)=>[i+1,"Grupo "+(i+1)])];
const C={m:{t:"diácono",f:()=>[["n","Nombre completo"],["tipo","Tipo","s",["Diácono","Colaborador"]],["est","Estado","s",["Activo","No activo"]],["pais","Ubicación","s",["En el país","Fuera del país"]],["sexo","Sexo","s",[["","Selecciona"],"Masculino","Femenino"]],["g","Grupo de servicio","s",gopt()],["lider","Líder de su grupo","s",[[0,"No"],[1,"Sí"]]],["tel","Teléfono"]]},
off:{t:"ofrenda",f:()=>[["f","Fecha","date"],["t","Concepto","s",["Ofrenda general","Ofrenda especial","Diezmos","Pro-templo","Otro"]],["c","Monto (US$)","number"],["nota","Nota"]]},
dir:{t:"miembro de la directiva",f:()=>[["cargo","Cargo"],["n","Nombre"],["tel","Teléfono"],["per","Periodo"]]},
act:{t:"acta",f:()=>[["f","Fecha de la reunión","date"],["tit","Título"],["asist","Asistentes","t"],["apu","Apuntes","t"],["acu","Acuerdos","t"]]}};
