/* ==========================================================================
   AEGIS SALUD SSO — DESBLOQUEO Y EDICIÓN DE FILIATORIOS (ROOT / ADMIN)
   Desbloquea el cartel amarillo de DNI Existente y permite editar/borrar
   ========================================================================== */
(function () {
  if (window.__AEGIS_EDITOR_FILIATORIOS__) return;
  window.__AEGIS_EDITOR_FILIATORIOS__ = true;

  const CLAVE_PERMISO_ADMIN = 'aegis_admin_puede_editar_filiatorios';

  function esUsuarioRoot() {
    const rol = (localStorage.getItem('rolActual') || localStorage.getItem('usuarioRol') || sessionStorage.getItem('rolActual') || '').toLowerCase();
    const usr = (localStorage.getItem('usuarioActual') || sessionStorage.getItem('usuarioActual') || '').toLowerCase();
    return !rol || rol.includes('root') || rol.includes('director') || usr.includes('navarrete') || usr.includes('root');
  }

  function puedeEditarFiliatorios() {
    return esUsuarioRoot() || localStorage.getItem(CLAVE_PERMISO_ADMIN) === 'true';
  }

  function desbloquearCamposFormulario(contenedor) {
    if (!contenedor) return;
    contenedor.querySelectorAll('input, select, textarea').forEach(el => {
      el.disabled = false;
      el.readOnly = false;
      el.removeAttribute('disabled');
      el.removeAttribute('readonly');
      el.style.backgroundColor = '#ffffff';
      el.style.color = '#0f172a';
      el.style.opacity = '1';
      el.style.pointerEvents = 'auto';
    });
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
        <h3 style="margin:0 0 10px 0;color:#0369a1;font-size:1.05rem;">✏️ Corregir Datos Filiatorios</h3>
        <label style="display:block;font-size:0.8rem;font-weight:700;margin-top:8px;">Apellido y Nombre</label>
        <input id="ed-fil-nombre" type="text" value="${emp.nombre || emp.apellidoNombre || ''}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-top:3px;">

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;">DNI</label>
            <input id="ed-fil-dni" type="text" value="${emp.dni || ''}" style="width:100%;padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-top:3px;">
          </div>
          <div>
            <label style="display:block;font-size:0.8rem;font-weight:700;">Grupo Sang. / Factor</label>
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
      ejecutarTodo();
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
      ejecutarTodo();
    }
  }

  function desbloquearCartelAmarillo() {
    const avisos = Array.from(document.querySelectorAll('div, p, span'))
      .filter(el => /DNI Existente:\s*Filiatorios bloqueados/i.test(el.textContent) && el.offsetHeight < 200);

    if (!avisos.length) return;
    const aviso = avisos[0];
    const tarjeta = aviso.closest('section, .card, div[style*="border"]') || aviso.parentElement;

    if (!document.getElementById('aegis-root-unlock-box')) {
      const box = document.createElement('div');
      box.id = 'aegis-root-unlock-box';
      box.style.cssText = 'margin-top:8px;padding-top:8px;border-top:1px dashed #ca8a04;display:flex;flex-direction:column;gap:6px;';
      const autorizado = localStorage.getItem(CLAVE_PERMISO_ADMIN) === 'true';

      box.innerHTML = `
        <button type="button" id="btn-forzar-desbloqueo-fil" style="background:#0284c7;color:#fff;border:none;border-radius:8px;padding:8px 10px;font-weight:700;font-size:0.82rem;cursor:pointer;">
          🔓 Habilitar Edición de Campos (${esUsuarioRoot() ? 'Modo Root' : 'Admin Autorizado'})
        </button>
        ${esUsuarioRoot() ? `
        <div style="display:flex;align-items:center;justify-content:space-between;background:#fffbeb;padding:5px 8px;border-radius:6px;font-size:0.75rem;color:#78350f;">
          <span>👑 Autorizar a Administrativo a editar:</span>
          <button type="button" id="btn-permiso-admin-toggle" style="border:none;border-radius:6px;padding:3px 8px;font-weight:700;cursor:pointer;background:${autorizado ? '#16a34a' : '#64748b'};color:#fff;">
            ${autorizado ? '✅ SÍ (Activo)' : '🔒 NO'}
          </button>
        </div>` : ''}
      `;
      aviso.appendChild(box);

      document.getElementById('btn-forzar-desbloqueo-fil').onclick = function () {
        if (!puedeEditarFiliatorios()) {
          alert('⛔ No tenés autorización del usuario Root para modificar filiatorios.');
          return;
        }
        desbloquearCamposFormulario(tarjeta);
        this.textContent = '✅ Campos Desbloqueados — Modificá y guardá';
        this.style.background = '#16a34a';
      };

      const btnToggle = document.getElementById('btn-permiso-admin-toggle');
      if (btnToggle) {
        btnToggle.onclick = function () {
          const nuevo = !(localStorage.getItem(CLAVE_PERMISO_ADMIN) === 'true');
          localStorage.setItem(CLAVE_PERMISO_ADMIN, String(nuevo));
          this.textContent = nuevo ? '✅ SÍ (Activo)' : '🔒 NO';
          this.style.background = nuevo ? '#16a34a' : '#64748b';
        };
      }
    }

    if (puedeEditarFiliatorios()) {
      desbloquearCamposFormulario(tarjeta);
    }
  }

  function inyectarControlesLista() {
    const titulos = Array.from(document.querySelectorAll('h4, h5, p, strong, div'))
      .filter(el => el.children.length === 0 && /Trabajadores\s*\/\s*Pacientes registrados/i.test(el.textContent));

    if (!titulos.length) return;
    const titulo = titulos[0];
    const contenedor = titulo.parentElement;
    if (!contenedor || !puedeEditarFiliatorios()) return;

    const { datos } = obtenerListaTrabajadores();
    const items = contenedor.querySelectorAll('div, li');
    let idx = 0;
    items.forEach(item => {
      if (item.id === 'aegis-root-unlock-box' || item.querySelector('.aegis-acciones-fil')) return;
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

  function ejecutarTodo() {
    desbloquearCartelAmarillo();
    inyectarControlesLista();
  }

  document.addEventListener('DOMContentLoaded', () => setTimeout(ejecutarTodo, 350));
  setInterval(ejecutarTodo, 1000);
})();
