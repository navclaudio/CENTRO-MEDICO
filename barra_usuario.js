// barra_usuario.js — Cabecera Permanente con Avatar, Nombre, Rol y Estado de Firma del Usuario Activo
function mostrarBarraUsuarioActivo() {
  if (document.getElementById('barraUsuarioActivoTop')) return;
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Invitado","rol":"Sin sesión","esRoot":false}');
  const perfRoot = JSON.parse(localStorage.getItem('aegis_perfil') || '{}');
  const firmaOk = sesion.esRoot
    ? !!JSON.parse(localStorage.getItem('aegis_firma_root') || '{}').img
    : !!JSON.parse(localStorage.getItem('aegis_firma_' + sesion.id) || '{}').img;

  const avBase = String.fromCharCode(104,116,116,112,115,58,47,47,117,105,45,97,118,97,116,97,114,115,46,99,111,109,47,97,112,105,47,63,110,97,109,101,61);
  const avatarSrc = (sesion.esRoot && perfRoot.foto)
    ? perfRoot.foto
    : avBase + encodeURIComponent(sesion.nombre || 'U') + '&background=0284c7&color=fff&size=80';

  const bar = document.createElement('div');
  bar.id = 'barraUsuarioActivoTop';
  bar.style.cssText = 'position:sticky;top:0;z-index:995;background:#0f172a;color:#fff;padding:6px 12px;border-bottom:2px solid #FFC72C;display:flex;justify-content:space-between;align-items:center;gap:8px;font-family:system-ui,sans-serif;font-size:0.8rem;';
  bar.innerHTML = `
    <div style="display:flex;align-items:center;gap:8px;">
      <img src="${avatarSrc}" alt="Avatar" style="width:32px;height:32px;border-radius:50%;object-fit:cover;border:2px solid #FFC72C;">
      <div>
        <strong style="color:#FFC72C;">${sesion.esRoot ? '👑 ' : '🩺 '}${sesion.nombre}</strong>
        <span style="background:#1e293b;color:#38bdf8;padding:1px 6px;border-radius:6px;font-size:0.72rem;margin-left:4px;">${sesion.esRoot ? 'ROOT JEFE' : (sesion.rol || 'Operador')}</span><br>
        <small style="color:${firmaOk ? '#4ade80' : '#f87171'};font-weight:700;">${firmaOk ? '✍️ Firma Digital Habilitada' : '⚠️ Firma Pendiente (Ir a Perfil)'}</small>
      </div>
    </div>
    <div style="display:flex;gap:6px;">
      <button type="button" onclick="location.href='perfil.html'" style="background:#0284c7;color:#fff;border:none;padding:5px 9px;border-radius:6px;font-size:0.74rem;font-weight:700;cursor:pointer;">👤 Mi Perfil</button>
      <button type="button" onclick="if(typeof cerrarSesionAegis==='function'){cerrarSesionAegis();}else{localStorage.removeItem('aegis_sesion');location.href='login.html';}" style="background:#dc2626;color:#fff;border:none;padding:5px 9px;border-radius:6px;font-size:0.74rem;font-weight:700;cursor:pointer;">🚪 Salir</button>
    </div>
  `;
  document.body.insertBefore(bar, document.body.firstChild);
}
window.addEventListener('DOMContentLoaded', mostrarBarraUsuarioActivo);
