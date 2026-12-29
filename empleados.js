// empleados.js — Filiatorios Únicos por DNI + Sincronización Real Supabase + GPS y WhatsApp Reparados
function iniciarModuloEmpleados() {
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{}');
  const esAdmin = sesion.esRoot || (sesion.rol && sesion.rol.toLowerCase().includes('admin'));
  if (!esAdmin) return;

  const cont = document.querySelector('.container');
  const ref = document.getElementById('panelEmpresasCard');
  if (!cont || document.getElementById('panelEmpleadosCard')) return;

  const card = document.createElement('div');
  card.className = 'card';
  card.id = 'panelEmpleadosCard';
  card.innerHTML = `
    <h2>👷 2. Filiatorios Únicos por DNI (Encabezado Inmutable HCO / Particulares)</h2>
    <div id="avisoInmutable" style="display:none;background:#fef08a;color:#854d0e;padding:8px;border-radius:8px;font-size:0.82rem;font-weight:700;margin-bottom:8px;">
      🔒 DNI Existente: Datos filiatorios base bloqueados por Ley 26.529. Solo podés agregar anexo o vincular nueva empresa.
    </div>
    <div class="grid-calc">
      <div><label>DNI (Sin puntos) *</label><input type="number" id="empDni" placeholder="Ej: 30123456" oninput="buscarDniExistente()"></div>
      <div><label>Apellido y Nombre *</label><input type="text" id="trabNombre" class="fil-base" placeholder="Ej: PÉREZ, JUAN CARLOS"></div>
      <div><label>Fecha de Nacimiento *</label><input type="date" id="trabNac" class="fil-base" onchange="calcularEdadTrabajador()"></div>
      <div><label>Edad (Automática)</label><input type="text" id="trabEdad" readonly placeholder="Automática"></div>
      <div><label>Sexo (DNI) *</label><select id="trabSexo" class="fil-base"><option>Masculino</option><option>Femenino</option><option>X</option></select></div>
      <div><label>Estado Civil *</label><select id="trabCivil" class="fil-base"><option>Soltero/a</option><option>Casado/a</option><option>Unión Convivencial</option><option>Divorciado/a</option><option>Viudo/a</option></select></div>
      <div><label>Hijos / A cargo</label><input type="number" id="trabHijos" class="fil-base" value="0" min="0"></div>
      <div><label>Nacionalidad *</label><input type="text" id="trabNacPais" class="fil-base" value="Argentina"></div>
      <div><label>Nivel Educativo *</label><select id="trabEstudios" class="fil-base"><option>Secundario Completo</option><option>Primario</option><option>Secundario Incompleto</option><option>Terciario / Universitario</option></select></div>
      <div><label>Grupo y Factor Rh *</label><select id="trabSangre" class="fil-base"><option>O+</option><option>O-</option><option>A+</option><option>A-</option><option>B+</option><option>B-</option><option>AB+</option><option>AB-</option><option>Desconoce</option></select></div>
      <div><label>Celular WhatsApp *</label><input type="tel" id="trabWsp" placeholder="5493874112233"></div>
      <div><label>Email Trabajador *</label><input type="email" id="trabEmail" placeholder="trabajador@email.com"></div>
      <div><label>Contacto Emergencia (Nombre y Tel) *</label><input type="text" id="trabEmerg" placeholder="Ej: María Pérez - 3874556677"></div>
    </div>

    <div style="margin-top:10px;padding:10px;border:1px dashed #0284c7;border-radius:8px;">
      <strong>📍 Domicilio Real (Salta / Jurisdicción)</strong>
      <div style="display:flex;gap:6px;margin:6px 0;flex-wrap:wrap;">
        <button type="button" onclick="detectarDomicilioGPS()" style="background:#0284c7;color:#fff;border:none;padding:6px 10px;border-radius:6px;font-size:0.78rem;font-weight:700;cursor:pointer;">🛰️ Detectar por GPS</button>
        <button type="button" onclick="pedirUbicacionWsp()" style="background:#16a34a;color:#fff;border:none;padding:6px 10px;border-radius:6px;font-size:0.78rem;font-weight:700;cursor:pointer;">📲 Pedir Ubicación WhatsApp</button>
      </div>
      <div class="grid-calc">
        <div><label>Calle y N° *</label><input type="text" id="trabCalle" placeholder="Av. Belgrano 1450"></div>
        <div><label>Barrio *</label><input type="text" id="trabBarrio" placeholder="Centro / Tres Cerritos"></div>
        <div><label>Localidad / Provincia *</label><input type="text" id="trabLoc" value="Salta Capital, Salta"></div>
      </div>
      <input type="hidden" id="trabCoords" value="">
    </div>

    <div class="grid-calc" style="margin-top:10px;">
      <div><label>Vincular a Empresa / Particular *</label><select id="selectEmpVincular"></select></div>
      <div><label>Puesto / Motivo (Opcional en Particular)</label><input type="text" id="trabPuesto" placeholder="Operario / Carnet / Particular"></div>
      <div><label>Anexo / Nota Aclaratoria (Opcional)</label><input type="text" id="trabAnexo" placeholder="Cambio de domicilio o dato adicional"></div>
    </div>
    <button type="button" class="btn" onclick="guardarTrabajador()">💾 Guardar Filiatorios y Vincular</button>
    <div id="listaTrabajadores" style="margin-top:14px;"></div>
  `;
  if (ref && ref.nextSibling) cont.insertBefore(card, ref.nextSibling); else cont.insertBefore(card, cont.firstChild);
  cargarSelectEmpresasTrab(); renderizarTrabajadores();
}

