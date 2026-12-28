// usuarios.js — Panel Exclusivo Root: Altas, Bajas, Activación, Supabase y WhatsApp
function iniciarPanelUsuariosRoot() {
  if (typeof esRoot === 'undefined' || !esRoot) return;

  const tarjeta = document.querySelector('.card');
  const panel = document.createElement('div');
  panel.style.cssText = 'margin-top:20px; padding-top:15px; border-top:2px solid #0284c7;';
  panel.innerHTML = `
    <h3 style="margin:0 0 10px 0; color:#0369a1;">👥 Gestión de Usuarios y Privilegios (Solo Root)</h3>
    <input type="text" id="nuevoNom" placeholder="Nombre y Apellido (ej: Enf. Laura Gómez)">
    <input type="text" id="nuevoRol" placeholder="Rol (Enfermería / Médico Guardia / RRHH)">
    <input type="tel" id="nuevoTel" placeholder="WhatsApp sin + (ej: 5493874123456)">
    <input type="text" id="nuevoPass" placeholder="Contraseña inicial (ej: Aegis2026!)">
    <button class="btn btn-blue" onclick="altaUsuario()">➕ Dar de Alta Usuario</button>
    <div id="listaUsuariosRoot" style="margin-top:14px;"></div>
  `;
  tarjeta.appendChild(panel);
  renderizarUsuarios();
}

function obtenerUsuarios() {
  return JSON.parse(localStorage.getItem('aegis_usuarios') || '[]');
}

function altaUsuario() {
  const nombre = document.getElementById('nuevoNom').value.trim();
  const rol = document.getElementById('nuevoRol').value.trim();
  const tel = document.getElementById('nuevoTel').value.replace(/\D/g, '');
  const pass = document.getElementById('nuevoPass').value.trim();
  if (!nombre || !rol || !pass) { alert('Completá Nombre, Rol y Contraseña.'); return; }

  const nuevoU = { id: Date.now(), nombre, rol, tel, pass, activo: true, firmo: false };
  const lista = obtenerUsuarios();
  lista.push(nuevoU);
  localStorage.setItem('aegis_usuarios', JSON.stringify(lista));
  if (typeof encolarParaNube === 'function') encolarParaNube('usuarios_aegis', nuevoU);

  ['nuevoNom', 'nuevoRol', 'nuevoTel', 'nuevoPass'].forEach(id => document.getElementById(id).value = '');
  renderizarUsuarios();
  alert('✅ Usuario "' + nombre + '" dado de alta y enviado a la nube.');
}

function toggleEstadoUsuario(idx) {
  const lista = obtenerUsuarios();
  lista[idx].activo = !lista[idx].activo;
  localStorage.setItem('aegis_usuarios', JSON.stringify(lista));
  if (typeof encolarParaNube === 'function') encolarParaNube('usuarios_aegis', lista[idx]);
  renderizarUsuarios();
}

function resetearClaveUsuario(idx) {
  const lista = obtenerUsuarios();
  const nuevaClave = prompt('Nueva contraseña para ' + lista[idx].nombre + ':', 'Salta' + Math.floor(1000 + Math.random() * 9000));
  if (!nuevaClave) return;
  lista[idx].pass = nuevaClave;
  localStorage.setItem('aegis_usuarios', JSON.stringify(lista));
  if (typeof encolarParaNube === 'function') encolarParaNube('usuarios_aegis', lista[idx]);
  renderizarUsuarios();

  if (lista[idx].tel && confirm('¿Enviar la nueva clave por WhatsApp ahora?')) {
    let tel = String(lista[idx].tel).replace(/\D/g, '');
    if (tel.length === 10) tel = '549' + tel;
    const msg = encodeURIComponent("Hola " + lista[idx].nombre + ", tu acceso a Proyecto Aegis Salud está listo.\nRol: " + lista[idx].rol + "\nClave: " + nuevaClave + "\nRecordá registrar tu firma en el 1° ingreso.");
    const base = String.fromCharCode(104,116,116,112,115,58,47,47,119,97,46,109,101,47);
    window.open(base + tel + "?text=" + msg, '_blank');
  }
}

function bajaUsuario(idx) {
  const lista = obtenerUsuarios();
  if (!confirm('¿Eliminar definitivamente a ' + lista[idx].nombre + '?')) return;
  lista.splice(idx, 1);
  localStorage.setItem('aegis_usuarios', JSON.stringify(lista));
  renderizarUsuarios();
}

function renderizarUsuarios() {
  const cont = document.getElementById('listaUsuariosRoot');
  const lista = obtenerUsuarios();
  cont.innerHTML = lista.length === 0 ? '<small>No hay usuarios cargados aún.</small>' : '';

  lista.forEach((u, i) => {
    const estadoBadge = u.activo ? '🟢 ACTIVO' : '🔴 DESACTIVADO';
    const item = document.createElement('div');
    item.style.cssText = 'padding:10px; border:1px solid #cbd5e1; border-radius:8px; margin-bottom:8px; font-size:0.88rem;';
    item.innerHTML = '<strong>' + u.nombre + '</strong> (' + u.rol + ') — <b>' + estadoBadge + '</b><br><small>Clave actual: <code>' + u.pass + '</code> • Tel: ' + (u.tel || 'Sin tel') + '</small><div style="display:flex; gap:6px; margin-top:6px; flex-wrap:wrap;"><button onclick="toggleEstadoUsuario(' + i + ')" style="padding:5px 8px;border:none;border-radius:6px;background:#eab308;color:#000;font-weight:600;cursor:pointer;">' + (u.activo ? '⏸️ Desactivar' : '▶️ Activar') + '</button><button onclick="resetearClaveUsuario(' + i + ')" style="padding:5px 8px;border:none;border-radius:6px;background:#16a34a;color:#fff;font-weight:600;cursor:pointer;">🔑 Clave + WhatsApp</button><button onclick="bajaUsuario(' + i + ')" style="padding:5px 8px;border:none;border-radius:6px;background:#dc2626;color:#fff;font-weight:600;cursor:pointer;">🗑️ Baja</button></div>';
    cont.appendChild(item);
  });
}
window.addEventListener('DOMContentLoaded', iniciarPanelUsuariosRoot);
function forzarSubidaTodosUsuarios() {
  const lista = obtenerUsuarios();
  if (!lista.length) { alert('No hay usuarios locales para subir.'); return; }
  lista.forEach(u => {
    if (typeof encolarParaNube === 'function') encolarParaNube('usuarios_aegis', u);
  });
  if (typeof procesarColaNube === 'function') procesarColaNube();
  alert('🚀 Se enviaron ' + lista.length + ' usuarios a Supabase. En 5 segundos estarán disponibles en todos los celulares.');
}

function liberarDispositivosUsuario(idx) {
  const lista = obtenerUsuarios();
  lista[idx].dispositivos = [];
  localStorage.setItem('aegis_usuarios', JSON.stringify(lista));
  if (typeof encolarParaNube === 'function') encolarParaNube('usuarios_aegis', lista[idx]);
  alert('📱 Dispositivos liberados para ' + lista[idx].nombre + '. Ya puede iniciar sesión en hasta 2 equipos.');
}

