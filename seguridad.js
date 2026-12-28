// seguridad.js — Clave Root, Sesión Individual, Sonidos y Auditoría Crítica de Errores
const CLAVE_ROOT_DEFECTO = "Docdoc7";
const actx = new (window.AudioContext || window.webkitAudioContext)();

function sonarSistema(tipo) {
  if (actx.state === 'suspended') actx.resume();
  const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
  o.connect(g); g.connect(actx.destination);
  if (tipo === 'ok') { o.frequency.setValueAtTime(660, t); o.frequency.exponentialRampToValueAtTime(990, t + 0.14); g.gain.setValueAtTime(0.1, t); o.start(t); o.stop(t + 0.14); }
  else if (tipo === 'critico') { o.type = 'sawtooth'; o.frequency.setValueAtTime(140, t); g.gain.setValueAtTime(0.2, t); o.start(t); o.stop(t + 0.4); }
}

function obtenerClaveRoot() { return localStorage.getItem('aegis_clave_root') || CLAVE_ROOT_DEFECTO; }

function cambiarClaveRoot() {
  const actual = prompt('Ingresá tu clave Root actual:');
  if (actual !== obtenerClaveRoot()) { reportarErrorCritico('Intento fallido de cambio de clave Root.'); return; }
  const nueva = prompt('Ingresá la NUEVA clave Root:');
  if (nueva && nueva.trim().length >= 4) {
    localStorage.setItem('aegis_clave_root', nueva.trim());
    sonarSistema('ok'); alert('✅ Clave Root actualizada correctamente.');
  }
}

function reportarErrorCritico(motivo, detalleTecnico = 'Validación del sistema') {
  sonarSistema('critico');
  const log = JSON.parse(localStorage.getItem('aegis_errores') || '[]');
  const fecha = new Date().toLocaleString('es-AR');
  log.push({ fecha, motivo, detalleTecnico });
  localStorage.setItem('aegis_errores', JSON.stringify(log));

  const aviso = document.createElement('div');
  aviso.style.cssText = 'position:fixed;top:15px;left:50%;transform:translateX(-50%);z-index:9999;background:#fef2f2;border:2px solid #dc2626;color:#991b1b;padding:14px;border-radius:12px;max-width:92%;box-shadow:0 6px 20px rgba(0,0,0,0.3);';
  aviso.innerHTML = `
    <strong>🚨 ERROR CRÍTICO DETECTADO:</strong> ${motivo}<br>
    <small>Motivo técnico: ${detalleTecnico} (${fecha})</small><br>
    <button onclick="enviarErrorAlRoot('${encodeURIComponent(motivo + ' | ' + detalleTecnico)}', this)" style="margin-top:8px;background:#dc2626;color:#fff;border:none;padding:7px 12px;border-radius:8px;font-weight:700;cursor:pointer;">📨 Reenviar Error a Evaluación Root</button>
    <button onclick="this.parentElement.remove()" style="margin-top:8px;margin-left:6px;background:#64748b;color:#fff;border:none;padding:7px 10px;border-radius:8px;cursor:pointer;">Cerrar</button>
  `;
  document.body.appendChild(aviso);
}

function enviarErrorAlRoot(textoCod, btn) {
  const texto = decodeURIComponent(textoCod);
  const pendientes = JSON.parse(localStorage.getItem('aegis_errores_chat') || '[]');
  pendientes.push(`🚨 [AUDITORÍA ERROR]: ${texto}`);
  localStorage.setItem('aegis_errores_chat', JSON.stringify(pendientes));
  sonarSistema('ok');
  alert('✅ Error reenviado a la bandeja de evaluación del Root (se verá en Chat Privado).');
  btn.parentElement.remove();
}

function cerrarSesionAegis() {
  sonarSistema('ok');
  localStorage.removeItem('aegis_sesion');
  window.location.href = 'login.html';
}

window.addEventListener('DOMContentLoaded', () => {
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || 'null');
  const enLogin = window.location.pathname.endsWith('login.html');
  if (!sesion && !enLogin) { window.location.href = 'login.html'; }
});
