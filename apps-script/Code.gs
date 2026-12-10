/**
 * API del sistema de diáconos (Google Apps Script).
 *
 * 1) Pega este archivo, y Semilla.gs, en tu Google Sheet: Extensiones > Apps Script.
 * 2) Ejecuta UNA vez la función configurarInicial y lee tu clave en Ver > Registros de ejecución.
 * 3) Implementar > Nueva implementación > Aplicación web. Ejecutar como: Yo. Acceso: Cualquier persona.
 *
 * Roles: presidente y directiva administran; lector (enlace compartido) solo ve calendario y turnos.
 * Las claves de administradores se guardan como hash en la pestaña Accesos.
 */
const COLS = {
  m:    ['id', 'n', 'tipo', 'est', 'pais', 'g', 'lider', 'tel', 'sexo'],
  off:  ['id', 'f', 't', 'c', 'nota'],
  dir:  ['id', 'cargo', 'n', 'tel', 'per'],
  act:  ['id', 'f', 'tit', 'asist', 'apu', 'acu'],
  asis: ['id', 'f', 'tipo', 'nota', 'e', 'p']
};
const TABS = { m: 'Diaconos', off: 'Ofrenda', dir: 'Directiva', act: 'Actas', asis: 'Asistencia', cfg: 'Config', acc: 'Accesos' };
const ACC_COLS = ['id', 'nombre', 'rol', 'secreto', 'creado'];

const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const uid = () => Utilities.getUuid().replace(/-/g, '').slice(0, 8);
const split = s => String(s === undefined || s === null ? '' : s).split(',').filter(String);
const cell = v => Array.isArray(v) ? v.join(',') : (v === undefined || v === null ? '' : v);

/* ---------- hojas ---------- */
function sheet(t) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let s = ss.getSheetByName(TABS[t]);
  if (!s) {
    s = ss.insertSheet(TABS[t]);
    const h = t === 'cfg' ? ['clave', 'valor'] : t === 'acc' ? ACC_COLS : COLS[t];
    s.getRange(1, 1, 1, h.length).setValues([h]).setFontWeight('bold');
    s.setFrozenRows(1);
    if (t === 'acc') s.getRange(1, 4, s.getMaxRows(), 1).setNumberFormat('@');
  } else if (COLS[t] && s.getLastColumn() < COLS[t].length) { // migra hojas creadas con versiones anteriores
    s.getRange(1, 1, 1, COLS[t].length).setValues([COLS[t]]).setFontWeight('bold');
  }
  return s;
}

function rows(t) {
  const s = sheet(t), v = s.getDataRange().getValues(), h = v.shift();
  const tz = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone();
  return v.filter(r => r[0] !== '').map(r => {
    const o = {};
    h.forEach((k, i) => { o[k] = r[i] instanceof Date ? Utilities.formatDate(r[i], tz, 'yyyy-MM-dd') : r[i]; });
    if (t === 'asis') { o.e = split(o.e); o.p = split(o.p); }
    return o;
  });
}

function ids(s) {
  const n = s.getLastRow();
  return n > 1 ? s.getRange(2, 1, n - 1, 1).getValues().map(r => String(r[0])) : [];
}

function put(s, t, row, i) {
  const r = s.getRange(i + 2, 1, 1, COLS[t].length);
  r.setNumberFormat('@'); // todo como texto: evita que Sheets convierta fechas y teléfonos
  r.setValues([COLS[t].map(k => cell(row[k]))]);
}

function upsert(t, list) {
  const s = sheet(t), all = ids(s);
  list.forEach(o => {
    let i = all.indexOf(String(o.id));
    if (i < 0) { i = all.length; all.push(String(o.id)); }
    put(s, t, o, i);
  });
}

function remove(t, id) {
  const s = sheet(t), i = ids(s).indexOf(String(id));
  if (i >= 0) s.deleteRow(i + 2);
}

function write(t, list) {
  const s = sheet(t), n = COLS[t].length;
  if (s.getLastRow() > 1) s.getRange(2, 1, s.getLastRow() - 1, n).clearContent();
  if (list.length) {
    const r = s.getRange(2, 1, list.length, n);
    r.setNumberFormat('@');
    r.setValues(list.map(o => COLS[t].map(k => cell(o[k]))));
  }
}

