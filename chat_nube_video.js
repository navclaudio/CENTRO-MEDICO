// chat_nube_video.js — Sincronización Chat Supabase, Micrófono/Dictado, Miniaturas Livianas y Videollamada
let limiteMensajesChat = 60;

async function sincronizarChatNube(nuevoMsg = null) {
  if (typeof SUPABASE_URL === 'undefined' || !navigator.onLine) return;
  try {
    if (nuevoMsg) {
      await fetch(SUPABASE_URL + '/rest/v1/chat_mensajes_aegis', {
        method: 'POST',
        headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY, 'Content-Type': 'application/json', 'Prefer': 'resolution=merge-duplicates,return=minimal' },
        body: JSON.stringify(nuevoMsg)
      });
      if (typeof sonarSistema === 'function') sonarSistema('chat_enviar');
    }
    const r = await fetch(SUPABASE_URL + '/rest/v1/chat_mensajes_aegis?select=*&order=id.desc&limit=' + limiteMensajesChat, {
      headers: { 'apikey': SUPABASE_KEY, 'Authorization': 'Bearer ' + SUPABASE_KEY }
    });
    if (r.ok) {
      const remotos = (await r.json()).reverse();
      const locales = JSON.parse(localStorage.getItem('aegis_chat_sync') || '[]');
      if (remotos.length !== locales.length || (remotos.at(-1)?.id !== locales.at(-1)?.id)) {
        if (locales.length > 0 && remotos.length > locales.length && typeof sonarSistema === 'function') sonarSistema('chat_recibir');
        localStorage.setItem('aegis_chat_sync', JSON.stringify(remotos));
      }
      renderizarChatSincronizado();
    }
  } catch (e) {}
}

function renderizarChatSincronizado() {
  let cont = document.getElementById('visorChatNubeUniversal');
  if (!cont) {
    cont = document.createElement('div');
    cont.id = 'visorChatNubeUniversal';
    cont.style.cssText = 'overflow-y:auto;padding:10px;background:#efeae2;min-height:54vh;max-height:66vh;border-bottom:1px solid #cbd5e1;';
    const viejo = document.getElementById('mensajes') || document.getElementById('chatMessages') || document.querySelector('.chat-body');
    if (viejo) viejo.replaceWith(cont);
    else { const bar = document.getElementById('barraVideoYPaciente'); if (bar) bar.after(cont); }
  }
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Usuario"}');
  const canalAct = document.querySelector('select')?.value || 'Multichat — Todos los Integrantes';
  const msgs = JSON.parse(localStorage.getItem('aegis_chat_sync') || '[]').filter(m => !m.canal || m.canal === canalAct || canalAct.includes('Todos'));

  let html = msgs.length >= limiteMensajesChat ? `<div style="text-align:center;margin:6px 0;"><button type="button" onclick="limiteMensajesChat+=60;sincronizarChatNube();" style="background:#cbd5e1;border:none;padding:5px 12px;border-radius:12px;font-size:0.75rem;font-weight:700;cursor:pointer;">⬆️ Cargar mensajes anteriores (Anti-colapso)</button></div>` : '';

  msgs.forEach(m => {
    const esMio = m.autor === sesion.nombre;
    const imgHtml = m.miniatura ? `<img src="${m.miniatura}" onclick="window.open(this.src)" style="max-width:210px;max-height:160px;border-radius:8px;display:block;margin-top:5px;cursor:zoom-in;border:1px solid #cbd5e1;">` : '';
    const fileHtml = (!m.miniatura && m.archivo_nom) ? `<div style="background:#f1f5f9;padding:4px 8px;border-radius:6px;margin-top:4px;font-size:0.78rem;">📎 ${m.archivo_nom}</div>` : '';
    const txtFormateado = (m.texto || '').replace(/(https?:\/\/[^\s]+)/g, '<a href="$1" target="_blank" style="color:#0284c7;font-weight:700;text-decoration:underline;">$1</a>');
    html += `<div style="display:flex;justify-content:${esMio ? 'flex-end' : 'flex-start'};margin:6px 4px;"><div style="max-width:80%;background:${esMio ? '#dcf8c6' : '#ffffff'};color:#0f172a;padding:8px 12px;border-radius:12px;box-shadow:0 1px 2px rgba(0,0,0,0.12);font-size:0.86rem;">${!esMio ? `<strong style="color:#0284c7;font-size:0.75rem;display:block;">👤 ${m.autor}</strong>` : ''}<span>${txtFormateado}</span>${imgHtml}${fileHtml}<div style="text-align:right;font-size:0.68rem;color:#64748b;margin-top:3px;">${m.hora || ''} ✓✓</div></div></div>`;
  });
  cont.innerHTML = html || '<div style="text-align:center;color:#64748b;margin-top:24px;font-size:0.84rem;">💬 Sala conectada a Supabase en tiempo real. Escribí o dictá por voz...</div>';
  cont.scrollTop = cont.scrollHeight;
}
function iniciarHerramientasChatPro() {
  if (document.getElementById('barraVideoYPaciente')) return;
  const bar = document.createElement('div');
  bar.id = 'barraVideoYPaciente';
  bar.style.cssText = 'background:#14223f;color:#fff;padding:6px 12px;display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:space-between;border-bottom:2px solid #FFC72C;font-size:0.78rem;';
  bar.innerHTML = `
    <strong style="color:#FFC72C;">🏥 SALA CLÍNICA EN VIVO</strong>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      <button type="button" onclick="activarMicrofonoChat()" style="background:#0284c7;color:#fff;border:none;padding:5px 10px;border-radius:6px;font-weight:700;cursor:pointer;">🎙️ Dictar Voz</button>
      <button type="button" onclick="iniciarVideollamadaAegis()" style="background:#dc2626;color:#fff;border:none;padding:5px 10px;border-radius:6px;font-weight:700;cursor:pointer;">📹 Videollamada</button>
      <button type="button" onclick="generarEnlaceConsultaPaciente()" style="background:#16a34a;color:#fff;border:none;padding:5px 10px;border-radius:6px;font-weight:700;cursor:pointer;">📲 Invitar Paciente</button>
    </div>
  `;
  document.body.insertBefore(bar, document.body.firstChild);

  const inpTxt = document.querySelector('input[type="text"], textarea');
  const btnSend = [...document.querySelectorAll('button')].find(b => b.innerHTML.includes('➤') || /enviar/i.test(b.innerText));
  if (btnSend && inpTxt) {
    btnSend.addEventListener('click', () => {
      const txt = inpTxt.value.trim();
      const mini = window.ultimoAdjuntoComprimido || '';
      if (!txt && !mini) return;
      const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Médico"}');
      const canal = document.querySelector('select')?.value || 'Multichat — Todos los Integrantes';
      sincronizarChatNube({ id: Date.now(), canal, autor: sesion.nombre, texto: txt, hora: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }), miniatura: mini, archivo_nom: mini ? 'Imagen_Adjunta.jpg' : '' });
      inpTxt.value = ''; window.ultimoAdjuntoComprimido = '';
    }, true);
  }
  renderizarChatSincronizado();
  sincronizarChatNube();
  setInterval(() => sincronizarChatNube(), 3500);
}

