'use strict';
(function () {
// ================= Configuración =================
const SB = 'https://hhidailsgjidhsdwwdld.supabase.co';
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhoaWRhaWxzZ2ppZGhzZHd3ZGxkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3NzUyOTAsImV4cCI6MjExMjM1MTI5MH0.WOlo9TD2GfnXiATldTVYiaMdkmWU7viocbm6TTNmHrM';
const TZ = 'America/Tijuana';
const EMAIL = 'duena@velvet.test';
const LS_SES = 'velvet-ses2', LS_CACHE = 'velvet-datos2', LS_KEY = 'velvet-llave';

// ================= Utilidades =================
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtD = new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' });
const hoy = () => fmtD.format(new Date());
const dn = s => { const [y, m, d] = String(s).split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const deDn = n => new Date(n * 864e5).toISOString().slice(0, 10);
const addD = (s, n) => deDn(dn(s) + n);
const dow = s => new Date(dn(s) * 864e5).getUTCDay();
const fLarga = new Intl.DateTimeFormat('es-MX', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' });
const fCorta = new Intl.DateTimeFormat('es-MX', { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' });
const larga = s => s ? fLarga.format(new Date(dn(s) * 864e5)) : '';
const corta = s => s ? fCorta.format(new Date(dn(s) * 864e5)).replace(/\./g, '') : '';
const cuando = s => { const h = hoy(); if (s === h) return 'hoy'; if (s === addD(h, 1)) return 'mañana'; if (s === addD(h, -1)) return 'ayer'; return corta(s); };
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const nf = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });
const mx = n => nf.format(Math.round(+n || 0));
const num = v => { const n = parseFloat(String(v ?? '').replace(/[^\d.\-]/g, '')); return isFinite(n) ? n : 0; };
const tel10 = t => String(t || '').replace(/\D/g, '').slice(-10);
const waLink = (t, msg) => { let d = String(t || '').replace(/\D/g, ''); if (!d) return ''; if (d.length === 10) d = '52' + d; return 'https://wa.me/' + d + '?text=' + encodeURIComponent(msg); };
const ym = s => s.slice(0, 7);
const prevYm = y => { const [a, m] = y.split('-').map(Number); return m === 1 ? `${a - 1}-12` : `${a}-${String(m - 1).padStart(2, '0')}`; };
const nombreMes = y => MESES[+y.slice(5, 7) - 1];
const semIni = s => addD(s, -((dow(s) + 6) % 7));
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'x' + Date.now().toString(36) + Math.random().toString(36).slice(2));
const plural = (n, a, b) => n + ' ' + (n === 1 ? a : b);

const IC = {
  casa: '<svg viewBox="0 0 24 24"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  vestido: '<svg viewBox="0 0 24 24"><path d="M9 2v3l-2 4 2 2-4 11h14l-4-11 2-2-2-4V2"/><path d="M9 5h6"/></svg>',
  mas: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  gente: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-7 7-7s7 3 7 7"/><path d="M16 4.5a4 4 0 010 7M22 21c0-3-1.6-5.6-4.5-6.6"/></svg>',
  dinero: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 10v4M18 10v4"/></svg>',
  lupa: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  reloj: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  sale: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 016 0v2"/></svg>',
  regresa: '<svg viewBox="0 0 24 24"><path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/></svg>',
  nuevo: '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
  wa: '<svg viewBox="0 0 24 24"><path d="M3 21l1.7-5A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1z"/></svg>',
  engrane: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>'
};

// ================= Sesión y API =================
let ses = null;
try { ses = JSON.parse(localStorage.getItem(LS_SES) || 'null'); } catch (e) { ses = null; }
if (ses && ses.email !== EMAIL) ses = null;
// La llave viene en el link (?k=...) y se guarda en el teléfono; así no queda escrita en el código público.
function llave() {
  let k = null;
  try { k = new URLSearchParams(location.search).get('k'); } catch (e) {}
  if (k) { try { localStorage.setItem(LS_KEY, k); } catch (e) {} return k; }
  try { return localStorage.getItem(LS_KEY); } catch (e) { return null; }
}
const guardaSes = s => { ses = s; try { s ? localStorage.setItem(LS_SES, JSON.stringify(s)) : localStorage.removeItem(LS_SES); } catch (e) {} };

async function authReq(path, body, method = 'POST', token) {
  const h = { apikey: KEY, 'Content-Type': 'application/json' };
  if (token) h.Authorization = 'Bearer ' + token;
  const r = await fetch(SB + '/auth/v1/' + path, { method, headers: h, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error(j.error_description || j.msg || j.message || 'Error'); e.status = r.status; throw e; }
  return j;
}
async function entrar() {
  const k = llave();
  if (!k) { const e = new Error('sin llave'); e.sinLlave = true; throw e; }
  const j = await authReq('token?grant_type=password', { email: EMAIL, password: k });
  guardaSes({ at: j.access_token, rt: j.refresh_token, exp: j.expires_at || (Date.now() / 1000 + j.expires_in), uid: j.user.id, email: EMAIL });
}
let refrescando = null;
async function refrescar() {
  if (!refrescando) refrescando = (async () => {
    if (ses && ses.rt) {
      try {
        const j = await authReq('token?grant_type=refresh_token', { refresh_token: ses.rt });
        guardaSes({ ...ses, at: j.access_token, rt: j.refresh_token, exp: j.expires_at || (Date.now() / 1000 + j.expires_in) });
        return;
      } catch (e) { if (e.status !== 400 && e.status !== 401) throw e; }
    }
    await entrar();
  })().finally(() => { refrescando = null; });
  return refrescando;
}
async function token() {
  if (!ses || ses.exp - Date.now() / 1000 < 90) await refrescar();
  return ses.at;
}
const sinPermiso = e => e && (e.sinLlave || e.status === 400 || e.status === 401);
async function api(path, opt = {}, otraVez = true) {
  let t;
  try { t = await token(); } catch (e) { if (sinPermiso(e)) sinAcceso(e); throw e; }
  const h = { apikey: KEY, Authorization: 'Bearer ' + t, ...(opt.headers || {}) };
  if (opt.body && !(opt.body instanceof Blob)) h['Content-Type'] = 'application/json';
  const r = await fetch(SB + path, { ...opt, headers: h });
  if (r.status === 401 && otraVez) { try { await entrar(); } catch (e) { if (sinPermiso(e)) sinAcceso(e); throw e; } return api(path, opt, false); }
  if (!r.ok) { const j = await r.json().catch(() => ({})); throw new Error(j.message || j.error || ('Error ' + r.status)); }
  if (r.status === 204) return null;
  const tx = await r.text();
  return tx ? JSON.parse(tx) : null;
}
async function sel(t, q = '') {
  const out = [], N = 1000;
  for (let off = 0; ; off += N) {
    const rows = await api('/rest/v1/' + t + '?select=*' + q + (q.includes('limit=') ? '' : '&limit=' + N + '&offset=' + off));
    out.push(...rows);
    if (q.includes('limit=') || rows.length < N) return out;
  }
}
const ins = (t, data) => api('/rest/v1/' + t, { method: 'POST', body: JSON.stringify(data), headers: { Prefer: 'return=representation' } });
const upd = (t, id, data) => api('/rest/v1/' + t + '?id=eq.' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify(data), headers: { Prefer: 'return=representation' } });
const del = (t, id) => api('/rest/v1/' + t + '?id=eq.' + encodeURIComponent(id), { method: 'DELETE' });
const fotoUrl = p => p ? SB + '/storage/v1/object/public/fotos/' + encodeURIComponent(p) : '';
async function subirFoto(blob) {
  const nombre = uid() + '.jpg';
  await api('/storage/v1/object/fotos/' + nombre, { method: 'POST', body: blob, headers: { 'Content-Type': 'image/jpeg', 'cache-control': '31536000' } });
  return nombre;
}

// ================= Estado =================
const D = { perfil: null, perfiles: [], cfg: {}, modelos: [], piezas: [], clientas: [], rentas: [], pagos: [], gastos: [], peticiones: [] };
let vistos = null; // ids de rentas ya vistas (para avisar nuevas)
let view = 'inicio', qV = '', fV = 'todos', fechaV = '', qC = '';
const jefe = () => D.perfil && (D.perfil.rol === 'duena' || D.perfil.rol === 'admin');
const CFG = () => ({ multa_dia: 100, multa_activa: true, dias_antes: 1, dias_despues: 1, anticipo_pct: 50, pago_trabajadora: 100, renta_local: 4000, ...D.cfg });

function cargaCache() {
  try { const c = JSON.parse(localStorage.getItem(LS_CACHE) || 'null'); if (c && ses && c.uid === ses.uid) { Object.assign(D, c.d); return true; } } catch (e) {}
  return false;
}
function guardaCache() { try { localStorage.setItem(LS_CACHE, JSON.stringify({ uid: ses && ses.uid, d: D })); } catch (e) {} }

let cargandoTodo = null, ultimaCarga = 0;
async function cargarTodo() {
  if (cargandoTodo) return cargandoTodo;
  cargandoTodo = (async () => {
    const [perfiles, cfg, modelos, piezas, clientas, rentas, pagos, peticiones] = await Promise.all([
      sel('perfiles'), sel('config'), sel('modelos', '&order=nombre'), sel('piezas', '&order=creado'), sel('clientas', '&order=nombre'),
      sel('rentas', '&order=creado.desc'), sel('pagos', '&order=creado'), sel('peticiones', '&order=creado.desc&limit=300')
    ]);
    D.perfiles = perfiles; D.perfil = perfiles.find(p => p.id === ses.uid) || null;
    D.cfg = cfg[0] || {}; D.modelos = modelos; D.piezas = piezas; D.clientas = clientas; D.rentas = rentas; D.pagos = pagos; D.peticiones = peticiones;
    D.gastos = jefe() ? await sel('gastos', '&order=fecha.desc') : [];
    if (vistos) {
      const nuevas = rentas.filter(r => !vistos.has(r.id) && r.creado_por !== ses.uid);
      if (nuevas.length) banner(nuevas.length === 1 ? `Nueva renta: ${nuevas[0].modelo_nombre || 'vestido'} para ${nuevas[0].clienta_nombre || 'clienta'}` : `${nuevas.length} rentas nuevas registradas`);
    }
    vistos = new Set(rentas.map(r => r.id));
    ultimaCarga = Date.now();
    guardaCache();
  })().finally(() => { cargandoTodo = null; });
  return cargandoTodo;
}
async function recargar() {
  try { await cargarTodo(); pintar(); } catch (e) { if (ses) toast('Sin conexión. Revisa el internet.'); }
}

// ================= Cálculos =================
const modelo = id => D.modelos.find(m => m.id === id);
const pieza = id => D.piezas.find(p => p.id === id);
const clienta = id => D.clientas.find(c => c.id === id);
const piezasDe = mid => D.piezas.filter(p => p.modelo_id === mid);
const pagosDe = rid => D.pagos.filter(p => p.renta_id === rid);
const pagado = r => pagosDe(r.id).reduce((a, p) => a + num(p.monto), 0);
const activa = r => r.estado === 'apartada' || r.estado === 'entregada';
const diasTarde = r => r.estado === 'entregada' ? Math.max(0, dn(hoy()) - dn(r.devolucion)) : 0;
const multaHoy = r => { const c = CFG(); return c.multa_activa ? diasTarde(r) * num(c.multa_dia) : 0; };
const totalDe = r => r.estado === 'cancelada' ? pagado(r) : num(r.precio) + num(r.multa) + num(r.cargo_dano);
const debe = r => r.estado === 'cancelada' ? 0 : Math.max(0, totalDe(r) - pagado(r));
const piezaTxt = p => p ? [p.talla && ('Talla ' + p.talla), p.color].filter(Boolean).join(' · ') : '';
function finOcupa(r) { return (r.estado === 'entregada' && r.devolucion < hoy()) ? hoy() : r.devolucion; }
function libres(p, a, b, sinId) {
  if (!p || p.en_arreglo) return 0;
  const n = D.rentas.filter(r => r.pieza_id === p.id && activa(r) && r.id !== sinId && a <= finOcupa(r) && b >= r.entrega).length;
  return Math.max(0, (+p.cantidad || 0) - n);
}
function estadoModelo(m, fecha) {
  const f = fecha || hoy();
  const ps = piezasDe(m.id);
  if (!ps.length) return { k: 'arr', t: 'Sin piezas' };
  const tot = ps.reduce((a, p) => a + libres(p, f, f), 0);
  if (tot > 0) return { k: 'libre', t: tot > 1 ? `Disponible (${tot})` : 'Disponible', n: tot };
  if (ps.every(p => p.en_arreglo)) return { k: 'arr', t: 'En arreglo' };
  const rs = D.rentas.filter(r => r.modelo_id === m.id && activa(r) && f <= finOcupa(r) && f >= r.entrega);
  if (rs.some(r => r.estado === 'entregada')) return { k: 'rent', t: 'Rentado' };
  return { k: 'apart', t: 'Apartado' };
}
function ingresos() { return D.pagos.map(p => ({ dia: p.fecha, m: num(p.monto) })); }
const sumaEn = (arr, f) => arr.filter(f).reduce((a, x) => a + x.m, 0);
const rentasValidas = () => D.rentas.filter(r => r.estado !== 'cancelada');

// ================= UI básica =================
let toastT;
function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => el.hidden = true, 2600); }
function banner(t) { const b = $('#banner'); b.innerHTML = `<span>${esc(t)}</span><button data-act="cerrarBanner">Ok</button>`; b.hidden = false; }
function abrir(titulo, html) {
  const ov = $('#ov');
  ov.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div><div class="sh-top"><h2>${esc(titulo)}</h2><button class="cerrar" data-act="cerrar">Cerrar ✕</button></div><div id="shb">${html}</div></div>`;
  ov.hidden = false; document.body.style.overflow = 'hidden';
  ov.querySelector('.sheet').scrollTop = 0;
}
function cerrar() { const ov = $('#ov'); ov.hidden = true; ov.innerHTML = ''; document.body.style.overflow = ''; sheetCtx = null; }
let cfFn = null;
function confirmar(msg, ok, fn, peligro) {
  const c = $('#cf');
  c.innerHTML = `<div class="cfbox"><p>${esc(msg)}</p><button class="btn ${peligro ? 'mal' : 'p'}" data-act="cfSi">${esc(ok)}</button><button class="btn q" data-act="cfNo">No, regresar</button></div>`;
  c.hidden = false; cfFn = fn;
}
let ocupado = false;
async function guardando(btn, fn) {
  if (ocupado) return; ocupado = true;
  const prev = btn ? btn.innerHTML : '';
  if (btn) { btn.disabled = true; btn.textContent = 'Guardando…'; }
  try { await fn(); return true; }
  catch (e) { console.error(e); toast('No se pudo guardar. Revisa el internet e intenta otra vez.'); if (btn && btn.isConnected) { btn.disabled = false; btn.innerHTML = prev; } return false; }
  finally { ocupado = false; }
}
const fotoHtml = (m, cls) => m && m.foto ? `<img class="${cls || ''}" src="${esc(fotoUrl(m.foto))}" alt="" loading="lazy" decoding="async">` : `<div class="ph ${cls || ''}">${IC.vestido}</div>`;

// ================= Sin acceso =================
const CARGANDO = '<div class="cargando"><img src="logo.png?v=4" alt=""><p>Abriendo Velvet…</p></div>';
function sinAcceso(e) {
  const mala = !(e && e.sinLlave);
  guardaSes(null); try { localStorage.removeItem(LS_CACHE); } catch (er) {}
  Object.assign(D, { perfil: null, modelos: [], piezas: [], clientas: [], rentas: [], pagos: [], gastos: [], peticiones: [] });
  vistos = null; cerrar(); shellDe = '';
  $('#app').innerHTML = `<div class="cargando"><img src="logo.png?v=4" alt=""><h2>${mala ? 'Este link ya no funciona' : 'Abre Velvet desde tu link'}</h2><p>${mala ? 'Pide el link nuevo de Velvet y ábrelo en Safari.' : 'Toca el link de Velvet que te mandaron por WhatsApp. Se abre solo, sin contraseña.'}</p><button class="btn p" onclick="location.reload()">Intentar otra vez</button></div>`;
}

// ================= Estructura =================
function tabsHtml() {
  const t = [['inicio', 'Inicio', IC.casa], ['vestidos', 'Vestidos', IC.vestido], ['rentar', 'Rentar', IC.mas], ['clientas', 'Clientas', IC.gente]];
  if (jefe()) t.push(['dinero', 'Dinero', IC.dinero]);
  return `<nav class="tabs" style="--n:${t.length}">${t.map(([k, l, ic]) => k === 'rentar'
    ? `<button class="rentar" data-act="rentar" aria-label="${l}"><span class="c">${ic}</span><b>${l}</b></button>`
    : `<button data-go="${k}" class="${view === k ? 'on' : ''}" aria-label="${l}">${ic}<b>${l}</b></button>`).join('')}</nav>`;
}
let shellDe = '';
function pintar() {
  if (!ses || !D.perfil) { $('#app').innerHTML = CARGANDO; shellDe = ''; return; }
  if (view === 'dinero' && !jefe()) view = 'inicio';
  const V = VISTAS[view];
  if (shellDe !== view || !$('#cuerpo')) {
    $('#app').innerHTML = `<header class="top"><img src="logo.png?v=4" alt=""><div class="marca">Velvet</div><small>${esc(larga(hoy()))}</small></header><main>${V.shell ? V.shell() : ''}<div id="cuerpo"></div></main>${tabsHtml()}`;
    shellDe = view;
  }
  $('#cuerpo').innerHTML = V.body();
}
function ir(v) { view = v; shellDe = ''; pintar(); window.scrollTo(0, 0); }

// ================= Tarjetas de renta =================
function rentaFila(r, tipo) {
  const m = modelo(r.modelo_id);
  let sub = '';
  const falta = debe(r);
  if (tipo === 'tarde') { const d = diasTarde(r), mu = multaHoy(r); sub = `<span class="m">${plural(d, 'día', 'días')} de retraso${mu ? ' · multa ' + mx(mu) : ''}</span>`; }
  else if (tipo === 'entrega') sub = `<span>Se lo lleva ${cuando(r.entrega)}${r.fecha_evento ? ' · evento ' + corta(r.fecha_evento) : ''}</span>${falta ? `<span class="m">Le falta pagar ${mx(falta)}</span>` : '<span class="m">Ya pagó todo</span>'}`;
  else if (tipo === 'regresa') sub = `<span>Lo regresa ${cuando(r.devolucion)}</span>`;
  else if (tipo === 'debe') sub = `<span class="m">Debe ${mx(falta)}</span>`;
  else sub = `<span>${r.estado === 'apartada' ? 'Apartado · se lo lleva ' + cuando(r.entrega) : r.estado === 'entregada' ? 'Lo regresa ' + cuando(r.devolucion) : r.estado === 'devuelta' ? 'Devuelto ' + cuando(r.devuelto_el || r.devolucion) : 'Cancelada'}</span>`;
  return `<button class="rc" data-act="verRenta" data-id="${esc(r.id)}">${fotoHtml(m)}<div><b>${esc(r.clienta_nombre || 'Clienta')}</b><span>${esc(r.modelo_nombre || 'Vestido')}${r.pieza_txt ? ' · ' + esc(r.pieza_txt) : ''}</span>${sub}</div></button>`;
}

// ================= Vista: Inicio =================
function vInicio() {
  const h = hoy(), m1 = addD(h, 1);
  const A = D.rentas.filter(activa);
  const tarde = A.filter(r => r.estado === 'entregada' && r.devolucion < h).sort((a, b) => a.devolucion < b.devolucion ? -1 : 1);
  const entregar = A.filter(r => r.estado === 'apartada' && r.entrega <= m1).sort((a, b) => a.entrega < b.entrega ? -1 : 1);
  const regresan = A.filter(r => r.estado === 'entregada' && (r.devolucion === h || r.devolucion === m1)).sort((a, b) => a.devolucion < b.devolucion ? -1 : 1);
  const nuevas = D.rentas.filter(r => r.dia === h && r.estado !== 'cancelada');
  const deben = D.rentas.filter(r => r.estado === 'devuelta' && debe(r) > 0);
  const fuera = A.filter(r => r.estado === 'entregada').length;
  const apart = A.filter(r => r.estado === 'apartada').length;
  let html = `<div class="duo"><button class="btn p" data-act="rentar">${IC.mas} Nueva renta</button>${jefe() ? `<button class="btn" data-act="nuevoModelo">Agregar vestido</button>` : `<button class="btn" data-go="vestidos">Ver vestidos</button>`}</div>`;
  html += `<div class="kpis" style="margin-top:12px">${jefe() ? `<div class="kpi"><span>Entró hoy</span><b>${mx(sumaEn(ingresos(), x => x.dia === h))}</b></div>` : ''}<div class="kpi"><span>Rentados</span><b>${fuera}</b></div><div class="kpi"><span>Apartados</span><b>${apart}</b></div></div>`;
  const bloque = (cls, ic, titulo, lista, tipo) => lista.length ? `<div class="aviso ${cls}"><div class="t"><i>${ic}</i><span>${titulo}</span></div>${lista.map(r => rentaFila(r, tipo)).join('')}</div>` : '';
  const avisos = bloque('rojo', IC.reloj, `Atrasados (${tarde.length}): no los han regresado`, tarde, 'tarde')
    + bloque('azul', IC.sale, `Por entregar hoy o mañana (${entregar.length})`, entregar, 'entrega')
    + bloque('amb', IC.regresa, `Regresan hoy o mañana (${regresan.length})`, regresan, 'regresa')
    + bloque('verde', IC.nuevo, `Rentas nuevas de hoy (${nuevas.length})`, nuevas, 'nueva')
    + bloque('rojo', IC.dinero, `Clientas que deben (${deben.length})`, deben, 'debe');
  html += `<div class="sec"><h2>Avisos</h2></div>` + (avisos || `<div class="vacio">Todo en orden. No hay entregas ni devoluciones pendientes para hoy o mañana.</div>`);
  if (jefe()) html += `<div style="text-align:center;margin-top:18px"><button class="btn q sm" data-act="ajustes" style="width:auto;margin:0 auto">${IC.engrane} Ajustes</button></div>`;
  return html;
}

// ================= Vista: Vestidos =================
function vVestidosShell() {
  return `<div class="sec" style="margin-top:4px"><h1>Vestidos</h1>${jefe() ? `<button class="btn p sm" style="width:auto" data-act="nuevoModelo">${IC.mas} Agregar</button>` : ''}</div>
  <div class="search"><input class="i" id="qV" type="search" placeholder="Buscar por nombre, color o talla" value="${esc(qV)}" autocomplete="off">${IC.lupa}</div>
  <label class="f" for="fechaV">¿Qué tengo libre para el día…?</label>
  <div class="duo"><input class="i" id="fechaV" type="date" value="${esc(fechaV)}"><button class="btn q sm" data-act="limpiaFecha">Hoy</button></div>
  <div class="seg" style="margin-top:12px">${[['todos', 'Todos'], ['libre', 'Libres'], ['ocupado', 'Ocupados']].map(([k, l]) => `<button class="${fV === k ? 'on' : ''}" data-act="filtroV" data-k="${k}">${l}</button>`).join('')}</div>
  <button class="link" data-act="peticion">Alguien pidió algo que no tengo</button>`;
}
function vVestidos() {
  const q = qV.trim().toLowerCase();
  const f = fechaV || hoy();
  let ms = D.modelos.filter(m => m.activo !== false);
  if (q) ms = ms.filter(m => (m.nombre + ' ' + (m.incluye || '') + ' ' + (m.evento || '') + ' ' + piezasDe(m.id).map(p => (p.talla || '') + ' ' + (p.color || '')).join(' ')).toLowerCase().includes(q));
  const lista = ms.map(m => ({ m, e: estadoModelo(m, f) })).filter(x => fV === 'todos' || (fV === 'libre' ? x.e.k === 'libre' : (x.e.k === 'rent' || x.e.k === 'apart')));
  if (!D.modelos.filter(m => m.activo !== false).length) return `<div class="vacio" style="margin-top:12px">Todavía no hay vestidos.${jefe() ? '<br><br><button class="btn p" data-act="nuevoModelo">Agregar el primer vestido</button>' : ''}</div>`;
  if (!lista.length) return `<div class="vacio" style="margin-top:12px">No encontré vestidos con esa búsqueda.</div>`;
  return `<p class="hint">${fechaV ? 'Disponibilidad para el ' + esc(larga(f)) : 'Disponibilidad de hoy'} · ${plural(lista.length, 'vestido', 'vestidos')}</p><div class="grid">${lista.map(({ m, e }) => `<button class="vc" data-act="verModelo" data-id="${esc(m.id)}">${fotoHtml(m)}<div><b>${esc(m.nombre)}</b><div class="pr">${mx(m.precio)}</div><span class="badge b-${e.k}">${esc(e.t)}</span></div></button>`).join('')}</div>`;
}

// ================= Vista: Clientas =================
function vClientasShell() {
  return `<div class="sec" style="margin-top:4px"><h1>Clientas</h1><button class="btn p sm" style="width:auto" data-act="nuevaClienta">${IC.mas} Agregar</button></div>
  <div class="search"><input class="i" id="qC" type="search" placeholder="Buscar por nombre o teléfono" value="${esc(qC)}" autocomplete="off">${IC.lupa}</div>`;
}
function statsClienta(c) {
  const rs = D.rentas.filter(r => r.clienta_id === c.id);
  const val = rs.filter(r => r.estado !== 'cancelada');
  return { rs, n: val.length, gastado: rs.reduce((a, r) => a + pagado(r), 0), debe: rs.reduce((a, r) => a + debe(r), 0), ultima: rs.reduce((a, r) => r.dia > a ? r.dia : a, '') };
}
function vClientas() {
  const q = qC.trim().toLowerCase(), qd = q.replace(/\D/g, '');
  let cs = D.clientas.map(c => ({ c, s: statsClienta(c) }));
  if (q) cs = cs.filter(({ c }) => c.nombre.toLowerCase().includes(q) || (qd.length >= 3 && String(c.telefono || '').replace(/\D/g, '').includes(qd)));
  cs.sort((a, b) => (b.s.ultima || '').localeCompare(a.s.ultima || '') || a.c.nombre.localeCompare(b.c.nombre));
  if (!D.clientas.length) return `<div class="vacio" style="margin-top:12px">Aquí aparecerán las clientas. Se agregan solas al registrar una renta.</div>`;
  if (!cs.length) return `<div class="vacio" style="margin-top:12px">No encontré a nadie con esa búsqueda.</div>`;
  return `<div class="lista" style="margin-top:12px">${cs.map(({ c, s }) => `<button class="fila" data-act="verClienta" data-id="${esc(c.id)}"><div><b>${esc(c.nombre)}${c.amiga ? ' ★' : ''}</b><span>${esc(c.telefono || 'Sin teléfono')}</span></div><div class="der"><b>${plural(s.n, 'renta', 'rentas')}</b>${s.debe > 0 ? `<span style="color:var(--rojo);font-weight:700">Debe ${mx(s.debe)}</span>` : s.ultima ? `<span>Última: ${esc(corta(s.ultima))}</span>` : ''}</div></button>`).join('')}</div>`;
}

// ================= Vista: Dinero =================
let periodo = 'mes';
function gastosPeriodo(a, b) {
  // a,b fechas inclusive. Local: proporcional por meses completos tocados (se cuenta el mes entero si el periodo es mes)
  const c = CFG();
  const otros = D.gastos.filter(g => g.tipo === 'otro' && g.fecha >= a && g.fecha <= b).reduce((s, g) => s + num(g.monto), 0);
  const nRentas = rentasValidas().filter(r => r.dia >= a && r.dia <= b).length;
  const trab = nRentas * num(c.pago_trabajadora);
  let local = 0;
  if (periodo === 'mes') {
    // cada mes que inicia dentro del rango cuenta completo
    let y = ym(a); const fin = ym(b);
    while (y <= fin) { local += num(c.renta_local); const [aa, mm] = y.split('-').map(Number); y = mm === 12 ? `${aa + 1}-01` : `${aa}-${String(mm + 1).padStart(2, '0')}`; }
  } else {
    local = num(c.renta_local) * 12 / 365 * (dn(b) - dn(a) + 1);
  }
  return { otros, trab, nRentas, local, total: otros + trab + local };
}
function vDinero() {
  const h = hoy(), I = ingresos();
  let a, b, etiqueta;
  if (periodo === 'hoy') { a = b = h; etiqueta = 'Hoy'; }
  else if (periodo === 'semana') { a = semIni(h); b = addD(a, 6); etiqueta = 'Esta semana'; }
  else { a = ym(h) + '-01'; b = addD(ym(addD(a, 32)) + '-01', -1); etiqueta = 'Este mes (' + nombreMes(h) + ')'; }
  const entro = sumaEn(I, x => x.dia >= a && x.dia <= b);
  const G = gastosPeriodo(a, b);
  const gan = entro - G.total;
  // comparación mismos días mes pasado
  const y = ym(h), py = prevYm(y), dd = h.slice(8);
  const este = sumaEn(I, x => ym(x.dia) === y && x.dia.slice(8) <= dd);
  const pas = sumaEn(I, x => ym(x.dia) === py && x.dia.slice(8) <= dd);
  const pasTot = sumaEn(I, x => ym(x.dia) === py);
  const dif = este - pas;
  // barras 6 meses
  const meses = []; let mm = y; for (let i = 0; i < 6; i++) { meses.unshift(mm); mm = prevYm(mm); }
  const vals = meses.map(k => sumaEn(I, x => ym(x.dia) === k));
  const max = Math.max(1, ...vals);
  // trabajadora semana
  const c = CFG(), si = semIni(h), sf = addD(si, 6);
  const rSem = rentasValidas().filter(r => r.dia >= si && r.dia <= sf).length;
  const debeSem = rSem * num(c.pago_trabajadora);
  const pagSem = D.gastos.filter(g => g.tipo === 'trabajadora' && g.fecha >= si && g.fecha <= sf).reduce((s, g) => s + num(g.monto), 0);
  const gMes = D.gastos.filter(g => ym(g.fecha) === y);
  let html = `<h1 style="margin:4px 0 12px">Dinero</h1>
  <div class="seg">${[['hoy', 'Hoy'], ['semana', 'Semana'], ['mes', 'Mes']].map(([k, l]) => `<button class="${periodo === k ? 'on' : ''}" data-act="periodo" data-k="${k}">${l}</button>`).join('')}</div>
  <div class="tot ${gan >= 0 ? 'ok' : 'neg'}" style="margin-top:6px"><span>${esc(etiqueta)}: te quedó</span><b>${mx(gan)}</b></div>
  <div class="kpis" style="margin-top:10px"><div class="kpi"><span>Entró</span><b>${mx(entro)}</b></div><div class="kpi"><span>Gastos</span><b>${mx(G.total)}</b></div><div class="kpi"><span>Rentas</span><b>${G.nRentas}</b></div></div>
  <div class="card" style="margin-top:10px"><div class="linea"><span>Renta del local</span><b>${mx(G.local)}</b></div><div class="linea"><span>Trabajadora (${G.nRentas} × ${mx(c.pago_trabajadora)})</span><b>${mx(G.trab)}</b></div><div class="linea"><span>Otros gastos</span><b>${mx(G.otros)}</b></div></div>
  <div class="sec"><h2>Comparado con ${esc(nombreMes(py))}</h2></div>
  <div class="card"><p style="margin:0;font-size:20px;font-weight:700;color:${dif >= 0 ? 'var(--ok)' : 'var(--rojo)'}">${pas === 0 && este === 0 ? 'Aún no hay movimientos para comparar.' : dif >= 0 ? `Vas ${mx(dif)} arriba que el mes pasado` : `Vas ${mx(-dif)} abajo que el mes pasado`}</p>
  <p class="hint">Del 1 al ${+dd} de ${esc(nombreMes(y))}: ${mx(este)}. Mismos días de ${esc(nombreMes(py))}: ${mx(pas)}. Todo ${esc(nombreMes(py))}: ${mx(pasTot)}.</p></div>
  <div class="sec"><h2>Lo que entró por mes</h2></div>
  <div class="card bars">${meses.map((k, i) => `<div class="bar ${k === y ? 'cur' : ''}"><span>${esc(nombreMes(k).slice(0, 3))}</span><i style="width:${Math.max(2, vals[i] / max * 100)}%"></i><b>${mx(vals[i])}</b></div>`).join('')}</div>
  <div class="sec"><h2>Pago a la trabajadora</h2></div>
  <div class="card"><div class="linea"><span>Rentas esta semana (lun ${esc(corta(si).replace(/^\S+ /, ''))} a dom ${esc(corta(sf).replace(/^\S+ /, ''))})</span><b>${rSem}</b></div><div class="linea"><span>Le toca</span><b>${mx(debeSem)}</b></div><div class="linea"><span>Ya se le pagó</span><b>${mx(pagSem)}</b></div>
  ${debeSem - pagSem > 0 ? `<button class="btn ok" style="margin-top:10px" data-act="pagarTrab" data-m="${debeSem - pagSem}">Ya le pagué ${mx(debeSem - pagSem)}</button>` : `<p class="hint">Está al corriente esta semana.</p>`}</div>
  <div class="sec"><h2>Gastos de ${esc(nombreMes(y))}</h2><button class="btn p sm" style="width:auto" data-act="nuevoGasto">${IC.mas} Gasto</button></div>
  ${gMes.length ? `<div class="lista">${gMes.map(g => `<button class="fila" data-act="verGasto" data-id="${esc(g.id)}"><div><b>${esc(g.concepto)}</b><span>${esc(corta(g.fecha))}</span></div><div class="der"><b>${mx(g.monto)}</b></div></button>`).join('')}</div>` : `<div class="vacio">Sin gastos anotados este mes. La renta del local y el pago a la trabajadora se cuentan solos.</div>`}
  <div class="sec"><h2>Ideas para rentar más</h2></div>${ideas()}`;
  return html;
}
function ideas() {
  const h = hoy(), RV = rentasValidas();
  if (RV.length < 3) return `<div class="vacio">Cuando haya más rentas registradas, aquí verás qué vestidos se rentan más, cuáles casi no salen y a qué clientas escribirles.</div>`;
  let out = '';
  const r90 = RV.filter(r => r.dia >= addD(h, -90));
  const cuenta = {}; r90.forEach(r => { if (r.modelo_id) cuenta[r.modelo_id] = (cuenta[r.modelo_id] || 0) + 1; });
  const top = Object.entries(cuenta).sort((a, b) => b[1] - a[1]).slice(0, 5).filter(([id]) => modelo(id));
  if (top.length) out += `<div class="idea"><h3>Los favoritos</h3><p>Los más rentados en los últimos 3 meses. Conviene tener otro parecido o en otra talla.</p>${top.map(([id, n]) => `<p>• ${esc(modelo(id).nombre)}: ${plural(n, 'vez', 'veces')}</p>`).join('')}</div>`;
  const quietos = D.modelos.filter(m => m.activo !== false && m.creado && m.creado.slice(0, 10) <= addD(h, -30) && !RV.some(r => r.modelo_id === m.id && r.dia >= addD(h, -60)));
  if (quietos.length) out += `<div class="idea"><h3>Casi no salen</h3><p>Sin rentarse en 2 meses. Ponlos en el aparador, tómales mejor foto o bájales un poco el precio.</p>${quietos.slice(0, 8).map(m => `<p>• ${esc(m.nombre)} (${mx(m.precio)})</p>`).join('')}</div>`;
  const pet = D.peticiones.filter(p => p.fecha >= addD(h, -60));
  if (pet.length) out += `<div class="idea"><h3>Lo que pidieron y no había</h3><p>En los últimos 2 meses. Sirve para decidir qué comprar.</p>${pet.slice(0, 10).map(p => `<p>• ${esc(p.texto)} <span class="hint">(${esc(corta(p.fecha))})</span></p>`).join('')}</div>`;
  const cs = D.clientas.map(c => ({ c, s: statsClienta(c) }));
  const frec = cs.filter(x => x.s.n >= 2).sort((a, b) => b.s.n - a.s.n).slice(0, 8);
  if (frec.length) out += `<div class="idea"><h3>Clientas frecuentes</h3><p>Avísales cuando llegue un vestido nuevo.</p>${frec.map(({ c, s }) => `<p>• ${esc(c.nombre)}: ${plural(s.n, 'renta', 'rentas')}${c.telefono ? ` · <a href="${esc(waLink(c.telefono, `Hola ${c.nombre}, te saluda Velvet. Nos llegaron vestidos nuevos que te pueden gustar. ¿Te mando fotos?`))}" target="_blank" rel="noopener">WhatsApp</a>` : ''}</p>`).join('')}</div>`;
  const olvid = cs.filter(x => x.s.n >= 1 && x.s.ultima && x.s.ultima <= addD(h, -120)).slice(0, 8);
  if (olvid.length) out += `<div class="idea"><h3>No han regresado</h3><p>Rentaron hace más de 4 meses. Un saludo puede traerlas de vuelta.</p>${olvid.map(({ c }) => `<p>• ${esc(c.nombre)}${c.telefono ? ` · <a href="${esc(waLink(c.telefono, `Hola ${c.nombre}, te saluda Velvet. ¿Tienes algún evento próximo? Tenemos vestidos nuevos.`))}" target="_blank" rel="noopener">WhatsApp</a>` : ''}</p>`).join('')}</div>`;
  const porDia = [0, 0, 0, 0, 0, 0, 0]; RV.forEach(r => { if (r.fecha_evento) porDia[dow(r.fecha_evento)]++; });
  const totDia = porDia.reduce((a, b) => a + b, 0);
  if (totDia >= 5) { const best = porDia.indexOf(Math.max(...porDia)); out += `<div class="idea"><h3>El día con más eventos</h3><p>La mayoría de los eventos caen en ${DIAS[best]}. Ten los vestidos listos y planchados desde un día antes.</p></div>`; }
  const porMes = {}; RV.forEach(r => { const k = (r.fecha_evento || r.dia).slice(5, 7); porMes[k] = (porMes[k] || 0) + 1; });
  const mesesOrden = Object.entries(porMes).sort((a, b) => b[1] - a[1]);
  if (RV.length >= 20 && mesesOrden.length >= 3) out += `<div class="idea"><h3>Temporada fuerte</h3><p>Los meses con más eventos: ${mesesOrden.slice(0, 3).map(([k]) => MESES[+k - 1]).join(', ')}. Compra vestidos nuevos un mes antes.</p></div>`;
  const conCosto = D.modelos.filter(m => num(m.costo) > 0).map(m => ({ m, g: D.rentas.filter(r => r.modelo_id === m.id).reduce((a, r) => a + pagado(r), 0) }));
  const pagados = conCosto.filter(x => x.g >= num(x.m.costo));
  if (pagados.length) out += `<div class="idea"><h3>Ya se pagaron solos</h3><p>Estos vestidos ya dejaron más de lo que costaron.</p>${pagados.slice(0, 8).map(({ m, g }) => `<p>• ${esc(m.nombre)}: costó ${mx(m.costo)}, ha dejado ${mx(g)}</p>`).join('')}</div>`;
  return out || `<div class="vacio">Sigue registrando rentas y aquí aparecerán ideas.</div>`;
}

const VISTAS = {
  inicio: { body: vInicio },
  vestidos: { shell: vVestidosShell, body: vVestidos },
  clientas: { shell: vClientasShell, body: vClientas },
  dinero: { body: vDinero }
};

// ================= Hojas: Vestido =================
let sheetCtx = null;
function verModelo(id) {
  const m = modelo(id); if (!m) return;
  const ps = piezasDe(id), h = hoy();
  const rs = D.rentas.filter(r => r.modelo_id === id);
  const prox = rs.filter(r => activa(r)).sort((a, b) => a.entrega < b.entrega ? -1 : 1);
  const veces = rs.filter(r => r.estado !== 'cancelada').length;
  const gan = rs.reduce((a, r) => a + pagado(r), 0);
  const e = estadoModelo(m);
  abrir(m.nombre, `${m.foto ? `<img class="big-photo" src="${esc(fotoUrl(m.foto))}" alt="">` : ''}
  <div class="duo" style="margin-top:12px;align-items:center"><div><div style="font-size:30px;font-weight:700;color:var(--vino)">${mx(m.precio)}</div><span class="badge b-${e.k}">${esc(e.t)}</span></div><button class="btn p" data-act="rentar" data-m="${esc(id)}">Rentar este</button></div>
  ${m.incluye ? `<p><b>Incluye:</b> ${esc(m.incluye)}</p>` : ''}${m.evento ? `<p><b>Para:</b> ${esc(m.evento)}</p>` : ''}${m.notas ? `<p><b>Notas:</b> ${esc(m.notas)}</p>` : ''}
  <div class="sec"><h3>Tallas y colores</h3></div>
  <div class="lista">${ps.map(p => `<div class="fila" style="cursor:default"><div><b>${esc(piezaTxt(p) || 'Pieza única')}</b><span>${p.en_arreglo ? 'En arreglo' : plural(+p.cantidad, 'pieza', 'piezas')}</span></div><div class="der"><b style="color:${libres(p, h, h) ? 'var(--ok)' : 'var(--rojo)'}">${p.en_arreglo ? '—' : libres(p, h, h) + ' libre' + (libres(p, h, h) === 1 ? '' : 's') + ' hoy'}</b></div></div>`).join('') || '<div class="vacio">Sin piezas registradas.</div>'}</div>
  <div class="sec"><h3>Próximas fechas ocupadas</h3></div>
  ${prox.length ? `<div class="lista">${prox.map(r => `<button class="fila" data-act="verRenta" data-id="${esc(r.id)}"><div><b>${esc(corta(r.entrega))} al ${esc(corta(r.devolucion))}</b><span>${esc(r.clienta_nombre || '')}${r.pieza_txt ? ' · ' + esc(r.pieza_txt) : ''}</span></div><div class="der"><span>${r.estado === 'entregada' ? 'Rentado' : 'Apartado'}</span></div></button>`).join('')}</div>` : '<div class="vacio">Ninguna. Está libre.</div>'}
  <p class="hint" style="margin-top:12px">Se ha rentado ${plural(veces, 'vez', 'veces')}${jefe() ? ' · ha dejado ' + mx(gan) : ''}.</p>
  ${jefe() ? `<div class="duo" style="margin-top:12px"><button class="btn" data-act="editarModelo" data-id="${esc(id)}">Editar</button><button class="btn q" data-act="quitarModelo" data-id="${esc(id)}">Quitar del catálogo</button></div>` : ''}`);
}
let fotoTmp = null; // {blob, url}
function formModelo(id) {
  const m = id ? modelo(id) : null;
  fotoTmp = null;
  const ps = m ? piezasDe(id) : [];
  sheetCtx = { tipo: 'modelo', id: id || null, piezas: ps.length ? ps.map(p => ({ id: p.id, talla: p.talla || '', color: p.color || '', cantidad: p.cantidad, en_arreglo: p.en_arreglo })) : [{ id: null, talla: '', color: '', cantidad: 1, en_arreglo: false }], borradas: [] };
  abrir(m ? 'Editar vestido' : 'Agregar vestido', `<form data-form="modelo">
  <div id="fotoPrev">${m && m.foto ? `<img class="big-photo" src="${esc(fotoUrl(m.foto))}" alt="">` : ''}</div>
  <label class="btn" style="margin-top:10px">${IC.mas} ${m && m.foto ? 'Cambiar foto' : 'Tomar o elegir foto'}<input type="file" accept="image/*" id="fotoIn" hidden></label>
  <label class="f" for="mNom">Nombre del vestido</label><input class="i" id="mNom" name="nombre" required value="${esc(m ? m.nombre : '')}" placeholder="Ej. Vestido largo de satén vino">
  <label class="f" for="mPre">Precio de renta</label><input class="i" id="mPre" name="precio" inputmode="decimal" required value="${m ? esc(m.precio) : ''}" placeholder="$0">
  <label class="f" for="mInc">Qué incluye (bolsa, accesorios)</label><input class="i" id="mInc" name="incluye" value="${esc(m ? m.incluye : '')}" placeholder="Ej. Bolsa y aretes dorados">
  <label class="f" for="mEv">Para qué evento es ideal</label><input class="i" id="mEv" name="evento" value="${esc(m ? m.evento : '')}" placeholder="Ej. Boda, XV años, graduación">
  <div class="sec"><h3>Tallas y colores</h3></div>
  <p class="hint" style="margin-top:-6px">Si es pieza única, deja una sola fila. Si tienes varias tallas o colores, agrega una fila por cada una.</p>
  <div class="pz" style="font-size:14px;font-weight:700;color:var(--mut)"><span>Talla</span><span>Color</span><span>Cuántas</span><span></span></div>
  <div id="pzs">${pzRows()}</div>
  <button type="button" class="btn q sm" data-act="addPz">${IC.mas} Otra talla o color</button>
  <label class="f" for="mCos">Cuánto costó (opcional, solo lo ven ustedes)</label><input class="i" id="mCos" name="costo" inputmode="decimal" value="${m && m.costo ? esc(m.costo) : ''}" placeholder="$0">
  <label class="f" for="mNot">Notas</label><textarea class="i" id="mNot" name="notas" placeholder="Ej. Se arregló el cierre">${esc(m ? m.notas : '')}</textarea>
  <button class="btn p" style="margin-top:18px" type="submit">Guardar vestido</button></form>`);
}
function pzRows() {
  return sheetCtx.piezas.map((p, i) => `<div class="pz"><input class="i" data-pz="${i}" data-k="talla" value="${esc(p.talla)}" placeholder="Ej. M"><input class="i" data-pz="${i}" data-k="color" value="${esc(p.color)}" placeholder="Ej. Vino"><input class="i" data-pz="${i}" data-k="cantidad" inputmode="numeric" value="${esc(p.cantidad)}"><button type="button" class="x" data-act="delPz" data-i="${i}" aria-label="Quitar fila">✕</button></div>
  <label style="display:flex;gap:8px;align-items:center;font-size:15px;margin:-2px 0 10px"><input type="checkbox" data-pz="${i}" data-k="en_arreglo" ${p.en_arreglo ? 'checked' : ''} class="tg"> En arreglo (no rentar por ahora)</label>`).join('');
}
function comprimir(file) {
  return new Promise((res, rej) => {
    const u = URL.createObjectURL(file), im = new Image();
    im.onload = () => {
      const M = 1000; let w = im.naturalWidth, h = im.naturalHeight; const k = Math.min(1, M / Math.max(w, h));
      w = Math.round(w * k); h = Math.round(h * k);
      const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h);
      URL.revokeObjectURL(u);
      c.toBlob(b => b ? res(b) : rej(new Error('foto')), 'image/jpeg', 0.78);
    };
    im.onerror = () => { URL.revokeObjectURL(u); rej(new Error('foto')); };
    im.src = u;
  });
}
async function guardarModelo(form, btn) {
  const fd = new FormData(form);
  const nombre = String(fd.get('nombre') || '').trim();
  if (!nombre) return toast('Escribe el nombre del vestido');
  const piezas = sheetCtx.piezas.filter(p => p.id || p.talla || p.color || +p.cantidad > 0);
  if (!piezas.length) piezas.push({ id: null, talla: '', color: '', cantidad: 1, en_arreglo: false });
  const ctx = sheetCtx;
  const ok = await guardando(btn, async () => {
    const data = { nombre, precio: num(fd.get('precio')), incluye: String(fd.get('incluye') || '').trim() || null, evento: String(fd.get('evento') || '').trim() || null, costo: num(fd.get('costo')) || null, notas: String(fd.get('notas') || '').trim() || null };
    if (fotoTmp) data.foto = await subirFoto(fotoTmp.blob);
    let mid = ctx.id;
    if (mid) await upd('modelos', mid, data); else { const r = await ins('modelos', data); mid = r[0].id; }
    for (const p of piezas) {
      const pd = { talla: String(p.talla || '').trim() || null, color: String(p.color || '').trim() || null, cantidad: Math.max(0, parseInt(p.cantidad, 10) || 0), en_arreglo: !!p.en_arreglo };
      if (p.id) await upd('piezas', p.id, pd); else await ins('piezas', { ...pd, modelo_id: mid });
    }
    for (const id of ctx.borradas) {
      if (D.rentas.some(r => r.pieza_id === id)) await upd('piezas', id, { cantidad: 0 }); else await del('piezas', id);
    }
    await cargarTodo();
  });
  if (ok) { cerrar(); toast('Vestido guardado'); pintar(); }
}

// ================= Hojas: Rentar =================
let F = null;
function nuevaF(mid, cid) {
  const c = CFG();
  const cl = cid ? clienta(cid) : null;
  F = { modelo_id: mid || null, pieza_id: null, clienta_id: cl ? cl.id : null, nombre: cl ? cl.nombre : '', tel: cl ? (cl.telefono || '') : '', amiga: cl ? !!cl.amiga : false, evento: '', entrega: hoy(), devolucion: addD(hoy(), (+c.dias_antes || 0) + (+c.dias_despues || 0)), precio: '', anticipo: '', antTipo: 'mitad', llevaHoy: true, notas: '', escogiendo: !mid, qP: '' };
  if (mid) aplicaModelo(mid);
}
function aplicaModelo(mid) {
  const m = modelo(mid); F.modelo_id = mid; F.precio = m ? String(m.precio || '') : '';
  const ps = piezasDe(mid).filter(p => +p.cantidad > 0);
  F.pieza_id = ps.length === 1 ? ps[0].id : (ps.find(p => libres(p, F.entrega, F.devolucion) > 0) || ps[0] || {}).id || null;
  if (ps.length > 1) F.pieza_id = null;
  recalcAnt();
}
function recalcAnt() {
  const p = num(F.precio);
  if (F.antTipo === 'mitad') F.anticipo = String(Math.round(p * (CFG().anticipo_pct || 50) / 100));
  else if (F.antTipo === 'todo') F.anticipo = String(p);
  else if (F.antTipo === 'nada') F.anticipo = '0';
}
function abrirRentar(mid, cid) {
  nuevaF(mid, cid);
  abrir('Nueva renta', '<div id="fr"></div>');
  pintaRentar();
}
function pintaRentar() {
  const box = $('#fr'); if (!box) return;
  if (F.escogiendo) {
    box.innerHTML = `<p style="margin-top:0">¿Qué vestido se va a llevar?</p><div class="search"><input class="i" id="qP" type="search" placeholder="Buscar vestido" value="${esc(F.qP)}" autocomplete="off">${IC.lupa}</div><div id="pickL" style="margin-top:12px"></div>`;
    pintaPick(); return;
  }
  const m = modelo(F.modelo_id);
  const ps = piezasDe(F.modelo_id).filter(p => +p.cantidad > 0);
  const p = pieza(F.pieza_id);
  const conflicto = p && libres(p, F.entrega, F.devolucion) <= 0;
  const sugerencias = D.clientas.map(c => `<option value="${esc(c.nombre)}"></option>`).join('');
  box.innerHTML = `<form data-form="renta">
  <div class="rc" style="cursor:default">${fotoHtml(m)}<div><b>${esc(m ? m.nombre : '')}</b><span>${mx(m ? m.precio : 0)}</span><button type="button" class="link" data-act="cambiarVestido" style="padding:6px 0">Cambiar vestido</button></div></div>
  ${ps.length > 1 ? `<label class="f">¿Qué talla o color?</label><div class="opt">${ps.map(x => { const l = libres(x, F.entrega, F.devolucion); return `<button type="button" class="${F.pieza_id === x.id ? 'on' : ''}" data-act="pieza" data-id="${esc(x.id)}">${esc(piezaTxt(x) || 'Pieza')}<small>${x.en_arreglo ? 'En arreglo' : l > 0 ? `${l} libre${l === 1 ? '' : 's'} en esas fechas` : 'Ocupado en esas fechas'}</small></button>`; }).join('')}</div>` : ''}
  ${!ps.length ? `<div class="warn">Este vestido no tiene piezas registradas. Edítalo para agregar al menos una.</div>` : ''}
  <label class="f" for="fNom">Nombre de la clienta</label>
  <input class="i" id="fNom" data-f="nombre" list="dlc" value="${esc(F.nombre)}" autocomplete="off" placeholder="Nombre y apellido"><datalist id="dlc">${sugerencias}</datalist>
  <div id="clInfo" class="hint">${F.clienta_id ? 'Clienta registrada' + (statsClienta(clienta(F.clienta_id) || { id: '' }).n ? ' · ' + plural(statsClienta(clienta(F.clienta_id)).n, 'renta', 'rentas') + ' antes' : '') : ''}</div>
  <label class="f" for="fTel">Teléfono (WhatsApp)</label>
  <input class="i" id="fTel" data-f="tel" type="tel" inputmode="tel" value="${esc(F.tel)}" placeholder="10 dígitos">
  <label class="sw"><span>Es amiga (trato especial)</span><input type="checkbox" data-f="amiga" ${F.amiga ? 'checked' : ''}></label>
  <label class="f" for="fEv">¿Qué día es su evento?</label>
  <input class="i" id="fEv" data-f="evento" type="date" value="${esc(F.evento)}">
  <div id="fechas">${fechasHtml(conflicto)}</div>
  <label class="f" for="fPre">Precio de la renta</label>
  <input class="i" id="fPre" data-f="precio" inputmode="decimal" value="${esc(F.precio)}">
  <label class="f">¿Cuánto pagó hoy?</label>
  <div class="seg" style="margin-top:0">${[['mitad', 'La mitad'], ['todo', 'Todo'], ['nada', 'Nada']].map(([k, l]) => `<button type="button" class="${F.antTipo === k ? 'on' : ''}" data-act="antTipo" data-k="${k}">${l}</button>`).join('')}</div>
  <input class="i" id="fAnt" data-f="anticipo" inputmode="decimal" value="${esc(F.anticipo)}" style="margin-top:8px">
  <div class="hint" id="faltaTxt">${faltaTxt()}</div>
  <label class="f" for="fNot">Notas (opcional)</label>
  <textarea class="i" id="fNot" data-f="notas" placeholder="Ej. Ajustar el largo">${esc(F.notas)}</textarea>
  <button class="btn p" style="margin-top:18px" type="submit">Guardar renta</button></form>`;
}
function fechasHtml(conflicto) {
  const lleva = F.entrega <= hoy();
  return `<div class="card" style="margin-top:12px"><div class="linea"><span>Se lo lleva</span><b>${esc(cuando(F.entrega))}${F.entrega !== hoy() && F.entrega !== addD(hoy(), 1) ? '' : ' (' + esc(corta(F.entrega)) + ')'}</b></div><div class="linea"><span>Lo regresa</span><b>${esc(cuando(F.devolucion))}${F.devolucion !== hoy() && F.devolucion !== addD(hoy(), 1) ? '' : ' (' + esc(corta(F.devolucion)) + ')'}</b></div>
  <div class="trio" style="margin-top:8px"><button type="button" class="chip" data-act="masDias" data-n="1">+1 día</button><button type="button" class="chip" data-act="masDias" data-n="7">+1 semana</button><button type="button" class="chip" data-act="verFechas">Cambiar</button></div>
  <div id="fechasMan" ${F.verFechas ? '' : 'hidden'}><label class="f" for="fEnt">Se lo lleva el</label><input class="i" id="fEnt" data-f="entrega" type="date" value="${esc(F.entrega)}"><label class="f" for="fDev">Lo regresa el</label><input class="i" id="fDev" data-f="devolucion" type="date" value="${esc(F.devolucion)}"></div></div>
  ${lleva ? `<label class="sw"><span>Se lo lleva ahorita</span><input type="checkbox" data-f="llevaHoy" ${F.llevaHoy ? 'checked' : ''}></label>` : ''}
  ${conflicto ? `<div class="warn">Cuidado: ese vestido ya está apartado o rentado en esas fechas.</div>` : ''}
  ${F.devolucion < F.entrega ? `<div class="warn">La fecha de regreso es antes de la fecha en que se lo lleva.</div>` : ''}`;
}
function faltaTxt() { const f = num(F.precio) - num(F.anticipo); return f > 0 ? `Le faltará pagar ${mx(f)} cuando se lo lleve.` : 'Queda pagado completo.'; }
function pintaPick() {
  const L = $('#pickL'); if (!L) return;
  const q = F.qP.trim().toLowerCase();
  const ms = D.modelos.filter(m => m.activo !== false && (!q || m.nombre.toLowerCase().includes(q)));
  if (!D.modelos.length) { L.innerHTML = `<div class="vacio">Primero hay que agregar vestidos al catálogo.${jefe() ? '<br><br><button class="btn p" data-act="nuevoModelo">Agregar vestido</button>' : ''}</div>`; return; }
  L.innerHTML = ms.length ? `<div class="grid">${ms.map(m => { const e = estadoModelo(m); return `<button class="vc" data-act="escoger" data-id="${esc(m.id)}">${fotoHtml(m)}<div><b>${esc(m.nombre)}</b><div class="pr">${mx(m.precio)}</div><span class="badge b-${e.k}">${esc(e.t)}</span></div></button>`; }).join('')}</div>` : '<div class="vacio">No encontré ese vestido.</div>';
}
function refrescaFechas() {
  const sh = $('#ov .sheet'), sc = sh ? sh.scrollTop : 0;
  pintaRentar();
  if (sh) sh.scrollTop = sc;
}
async function guardarRenta(btn) {
  if (!F.modelo_id) return toast('Escoge el vestido');
  const ps = piezasDe(F.modelo_id).filter(p => +p.cantidad > 0);
  if (!F.pieza_id && ps.length > 1) return toast('Escoge la talla o el color');
  if (!F.pieza_id && ps.length === 1) F.pieza_id = ps[0].id;
  const nombre = F.nombre.trim();
  if (!nombre) { toast('Escribe el nombre de la clienta'); $('#fNom') && $('#fNom').focus(); return; }
  if (!F.entrega || !F.devolucion) return toast('Revisa las fechas');
  if (F.devolucion < F.entrega) return toast('La fecha de regreso no puede ser antes de la entrega');
  const p = pieza(F.pieza_id);
  const hacer = async () => {
    const m = modelo(F.modelo_id);
    const ok = await guardando(btn, async () => {
      let cid = F.clienta_id;
      const t = tel10(F.tel);
      if (!cid) {
        const ex = D.clientas.find(c => (t && tel10(c.telefono) === t) || c.nombre.trim().toLowerCase() === nombre.toLowerCase());
        if (ex) cid = ex.id;
      }
      if (cid) {
        const c = clienta(cid); const cambios = {};
        if (F.tel.trim() && F.tel.trim() !== (c.telefono || '')) cambios.telefono = F.tel.trim();
        if (!!F.amiga !== !!c.amiga) cambios.amiga = !!F.amiga;
        if (Object.keys(cambios).length) await upd('clientas', cid, cambios);
      } else {
        const r = await ins('clientas', { nombre, telefono: F.tel.trim() || null, amiga: !!F.amiga });
        cid = r[0].id;
      }
      const entregaHoy = F.entrega <= hoy() && F.llevaHoy;
      const rr = await ins('rentas', {
        modelo_id: F.modelo_id, pieza_id: F.pieza_id || null, clienta_id: cid, modelo_nombre: m ? m.nombre : null, pieza_txt: piezaTxt(p) || null,
        clienta_nombre: nombre, fecha_evento: F.evento || null, entrega: F.entrega, devolucion: F.devolucion, precio: num(F.precio),
        estado: entregaHoy ? 'entregada' : 'apartada', entregado_el: entregaHoy ? hoy() : null, notas: F.notas.trim() || null, dia: hoy()
      });
      const ant = num(F.anticipo);
      if (ant > 0) await ins('pagos', { renta_id: rr[0].id, monto: ant, tipo: 'anticipo', fecha: hoy() });
      vistos && vistos.add(rr[0].id);
      await cargarTodo();
    });
    if (ok) { cerrar(); toast('¡Renta guardada!'); ir('inicio'); }
  };
  if (p && libres(p, F.entrega, F.devolucion) <= 0) confirmar('Ese vestido ya está ocupado en esas fechas. ¿Guardar la renta de todos modos?', 'Sí, guardar', hacer);
  else hacer();
}

// ================= Hojas: Renta (detalle y acciones) =================
function verRenta(id) {
  const r = D.rentas.find(x => x.id === id); if (!r) return;
  const m = modelo(r.modelo_id), c = clienta(r.clienta_id);
  const pg = pagosDe(id), falta = debe(r), d = diasTarde(r), mu = multaHoy(r);
  const estadoTxt = { apartada: 'Apartado', entregada: d ? `Atrasado ${plural(d, 'día', 'días')}` : 'Rentado (lo tiene la clienta)', devuelta: 'Devuelto', cancelada: 'Cancelada' }[r.estado];
  const tel = c ? c.telefono : '';
  const msg = r.estado === 'entregada' && d ? `Hola ${r.clienta_nombre}, te saluda Velvet. El vestido ${r.modelo_nombre || ''} se tenía que regresar el ${larga(r.devolucion)}. ¿Nos lo puedes traer hoy? ${CFG().multa_activa ? 'La multa por retraso es de ' + mx(CFG().multa_dia) + ' por día. ' : ''}¡Gracias!`
    : r.estado === 'entregada' ? `Hola ${r.clienta_nombre}, te saluda Velvet. Te recuerdo que el vestido ${r.modelo_nombre || ''} se regresa el ${larga(r.devolucion)}. ¡Que disfrutes tu evento!`
    : r.estado === 'apartada' ? `Hola ${r.clienta_nombre}, te saluda Velvet. Te recuerdo que tu vestido ${r.modelo_nombre || ''} está listo para recogerlo el ${larga(r.entrega)}.${falta ? ' Quedan pendientes ' + mx(falta) + '.' : ''} ¡Te esperamos!`
    : falta ? `Hola ${r.clienta_nombre}, te saluda Velvet. Quedó pendiente un pago de ${mx(falta)} de tu renta. ¡Gracias!` : `Hola ${r.clienta_nombre}, te saluda Velvet. ¡Gracias por rentar con nosotros!`;
  let acc = '';
  if (r.estado === 'apartada') acc = `<button class="btn p" data-act="entregar" data-id="${esc(id)}">Ya se lo llevó</button>`;
  if (r.estado === 'entregada') acc = `<button class="btn ok" data-act="devolver" data-id="${esc(id)}">Ya lo regresó</button>`;
  if (falta > 0 && r.estado !== 'cancelada') acc += `<button class="btn" data-act="pago" data-id="${esc(id)}">Registrar un pago</button>`;
  abrir(r.clienta_nombre || 'Renta', `<div class="rc" style="cursor:default">${fotoHtml(m)}<div><b>${esc(r.modelo_nombre || '')}</b><span>${esc(r.pieza_txt || '')}</span><span class="m">${esc(estadoTxt)}</span></div></div>
  <div class="card" style="margin-top:12px">
   ${r.fecha_evento ? `<div class="linea"><span>Evento</span><b>${esc(larga(r.fecha_evento))}</b></div>` : ''}
   <div class="linea"><span>Se lo lleva</span><b>${esc(larga(r.entrega))}</b></div>
   <div class="linea"><span>Lo regresa</span><b>${esc(larga(r.devolucion))}</b></div>
   ${r.devuelto_el ? `<div class="linea"><span>Lo regresó</span><b>${esc(larga(r.devuelto_el))}</b></div>` : ''}
   <div class="linea"><span>Precio</span><b>${mx(r.precio)}</b></div>
   ${num(r.multa) ? `<div class="linea"><span>Multa por retraso</span><b>${mx(r.multa)}</b></div>` : ''}
   ${num(r.cargo_dano) ? `<div class="linea"><span>Cargo por daño</span><b>${mx(r.cargo_dano)}</b></div>` : ''}
   ${r.condicion ? `<div class="linea"><span>Cómo llegó</span><b>${{ bien: 'Bien', mancha_leve: 'Mancha leve', dano: 'Con daño' }[r.condicion]}</b></div>` : ''}
   <div class="linea"><span>Ha pagado</span><b>${mx(pagado(r))}</b></div>
   ${r.estado !== 'cancelada' ? `<div class="linea"><span>${falta ? 'Le falta' : 'Debe'}</span><b style="color:${falta ? 'var(--rojo)' : 'var(--ok)'}">${falta ? mx(falta) : 'Nada'}</b></div>` : ''}
   ${r.estado === 'entregada' && mu ? `<div class="linea"><span>Multa si lo trae hoy</span><b style="color:var(--rojo)">${mx(mu)}</b></div>` : ''}
  </div>
  ${r.notas ? `<p><b>Notas:</b> ${esc(r.notas)}</p>` : ''}
  <div class="col" style="margin-top:12px">${acc}
  ${tel ? `<a class="btn wa" href="${esc(waLink(tel, msg))}" target="_blank" rel="noopener">${IC.wa} Mandar WhatsApp</a>` : ''}
  ${c ? `<button class="btn q" data-act="verClienta" data-id="${esc(c.id)}">Ver ficha de ${esc(c.nombre)}</button>` : ''}
  ${activa(r) ? `<div class="duo"><button class="btn q sm" data-act="editarRenta" data-id="${esc(id)}">Cambiar fechas o precio</button><button class="btn q sm" data-act="cancelarRenta" data-id="${esc(id)}">Cancelar renta</button></div>` : ''}
  ${jefe() ? `<button class="link" data-act="borrarRenta" data-id="${esc(id)}">Borrar esta renta (fue un error)</button>` : ''}</div>
  ${pg.length ? `<div class="sec"><h3>Pagos</h3></div><div class="card">${pg.map(p => `<div class="linea"><span>${esc(corta(p.fecha))} · ${esc({ anticipo: 'Anticipo', resto: 'Resto', devolucion: 'Al regresar', pago: 'Pago' }[p.tipo] || 'Pago')}</span><b>${mx(p.monto)}</b></div>`).join('')}</div>` : ''}`);
}
function entregar(id) {
  const r = D.rentas.find(x => x.id === id); if (!r) return;
  const falta = debe(r);
  sheetCtx = { tipo: 'entregar', id };
  abrir('Se lleva el vestido', `<p style="margin-top:0"><b>${esc(r.clienta_nombre)}</b> se lleva <b>${esc(r.modelo_nombre || 'el vestido')}</b>. Lo regresa el <b>${esc(larga(r.devolucion))}</b>.</p>
  ${falta > 0 ? `<div class="tot"><span>Le falta pagar</span><b>${mx(falta)}</b></div><div class="col" style="margin-top:12px"><button class="btn ok" data-act="okEntrega" data-pago="${falta}">Pagó ${mx(falta)} y se lo lleva</button><button class="btn" data-act="okEntrega" data-pago="0">Se lo lleva, paga después</button></div>`
  : `<div class="tot ok"><span>Ya pagó todo</span><b>${mx(0)}</b></div><button class="btn ok" style="margin-top:12px" data-act="okEntrega" data-pago="0">Confirmar que se lo llevó</button>`}`);
}
async function okEntrega(btn, id, pago) {
  const ok = await guardando(btn, async () => {
    await upd('rentas', id, { estado: 'entregada', entregado_el: hoy() });
    if (pago > 0) await ins('pagos', { renta_id: id, monto: pago, tipo: 'resto', fecha: hoy() });
    await cargarTodo();
  });
  if (ok) { cerrar(); toast('Listo, se lo llevó'); pintar(); }
}
function devolver(id) {
  const r = D.rentas.find(x => x.id === id); if (!r) return;
  sheetCtx = { tipo: 'devolver', id, cond: 'bien', cargo: '', multa: multaHoy(r), quitar: false };
  abrir('Regresó el vestido', '<div id="dv"></div>');
  pintaDevolver();
}
function pintaDevolver() {
  const S = sheetCtx, r = D.rentas.find(x => x.id === S.id); if (!r || !$('#dv')) return;
  const d = diasTarde(r);
  $('#dv').innerHTML = `<p style="margin-top:0"><b>${esc(r.clienta_nombre)}</b> regresa <b>${esc(r.modelo_nombre || 'el vestido')}</b>.</p>
  <label class="f">¿Cómo llegó el vestido?</label>
  <div class="opt">${[['bien', 'Bien', 'Sin cargo'], ['mancha_leve', 'Manchado, pero se quita fácil', 'Sin cargo'], ['dano', 'Roto o con mancha que no se quita', 'Se le cobra']].map(([k, l, s]) => `<button type="button" class="${S.cond === k ? 'on' : ''}" data-act="cond" data-k="${k}">${l}<small>${s}</small></button>`).join('')}</div>
  ${S.cond === 'dano' ? `<label class="f" for="dCargo">¿Cuánto le cobras por el daño?</label><input class="i" id="dCargo" inputmode="decimal" value="${esc(S.cargo)}" placeholder="$0">` : ''}
  ${d > 0 ? `<div class="card" style="margin-top:12px"><div class="linea"><span>Llegó tarde</span><b>${plural(d, 'día', 'días')}</b></div><div class="linea"><span>Multa (${mx(CFG().multa_dia)} por día)</span><b>${CFG().multa_activa ? (S.quitar ? '<s>' + mx(S.multa) + '</s> Quitada' : mx(S.multa)) : 'Apagada'}</b></div>${CFG().multa_activa ? `<button type="button" class="btn q sm" style="margin-top:8px" data-act="quitarMulta">${S.quitar ? 'Volver a poner la multa' : 'Quitar multa'}</button>` : ''}</div>` : ''}
  <div id="dvRes"></div>`;
  pintaDevRes();
}
function pintaDevRes() {
  const S = sheetCtx, r = D.rentas.find(x => x.id === S.id), box = $('#dvRes'); if (!r || !box) return;
  const mu = S.quitar ? 0 : S.multa, cargo = S.cond === 'dano' ? num(S.cargo) : 0;
  const falta = Math.max(0, num(r.precio) - pagado(r)), total = falta + mu + cargo;
  box.innerHTML = `${falta || mu || cargo ? `<div class="card" style="margin-top:12px">${falta ? `<div class="linea"><span>Faltaba de la renta</span><b>${mx(falta)}</b></div>` : ''}${mu ? `<div class="linea"><span>Multa</span><b>${mx(mu)}</b></div>` : ''}${cargo ? `<div class="linea"><span>Daño</span><b>${mx(cargo)}</b></div>` : ''}</div>` : ''}
  <div class="tot ${total ? '' : 'ok'}" style="margin-top:12px"><span>${total ? 'Cóbrale' : 'Todo bien'}</span><b>${total ? mx(total) : 'No debe nada'}</b></div>
  <div class="col" style="margin-top:12px">${total ? `<button class="btn ok" data-act="okDevol" data-cobro="1">Ya me pagó ${mx(total)}</button><button class="btn" data-act="okDevol" data-cobro="0">Todavía no paga</button>` : `<button class="btn ok" data-act="okDevol" data-cobro="0">Confirmar que lo regresó</button>`}</div>`;
}
async function okDevol(btn, cobro) {
  const S = sheetCtx, r = D.rentas.find(x => x.id === S.id); if (!r) return;
  const mu = S.quitar ? 0 : S.multa, cargo = S.cond === 'dano' ? num(S.cargo) : 0;
  const ok = await guardando(btn, async () => {
    await upd('rentas', r.id, { estado: 'devuelta', devuelto_el: hoy(), multa: mu, condicion: S.cond, cargo_dano: cargo });
    const total = Math.max(0, num(r.precio) - pagado(r)) + mu + cargo;
    if (cobro && total > 0) await ins('pagos', { renta_id: r.id, monto: total, tipo: 'devolucion', fecha: hoy() });
    await cargarTodo();
  });
  if (ok) { cerrar(); toast(cobro ? 'Listo, regresado y cobrado' : 'Listo, regresado'); pintar(); }
}
function formPago(id) {
  const r = D.rentas.find(x => x.id === id); if (!r) return;
  sheetCtx = { tipo: 'pago', id };
  abrir('Registrar pago', `<form data-form="pago"><p style="margin-top:0">${esc(r.clienta_nombre)} debe <b>${mx(debe(r))}</b>.</p><label class="f" for="pMonto">¿Cuánto pagó?</label><input class="i" id="pMonto" name="monto" inputmode="decimal" value="${debe(r)}"><button class="btn ok" style="margin-top:16px" type="submit">Guardar pago</button></form>`);
}
function formEditarRenta(id) {
  const r = D.rentas.find(x => x.id === id); if (!r) return;
  sheetCtx = { tipo: 'editRenta', id };
  abrir('Cambiar renta', `<form data-form="editRenta"><label class="f" for="eEv">Día del evento</label><input class="i" id="eEv" name="evento" type="date" value="${esc(r.fecha_evento || '')}"><label class="f" for="eEnt">Se lo lleva el</label><input class="i" id="eEnt" name="entrega" type="date" value="${esc(r.entrega)}"><label class="f" for="eDev">Lo regresa el</label><input class="i" id="eDev" name="devolucion" type="date" value="${esc(r.devolucion)}"><label class="f" for="ePre">Precio</label><input class="i" id="ePre" name="precio" inputmode="decimal" value="${esc(r.precio)}"><label class="f" for="eNot">Notas</label><textarea class="i" id="eNot" name="notas">${esc(r.notas || '')}</textarea><button class="btn p" style="margin-top:16px" type="submit">Guardar cambios</button></form>`);
}

// ================= Hojas: Clienta =================
function verClienta(id) {
  const c = clienta(id); if (!c) return;
  const s = statsClienta(c);
  abrir(c.nombre, `<div class="kpis"><div class="kpi"><span>Rentas</span><b>${s.n}</b></div>${jefe() ? `<div class="kpi"><span>Ha pagado</span><b>${mx(s.gastado)}</b></div>` : ''}<div class="kpi"><span>Debe</span><b style="color:${s.debe ? 'var(--rojo)' : 'var(--ok)'}">${s.debe ? mx(s.debe) : 'Nada'}</b></div></div>
  <div class="card" style="margin-top:12px"><div class="linea"><span>Teléfono</span><b>${esc(c.telefono || 'Sin teléfono')}</b></div>${c.amiga ? '<div class="linea"><span>Trato</span><b>Amiga ★</b></div>' : ''}${c.notas ? `<div class="linea"><span>Notas</span><b style="white-space:normal;text-align:right">${esc(c.notas)}</b></div>` : ''}</div>
  <div class="col" style="margin-top:12px"><button class="btn p" data-act="rentarA" data-id="${esc(id)}">Nueva renta para ella</button>
  ${c.telefono ? `<a class="btn wa" href="${esc(waLink(c.telefono, `Hola ${c.nombre}, te saluda Velvet.`))}" target="_blank" rel="noopener">${IC.wa} Mandar WhatsApp</a>` : ''}
  <button class="btn q" data-act="editarClienta" data-id="${esc(id)}">Editar datos</button></div>
  <div class="sec"><h3>Historial</h3></div>
  ${s.rs.length ? `<div class="lista">${s.rs.map(r => rentaFila(r)).join('')}</div>` : '<div class="vacio">Todavía no ha rentado.</div>'}
  ${jefe() && !s.rs.length ? `<button class="link" data-act="borrarClienta" data-id="${esc(id)}">Borrar clienta</button>` : ''}`);
}
function formClienta(id) {
  const c = id ? clienta(id) : null;
  sheetCtx = { tipo: 'clienta', id: id || null };
  abrir(c ? 'Editar clienta' : 'Agregar clienta', `<form data-form="clienta"><label class="f" for="cNom">Nombre</label><input class="i" id="cNom" name="nombre" required value="${esc(c ? c.nombre : '')}"><label class="f" for="cTel">Teléfono (WhatsApp)</label><input class="i" id="cTel" name="telefono" type="tel" inputmode="tel" value="${esc(c ? c.telefono : '')}" placeholder="10 dígitos"><label class="sw"><span>Es amiga (trato especial)</span><input type="checkbox" name="amiga" ${c && c.amiga ? 'checked' : ''}></label><label class="f" for="cNot">Notas</label><textarea class="i" id="cNot" name="notas" placeholder="Ej. Talla M, le gustan los colores claros">${esc(c ? c.notas : '')}</textarea><button class="btn p" style="margin-top:16px" type="submit">Guardar</button></form>`);
}

// ================= Hojas: Gastos, ajustes, peticiones =================
function formGasto(id) {
  const g = id ? D.gastos.find(x => x.id === id) : null;
  sheetCtx = { tipo: 'gasto', id: id || null };
  abrir(g ? 'Gasto' : 'Agregar gasto', `<form data-form="gasto"><label class="f" for="gCon">¿En qué se gastó?</label><input class="i" id="gCon" name="concepto" required value="${esc(g ? g.concepto : '')}" placeholder="Ej. Compra de 3 vestidos"><label class="f" for="gMon">¿Cuánto?</label><input class="i" id="gMon" name="monto" inputmode="decimal" required value="${g ? esc(g.monto) : ''}" placeholder="$0"><label class="f" for="gFec">Fecha</label><input class="i" id="gFec" name="fecha" type="date" value="${esc(g ? g.fecha : hoy())}">
  <p class="hint">La renta del local (${mx(CFG().renta_local)} al mes) y el pago a la trabajadora se cuentan solos; no hace falta anotarlos aquí.</p>
  <button class="btn p" style="margin-top:12px" type="submit">Guardar gasto</button>${g ? `<button type="button" class="btn q" style="margin-top:10px" data-act="borrarGasto" data-id="${esc(g.id)}">Borrar gasto</button>` : ''}</form>`);
}
function formAjustes() {
  const c = CFG();
  sheetCtx = { tipo: 'ajustes' };
  abrir('Ajustes', `<form data-form="ajustes">
  <label class="sw"><span>Cobrar multa por retraso</span><input type="checkbox" name="multa_activa" ${c.multa_activa ? 'checked' : ''}></label>
  <label class="f" for="aMul">Multa por cada día de retraso</label><input class="i" id="aMul" name="multa_dia" inputmode="decimal" value="${esc(c.multa_dia)}">
  <label class="f" for="aAnt">Días antes del evento que se lo lleva</label><input class="i" id="aAnt" name="dias_antes" inputmode="numeric" value="${esc(c.dias_antes)}">
  <label class="f" for="aDes">Días después del evento que lo regresa</label><input class="i" id="aDes" name="dias_despues" inputmode="numeric" value="${esc(c.dias_despues)}">
  <label class="f" for="aPct">Anticipo para apartar (%)</label><input class="i" id="aPct" name="anticipo_pct" inputmode="numeric" value="${esc(c.anticipo_pct)}">
  <label class="f" for="aTra">Pago a la trabajadora por vestido</label><input class="i" id="aTra" name="pago_trabajadora" inputmode="decimal" value="${esc(c.pago_trabajadora)}">
  <label class="f" for="aLoc">Renta del local al mes</label><input class="i" id="aLoc" name="renta_local" inputmode="decimal" value="${esc(c.renta_local)}">
  <button class="btn p" style="margin-top:18px" type="submit">Guardar ajustes</button></form>`);
}
function formPeticion() {
  sheetCtx = { tipo: 'peticion' };
  abrir('Pidieron algo que no hay', `<form data-form="peticion"><p style="margin-top:0">Anota qué buscaba la clienta. Al mes, la app te dice qué es lo que más piden.</p><label class="f" for="peT">¿Qué pidió?</label><input class="i" id="peT" name="texto" required placeholder="Ej. Vestido rojo largo talla L para boda"><button class="btn p" style="margin-top:16px" type="submit">Guardar</button></form>`);
}

// ================= Eventos =================
document.addEventListener('click', async e => {
  const go = e.target.closest('[data-go]');
  if (go) { cerrar(); return ir(go.dataset.go); }
  const el = e.target.closest('[data-act]'); if (!el) return;
  const a = el.dataset.act, id = el.dataset.id;
  switch (a) {
    case 'cerrar': return cerrar();
    case 'cerrarBanner': $('#banner').hidden = true; return;
    case 'cfNo': $('#cf').hidden = true; cfFn = null; return;
    case 'cfSi': { $('#cf').hidden = true; const f = cfFn; cfFn = null; if (f) f(); return; }
    case 'rentar': cerrar(); return abrirRentar(el.dataset.m || null, null);
    case 'rentarA': cerrar(); return abrirRentar(null, id);
    case 'nuevoModelo': cerrar(); return formModelo(null);
    case 'editarModelo': return formModelo(id);
    case 'verModelo': return verModelo(id);
    case 'quitarModelo': return confirmar('¿Quitar este vestido del catálogo? Su historial de rentas se queda guardado.', 'Sí, quitar', async () => { if (await guardando(null, async () => { await upd('modelos', id, { activo: false }); await cargarTodo(); })) { cerrar(); toast('Vestido quitado'); pintar(); } }, true);
    case 'addPz': sheetCtx.piezas.push({ id: null, talla: '', color: '', cantidad: 1, en_arreglo: false }); $('#pzs').innerHTML = pzRows(); return;
    case 'delPz': { const i = +el.dataset.i; const p = sheetCtx.piezas[i]; if (sheetCtx.piezas.length === 1) return toast('Debe quedar al menos una fila'); if (p.id) sheetCtx.borradas.push(p.id); sheetCtx.piezas.splice(i, 1); $('#pzs').innerHTML = pzRows(); return; }
    case 'filtroV': fV = el.dataset.k; document.querySelectorAll('[data-act=filtroV]').forEach(b => b.classList.toggle('on', b.dataset.k === fV)); $('#cuerpo').innerHTML = vVestidos(); return;
    case 'limpiaFecha': fechaV = ''; $('#fechaV').value = ''; $('#cuerpo').innerHTML = vVestidos(); return;
    case 'peticion': return formPeticion();
    case 'nuevaClienta': return formClienta(null);
    case 'editarClienta': return formClienta(id);
    case 'verClienta': return verClienta(id);
    case 'borrarClienta': return confirmar('¿Borrar esta clienta?', 'Sí, borrar', async () => { if (await guardando(null, async () => { await del('clientas', id); await cargarTodo(); })) { cerrar(); toast('Clienta borrada'); pintar(); } }, true);
    case 'verRenta': return verRenta(id);
    case 'escoger': F.escogiendo = false; aplicaModelo(id); return pintaRentar();
    case 'cambiarVestido': F.escogiendo = true; return pintaRentar();
    case 'pieza': F.pieza_id = id; return pintaRentar();
    case 'masDias': F.devolucion = addD(F.devolucion, +el.dataset.n); return refrescaFechas();
    case 'verFechas': F.verFechas = !F.verFechas; return refrescaFechas();
    case 'antTipo': F.antTipo = el.dataset.k; recalcAnt(); document.querySelectorAll('[data-act=antTipo]').forEach(b => b.classList.toggle('on', b.dataset.k === F.antTipo)); $('#fAnt').value = F.anticipo; $('#faltaTxt').textContent = faltaTxt(); return;
    case 'entregar': return entregar(id);
    case 'okEntrega': return okEntrega(el, sheetCtx.id, num(el.dataset.pago));
    case 'devolver': return devolver(id);
    case 'cond': sheetCtx.cond = el.dataset.k; return pintaDevolver();
    case 'quitarMulta': sheetCtx.quitar = !sheetCtx.quitar; return pintaDevolver();
    case 'okDevol': return okDevol(el, el.dataset.cobro === '1');
    case 'pago': return formPago(id);
    case 'editarRenta': return formEditarRenta(id);
    case 'cancelarRenta': return confirmar('¿Cancelar esta renta? El anticipo que dejó se queda en el negocio.', 'Sí, cancelar', async () => { if (await guardando(null, async () => { await upd('rentas', id, { estado: 'cancelada' }); await cargarTodo(); })) { cerrar(); toast('Renta cancelada'); pintar(); } }, true);
    case 'borrarRenta': return confirmar('¿Borrar esta renta por completo? Se borran también sus pagos. Úsalo solo si fue un error.', 'Sí, borrar', async () => { if (await guardando(null, async () => { await del('rentas', id); await cargarTodo(); })) { cerrar(); toast('Renta borrada'); pintar(); } }, true);
    case 'periodo': periodo = el.dataset.k; return pintar();
    case 'nuevoGasto': return formGasto(null);
    case 'verGasto': return formGasto(id);
    case 'borrarGasto': return confirmar('¿Borrar este gasto?', 'Sí, borrar', async () => { if (await guardando(null, async () => { await del('gastos', id); await cargarTodo(); })) { cerrar(); toast('Gasto borrado'); pintar(); } }, true);
    case 'pagarTrab': { const m = num(el.dataset.m); return confirmar(`¿Registrar que le pagaste ${mx(m)} a la trabajadora?`, 'Sí, ya le pagué', async () => { if (await guardando(null, async () => { await ins('gastos', { tipo: 'trabajadora', concepto: 'Pago semanal trabajadora', monto: m, fecha: hoy() }); await cargarTodo(); })) { toast('Pago registrado'); pintar(); } }); }
    case 'ajustes': return formAjustes();
  }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'qV') { qV = t.value; $('#cuerpo').innerHTML = vVestidos(); return; }
  if (t.id === 'qC') { qC = t.value; $('#cuerpo').innerHTML = vClientas(); return; }
  if (t.id === 'qP') { F.qP = t.value; pintaPick(); return; }
  if (t.id === 'dCargo') { sheetCtx.cargo = t.value; pintaDevRes(); return; }
  if (t.dataset.pz !== undefined && sheetCtx && sheetCtx.piezas) { const p = sheetCtx.piezas[+t.dataset.pz]; if (p) p[t.dataset.k] = t.type === 'checkbox' ? t.checked : t.value; return; }
  if (t.dataset.f && F) {
    const k = t.dataset.f;
    F[k] = t.type === 'checkbox' ? t.checked : t.value;
    if (k === 'nombre') {
      const c = D.clientas.find(x => x.nombre.trim().toLowerCase() === t.value.trim().toLowerCase());
      F.clienta_id = c ? c.id : null;
      if (c) { if (!F.tel) { F.tel = c.telefono || ''; const ti = $('#fTel'); if (ti) ti.value = F.tel; } F.amiga = !!c.amiga; const ai = document.querySelector('[data-f=amiga]'); if (ai) ai.checked = F.amiga; }
      const ci = $('#clInfo'); if (ci) ci.textContent = c ? 'Clienta registrada · ' + plural(statsClienta(c).n, 'renta', 'rentas') + ' antes' : (t.value.trim() ? 'Clienta nueva' : '');
    }
    if (k === 'precio') { recalcAnt(); const ai = $('#fAnt'); if (ai) ai.value = F.anticipo; }
    if (k === 'anticipo') { F.antTipo = 'otro'; document.querySelectorAll('[data-act=antTipo]').forEach(b => b.classList.remove('on')); }
    if (k === 'precio' || k === 'anticipo') { const ft = $('#faltaTxt'); if (ft) ft.textContent = faltaTxt(); }
  }
});
document.addEventListener('change', async e => {
  const t = e.target;
  if (t.id === 'fechaV') { fechaV = t.value; $('#cuerpo').innerHTML = vVestidos(); return; }
  if (t.id === 'fotoIn' && t.files && t.files[0]) {
    try { const b = await comprimir(t.files[0]); if (fotoTmp) URL.revokeObjectURL(fotoTmp.url); fotoTmp = { blob: b, url: URL.createObjectURL(b) }; $('#fotoPrev').innerHTML = `<img class="big-photo" src="${fotoTmp.url}" alt="">`; }
    catch (er) { toast('No se pudo leer la foto. Intenta con otra.'); }
    return;
  }
  if (t.dataset && t.dataset.f && F) {
    const k = t.dataset.f;
    if (k === 'evento' && t.value) {
      const c = CFG();
      F.entrega = addD(t.value, -(+c.dias_antes || 0)); if (F.entrega < hoy()) F.entrega = hoy();
      F.devolucion = addD(t.value, +c.dias_despues || 0);
      pintaRentar(); const sc = $('#fechas'); if (sc) sc.scrollIntoView({ block: 'center' });
      return;
    }
    if (k === 'entrega' || k === 'devolucion') { refrescaFechas(); return; }
    if (k === 'nombre' && F.clienta_id) { const ci = $('#clInfo'); if (ci) ci.textContent = 'Clienta registrada'; }
  }
});
document.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, tipo = f.dataset.form, btn = f.querySelector('[type=submit]');
  const fd = new FormData(f);
  if (tipo === 'modelo') return guardarModelo(f, btn);
  if (tipo === 'renta') return guardarRenta(btn);
  if (tipo === 'pago') {
    const m = num(fd.get('monto')); if (m <= 0) return toast('Escribe cuánto pagó');
    const id = sheetCtx.id;
    if (await guardando(btn, async () => { await ins('pagos', { renta_id: id, monto: m, tipo: 'pago', fecha: hoy() }); await cargarTodo(); })) { cerrar(); toast('Pago guardado'); pintar(); }
    return;
  }
  if (tipo === 'editRenta') {
    const id = sheetCtx.id, ent = String(fd.get('entrega')), dev = String(fd.get('devolucion'));
    if (!ent || !dev || dev < ent) return toast('Revisa las fechas');
    if (await guardando(btn, async () => { await upd('rentas', id, { fecha_evento: fd.get('evento') || null, entrega: ent, devolucion: dev, precio: num(fd.get('precio')), notas: String(fd.get('notas') || '').trim() || null }); await cargarTodo(); })) { cerrar(); toast('Cambios guardados'); pintar(); }
    return;
  }
  if (tipo === 'clienta') {
    const nombre = String(fd.get('nombre') || '').trim(); if (!nombre) return toast('Escribe el nombre');
    const data = { nombre, telefono: String(fd.get('telefono') || '').trim() || null, amiga: fd.get('amiga') === 'on', notas: String(fd.get('notas') || '').trim() || null };
    const id = sheetCtx.id;
    if (await guardando(btn, async () => { if (id) await upd('clientas', id, data); else await ins('clientas', data); await cargarTodo(); })) { cerrar(); toast('Clienta guardada'); pintar(); }
    return;
  }
  if (tipo === 'gasto') {
    const data = { concepto: String(fd.get('concepto') || '').trim(), monto: num(fd.get('monto')), fecha: String(fd.get('fecha') || hoy()), tipo: 'otro' };
    if (!data.concepto || data.monto <= 0) return toast('Escribe en qué y cuánto');
    const id = sheetCtx.id;
    if (await guardando(btn, async () => { if (id) { delete data.tipo; await upd('gastos', id, data); } else await ins('gastos', data); await cargarTodo(); })) { cerrar(); toast('Gasto guardado'); pintar(); }
    return;
  }
  if (tipo === 'ajustes') {
    const data = { multa_activa: fd.get('multa_activa') === 'on', multa_dia: num(fd.get('multa_dia')), dias_antes: Math.max(0, parseInt(fd.get('dias_antes'), 10) || 0), dias_despues: Math.max(0, parseInt(fd.get('dias_despues'), 10) || 0), anticipo_pct: Math.min(100, Math.max(0, parseInt(fd.get('anticipo_pct'), 10) || 0)), pago_trabajadora: num(fd.get('pago_trabajadora')), renta_local: num(fd.get('renta_local')) };
    if (await guardando(btn, async () => { await upd('config', 1, data); await cargarTodo(); })) { cerrar(); toast('Ajustes guardados'); pintar(); }
    return;
  }
  if (tipo === 'peticion') {
    const texto = String(fd.get('texto') || '').trim(); if (!texto) return toast('Escribe qué pidió');
    if (await guardando(btn, async () => { await ins('peticiones', { texto, fecha: hoy() }); await cargarTodo(); })) { cerrar(); toast('Anotado'); }
    return;
  }
});

// ================= Arranque =================
async function arrancar() {
  if (!ses && !llave()) return sinAcceso({ sinLlave: true });
  const habiaCache = cargaCache();
  if (habiaCache && D.perfil) { vistos = new Set(D.rentas.map(r => r.id)); pintar(); }
  else $('#app').innerHTML = CARGANDO;
  try {
    if (!ses) await entrar();
    await cargarTodo();
    if (!D.perfil) return sinAcceso({ status: 403 });
    pintar();
  } catch (e) {
    if (sinPermiso(e)) return sinAcceso(e);
    if (!habiaCache) $('#app').innerHTML = `<div class="cargando"><img src="logo.png?v=4" alt=""><h2>Sin internet</h2><p>Revisa que tengas señal o wifi.</p><button class="btn p" onclick="location.reload()">Intentar otra vez</button></div>`;
    else toast('Sin conexión. Mostrando lo último guardado.');
  }
}
// ================= Deslizar entre secciones =================
// Como Instagram: la sección de al lado se va viendo mientras el dedo se mueve.
(() => {
  const reducir = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const orden = () => ['inicio', 'vestidos', 'clientas'].concat(jefe() ? ['dinero'] : []);
  const abierto = () => !$('#ov').hidden || !$('#cf').hidden;
  const vecina = lado => { const o = orden(), i = o.indexOf(view), j = i + lado; return i < 0 || j < 0 || j >= o.length ? null : o[j]; };
  const CURVA = 'transform .3s cubic-bezier(.2,.8,.2,1)';
  let g = null, ultimoSwipe = 0, animando = false;

  function hacerPeek(v) {
    const V = VISTAS[v]; if (!V) return null;
    // Marco fijo que recorta (para que nada se salga de la pantalla) con la otra sección adentro
    const w = document.createElement('div');
    w.className = 'peekw'; w.setAttribute('aria-hidden', 'true'); w.inert = true;
    const top = Math.max(0, ($('.top') || { getBoundingClientRect: () => ({ bottom: 0 }) }).getBoundingClientRect().bottom);
    w.style.top = top + 'px';
    w.innerHTML = `<div class="peek"><div>${V.shell ? V.shell() : ''}<div>${V.body()}</div></div></div>`;
    w.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
    document.body.appendChild(w);
    return w;
  }
  function quitarPeek(s) { if (s && s.peek) { s.peek.remove(); s.peek = null; } }
  function mover(s, x, trans) {
    s.main.style.transition = trans || 'none';
    s.main.style.transform = `translateX(${x}px)`;
    if (s.peek) { const p = s.peek.firstChild; p.style.transition = trans || 'none'; p.style.transform = `translateX(${x + s.lado * s.w}px)`; }
  }

  document.addEventListener('touchstart', e => {
    g = null;
    if (animando || e.touches.length !== 1 || abierto()) return;
    const t = e.touches[0], el = e.target;
    if (!el.closest || !el.closest('main') || el.closest('input,textarea,select,[contenteditable]')) return;
    if (t.clientX < 16 || t.clientX > window.innerWidth - 16) return; // borde: gesto "atrás" de Safari
    g = { x: t.clientX, y: t.clientY, dir: '', dx: 0, vel: 0, px: t.clientX, pt: Date.now(), main: $('main'), w: window.innerWidth, lado: 0, peek: null };
  }, { passive: true });

  document.addEventListener('touchmove', e => {
    if (!g) return;
    if (e.touches.length !== 1) { const s = g; g = null; if (s.dir === 'h') { s.main.style.cssText = ''; quitarPeek(s); } return; }
    const t = e.touches[0], dx = t.clientX - g.x, dy = t.clientY - g.y;
    if (!g.dir) {
      if (Math.hypot(dx, dy) < 8) return;
      g.dir = Math.abs(dx) > Math.abs(dy) * 1.2 ? 'h' : 'v';
      if (g.dir === 'h') g.main.style.willChange = 'transform';
    }
    if (g.dir !== 'h') return;
    if (e.cancelable) e.preventDefault();
    const ahora = Date.now();
    if (ahora > g.pt) g.vel = (t.clientX - g.px) / (ahora - g.pt);
    g.px = t.clientX; g.pt = ahora; g.dx = dx;
    const lado = dx < 0 ? 1 : -1;
    if (lado !== g.lado) { quitarPeek(g); g.lado = lado; const v = vecina(lado); g.next = v; if (v) g.peek = hacerPeek(v); }
    mover(g, g.next ? dx : dx * 0.25);
  }, { passive: false });

  const fin = e => {
    const s = g; g = null;
    if (!s || s.dir !== 'h') return;
    ultimoSwipe = Date.now();
    const dx = s.dx, w = s.w;
    const rapido = Math.abs(s.vel) > 0.35 && Math.abs(dx) > 30 && Math.sign(s.vel) === Math.sign(dx);
    const ok = e.type === 'touchend' && s.next && s.peek && (Math.abs(dx) > w * 0.35 || rapido);
    const limpiar = () => { s.main.style.cssText = ''; quitarPeek(s); animando = false; };
    if (reducir()) { if (ok) { quitarPeek(s); ir(s.next); } limpiar(); return; }
    animando = true;
    if (!ok) { mover(s, 0, CURVA); setTimeout(limpiar, 320); return; }
    mover(s, -s.lado * w, CURVA);
    setTimeout(() => { ir(s.next); quitarPeek(s); animando = false; }, 310);
  };
  document.addEventListener('touchend', fin);
  document.addEventListener('touchcancel', fin);

  // Evita el toque accidental justo después de deslizar
  document.addEventListener('click', e => {
    if (Date.now() - ultimoSwipe < 400) { e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);
})();

window.addEventListener('scroll', () => { const t = document.querySelector('.top'); if (t) t.classList.toggle('sc', window.scrollY > 4); }, { passive: true });
document.addEventListener('visibilitychange', () => { if (!document.hidden && ses && Date.now() - ultimaCarga > 15000) recargar(); });
setInterval(() => { if (!document.hidden && ses && !ocupado && $('#ov').hidden) recargar(); }, 60000);
window.addEventListener('pageshow', ev => { if (ev.persisted && ses) recargar(); });
arrancar();
})();
