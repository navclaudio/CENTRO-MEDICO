// guardian_it.js — Supervisor IT Autónomo, Escudo Anti-Hackeo y Modo Seguro
const FIRMAS_AMENAZA = [/<script/i, /javascript:/i, /onerror=/i, /onload=/i, /drop\s+table/i, /eval\(/i];
let ultimosEnvios = [];

function obtenerBaseAmenazas() {
  return JSON.parse(localStorage.getItem('aegis_bd_it') || '{"bloqueos":0,"reparaciones":0,"patrones":[],"historial":[]}');
}

function guardarBaseAmenazas(bd) {
  localStorage.setItem('aegis_bd_it', JSON.stringify(bd));
}

// 1. ESCUDO ANTI-HACKEO Y ANTI-SPAM (Autoalimentado)
function analizarSeguridadEntrada(texto) {
  const bd = obtenerBaseAmenazas();
  const ahora = Date.now();
  ultimosEnvios = ultimosEnvios.filter(t => ahora - t < 5000);
  ultimosEnvios.push(ahora);

  if (ultimosEnvios.length > 5) {
    bd.bloqueos++; bd.historial.push({ fecha: new Date().toLocaleString('es-AR'), tipo: 'SPAM_FLOOD', detalle: 'Ráfaga excesiva de envíos' });
    guardarBaseAmenazas(bd);
    return { seguro: false, motivo: '🛡️ Anti-Spam: demasiados envíos seguidos. Esperá 5 segundos.' };
  }

  for (let patron of FIRMAS_AMENAZA) {
    if (patron.test(texto)) {
      bd.bloqueos++;
      if (!bd.patrones.includes(patron.toString())) bd.patrones.push(patron.toString());
      bd.historial.push({ fecha: new Date().toLocaleString('es-AR'), tipo: 'INTENTO_INYECCION', detalle: texto.slice(0, 40) });
      guardarBaseAmenazas(bd);
      if (typeof reportarErrorCritico === 'function') reportarErrorCritico('Intento de manipulación/hackeo bloqueado', texto.slice(0, 35));
      return { seguro: false, motivo: '🚨 Escudo IT: código malicioso detectado y bloqueado.' };
    }
  }
  return { seguro: true };
}

// 2. AUTORREPARACIÓN DE BASE LOCAL (Punto de Control Sano)
function crearRespaldoSano() {
  const backup = {
    usuarios: localStorage.getItem('aegis_usuarios') || '[]',
    logo: localStorage.getItem('aegis_logo') || '',
    claveRoot: localStorage.getItem('aegis_clave_root') || 'Docdoc7'
  };
  localStorage.setItem('aegis_backup_sano', JSON.stringify(backup));
}

function autorrepararSistema(errorDetectado) {
  const bd = obtenerBaseAmenazas();
  const backup = JSON.parse(localStorage.getItem('aegis_backup_sano') || 'null');
  try {
    JSON.parse(localStorage.getItem('aegis_usuarios') || '[]');
    if (backup) {
      if (!localStorage.getItem('aegis_clave_root')) localStorage.setItem('aegis_clave_root', backup.claveRoot);
      bd.reparaciones++;
      bd.historial.push({ fecha: new Date().toLocaleString('es-AR'), tipo: 'AUTORREPARADO', detalle: errorDetectado });
      guardarBaseAmenazas(bd);
      console.info('🤖 IT Aegis: Sistema autorreparado desde punto sano.');
    }
  } catch (e) {
    activarModoSeguroManual(errorDetectado + ' -> ' + e.message);
  }
}

// 3. MODO SEGURO MANUAL CON ASISTENCIA IA
function activarModoSeguroManual(fallo) {
  const panel = document.createElement('div');
  panel.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#0f172a;color:#f8fafc;padding:22px;overflow:auto;';
  panel.innerHTML = `
    <h2 style="color:#f59e0b;">🛠️ MODO SEGURO IT — Asistencia Manual con IA</h2>
    <p>El sistema frenó una falla crítica para proteger las Historias Clínicas:</p>
    <pre style="background:#1e293b;padding:12px;border-radius:8px;color:#38bdf8;white-space:pre-wrap;">${fallo}</pre>
    <button onclick="localStorage.setItem('aegis_usuarios','[]');location.reload();" style="background:#16a34a;color:#fff;border:none;padding:12px;border-radius:8px;font-weight:700;cursor:pointer;margin-right:8px;">🔄 Restablecer Módulo Sano</button>
    <button onclick="navigator.clipboard.writeText('Ayudame a reparar este error en Aegis Salud: ${fallo}');alert('Diagnóstico copiado para pegar en la IA');" style="background:#0284c7;color:#fff;border:none;padding:12px;border-radius:8px;font-weight:700;cursor:pointer;">📋 Copiar Diagnóstico para IA</button>
  `;
  document.body.appendChild(panel);
}

window.addEventListener('error', (ev) => autorrepararSistema(ev.message));
window.addEventListener('DOMContentLoaded', () => { crearRespaldoSano(); autorrepararSistema('Chequeo de arranque'); });
