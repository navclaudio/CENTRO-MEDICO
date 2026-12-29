// sonidos_sistema.js — 9 Efectos Acústicos Distintivos (Tipeo, Entrar, Salir, Guardar, Error, Subir, Bajar y Chat)
let audioCtxAegis = null;
let sonidoAegisActivo = localStorage.getItem('aegis_sonido') !== 'off';
let ultCantMensajesChat = -1;

function sonarSistema(tipo) {
  if (!sonidoAegisActivo) return;
  try {
    if (!audioCtxAegis) audioCtxAegis = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtxAegis.state === 'suspended') audioCtxAegis.resume();
    const t = audioCtxAegis.currentTime;

    const tono = (f1, f2, dur, wave, vol, delay = 0) => {
      const osc = audioCtxAegis.createOscillator(), g = audioCtxAegis.createGain();
      osc.type = wave; osc.frequency.setValueAtTime(f1, t + delay);
      if (f2) osc.frequency.exponentialRampToValueAtTime(f2, t + delay + dur);
      g.gain.setValueAtTime(vol, t + delay); g.gain.exponentialRampToValueAtTime(0.001, t + delay + dur);
      osc.connect(g); g.connect(audioCtxAegis.destination);
      osc.start(t + delay); osc.stop(t + delay + dur);
    };

    if (tipo === 'tipeo') tono(750, 320, 0.025, 'triangle', 0.04); // 1. Clic suave de tecla
    else if (tipo === 'entrar') { tono(523, 523, 0.09, 'sine', 0.12, 0); tono(659, 659, 0.09, 'sine', 0.12, 0.09); tono(784, 1046, 0.18, 'sine', 0.14, 0.18); } // 2. Bienvenida
    else if (tipo === 'salir') { tono(784, 784, 0.09, 'sine', 0.12, 0); tono(659, 659, 0.09, 'sine', 0.12, 0.09); tono(523, 392, 0.20, 'sine', 0.13, 0.18); } // 3. Despedida
    else if (tipo === 'ok' || tipo === 'guardar') { tono(880, 880, 0.08, 'sine', 0.15, 0); tono(1318, 1318, 0.16, 'sine', 0.16, 0.09); } // 4. Campana doble de guardado
    else if (tipo === 'nube_subir') tono(420, 1180, 0.16, 'sine', 0.11, 0); // 5. Barrido hacia arriba (subir)
    else if (tipo === 'bajar') tono(1180, 420, 0.18, 'sine', 0.11, 0); // 6. Barrido hacia abajo (bajar)
    else if (tipo === 'error') { tono(180, 140, 0.14, 'sawtooth', 0.15, 0); tono(160, 110, 0.20, 'sawtooth', 0.15, 0.17); } // 7. Doble grave de error
    else if (tipo === 'chat_enviar') tono(600, 1150, 0.09, 'sine', 0.13, 0); // 8. Burbuja pop al enviar chat
    else if (tipo === 'chat_recibir') { tono(659, 659, 0.08, 'sine', 0.14, 0); tono(987, 987, 0.14, 'sine', 0.15, 0.09); } // 9. Doble timbre al recibir chat
  } catch (e) {}
}

// Detecta tipeo en cualquier campo de texto
document.addEventListener('keydown', e => {
  if (['INPUT', 'TEXTAREA'].includes(e.target?.tagName) && e.key.length === 1) sonarSistema('tipeo');
});

// Detecta envío en sala de chat automáticamente al tocar el botón de enviar
document.addEventListener('click', e => {
  const btn = e.target?.closest('button');
  if (btn && btn.closest('#chatModal') && /enviar|mandar/i.test(btn.innerText || '')) sonarSistema('chat_enviar');
}, true);

// Detecta mensajes nuevos recibidos en la sala de chat o canal Root
setInterval(() => {
  const pub = JSON.parse(localStorage.getItem('aegis_chat_publico') || localStorage.getItem('aegis_chat_msgs') || '[]');
  const err = JSON.parse(localStorage.getItem('aegis_errores_chat') || '[]');
  const tot = pub.length + err.length;
  if (ultCantMensajesChat !== -1 && tot > ultCantMensajesChat) sonarSistema('chat_recibir');
  ultCantMensajesChat = tot;
}, 2500);

// Detecta alertas de éxito o error automáticamente
const _alertOrig = window.alert;
window.alert = function(msg) {
  const s = String(msg || '');
  if (s.includes('❌') || s.includes('⚠️') || s.includes('🚫') || s.toLowerCase().includes('error')) sonarSistema('error');
  else if (s.includes('✅') || s.includes('🔒') || s.includes('🚀')) sonarSistema('guardar');
  return _alertOrig.apply(this, arguments);
};

function alternarSonidoAegis() {
  sonidoAegisActivo = !sonidoAegisActivo;
  localStorage.setItem('aegis_sonido', sonidoAegisActivo ? 'on' : 'off');
  const b = document.getElementById('btnToggleSonidoTop');
  if (b) b.innerText = sonidoAegisActivo ? '🔊' : '🔇';
  if (sonidoAegisActivo) sonarSistema('guardar');
}

window.addEventListener('DOMContentLoaded', () => {
  sonarSistema('entrar');
  const bar = document.getElementById('barraUsuarioActivoTop');
  if (bar && !document.getElementById('btnToggleSonidoTop')) {
    const b = document.createElement('button');
    b.id = 'btnToggleSonidoTop'; b.type = 'button'; b.onclick = alternarSonidoAegis;
    b.innerText = sonidoAegisActivo ? '🔊' : '🔇';
    b.style.cssText = 'background:#1e293b;color:#FFC72C;border:1px solid #FFC72C;padding:4px 8px;border-radius:6px;cursor:pointer;font-size:0.8rem;';
    bar.querySelector('div:last-child')?.prepend(b);
  }
});

window.addEventListener('beforeunload', () => sonarSistema('salir'));
