// motor_chat.js — Persistencia Real, Multi-Usuario y Recordatorio Cada 30 Segundos
const sesionChat = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Invitado","esRoot":false}');

function cargarMensajesGuardados() {
  return JSON.parse(localStorage.getItem('aegis_chat_bd') || '{"root":[],"empresa":[]}');
}

function guardarMensajesBD(bd) {
  localStorage.setItem('aegis_chat_bd', JSON.stringify(bd));
}

// Sobrescribe renderizarSala para mostrar quién envió y separar izquierda/derecha
renderizarSala = function() {
  const bd = cargarMensajesGuardados();
  historialSalas = bd;
  const box = document.getElementById('chatBox');
  if (!box) return;
  box.innerHTML = '';
  const tilde = window.TILDE_CHAT_ACTUAL || '✓✓';

  (bd[sala] || []).forEach((item, idx) => {
    const esMio = item.autor === sesionChat.nombre;
    const div = document.createElement('div');
    div.className = `msg ${esMio ? 'msg-root' : 'msg-user'}`;
    const etiquetaAutor = esMio ? '' : `<strong style="font-size:0.75rem;color:#0284c7;display:block;margin-bottom:2px;">👤 ${item.autor || 'Usuario'}</strong>`;
    let acc = `<button onclick="bajarMensaje(${idx})" style="border:none;background:rgba(0,0,0,0.08);border-radius:6px;padding:2px 6px;cursor:pointer;font-size:0.7rem;">⬇️</button>`;
    acc += `<button onclick="reenviarAOtraSala(${idx})" style="border:none;background:rgba(0,0,0,0.08);border-radius:6px;padding:2px 6px;cursor:pointer;font-size:0.7rem;">↪️</button>`;
    let est = item.estado === 'ok' ? `<span class="ticks">${tilde}</span>` : `<span style="color:#dc2626;font-weight:700;">⚠️ ${item.motivo}</span>`;
    div.innerHTML = `${etiquetaAutor}${item.html}<div class="msg-meta">${item.hora} ${est} ${acc}</div>`;
    box.appendChild(div);
  });
  box.scrollTop = box.scrollHeight;
  verificarPendientesRespuesta();
};

// Sobrescribe validarYEnviar para guardar en memoria persistente con nombre del remitente
validarYEnviar = function(htmlContenido) {
  const hora = new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
  const bd = cargarMensajesGuardados();
  if (typeof analizarSeguridadEntrada === 'function') {
    const ch = analizarSeguridadEntrada(htmlContenido);
    if (!ch.seguro) {
      bd[sala].push({ autor: sesionChat.nombre, esRoot: sesionChat.esRoot, html: '⛔ Bloqueado', estado: 'error', motivo: ch.motivo, hora });
      guardarMensajesBD(bd); emitirSonido('error'); renderizarSala(); return;
    }
  }
  bd[sala].push({ autor: sesionChat.nombre, esRoot: sesionChat.esRoot, html: htmlContenido, estado: 'ok', motivo: '', hora });
  guardarMensajesBD(bd);
  emitirSonido('enviado');
  renderizarSala();
};

limpiarChat = function() {
  if (!confirm('¿Vaciar mensajes de esta sala?')) return;
  const bd = cargarMensajesGuardados();
  bd[sala] = [];
  guardarMensajesBD(bd);
  renderizarSala();
};

// ALERTA Y RECORDATORIO CADA 30 SEGUNDOS SI HAY MENSAJE SIN RESPONDER
function verificarPendientesRespuesta() {
  const bd = cargarMensajesGuardados();
  const todos = [...(bd.root || []), ...(bd.empresa || [])];
  const ultimo = todos[todos.length - 1];
  let banner = document.getElementById('alertaPendienteChat');

  if (ultimo && ultimo.autor !== sesionChat.nombre && ultimo.estado === 'ok') {
    if (!banner) {
      banner = document.createElement('div');
      banner.id = 'alertaPendienteChat';
      banner.style.cssText = 'background:#dc2626;color:#fff;text-align:center;padding:6px 10px;font-size:0.82rem;font-weight:700;z-index:20;';
      document.querySelector('.ios-header').after(banner);
    }
    banner.innerText = `🔔 PRIORITARIO: Mensaje de ${ultimo.autor} esperando tu respuesta`;
    return true;
  } else if (banner) {
    banner.remove();
  }
  return false;
}

setInterval(() => {
  if (verificarPendientesRespuesta()) {
    if (typeof sonarSistema === 'function') sonarSistema('ok');
  }
}, 30000);

window.addEventListener('DOMContentLoaded', () => { renderizarSala(); });
