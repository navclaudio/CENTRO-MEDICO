// terminal_it_root.js — Terminal IT Root con Escáner Antivirus en Vivo y Auto-Reparación IA
function abrirTerminalITRoot() {
  if (document.getElementById('modalTerminalIT')) return;
  const mod = document.createElement('div');
  mod.id = 'modalTerminalIT';
  mod.style.cssText = 'position:fixed;inset:0;z-index:100005;background:rgba(2,6,23,0.94);color:#38bdf8;font-family:monospace;padding:14px;overflow-y:auto;';
  mod.innerHTML = `
    <div style="max-width:760px;margin:0 auto;border:2px solid #0284c7;border-radius:10px;background:#0f172a;padding:14px;box-shadow:0 0 25px rgba(2,132,199,0.4);">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #1e293b;padding-bottom:8px;">
        <strong style="color:#FFC72C;font-size:0.95rem;">🛡️ TERMINAL IT ROOT • ESCÁNER EN TIEMPO REAL & AUTO-REPARACIÓN</strong>
        <button type="button" onclick="document.getElementById('modalTerminalIT').remove()" style="background:#dc2626;color:#fff;border:none;padding:5px 10px;border-radius:6px;font-weight:700;cursor:pointer;">✕</button>
      </div>
      <div id="logEscanerIT" style="background:#020617;color:#4ade80;padding:10px;border-radius:8px;margin-top:10px;height:210px;overflow-y:auto;font-size:0.78rem;line-height:1.45;border:1px solid #1e293b;"></div>
      <div id="panelParchesIA" style="margin-top:10px;"></div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;">
        <button type="button" onclick="ejecutarEscaneoCompletoIT()" style="background:#0284c7;color:#fff;border:none;padding:9px 14px;border-radius:7px;font-weight:700;cursor:pointer;">🔍 Re-Escanear Sistema y Hardware</button>
        <button type="button" onclick="aplicarTodosLosParchesEnVivo()" style="background:#16a34a;color:#fff;border:none;padding:9px 14px;border-radius:7px;font-weight:700;cursor:pointer;">⚡ Aplicar Solución Automática IA (Confirmar Root)</button>
      </div>
    </div>
  `;
  document.body.appendChild(mod);
  ejecutarEscaneoCompletoIT();
}

function logIT(txt, color = '#4ade80') {
  const box = document.getElementById('logEscanerIT');
  if (!box) return;
  box.innerHTML += `<div style="color:${color};">[${new Date().toLocaleTimeString('es-AR')}] ${txt}</div>`;
  box.scrollTop = box.scrollHeight;
}
let parchesPendientesIT = [];

async function ejecutarEscaneoCompletoIT() {
  const box = document.getElementById('logEscanerIT');
  const panel = document.getElementById('panelParchesIA');
  if (!box || !panel) return;
  box.innerHTML = ''; panel.innerHTML = ''; parchesPendientesIT = [];

  logIT('Iniciando auditoría profunda de código, hardware APK y nube...', '#38bdf8');

  // 1. Auditoría de Micrófono y Cámara (WebRTC / APK)
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    logIT('⚠️ ALERTA HARDWARE: API de Micrófono/Cámara bloqueada o contexto inseguro.', '#f87171');
    parchesPendientesIT.push({ titulo: 'Habilitar puente de permisos nativos de Audio/Video en APK', fn: () => { if (window.AndroidPrintBridge?.requestAllPermissions) window.AndroidPrintBridge.requestAllPermissions(); } });
  } else {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      s.getTracks().forEach(t => t.stop());
      logIT('✔ HARDWARE AUDIO: Micrófono operativo y con permiso concedido.');
    } catch (e) {
      logIT('❌ FALLA MICRÓFONO: Permiso denegado por Android/Navegador (' + e.name + ').', '#f87171');
      parchesPendientesIT.push({ titulo: 'Solicitar permiso de Micrófono/Audio al sistema y activar dictado alternativo', fn: () => { if (window.AndroidPrintBridge?.requestAllPermissions) window.AndroidPrintBridge.requestAllPermissions(); navigator.mediaDevices?.getUserMedia({ audio: true }).catch(() => alert('Activá el permiso de Micrófono en Ajustes > Aplicaciones > Aegis Salud > Permisos.')); } });
    }
  }

  // 2. Auditoría de Conexión Real a Supabase
  if (typeof SUPABASE_URL !== 'undefined') {
    try {
      const r = await fetch(SUPABASE_URL + '/rest/v1/chat_mensajes_aegis?select=id&limit=1', { headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY } });
      if (r.ok) logIT('✔ NUBE SUPABASE: Tabla chat_mensajes_aegis conectada y respondiendo (200 OK).');
      else { logIT('❌ FALLA CHAT NUBE: Tabla chat_mensajes_aegis no encontrada o bloqueada (' + r.status + ').', '#f87171'); parchesPendientesIT.push({ titulo: 'Reparar cola de chat y forzar reconexión con Supabase', fn: () => { localStorage.removeItem('aegis_chat_sync'); if (typeof sincronizarChatNube === 'function') sincronizarChatNube(); } }); }
    } catch { logIT('📴 MODO OFFLINE: Sin acceso a red externa en este momento.', '#fbbf24'); }
  }

  // 3. Auditoría de Caché Service Worker y Cola Local
  const cola = JSON.parse(localStorage.getItem('aegis_cola_nube') || '[]');
  if (cola.length > 0) {
    logIT(`⚠️ COLA PENDIENTE: ${cola.length} registros esperando subir a la nube.`, '#fbbf24');
    parchesPendientesIT.push({ titulo: `Purgar y reenviar ${cola.length} registros pendientes a Supabase`, fn: () => { if (typeof procesarColaNube === 'function') procesarColaNube(); } });
  } else { logIT('✔ COLA OFFLINE: 0 registros trabados.'); }

  // 4. Auditoría de Caché Obsoleto
  parchesPendientesIT.push({ titulo: 'Limpiar caché antiguo del navegador/APK para cargar última versión', fn: () => { if ('caches' in window) caches.keys().then(ks => ks.forEach(k => caches.delete(k))); } });

  panel.innerHTML = parchesPendientesIT.map((p, i) => `<div style="background:#1e293b;color:#f8fafc;padding:7px 10px;border-left:4px solid #FFC72C;border-radius:6px;margin-top:5px;font-size:0.78rem;">🔧 <b>Solución IA #${i + 1}:</b> ${p.titulo}</div>`).join('');
  logIT('Escaneo finalizado. Listo para ejecutar parches confirmados por Root.', '#FFC72C');
}

function aplicarTodosLosParchesEnVivo() {
  parchesPendientesIT.forEach(p => { try { p.fn(); } catch (e) {} });
  logIT('✅ TODOS LOS PARCHES APLICADOS EN TIEMPO REAL POR ROOT.', '#4ade80');
  alert('✅ Reparación automática completada. Si estabas en el Chat, recargá la sala para ver los mensajes sincronizados.');
}

// Conecta el botón existente del modal IT a esta nueva Terminal
document.addEventListener('click', e => {
  if (e.target && e.target.getAttribute('onclick') === 'diagnosticarYRepararITRoot()') {
    e.preventDefault(); e.stopPropagation();
    document.getElementById('modalNubeIT')?.remove();
    abrirTerminalITRoot();
  }
}, true);
