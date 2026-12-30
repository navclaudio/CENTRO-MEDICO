/* ==========================================================================
   AEGIS SALUD SSO — EDITOR DE FILIATORIOS CON PERMISO ROOT / ADMINISTRATIVO
   Permite editar o eliminar trabajadores/pacientes registrados
   ========================================================================== */
(function () {
  if (window.__AEGIS_EDITOR_FILIATORIOS__) return;
  window.__AEGIS_EDITOR_FILIATORIOS__ = true;

  const CLAVE_PERMISO_ADMIN = 'aegis_admin_puede_editar_filiatorios';

  function esUsuarioRoot() {
    const rol = (localStorage.getItem('rolActual') || localStorage.getItem('usuarioRol') || sessionStorage.getItem('rolActual') || '').toLowerCase();
    const usr = (localStorage.getItem('usuarioActual') || sessionStorage.getItem('usuarioActual') || '').toLowerCase();
    return rol.includes('root') || rol.includes('director') || usr.includes('navarrete') || usr.includes('root') || !rol;
  }

  function puedeEditarFiliatorios() {
    if (esUsuarioRoot()) return true;
    return localStorage.getItem(CLAVE_PERMISO_ADMIN) === 'true';
  }

  function obtenerListaTrabajadores() {
    const claves = ['empleadosAegis', 'trabajadoresAegis', 'empleados', 'pacientes', 'listaEmpleados'];
    for (const k of claves) {
      try {
        const raw = localStorage.getItem(k);
        if (raw) {
          const arr = JSON.parse(raw);
          if (Array.isArray(arr) && arr.length > 0) return { clave: k, datos: arr };
        }
      } catch (e) {}
    }
    return { clave: 'empleadosAegis', datos: [] };
  }

  function guardarListaTrabajadores(clave, datos) {
    localStorage.setItem(clave, JSON.stringify(datos));
    if (typeof window.renderizarEmpleados === 'function') window.renderizarEmpleados();
    if (typeof window.actualizarSelectEmpleados === 'function') window.actualizarSelectEmpleados();
  }

  function abrirModalEdicion(indice) {
    if (!puedeEditarFiliatorios()) {
      alert('⛔ Acceso denegado: Solo el usuario Root o un Administrativo autorizado puede modificar filiatorios.');
      return;
    }
    const { clave, datos } = obtenerListaTrabajadores();
    const emp = datos[indice];
    if (!emp) return;

    const viejo = document.getElementById('modal-editor-filiatorio');
    if (viejo) viejo.remove();

    const modal = document.createElement('div');
    modal.id = 'modal-editor-filiatorio';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(15,23,42,0.72);z-index:999999;display:flex;align-items:center;justify-content:center;padding:14px;';
    modal.innerHTML = `
      <div style="background:#ffffff;color:#0f172a;width:100%;max-width:440px;border-radius:16px;padding:18px;box-shadow:0 15px 35px rgba(0,0,0,0.35);max-height:90dvh;overflow-y:auto;">
        <h3 style="margin:0 0 10px 0;color:#0369a1;font-size:1.05rem;">✏️ Editar Datos Filiatorios (Root)</h3>
        <label style="display:block;font-size:0.8rem;font-weight:700;margin-top:8px;">Apellido y Nombre</label>
        <input id="ed-fil-nombre" type="text" value="${emp.nombre || emp.apellidoNombre || ''}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-top:3px;">

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;">DNI</label>
            <input id="ed-fil-dni" type="text" value="${emp.dni || ''}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-top:3px;">
          </div>
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;">Edad / Grupo Sang.</label>
            <input id="ed-fil-grupo" type="text" value="${emp.grupo || emp.grupoSanguineo || ''}" placeholder="Ej: O+" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-top:3px;">
          </div>
        </div>

        <label style="display:block;font-size:0.8rem;font-weight:700;margin-top:8px;">Empresa / Particular</label>
        <input id="ed-fil-empresa" type="text" value="${emp.empresa || ''}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-top:3px;">

        <label style="display:block;font-size:0.8rem;font-weight:700;margin-top:8px;">Puesto / Motivo</label>
        <input id="ed-fil-puesto" type="text" value="${emp.puesto || emp.cargo || ''}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-top:3px;">

        <label style="display:block;font-size:0.8rem;font-weight:700;margin-top:8px;">Domicilio / Localidad</label>
        <input id="ed-fil-domicilio" type="text" value="${emp.domicilio || emp.direccion || ''}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-top:3px;">

        <div style="display:flex;gap:8px;margin-top:14px;">
          <button type="button" id="btn-guardar-ed-fil" style="flex:1;background:#0284c7;color:#fff;border:none;padding:10px;border-radius:10px;font-weight:700;cursor:pointer;">💾 Guardar Cambios</button>
          <button type="button" onclick="document.getElementById('modal-editor-filiatorio').remove()" style="background:#e2e8f0;color:#1e293b;border:none;padding:10px 14px;border-radius:10px;font-weight:700;cursor:pointer;">Cancelar</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('btn-guardar-ed-fil').onclick = function () {
      emp.nombre = document.getElementById('ed-fil-nombre').value.trim();
      if ('apellidoNombre' in emp) emp.apellidoNombre = emp.nombre;
      emp.dni = document.getElementById('ed-fil-dni').value.trim();
      emp.grupo = document.getElementById('ed-fil-grupo').value.trim();
      if ('grupoSanguineo' in emp) emp.grupoSanguineo = emp.grupo;
      emp.empresa = document.getElementById('ed-fil-empresa').value.trim();
      emp.puesto = document.getElementById('ed-fil-puesto').value.trim();
      if ('cargo' in emp) emp.cargo = emp.puesto;
      emp.domicilio = document.getElementById('ed-fil-domicilio').value.trim();
      if ('direccion' in emp) emp.direccion = emp.domicilio;

      datos[indice] = emp;
      guardarListaTrabajadores(clave, datos);
      modal.remove();
      inyectarControlesFiliatorios();
      alert('✅ Datos filiatorios actualizados correctamente.');
    };
  }

  function eliminarTrabajador(indice) {
    if (!esUsuarioRoot()) {
      alert('⛔ Solo el usuario Root (Dr. Navarrete) puede eliminar registros definitivamente.');
      return;
    }
    const { clave, datos } = obtenerListaTrabajadores();
    const emp = datos[indice];
    if (!emp) return;
    if (confirm(`¿Eliminar definitivamente a ${emp.nombre || emp.dni}?`)) {
      datos.splice(indice, 1);
      guardarListaTrabajadores(clave, datos);
      inyectarControlesFiliatorios();
    }
  }

  function inyectarControlesFiliatorios() {
    const titulos = Array.from(document.querySelectorAll('h4, h5, p, strong, div'))
      .filter(el => el.children.length === 0 && /Trabajadores\s*\/\s*Pacientes registrados/i.test(el.textContent));

    if (!titulos.length) return;
    const titulo = titulos[0];
    const contenedor = titulo.parentElement;
    if (!contenedor) return;

    // 1. Control Root para autorizar/revocar edición a Administrativos
    if (esUsuarioRoot() && !document.getElementById('ctrl-permiso-admin-fil')) {
      const autorizado = localStorage.getItem(CLAVE_PERMISO_ADMIN) === 'true';
      const barraPermiso = document.createElement('div');
      barraPermiso.id = 'ctrl-permiso-admin-fil';
      barraPermiso.style.cssText = 'margin:6px 0 8px 0;padding:6px 10px;background:#f0f9ff;border:1px solid #bae6fd;border-radius:10px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.78rem;';
      barraPermiso.innerHTML = `
        <span>👑 <strong>Permiso Root:</strong> Edición por Administrativo</span>
        <button type="button" id="btn-toggle-admin-fil" style="border:none;border-radius:8px;padding:4px 9px;font-weight:700;cursor:pointer;background:${autorizado ? '#16a34a' : '#64748b'};color:#fff;">
          ${autorizado ? '✅ Autorizado' : '🔒 Bloqueado'}
        </button>
      `;
      titulo.insertAdjacentElement('afterend', barraPermiso);
      document.getElementById('btn-toggle-admin-fil').onclick = function () {
        const nuevo = !(localStorage.getItem(CLAVE_PERMISO_ADMIN) === 'true');
        localStorage.setItem(CLAVE_PERMISO_ADMIN, String(nuevo));
        this.textContent = nuevo ? '✅ Autorizado' : '🔒 Bloqueado';
        this.style.background = nuevo ? '#16a34a' : '#64748b';
      };
    }

    if (!puedeEditarFiliatorios()) return;

    // 2. Botones Editar / Eliminar en cada tarjeta de trabajador registrado
    const { datos } = obtenerListaTrabajadores();
    const items = contenedor.querySelectorAll('div, li');
    let idx = 0;
    items.forEach(item => {
      if (item.id === 'ctrl-permiso-admin-fil' || item.querySelector('.aegis-acciones-fil')) return;
      if (/DNI\s*\d+/i.test(item.textContent) && item.offsetHeight < 180) {
        const filaIdx = idx++;
        if (filaIdx >= datos.length && datos.length > 0) return;
        const bar = document.createElement('div');
        bar.className = 'aegis-acciones-fil';
        bar.style.cssText = 'display:flex;gap:6px;margin-top:6px;justify-content:flex-end;';
        bar.innerHTML = `
          <button type="button" style="background:#0284c7;color:#fff;border:none;border-radius:8px;padding:4px 10px;font-size:0.76rem;font-weight:700;cursor:pointer;">✏️ Corregir Datos</button>
          ${esUsuarioRoot() ? '<button type="button" style="background:#dc2626;color:#fff;border:none;border-radius:8px;padding:4px 9px;font-size:0.76rem;font-weight:700;cursor:pointer;">🗑️ Borrar</button>' : ''}
        `;
        const botones = bar.querySelectorAll('button');
        botones[0].onclick = () => abrirModalEdicion(filaIdx);
        if (botones[1]) botones[1].onclick = () => eliminarTrabajador(filaIdx);
        item.appendChild(bar);
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => setTimeout(inyectarControlesFiliatorios, 400));
  setInterval(inyectarControlesFiliatorios, 1500);
})();