function cargarSelectEmpresasTrab() {
  const sel = document.getElementById('selectEmpVincular'); if (!sel) return;
  const emps = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  sel.innerHTML = '<option value="PARTICULAR / SIN EMPRESA">👤 PARTICULAR / SIN EMPRESA (Atención Privada)</option>';
  emps.forEach(e => { const o = document.createElement('option'); o.value = e.razon; o.innerText = `🏢 ${e.razon} (${e.cuit})`; sel.appendChild(o); });
}
function calcularEdadTrabajador() {
  const fn = document.getElementById('trabNac').value; if (!fn) return;
  const hoy = new Date(), nac = new Date(fn + 'T00:00:00');
  let edad = hoy.getFullYear() - nac.getFullYear();
  if (hoy.getMonth() < nac.getMonth() || (hoy.getMonth() === nac.getMonth() && hoy.getDate() < nac.getDate())) edad--;
  document.getElementById('trabEdad').value = edad >= 0 ? `${edad} años` : 'Fecha inválida';
}

function buscarDniExistente() {
  const dni = document.getElementById('empDni').value.trim();
  const bd = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}');
  const t = bd[dni], aviso = document.getElementById('avisoInmutable'), camposBase = document.querySelectorAll('.fil-base');
  if (t) {
    document.getElementById('trabNombre').value = t.nombre || ''; document.getElementById('trabNac').value = t.nac || '';
    calcularEdadTrabajador();
    document.getElementById('trabSexo').value = t.sexo || 'Masculino'; document.getElementById('trabCivil').value = t.civil || 'Soltero/a';
    document.getElementById('trabHijos').value = t.hijos || 0; document.getElementById('trabNacPais').value = t.pais || 'Argentina';
    document.getElementById('trabEstudios').value = t.estudios || 'Secundario Completo'; document.getElementById('trabSangre').value = t.sangre || 'Desconoce';
    document.getElementById('trabWsp').value = t.wsp || ''; document.getElementById('trabEmail').value = t.email || '';
    document.getElementById('trabEmerg').value = t.emerg || ''; document.getElementById('trabCalle').value = t.calle || '';
    document.getElementById('trabBarrio').value = t.barrio || ''; document.getElementById('trabLoc').value = t.loc || 'Salta Capital, Salta';
    camposBase.forEach(el => el.disabled = (el.id !== 'trabSangre'));
    aviso.style.display = 'block';
    aviso.innerHTML = `🔒 DNI Existente: Filiatorios bloqueados. Podés actualizar <b>Grupo/Factor Rh</b>, agregar <b>Anexo/Empresa</b> o <button type="button" onclick="avisarCambioFiliatorio('${dni}')" style="background:#0284c7;color:#fff;border:none;border-radius:5px;padding:3px 7px;cursor:pointer;font-size:0.75rem;">📨 Avisar Modificación al Root</button>`;
  } else { camposBase.forEach(el => el.disabled = false); aviso.style.display = 'none'; }
}

function avisarCambioFiliatorio(dni) {
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Operador"}');
  const detalle = prompt(`Indicá qué dato filiatorio del DNI ${dni} necesita modificación o anexo:`);
  if (!detalle) return;
  const alertas = JSON.parse(localStorage.getItem('aegis_errores_chat') || '[]');
  alertas.push(`📝 [SOLICITUD FILIATORIA - DNI ${dni}] Por ${sesion.nombre}: ${detalle}`);
  localStorage.setItem('aegis_errores_chat', JSON.stringify(alertas));
  if (typeof sonarSistema === 'function') sonarSistema('ok');
  alert('✅ Aviso enviado al Canal Privado del Root (Dr. Navarrete).');
}

function detectarDomicilioGPS() {
  if (!navigator.geolocation) { alert('Dispositivo sin GPS.'); return; }
  navigator.geolocation.getCurrentPosition(async pos => {
    const lat = pos.coords.latitude.toFixed(6), lon = pos.coords.longitude.toFixed(6);
    document.getElementById('trabCoords').value = `${lat}, ${lon}`;
    try {
      const osmUrl = String.fromCharCode(104,116,116,112,115,58,47,47,110,111,109,105,110,97,116,105,109,46,111,112,101,110,115,116,114,101,101,116,109,97,112,46,111,114,103,47,114,101,118,101,114,115,101,63,102,111,114,109,97,116,61,106,115,111,110,38,108,97,116,61) + lat + '&lon=' + lon;
      const r = await fetch(osmUrl); const d = await r.json(); const a = d.address || {};
      document.getElementById('trabCalle').value = `${a.road || ''} ${a.house_number || ''}`.trim();
      document.getElementById('trabBarrio').value = a.suburb || a.neighbourhood || '';
      document.getElementById('trabLoc').value = `${a.city || a.town || 'Salta'}, ${a.state || 'Salta'}`;
    } catch { alert(`📍 Coordenadas capturadas: ${lat}, ${lon}`); }
  }, () => alert('No se autorizó el permiso de ubicación GPS.'));
}

