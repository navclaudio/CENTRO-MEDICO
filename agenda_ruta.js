// agenda_ruta.js — Calendario, Hoja de Ruta, Asignación de Profesional y Vista Día/Semana/Mes
let vistaAgenda = 'dia';

function iniciarModuloAgenda() {
  const cont = document.querySelector('.container');
  if (!cont) return;

  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{}');
  const esAdmin = sesion.esRoot || (sesion.rol && sesion.rol.toLowerCase().includes('admin'));

  const card = document.createElement('div');
  card.className = 'card';
  card.id = 'panelAgendaCard';

  let formAdmin = '';
  if (esAdmin) {
    formAdmin = `
      <div style="padding-bottom:14px;margin-bottom:14px;border-bottom:2px dashed #cbd5e1;">
        <div class="grid-calc">
          <div><label>DNI Trabajador *</label><input type="number" id="agDni" placeholder="Ej: 30123456" oninput="autocompletarTurnoDni()"></div>
          <div><label>Trabajador (Autocompletado)</label><input type="text" id="agNombre" readonly placeholder="Se completa por DNI"></div>
          <div><label>Empresa a Facturar (Multiempleo) *</label><select id="agEmpresa"></select></div>
          <div><label>Prestación / Examen *</label>
            <select id="agMotivo">
              <option>Examen Preocupacional (Res. 37/10)</option>
              <option>Examen Periódico Anual (Dto. 658/96)</option>
              <option>Control de Ausentismo (Art. 210 LCT)</option>
              <option>Retorno al Trabajo / Alta Médica</option>
              <option>Atención en Planta / Enfermería</option>
              <option>Examen de Egreso</option>
            </select>
          </div>
          <div><label>Fecha de Atención *</label><input type="date" id="agFecha"></div>
          <div><label>Hora *</label><input type="time" id="agHora" value="09:00"></div>
          <div><label>Asignar Profesional Actuante *</label><select id="agProfesional"></select></div>
          <div><label>Sede / Lugar en Salta *</label><input type="text" id="agLugar" value="Consultorio Central Salta"></div>
        </div>
        <button class="btn" onclick="agendarTurno()">🗓️ Agendar en Hoja de Ruta y Notificar</button>
      </div>
    `;
  }

  card.innerHTML = `
    <h2>📅 3. Agenda, Calendario y Hoja de Ruta Médica</h2>
    ${formAdmin}
    <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;align-items:center;">
      <button type="button" onclick="cambiarVistaAgenda('dia')" id="vDia" style="padding:8px 14px;border:none;border-radius:8px;background:#0284c7;color:#fff;font-weight:700;cursor:pointer;">📆 Hoy / Día</button>
      <button type="button" onclick="cambiarVistaAgenda('semana')" id="vSem" style="padding:8px 14px;border:none;border-radius:8px;background:#64748b;color:#fff;font-weight:700;cursor:pointer;">🗓️ Semana (7 días)</button>
      <button type="button" onclick="cambiarVistaAgenda('mes')" id="vMes" style="padding:8px 14px;border:none;border-radius:8px;background:#64748b;color:#fff;font-weight:700;cursor:pointer;">📊 Mes Completo</button>
      <input type="date" id="filtroFechaAgenda" onchange="renderizarAgenda()" style="width:auto;padding:7px;margin:0;">
    </div>
    <div id="listaHojaRuta"></div>
  `;

  const ref = document.getElementById('panelEmpleadosCard') || document.getElementById('panelEmpresasCard');
  if (ref && ref.nextSibling) cont.insertBefore(card, ref.nextSibling); else cont.insertBefore(card, cont.firstChild);

  const hoyISO = new Date().toISOString().split('T')[0];
  if (document.getElementById('agFecha')) document.getElementById('agFecha').value = hoyISO;
  document.getElementById('filtroFechaAgenda').value = hoyISO;

  cargarProfesionalesAgenda();
  renderizarAgenda();
}

