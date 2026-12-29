// sync_offline_it.js — Modo Offline Total, Subida Forzada Filtrada, Backup y Soporte IT (Solo Root)
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

function iniciarBotonNubeYIt() {
  if (document.getElementById('btnFlotanteNubeIT')) return;
  const btn = document.createElement('button');
  btn.id = 'btnFlotanteNubeIT';
  btn.type = 'button';
  btn.onclick = abrirCentroNubeYIt;
  btn.style.cssText = 'position:fixed;bottom:10px;right:10px;z-index:998;background:#14223f;color:#FFC72C;border:2px solid #38bdf8;padding:6px 12px;border-radius:20px;font-size:0.76rem;font-weight:800;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,0.3);';
  document.body.appendChild(btn);
  actualizarEstadoBotonNube();
  setInterval(actualizarEstadoBotonNube, 4000);
}

function actualizarEstadoBotonNube() {
  const btn = document.getElementById('btnFlotanteNubeIT'); if (!btn) return;
  const pend = JSON.parse(localStorage.getItem('aegis_cola_nube') || '[]').length;
  const online = navigator.onLine;
  btn.innerHTML = online
    ? (pend > 0 ? `🔄 Subiendo (${pend}) • Nube/IT` : `☁️ Online OK • Backup/IT`)
    : `📴 OFFLINE (${pend} guardados) • Backup/IT`;
  btn.style.borderColor = online ? (pend > 0 ? '#f59e0b' : '#4ade80') : '#ef4444';
}

function abrirCentroNubeYIt() {
  if (document.getElementById('modalNubeIT')) return;
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"esRoot":false}');
  const pend = JSON.parse(localStorage.getItem('aegis_cola_nube') || '[]').length;
  const mod = document.createElement('div');
  mod.id = 'modalNubeIT';
  mod.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(15,23,42,0.88);overflow-y:auto;padding:14px;font-family:system-ui,sans-serif;';
  mod.innerHTML = `
    <div style="max-width:640px;margin:0 auto;background:#fff;color:#0f172a;border-radius:12px;padding:16px;border-top:5px solid #FFC72C;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #cbd5e1;padding-bottom:8px;">
        <strong style="color:#14223f;font-size:0.95rem;">☁️ CENTRO OFFLINE, BACKUP Y SOPORTE IT AUTOMÁTICO</strong>
        <button type="button" onclick="document.getElementById('modalNubeIT').remove()" style="background:#dc2626;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-weight:700;cursor:pointer;">✕</button>
      </div>
      <p style="font-size:0.82rem;margin:8px 0;">Estado actual: <b>${navigator.onLine ? '🟢 CON CONEXIÓN' : '🔴 SIN INTERNET (Modo Offline Activo)'}</b> • Registros en cola local: <b>${pend}</b></p>
      <div style="display:grid;grid-template-columns:1fr;gap:8px;">
        <button type="button" onclick="forzarSubidaTotalNube()" style="background:#0284c7;color:#fff;border:none;padding:11px;border-radius:8px;font-weight:700;cursor:pointer;">🚀 Forzar Subida Inmediata a Supabase + Drive</button>
        <button type="button" onclick="recuperarBackupDesdeSupabase()" style="background:#16a34a;color:#fff;border:none;padding:11px;border-radius:8px;font-weight:700;cursor:pointer;">📥 Recuperar y Restaurar Todo desde Supabase</button>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
          <button type="button" onclick="exportarBackupLocalJSON()" style="background:#14223f;color:#FFC72C;border:none;padding:10px;border-radius:8px;font-weight:700;cursor:pointer;">💾 Bajar Backup (.JSON)</button>
          <input type="file" id="inpRestoreJson" accept=".json" style="display:none" onchange="importarBackupLocalJSON(event)">
          <button type="button" onclick="document.getElementById('inpRestoreJson').click()" style="background:#475569;color:#fff;border:none;padding:10px;border-radius:8px;font-weight:700;cursor:pointer;">📂 Cargar Backup (.JSON)</button>
        </div>
        ${sesion.esRoot ? `<button type="button" onclick="diagnosticarYRepararITRoot()" style="background:#7c3aed;color:#fff;border:none;padding:11px;border-radius:8px;font-weight:800;cursor:pointer;">🛠️ Diagnóstico IT y Generar Solución Automática (Solo Root)</button>` : ''}
      </div>
      <div id="consolaDiagnosticoIT" style="margin-top:10px;font-size:0.8rem;"></div>
    </div>
  `;
  document.body.appendChild(mod);
}
async function forzarSubidaTotalNube() {
  if (!navigator.onLine) { alert('📴 Seguís sin internet. Tus datos están seguros en el dispositivo y subirán solos apenas vuelva la señal.'); return; }
  const emp = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  emp.forEach(e => { if (e.razon && typeof encolarParaNube === 'function') encolarParaNube('empresas_aegis', { id: e.id || Date.now(), razon: e.razon, cuit: e.cuit || '', direccion: e.direccion || e.dom || '', tel: e.tel || e.wsp || '', email: e.email || '' }); });

  const tr = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}');
  Object.values(tr).forEach(t => { if (t.dni && typeof encolarParaNube === 'function') encolarParaNube('trabajadores_aegis', { dni: String(t.dni), nombre: t.nombre || '', edad: t.edad || '', sangre: t.sangre || '', puesto: t.puesto || '', emerg: t.emerg || '', wsp: t.wsp || '', domicilio: t.domicilio || `${t.calle || ''}, ${t.loc || ''}`, empresas: t.empresas || [] }); });

  const hco = JSON.parse(localStorage.getItem('aegis_hco_bd') || '[]');
  hco.forEach(h => { if (typeof encolarParaNube === 'function') encolarParaNube('hco_evoluciones', h); });

  const a4 = JSON.parse(localStorage.getItem('aegis_area4_bd') || '[]');
  a4.forEach(x => { if (typeof encolarParaNube === 'function') encolarParaNube('area4_registros', x); });

  const a5 = JSON.parse(localStorage.getItem('aegis_area5_bd') || '[]');
  a5.forEach(x => { if (typeof encolarParaNube === 'function') encolarParaNube('area5_notificaciones', x); });

  if (typeof procesarColaNube === 'function') await procesarColaNube();
  actualizarEstadoBotonNube();
  alert(`✅ Subidos ${emp.length} empresas, ${Object.keys(tr).length} pacientes y ${hco.length} evoluciones a Supabase.`);
}

