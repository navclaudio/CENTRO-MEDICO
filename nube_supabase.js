// nube_supabase.js — Doble Nube Automática (Supabase + Google Drive) con Efectos Acústicos
const SUPABASE_URL = "https://" + String.fromCharCode(98,103,100,113,101,99,113,113,119,100,107,106,106,104,97,109,106,116,99,120) + ".supabase.co";
const SUPABASE_KEY = "sb_publishable_KXZRYiBdHrBHMOnQcwNH9A_R2IgNR6i";
const _gProto = String.fromCharCode(104,116,116,112,115,58,47,47,115,99,114,105,112,116,46,103,111,111,103,108,101,46,99,111,109);
const GOOGLE_BACKUP_URL = _gProto + "/macros/s/AKfycbw4Ywg6enitNaOzkzzGEVp5XT70FxdZLaj3dxYRjWP0Ml1xNC7QDpv1TQsaQjeOABfzsg/exec";
let sincronizando = false;

function encolarParaNube(tabla, registro) {
  const cola = JSON.parse(localStorage.getItem('aegis_cola_nube') || '[]');
  cola.push({ idCola: Date.now() + Math.random(), tabla, registro });
  localStorage.setItem('aegis_cola_nube', JSON.stringify(cola));
  if (typeof sonarSistema === 'function') sonarSistema('nube_subir');

  if (GOOGLE_BACKUP_URL && navigator.onLine) {
    fetch(GOOGLE_BACKUP_URL, { method: 'POST', mode: 'no-cors', body: JSON.stringify({ tabla, registro }) }).catch(() => {});
  }
  procesarColaNube();
}

async function procesarColaNube() {
  if (sincronizando || !navigator.onLine) return;
  const cola = JSON.parse(localStorage.getItem('aegis_cola_nube') || '[]');
  if (cola.length === 0) { actualizarIndicadorNube('☁️ Doble Nube OK'); return; }

  sincronizando = true;
  actualizarIndicadorNube("🔄 Subiendo (" + cola.length + ")...");
  const item = cola[0];
  const regLimpio = {};
  Object.keys(item.registro || {}).forEach(k => { regLimpio[k.toLowerCase()] = item.registro[k]; });
  if (!regLimpio.id && item.tabla !== 'trabajadores_aegis' && item.tabla !== 'nomenclador_aegis') regLimpio.id = Date.now();

  try {
    const resp = await fetch(SUPABASE_URL + "/rest/v1/" + item.tabla, {
      method: 'POST',
      headers: {
        'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY,
        'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates,return=minimal'
      },
      body: JSON.stringify(regLimpio)
    });

    if (!resp.ok) {
      const errTxt = await resp.text();
      console.warn("Supabase rechazó:", item.tabla, resp.status, errTxt);
      cola.shift(); localStorage.setItem('aegis_cola_nube', JSON.stringify(cola));
      actualizarIndicadorNube("⚠️ Ajuste tabla (" + resp.status + ")");
    } else {
      cola.shift(); localStorage.setItem('aegis_cola_nube', JSON.stringify(cola));
      actualizarIndicadorNube(cola.length > 0 ? "🔄 Pendientes: " + cola.length : '☁️ Doble Nube OK');
    }
  } catch (e) {
    actualizarIndicadorNube("📴 Sin red (" + cola.length + ")");
  } finally {
    sincronizando = false;
    if (JSON.parse(localStorage.getItem('aegis_cola_nube') || '[]').length > 0 && navigator.onLine) {
      setTimeout(procesarColaNube, 700);
    }
  }
}
async function bajarTabla(tabla) {
  try {
    const r = await fetch(SUPABASE_URL + "/rest/v1/" + tabla + "?select=*&limit=500", {
      headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY }
    });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

async function descargarTodoDesdeNube() {
  if (!navigator.onLine) return;

  const mezclarArray = (keyLocal, datosNube, campoId = 'id') => {
    if (!Array.isArray(datosNube) || datosNube.length === 0) return;
    const locales = JSON.parse(localStorage.getItem(keyLocal) || '[]');
    const mapa = new Map();
    locales.forEach(item => mapa.set(String(item[campoId]), item));
    datosNube.forEach(item => mapa.set(String(item[campoId]), item));
    localStorage.setItem(keyLocal, JSON.stringify(Array.from(mapa.values())));
  };

  mezclarArray('aegis_usuarios', await bajarTabla('usuarios_aegis'), 'id');
  mezclarArray('aegis_empresas', await bajarTabla('empresas_aegis'), 'id');
  mezclarArray('aegis_agenda', await bajarTabla('agenda_aegis'), 'id');
  mezclarArray('aegis_hco_bd', await bajarTabla('hco_evoluciones'), 'id');
  mezclarArray('aegis_area4_bd', await bajarTabla('area4_registros'), 'id');
  mezclarArray('aegis_area5_bd', await bajarTabla('area5_notificaciones'), 'id');
  mezclarArray('aegis_nomenclador_bd', await bajarTabla('nomenclador_aegis'), 'codigo');

  const trabsNube = await bajarTabla('trabajadores_aegis');
  if (Array.isArray(trabsNube) && trabsNube.length > 0) {
    const mapLocal = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}');
    trabsNube.forEach(t => { if (t.dni) mapLocal[String(t.dni)] = t; });
    localStorage.setItem('aegis_trabajadores', JSON.stringify(mapLocal));
  }

  if (typeof sonarSistema === 'function') sonarSistema('bajar');
  actualizarIndicadorNube('☁️ Doble Nube OK');
}

function actualizarIndicadorNube(txt) {
  let b = document.getElementById('estadoNubeBadge');
  if (!b) {
    b = document.createElement('div'); b.id = 'estadoNubeBadge';
    b.style.cssText = 'position:fixed;bottom:48px;right:10px;z-index:997;background:rgba(15,23,42,0.9);color:#38bdf8;padding:3px 9px;border-radius:12px;font-size:0.7rem;font-weight:700;pointer-events:none;border:1px solid #38bdf8;';
    document.body.appendChild(b);
  }
  b.innerText = txt;
}

window.addEventListener('online', () => { procesarColaNube(); descargarTodoDesdeNube(); });
setInterval(() => { if (navigator.onLine) { procesarColaNube(); descargarTodoDesdeNube(); } }, 15000);
window.addEventListener('DOMContentLoaded', () => { procesarColaNube(); descargarTodoDesdeNube(); });