function getCfg() {
  const o = {};
  sheet('cfg').getDataRange().getValues().slice(1).forEach(r => { if (r[0] !== '') o[r[0]] = r[1]; });
  return o;
}

function setCfg(c) {
  const s = sheet('cfg'), v = [['clave', 'valor']].concat(Object.keys(c).map(k => [k, c[k]]));
  s.clearContents();
  s.getRange(1, 1, v.length, 2).setValues(v);
}

/* ---------- accesos y roles ---------- */
function salt() {
  const p = PropertiesService.getScriptProperties();
  let s = p.getProperty('SALT');
  if (!s) { s = Utilities.getUuid(); p.setProperty('SALT', s); }
  return s;
}

function hash(k) {
  return Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, salt() + k)
    .map(b => ('0' + (b & 255).toString(16)).slice(-2)).join('');
}

function rnd(n) {
  const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const d = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, Utilities.getUuid() + Math.random() + Date.now());
  return d.slice(0, n).map(b => a[(b & 255) % a.length]).join('');
}

const clave = () => { const r = rnd(8); return r.slice(0, 4) + '-' + r.slice(4); };
const norm = k => String(k === undefined || k === null ? '' : k).trim().toUpperCase();
const accs = () => rows('acc');

function who(k) {
  const K = norm(k);
  if (!K) return null;
  const h = hash(K);
  return accs().find(a => a.rol === 'lector' ? norm(a.secreto) === K : String(a.secreto) === h) || null;
}

function accAdd(nombre, rol, secreto) {
  sheet('acc').appendRow([uid(), nombre, rol, secreto, Utilities.formatDate(new Date(), Session.getScriptTimeZone(), 'yyyy-MM-dd')]);
}

function accUpdate(id, fn) {
  const s = sheet('acc'), v = s.getDataRange().getValues();
  for (let i = 1; i < v.length; i++) {
    if (String(v[i][0]) === String(id)) {
      const r = v[i].slice(); fn(r);
      s.getRange(i + 1, 1, 1, r.length).setValues([r]);
      return true;
    }
  }
  return false;
}

function need(ok) { if (!ok) throw new Error('Solo la presidencia puede hacer esto'); }