function cargarProfesionalesAgenda() {
  const sel = document.getElementById('agProfesional'); if (!sel) return;
  sel.innerHTML = '<option value="Dr. Claudio Marcelo Navarrete">👑 Dr. Claudio Marcelo Navarrete (Médico Jefe)</option>';
  const users = JSON.parse(localStorage.getItem('aegis_usuarios') || '[]');
  users.filter(u => u.activo && !u.rol.toLowerCase().includes('rrhh')).forEach(u => {
    const o = document.createElement('option'); o.value = u.nombre; o.innerText = `🩺 ${u.nombre} (${u.rol})`; sel.appendChild(o);
  });
}

function autocompletarTurnoDni() {
  const dni = document.getElementById('agDni').value.trim();
  const bd = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}');
  const t = bd[dni];
  const selEmp = document.getElementById('agEmpresa');
  if (t) {
    document.getElementById('agNombre').value = `${t.nombre} (${t.edad} • Grupo ${t.sangre})`;
    selEmp.innerHTML = '';
    t.empresas.forEach(x => { const o = document.createElement('option'); o.value = x.empresa; o.innerText = `${x.empresa} — ${x.puesto}`; selEmp.appendChild(o); });
  } else {
    document.getElementById('agNombre').value = '';
    selEmp.innerHTML = '<option value="">-- DNI no encontrado en Padrón --</option>';
  }
}
function agendarTurno() {
  const dni = document.getElementById('agDni').value.trim();
  const bd = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}');
  const t = bd[dni];
  if (!t) { alert('⚠️ Ingresá un DNI válido cargado en el Padrón.'); return; }

  const empresa = document.getElementById('agEmpresa').value;
  const motivo = document.getElementById('agMotivo').value;
  const fecha = document.getElementById('agFecha').value;
  const hora = document.getElementById('agHora').value;
  const profesional = document.getElementById('agProfesional').value;
  const lugar = document.getElementById('agLugar').value.trim();
  if (!empresa || !fecha || !hora) { alert('⚠️ Completá Empresa, Fecha y Hora.'); return; }

  const turno = { id: Date.now(), dni, nombre: t.nombre, edad: t.edad, sangre: t.sangre, wsp: t.wsp, email: t.email, empresa, motivo, fecha, hora, profesional, lugar, estado: 'PENDIENTE' };
  const agenda = JSON.parse(localStorage.getItem('aegis_agenda') || '[]');
  agenda.push(turno);
  localStorage.setItem('aegis_agenda', JSON.stringify(agenda));
  if (typeof encolarParaNube === 'function') encolarParaNube('agenda_aegis', turno);
  if (typeof sonarSistema === 'function') sonarSistema('ok');

  renderizarAgenda();
  if (t.wsp && confirm(`✅ Turno agendado para ${t.nombre}.\n¿Enviar citación por WhatsApp al trabajador ahora?`)) {
    const msg = encodeURIComponent(`Hola ${t.nombre}, te informamos tu turno médico laboral (Proyecto Aegis Salud):\n📅 Fecha: ${fecha} a las ${hora} hs\n🏥 Prestación: ${motivo}\n🏢 Empresa: ${empresa}\n📍 Lugar: ${lugar}\n👨‍⚕️ Profesional: ${profesional}`);
    window.open(`https://wa.me{t.wsp}?text=${msg}`, '_blank');
  }
}

function cambiarVistaAgenda(v) {
  vistaAgenda = v;
  ['vDia', 'vSem', 'vMes'].forEach(id => document.getElementById(id).style.background = '#64748b');
  document.getElementById(v === 'dia' ? 'vDia' : v === 'semana' ? 'vSem' : 'vMes').style.background = '#0284c7';
  renderizarAgenda();
}

