// usuarios.js — Panel Exclusivo Root: Alta, Edición Total (Nombre/Profesión/Rol), Baja, Supabase y WhatsApp
function iniciarPanelUsuariosRoot() {
  if (typeof esRoot === 'undefined' || !esRoot) return;

  const tarjeta = document.querySelector('.card');
  const panel = document.createElement('div');
  panel.style.cssText = 'margin-top:20px; padding-top:15px; border-top:2px solid #0284c7;';
  panel.innerHTML = `
    <h3 style="margin:0 0 10px 0; color:#0369a1;">👥 Gestión de Usuarios y Privilegios (Solo Root)</h3>
    <input type="text" id="nuevoNom" placeholder="Nombre y Apellido (ej: Dra. Laura Gómez)">
    <input type="text" id="nuevoRol" placeholder="Profesión / Rol (Médico / Enfermería / HyS / RRHH)">
    <input type="tel" id="nuevoTel" placeholder="WhatsApp sin + (ej: 5493874123456)">
    <input type="text" id="nuevoPass" placeholder="Contraseña inicial (ej: Aegis2026!)">
    <button type="button" class="btn btn-blue" onclick="altaUsuario()">➕ Dar de Alta Usuario</button>
    <button type="button" class="btn" style="background:#0f766e;margin-top:6px;" onclick="forzarSubidaTodosUsuarios()">☁️ Sincronizar Usuarios con Todos los Celulares</button>
    <div id="listaUsuariosRoot" style="margin-top:14px;"></div>
  `;
  tarjeta.appendChild(panel);
  renderizarUsuarios();
}

function obtenerUsuarios() { return JSON.parse(localStorage.getItem('aegis_usuarios') || '[]'); }

function altaUsuario() {
  const nombre = document.getElementById('nuevoNom').value.trim();
  const rol = document.getElementById('nuevoRol').value.trim();
  const tel = document.getElementById('nuevoTel').value.replace(/\D/g, '');
  const pass = document.getElementById('nuevoPass').value.trim();
  if (!nombre || !rol || !pass) { alert('Completá Nombre, Profesión/Rol y Contraseña.'); return; }

  const nuevoU = { id: Date.now(), nombre, rol, tel, pass, activo: true, firmo: false };
  const lista = obtenerUsuarios(); lista.push(nuevoU);
  localStorage.setItem('aegis_usuarios', JSON.stringify(lista));
  if (typeof encolarParaNube === 'function') encolarParaNube('usuarios_aegis', nuevoU);

  ['nuevoNom', 'nuevoRol', 'nuevoTel', 'nuevoPass'].forEach(id => document.getElementById(id).value = '');
  renderizarUsuarios();
  alert('✅ Usuario "' + nombre + '" guardado y enviado a Supabase.');
}

function editarUsuarioRoot(idx) {
  const lista = obtenerUsuarios();
  const u = lista[idx]; if (!u) return;
  const nom = prompt('Corregir Nombre y Apellido:', u.nombre); if (nom === null) return;
  const rol = prompt('Corregir Profesión / Rol:', u.rol); if (rol === null) return;
  const tel = prompt('Corregir WhatsApp (sin +):', u.tel || ''); if (tel === null) return;
  const pass = prompt('Corregir Contraseña:', u.pass); if (pass === null) return;

  u.nombre = nom.trim() || u.nombre;
  u.rol = rol.trim() || u.rol;
  u.tel = tel.replace(/\D/g, '');
  u.pass = pass.trim() || u.pass;
  lista[idx] = u;
  localStorage.setItem('aegis_usuarios', JSON.stringify(lista));
  if (typeof encolarParaNube === 'function') encolarParaNube('usuarios_aegis', u);
  renderizarUsuarios();
  alert('✅ Datos actualizados y sincronizados en la nube.');
}

function forzarSubidaTodosUsuarios() {
  const lista = obtenerUsuarios();
  lista.forEach(u => { if (typeof encolarParaNube === 'function') encolarParaNube('usuarios_aegis', u); });
  if (typeof procesarColaNube === 'function') procesarColaNube();
  alert('🚀 Sincronizados ' + lista.length + ' usuarios con Supabase.');
}

function toggleEstadoUsuario(idx) {
  const lista = obtenerUsuarios(); lista[idx].activo = !lista[idx].activo;
  localStorage.setItem('aegis_usuarios', JSON.stringify(lista));
  if (typeof encolarParaNube === 'function') encolarParaNube('usuarios_aegis', lista[idx]);
  renderizarUsuarios();
}

function bajaUsuario(idx) {
  const lista = obtenerUsuarios();
  if (!confirm('¿Eliminar definitivamente a ' + lista[idx].nombre + '?')) return;
  lista.splice(idx, 1); localStorage.setItem('aegis_usuarios', JSON.stringify(lista));
  renderizarUsuarios();
}

function renderizarUsuarios() {
  const cont = document.getElementById('listaUsuariosRoot'); if (!cont) return;
  const lista = obtenerUsuarios();
  cont.innerHTML = lista.length === 0 ? '<small>No hay usuarios cargados aún.</small>' : '';
  lista.forEach((u, i) => {
    const estadoBadge = u.activo ? '🟢 ACTIVO' : '🔴 DESACTIVADO';
    const item = document.createElement('div');
    item.style.cssText = 'padding:10px; border:1px solid #cbd5e1; border-radius:8px; margin-bottom:8px; font-size:0.88rem;';
    item.innerHTML = `<strong>${u.nombre}</strong> (${u.rol}) — <b>${estadoBadge}</b><br><small>Clave: <code>${u.pass}</code> • Tel: ${u.tel || 'Sin tel'}</small><div style="display:flex; gap:6px; margin-top:6px; flex-wrap:wrap;"><button type="button" onclick="editarUsuarioRoot(${i})" style="padding:5px 9px;border:none;border-radius:6px;background:#0284c7;color:#fff;font-weight:700;cursor:pointer;">✏️ Editar Datos</button><button type="button" onclick="toggleEstadoUsuario(${i})" style="padding:5px 8px;border:none;border-radius:6px;background:#eab308;color:#000;font-weight:600;cursor:pointer;">${u.activo ? '⏸️ Desactivar' : '▶️ Activar'}</button><button type="button" onclick="bajaUsuario(${i})" style="padding:5px 8px;border:none;border-radius:6px;background:#dc2626;color:#fff;font-weight:600;cursor:pointer;">🗑️ Baja</button></div>`;
    cont.appendChild(item);
  });
}
window.addEventListener('DOMContentLoaded', iniciarPanelUsuariosRoot);