function activarMicrofonoChat() {
  if (window.AndroidPrintBridge?.requestAllPermissions) window.AndroidPrintBridge.requestAllPermissions();
  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!Rec) { alert('🎙️ Activá el permiso de Micrófono en Ajustes > Aplicaciones > Aegis Salud o usá el micrófono del teclado del celular.'); return; }
  const rec = new Rec(); rec.lang = 'es-AR';
  rec.onresult = e => { const inp = document.querySelector('input[type="text"], textarea'); if (inp) inp.value += (inp.value ? ' ' : '') + e.results[0][0].transcript; };
  rec.onerror = () => alert('⚠️ No se pudo acceder al micrófono. Verificá los permisos de la app en Android.');
  rec.start();
}

function iniciarVideollamadaAegis() {
  const sala = 'AegisSaludSalta_' + Math.floor(100000 + Math.random() * 900000);
  const jBase = String.fromCharCode(104,116,116,112,115,58,47,47,109,101,101,116,46,106,105,116,46,115,105,47);
  const urlMeet = jBase + sala;
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Médico"}');
  sincronizarChatNube({ id: Date.now(), canal: 'Multichat — Todos los Integrantes', autor: sesion.nombre, texto: `📹 Sala de Videollamada Iniciada: ${urlMeet}`, hora: new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' }), miniatura: '', archivo_nom: '' });
  window.open(urlMeet, '_blank');
}

function generarEnlaceConsultaPaciente() {
  const nom = prompt('Nombre del Paciente para Consulta Informativa:'); if (!nom) return;
  let tel = (prompt('WhatsApp del Paciente (ej: 5493874123456) para mandarle acceso directo:') || '').replace(/\D/g, '');
  const token = btoa(unescape(encodeURIComponent(nom)));
  const link = location.origin + location.pathname + '?pac_chat=' + token;
  if (tel) {
    if (tel.length === 10) tel = '549' + tel;
    const msg = encodeURIComponent(`Hola ${nom}, Servicio de Medicina del Trabajo (Aegis Salud). Ingresá a este enlace directo para realizar tu consulta informativa con el médico:\n${link}`);
    const waBase = String.fromCharCode(104,116,116,112,115,58,47,47,119,97,46,109,101,47);
    window.open(`${waBase}${tel}?text=${msg}`, '_blank');
  } else { navigator.clipboard.writeText(link); alert('🔗 Enlace de consulta copiado:\n' + link); }
}

(function modoPortalPacienteChat() {
  const p = new URLSearchParams(location.search).get('pac_chat');
  if (!p) return;
  const nomPac = decodeURIComponent(escape(atob(p)));
  localStorage.setItem('aegis_sesion', JSON.stringify({ nombre: 'Paciente: ' + nomPac, rol: 'Consulta Informativa', esRoot: false }));
})();

window.addEventListener('DOMContentLoaded', iniciarHerramientasChatPro);