function renderizarAgenda() {
  const cont = document.getElementById('listaHojaRuta'); if (!cont) return;
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{}');
  const esAdmin = sesion.esRoot || (sesion.rol && sesion.rol.toLowerCase().includes('admin'));
  const baseFecha = new Date((document.getElementById('filtroFechaAgenda').value || new Date().toISOString().split('T')[0]) + 'T00:00:00');

  let lista = JSON.parse(localStorage.getItem('aegis_agenda') || '[]');
  if (!esAdmin) lista = lista.filter(t => t.profesional === sesion.nombre);

  lista = lista.filter(t => {
    const f = new Date(t.fecha + 'T00:00:00');
    const diffDias = (f - baseFecha) / 86400000;
    if (vistaAgenda === 'dia') return diffDias === 0;
    if (vistaAgenda === 'semana') return diffDias >= 0 && diffDias < 7;
    return f.getMonth() === baseFecha.getMonth() && f.getFullYear() === baseFecha.getFullYear();
  }).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));

  cont.innerHTML = `<small><b>Turnos en Hoja de Ruta (${lista.length}):</b></small>`;
  if (lista.length === 0) { cont.innerHTML += '<p style="font-size:0.85rem;color:#64748b;">No hay turnos asignados para este período.</p>'; return; }

  lista.forEach(t => {
    const badgeColor = t.estado === 'ATENDIDO' ? '#dcfce7;color:#166534' : '#fef08a;color:#854d0e';
    const mailHref = t.email ? `mailto:${t.email}?subject=${encodeURIComponent('Citación Médica Laboral - Aegis Salud')}&body=${encodeURIComponent(`Turno: ${t.fecha} ${t.hora} hs - ${t.motivo} - ${t.lugar}`)}` : '#';
    cont.innerHTML += `
      <div style="padding:10px;border:1px solid #cbd5e1;border-left:5px solid #0284c7;border-radius:8px;margin-top:8px;font-size:0.85rem;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>⏰ ${t.fecha} • ${t.hora} hs — ${t.nombre}</strong>
          <span style="padding:2px 8px;border-radius:12px;font-size:0.72rem;font-weight:700;background:${badgeColor};">${t.estado}</span>
        </div>
        <small>🆔 DNI ${t.dni} (${t.edad} • Grupo <b>${t.sangre}</b>) | 🏢 Facturar: <b>${t.empresa}</b><br>
        📋 ${t.motivo} | 📍 ${t.lugar} | 👨‍⚕️ Asignado: <b>${t.profesional}</b></small>
        <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap;">
          <button onclick="atenderDesdeAgenda(${t.id})" style="background:#16a34a;color:#fff;border:none;padding:6px 10px;border-radius:6px;font-weight:700;font-size:0.78rem;cursor:pointer;">▶️ Atender en HCO</button>
          ${t.email ? `<a href="${mailHref}" style="background:#0284c7;color:#fff;padding:6px 10px;border-radius:6px;text-decoration:none;font-size:0.78rem;font-weight:700;">📧 Email Citación</a>` : ''}
        </div>
      </div>`;
  });
}

function atenderDesdeAgenda(idTurno) {
  const agenda = JSON.parse(localStorage.getItem('aegis_agenda') || '[]');
  const idx = agenda.findIndex(x => x.id === idTurno);
  if (idx === -1) return;
  const t = agenda[idx];
  agenda[idx].estado = 'ATENDIDO';
  localStorage.setItem('aegis_agenda', JSON.stringify(agenda));
  renderizarAgenda();

  const btnArea5 = document.querySelectorAll('.tab-btn')[4];
  if (btnArea5) btnArea5.click();
  if (document.getElementById('hcoPaciente')) {
    document.getElementById('hcoPaciente').value = `${t.nombre} — DNI ${t.dni} (${t.edad} | Grupo ${t.sangre})`;
    document.getElementById('hcoSector').value = `${t.empresa} — ${t.motivo} (${t.lugar})`;
    document.getElementById('hcoEvolucion').focus();
  }
}
window.addEventListener('DOMContentLoaded', iniciarModuloAgenda);
