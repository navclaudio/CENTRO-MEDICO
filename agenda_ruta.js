// agenda_ruta.js — Calendario, Hoja de Ruta, WhatsApp Optativo Autorizado y Sincronización Nube
let vistaAgenda = 'dia';

function iniciarModuloAgenda() {
  const cont = document.querySelector('.container');
  if (!cont || document.getElementById('panelAgendaCard')) return;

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
        <label style="display:block;margin:8px 0;font-size:0.82rem;color:#0369a1;font-weight:700;">
          <input type="checkbox" id="chkNotifWspAgenda" style="width:auto;"> 📲 Autorizar envío de citación por WhatsApp al agendar (Destildado = guarda sin abrir WhatsApp)
        </label>
        <button type="button" class="btn" onclick="agendarTurno()">🗓️ Agendar en Hoja de Ruta</button>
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
// agenda_ruta.js — Calendario, Hoja de Ruta, WhatsApp Optativo Autorizado y Sincronización Nube
let vistaAgenda = 'dia';

function iniciarModuloAgenda() {
  const cont = document.querySelector('.container');
  if (!cont || document.getElementById('panelAgendaCard')) return;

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
        <label style="display:block;margin:8px 0;font-size:0.82rem;color:#0369a1;font-weight:700;">
          <input type="checkbox" id="chkNotifWspAgenda" style="width:auto;"> 📲 Autorizar envío de citación por WhatsApp al agendar (Destildado = guarda sin abrir WhatsApp)
        </label>
        <button type="button" class="btn" onclick="agendarTurno()">🗓️ Agendar en Hoja de Ruta</button>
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