/* ---------- API web ---------- */
function doGet(e) {
  const a = who(e.parameter.k);
  if (!a) return out({ error: 'auth' });
  const me = { id: a.id, nombre: a.nombre, rol: a.rol };
  if (a.rol === 'lector') { // solo lo necesario para ver el calendario: sin teléfonos ni finanzas
    return out({
      me, cfg: getCfg(),
      m: rows('m').map(x => ({ id: x.id, n: x.n, tipo: x.tipo, est: x.est, pais: x.pais, g: x.g, lider: x.lider }))
    });
  }
  const o = { me, m: rows('m'), off: rows('off'), dir: rows('dir'), act: rows('act'), asis: rows('asis'), cfg: getCfg() };
  if (a.rol === 'presidente') {
    const all = accs();
    o.acc = all.filter(x => x.rol !== 'lector').map(x => ({ id: x.id, nombre: x.nombre, rol: x.rol }));
    const l = all.find(x => x.rol === 'lector');
    o.lector = l ? l.secreto : '';
  }
  return out(o);
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const b = JSON.parse(e.postData.contents), a = who(b.k);
    if (!a) return out({ error: 'auth' });
    if (a.rol === 'lector') return out({ error: 'Acceso de solo lectura' });
    lock.waitLock(20000);
    const root = a.rol === 'presidente';
    const tabla = () => { if (!COLS[b.t]) throw new Error('Tabla desconocida'); return b.t; };
    let res = { ok: true };
    switch (b.a) {
      case 'up': upsert(tabla(), b.rows || []); break;
      case 'del': remove(tabla(), b.id); break;
      case 'cfg': setCfg(b.cfg); break;
      case 'all':
        need(root);
        ['m', 'off', 'dir', 'act', 'asis'].forEach(t => write(t, (b.data && b.data[t]) || []));
        if (b.data && b.data.cfg) setCfg(b.data.cfg);
        break;
      case 'acc_add': {
        need(root);
        const nombre = String(b.nombre || '').trim();
        if (!nombre) throw new Error('Falta el nombre');
        if (accs().some(x => x.rol !== 'lector' && norm(x.nombre) === norm(nombre))) throw new Error('Esa persona ya tiene acceso');
        const c = clave(); accAdd(nombre, 'directiva', hash(c)); res.clave = c; break;
      }
      case 'acc_reset': {
        need(root);
        const t = accs().find(x => String(x.id) === String(b.id));
        if (!t || t.rol === 'lector') throw new Error('Acceso no encontrado');
        const c = clave(); accUpdate(t.id, r => { r[3] = hash(c); }); res.clave = c; break;
      }
      case 'acc_del': {
        need(root);
        const t = accs().find(x => String(x.id) === String(b.id));
        if (!t || t.rol !== 'directiva') throw new Error('Solo se puede quitar a miembros de la directiva');
        const s = sheet('acc'), i = s.getDataRange().getValues().findIndex(r => String(r[0]) === String(t.id));
        s.deleteRow(i + 1); break;
      }
      case 'acc_trans': { // traspaso de presidencia
        need(root);
        const t = accs().find(x => String(x.id) === String(b.id));
        if (!t || t.rol !== 'directiva') throw new Error('Solo se puede transferir a alguien de la directiva');
        accUpdate(t.id, r => { r[2] = 'presidente'; });
        accUpdate(a.id, r => { r[2] = 'directiva'; });
        break;
      }
      case 'lec_reset': { // nuevo enlace de solo lectura; los anteriores dejan de funcionar
        need(root);
        const tk = rnd(12), l = accs().find(x => x.rol === 'lector');
        if (l) accUpdate(l.id, r => { r[3] = tk; }); else accAdd('Enlace de solo lectura', 'lector', tk);
        break;
      }
      default: throw new Error('Acción desconocida');
    }
    return out(res);
  } catch (err) {
    return out({ error: String(err.message || err) });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

/* ---------- configuración inicial (ejecutar una vez desde el editor) ---------- */
function configurarInicial() {
  ['m', 'off', 'dir', 'act', 'asis', 'cfg', 'acc'].forEach(sheet);
  const sem = typeof semilla === 'function' ? semilla() : { presidente: 'Presidente', miembros: {} };
  if (!rows('m').length && Object.keys(sem.miembros || {}).length) {
    const list = [];
    Object.keys(sem.miembros).forEach(g => sem.miembros[g].split(',').forEach((n, i) => list.push({
      id: uid(), n: n.trim(), tipo: 'Diácono', est: 'Activo', pais: 'En el país', g: +g, lider: (i === 0 && +g > 0) ? 1 : 0, tel: ''
    })));
    write('m', list);
  }
  if (!Object.keys(getCfg()).length) setCfg({ ng: 4, lc: 3, ld: 2, v: 2 });
  if (!rows('dir').length) write('dir', [{ id: uid(), cargo: 'Presidente', n: sem.presidente, tel: '', per: '' }]);
  const msg = [];
  if (!accs().some(a => a.rol === 'presidente')) {
    const c = clave(); accAdd(sem.presidente, 'presidente', hash(c));
    msg.push('Clave de ' + sem.presidente + ' (presidente): ' + c);
  }
  if (!accs().some(a => a.rol === 'lector')) accAdd('Enlace de solo lectura', 'lector', rnd(12));
  Logger.log(msg.length ? msg.join('\n') + '\nGuárdala: no se vuelve a mostrar.' : 'Ya estaba configurado. Si olvidaste la clave del presidente, ejecuta reiniciarPresidente.');
}

/* Si se pierde la clave del presidente: solo quien edita este script puede recuperarla. */
function reiniciarPresidente() {
  const p = accs().find(a => a.rol === 'presidente');
  if (!p) { Logger.log('No hay presidente. Ejecuta configurarInicial.'); return; }
  const c = clave(); accUpdate(p.id, r => { r[3] = hash(c); });
  Logger.log('Nueva clave de ' + p.nombre + ': ' + c);
}