function pedirUbicacionWsp() {
  const wsp = document.getElementById('trabWsp').value.replace(/\D/g, '');
  if (wsp.length < 10) { alert('Ingresá primero el WhatsApp del trabajador.'); return; }
  const msg = encodeURIComponent('Hola, desde Servicio de Salud Ocupacional (Aegis Salud) te pedimos que nos envíes por acá tu Ubicación Actual de WhatsApp para completar tu legajo.');
  const base = String.fromCharCode(104,116,116,112,115,58,47,47,119,97,46,109,101,47);
  window.open(`${base}${wsp}?text=${msg}`, '_blank');
}

function guardarTrabajador() {
  const dni = document.getElementById('empDni').value.trim(), nombre = document.getElementById('trabNombre').value.trim().toUpperCase(), nac = document.getElementById('trabNac').value;
  const empresa = document.getElementById('selectEmpVincular').value || 'PARTICULAR / SIN EMPRESA';
  let puesto = document.getElementById('trabPuesto').value.trim();
  if (!dni || !nombre || !nac) { alert('⚠️ Completá al menos DNI, Apellido/Nombre y Fecha de Nacimiento.'); return; }
  if (!puesto) puesto = empresa.includes('PARTICULAR') ? 'Atención Particular / Sin Empresa' : 'Operario General';

  const bd = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}'), prev = bd[dni] || { empresas: [], anexos: [] };
  const anexo = document.getElementById('trabAnexo').value.trim();
  if (anexo) prev.anexos.push(`${new Date().toLocaleDateString('es-AR')}: ${anexo}`);
  if (!prev.empresas.some(e => e.empresa === empresa && e.puesto === puesto)) prev.empresas.push({ empresa, puesto });

  const calle = document.getElementById('trabCalle').value.trim(), barrio = document.getElementById('trabBarrio').value.trim(), loc = document.getElementById('trabLoc').value.trim();
  const domicilio = `${calle}, B° ${barrio} (${loc})`;
  const wsp = document.getElementById('trabWsp').value.replace(/\D/g, ''), emerg = document.getElementById('trabEmerg').value.trim(), sangre = document.getElementById('trabSangre').value, edad = document.getElementById('trabEdad').value;

  bd[dni] = { dni, nombre, nac, edad, sexo: document.getElementById('trabSexo').value, civil: document.getElementById('trabCivil').value, hijos: document.getElementById('trabHijos').value, pais: document.getElementById('trabNacPais').value, estudios: document.getElementById('trabEstudios').value, sangre, wsp, email: document.getElementById('trabEmail').value.trim(), emerg, calle, barrio, loc, domicilio, coords: document.getElementById('trabCoords').value, puesto, empresas: prev.empresas, anexos: prev.anexos };
  localStorage.setItem('aegis_trabajadores', JSON.stringify(bd));
  if (typeof encolarParaNube === 'function') encolarParaNube('trabajadores_aegis', { dni, nombre, edad, sangre, puesto, emerg, wsp, domicilio, empresas: prev.empresas });
  if (typeof sonarSistema === 'function') sonarSistema('ok');
  alert(`✅ Legajo DNI ${dni} guardado y sincronizado (${empresa}).`);
  renderizarTrabajadores();
}

function renderizarTrabajadores() {
  const cont = document.getElementById('listaTrabajadores'); if (!cont) return;
  const bd = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}'), lista = Object.values(bd);
  cont.innerHTML = `<small><b>Trabajadores / Pacientes registrados (${lista.length}):</b></small>`;
  lista.slice(0, 15).forEach(t => {
    const v = Array.isArray(t.empresas) ? t.empresas.map(x => `${x.empresa} (${x.puesto})`).join(' | ') : (t.puesto || 'General');
    const dir = t.domicilio || `${t.calle || ''}, B° ${t.barrio || ''} (${t.loc || 'Salta'})`;
    cont.innerHTML += `<div style="padding:8px;border:1px solid #cbd5e1;border-radius:8px;margin-top:6px;font-size:0.83rem;"><b>👤 ${t.nombre}</b> — DNI ${t.dni} (${t.edad || '-'}, Grupo <b>${t.sangre || '-'}</b>)<br><small>🏢 ${v}<br>📍 ${dir}</small></div>`;
  });
}
setInterval(() => { cargarSelectEmpresasTrab(); renderizarTrabajadores(); }, 15000);
window.addEventListener('DOMContentLoaded', iniciarModuloEmpleados);