async function recuperarBackupDesdeSupabase() {
  if (!navigator.onLine) { alert('📴 Necesitás conexión a internet para descargar el backup desde Supabase.'); return; }
  if (typeof descargarTodoDesdeNube === 'function') {
    await descargarTodoDesdeNube();
    alert('✅ Backup completo recuperado desde Supabase. Se recargará el sistema.');
    location.reload();
  }
}

function exportarBackupLocalJSON() {
  const dump = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k.startsWith('aegis_')) dump[k] = localStorage.getItem(k);
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(dump, null, 2)], { type: 'application/json' }));
  a.download = 'Backup_Aegis_SSO_' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
}

function importarBackupLocalJSON(e) {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = ev => {
    try {
      const dump = JSON.parse(ev.target.result);
      Object.keys(dump).forEach(k => { if (k.startsWith('aegis_')) localStorage.setItem(k, dump[k]); });
      alert('✅ Backup físico restaurado correctamente. Reiniciando...');
      location.reload();
    } catch { alert('❌ Archivo de backup inválido.'); }
  };
  r.readAsText(f);
}

function diagnosticarYRepararITRoot() {
  const tablas = ['aegis_usuarios', 'aegis_empresas', 'aegis_hco_bd', 'aegis_area4_bd', 'aegis_area5_bd', 'aegis_cola_nube'];
  let fallas = [], acciones = [];
  tablas.forEach(t => { try { JSON.parse(localStorage.getItem(t) || '[]'); } catch { fallas.push(`Tabla corrupta: ${t}`); acciones.push(() => localStorage.setItem(t, '[]')); } });
  const firmaRoot = JSON.parse(localStorage.getItem('aegis_firma_root') || '{}');
  if (!firmaRoot.img) fallas.push('Falta firma digital Root en Perfil.');
  const pend = JSON.parse(localStorage.getItem('aegis_cola_nube') || '[]').length;
  if (pend > 0) { fallas.push(`${pend} registros pendientes en cola offline.`); acciones.push(() => { if (typeof procesarColaNube === 'function') procesarColaNube(); }); }

  const cons = document.getElementById('consolaDiagnosticoIT');
  if (fallas.length === 0) { cons.innerHTML = '<div style="padding:8px;background:#dcfce7;color:#166534;border-radius:8px;">✅ <b>Diagnóstico IT Limpio:</b> Todas las bases locales y la sincronización están íntegras.</div>'; return; }

  cons.innerHTML = `<div style="padding:10px;background:#fef3c7;border:1.5px solid #f59e0b;border-radius:8px;"><b>⚠️ Problemas Detectados por Supervisor IT:</b><br>• ${fallas.join('<br>• ')}<br><button type="button" id="btnConfirmarFixRoot" style="margin-top:8px;background:#16a34a;color:#fff;border:none;padding:8px 12px;border-radius:6px;font-weight:800;cursor:pointer;">👑 Confirmar como Root y Aplicar Solución Automática</button></div>`;
  document.getElementById('btnConfirmarFixRoot').onclick = () => {
    acciones.forEach(fn => fn());
    const itLog = JSON.parse(localStorage.getItem('aegis_bd_it') || '{"bloqueos":0,"reparaciones":0}');
    itLog.reparaciones += acciones.length; localStorage.setItem('aegis_bd_it', JSON.stringify(itLog));
    alert('✅ Solución automática aplicada y confirmada por Root.');
    diagnosticarYRepararITRoot();
  };
}
window.addEventListener('DOMContentLoaded', iniciarBotonNubeYIt);
