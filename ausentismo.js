// ausentismo.js — Área 2: Auditoría Certificados, Checklist Legal, Foto, IA Redactora y HCO
let fotoCertificadoBase64 = '';

function iniciarModuloAusentismo() {
  const cont = document.getElementById('area2');
  if (!cont) return;
  if (document.getElementById('panelAusentismoUnico')) return;

  const box = document.createElement('div');
  box.id = 'panelAusentismoUnico';
  box.style.cssText = 'margin-top:14px;padding-top:14px;border-top:3px solid #FFC72C;';
  box.innerHTML = `
    <div style="background:#14223f;color:#fff;padding:12px 14px;border-radius:10px;border-bottom:3px solid #FFC72C;margin-bottom:12px;">
      <strong style="color:#FFC72C;font-size:1rem;">⚖️ AUDITORÍA DE AUSENTISMO, CERTIFICADOS EXTERNOS Y JUNTA MÉDICA</strong><br>
      <small>Arts. 208–212 LCT • Ley 17.132 / Ley 6.313 Salta (Requisitos Certificado) • Res. SRT 37/10 • Secreto Médico Art. 156 CP</small>
    </div>

    <div class="grid-calc">
      <div><label>DNI Trabajador (Autocompleta) *</label><input type="number" id="ausDni" placeholder="Ej: 30123456" oninput="cargarTrabajadorAusentismo()"></div>
      <div><label>Apellido, Nombre y Domicilio Salta</label><input type="text" id="ausNombre" readonly></div>
      <div><label>Empresa Empleadora *</label><select id="ausEmpresa"></select></div>
      <div><label>Encuadre Legal *</label>
        <select id="ausEncuadre" onchange="verificarComputoAusentismo()">
          <option value="INCULPABLE_SIN_CARGA">Enfermedad/Accidente Inculpable (Art. 208 LCT — Sin carga)</option>
          <option value="INCULPABLE_CON_CARGA">Enfermedad/Accidente Inculpable (Art. 208 LCT — CON carga)</option>
          <option value="RECAIDA_MISMA_PATOLOGIA">Recaída Misma Patología (&lt; 2 años — Art. 208 LCT)</option>
          <option value="ART_SINIESTRO">Accidente Trabajo / Enf. Prof. (Ley 24.557 — ART)</option>
          <option value="MATERNIDAD_ESPECIAL">Maternidad (Art. 177 LCT) / Licencia Especial (Art. 158)</option>
          <option value="INJUSTIFICADA">Ausencia Injustificada / Certificado Inválido (Art. 209 LCT)</option>
        </select>
      </div>
      <div><label>Cómputo en Índice de Ausentismo *</label>
        <select id="ausComputa">
          <option value="SI">✅ SÍ SUMA al Índice de Ausentismo</option>
          <option value="NO">🚫 NEGATIVO / NO SUMA (ART / Maternidad / Especial)</option>
        </select>
      </div>
      <div><label>Modalidad Control (Arts. 209–210 LCT)</label>
        <select id="ausModalidadCtrl">
          <option value="CONSULTORIO">🏥 Consultorio (Deambula)</option>
          <option value="DOMICILIARIO">🏠 Visita Domiciliaria (Reposo cama)</option>
          <option value="DOCUMENTAL">📄 Auditoría Documental</option>
        </select>
      </div>
      <div><label>Fecha Inicio Licencia *</label><input type="date" id="ausInicio" onchange="calcularAltaAusentismo()"></div>
      <div><label>Días Reposo Indicados *</label><input type="number" id="ausDias" value="3" min="1" oninput="calcularAltaAusentismo()"></div>
      <div><label>Fecha Estimada Retorno</label><input type="text" id="ausRetorno" readonly></div>
    </div>

    <div style="margin-top:10px;padding:10px;border:1px solid #0284c7;border-radius:8px;background:rgba(2,132,199,0.04);font-size:0.83rem;">
      <strong>🔒 DATOS CLÍNICOS DEL CERTIFICADO (SE GUARDAN SOLO EN HISTORIA CLÍNICA — NO SALEN A RRHH)</strong>
      <div class="grid-calc" style="margin-top:6px;">
        <div><label>Diagnóstico Clínico + Código CIE-10/11 *</label><input type="text" id="ausDiagClinico" placeholder="Ej: Lumbalgia aguda mecánica (CIE-10: M54.5)"></div>
        <div><label>Tratamiento e Indicaciones Médicas *</label><input type="text" id="ausTratamiento" placeholder="Ej: Diclofenac 75mg c/12hs + Reposo relativo 72hs"></div>
        <div><label>Médico Emisor, Matrícula e Institución *</label><input type="text" id="ausMedicoExt" placeholder="Ej: Dr. Gómez (MP 5120) - Clínica Salta"></div>
      </div>

      <div style="margin-top:8px;">
        <strong>⚖️ Auditoría Legal del Certificado Externo (Ley 17.132 / Ley 6.313 Salta):</strong><br>
        <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-cert" checked style="width:auto;"> Identificación paciente</label>
        <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-cert" checked style="width:auto;"> Diagnóstico expreso</label>
        <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-cert" checked style="width:auto;"> Tratamiento y días reposo</label>
        <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-cert" checked style="width:auto;"> Fecha, firma y sello matrícula</label>
      </div>

      <div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        <input type="file" id="fotoCertInput" accept="image/*" capture="environment" style="display:none" onchange="procesarFotoCertificado(event)">
        <button type="button" onclick="document.getElementById('fotoCertInput').click()" style="background:#0369a1;color:#fff;border:none;padding:7px 12px;border-radius:6px;font-size:0.8rem;font-weight:700;cursor:pointer;">📷 Adjuntar Foto Certificado Externo</button>
        <span id="estadoFotoCert" style="font-size:0.78rem;color:#475569;">Sin imagen adjunta</span>
      </div>
    </div>
    <div id="zonaAusentismoParte2"></div>
  `;
  cont.appendChild(box);
  document.getElementById('ausInicio').value = new Date().toISOString().split('T')[0];
  calcularAltaAusentismo();
}
function procesarFotoCertificado(e) {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = ev => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = 450; c.height = Math.round(450 * (img.height / img.width)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); fotoCertificadoBase64 = c.toDataURL('image/jpeg', 0.75); document.getElementById('estadoFotoCert').innerHTML = '<b style="color:#16a34a;">✅ Certificado capturado en HCO</b>'; }; img.src = ev.target.result; };
  r.readAsDataURL(f);
}

function verificarComputoAusentismo() {
  const enc = document.getElementById('ausEncuadre').value;
  document.getElementById('ausComputa').value = (enc === 'ART_SINIESTRO' || enc === 'MATERNIDAD_ESPECIAL') ? 'NO' : 'SI';
}

function cargarTrabajadorAusentismo() {
  const dni = document.getElementById('ausDni').value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  const sel = document.getElementById('ausEmpresa');
  if (t) {
    document.getElementById('ausNombre').value = t.nombre + " | Dom: " + (t.calle || 'S/D') + ", B° " + (t.barrio || '-') + " (" + (t.loc || 'Salta') + ")";
    sel.innerHTML = ''; t.empresas.forEach(x => { const o = document.createElement('option'); o.value = x.empresa; o.innerText = x.empresa; sel.appendChild(o); });
  } else { document.getElementById('ausNombre').value = ''; sel.innerHTML = '<option value="">-- Ingresá DNI válido --</option>'; }
}

function calcularAltaAusentismo() {
  const ini = document.getElementById('ausInicio').value, dias = parseInt(document.getElementById('ausDias').value) || 1;
  if (!ini) return;
  const f = new Date(ini + 'T00:00:00'); f.setDate(f.getDate() + dias);
  document.getElementById('ausRetorno').value = f.toLocaleDateString('es-AR', { weekday: 'short', day: '2-digit', month: '2-digit', year: 'numeric' });
}

function iniciarAusentismoParte2() {
  const cont = document.getElementById('zonaAusentismoParte2'); if (!cont || cont.innerHTML.trim() !== '') return;
  cont.innerHTML = `
    <div class="grid-calc" style="margin-top:10px;">
      <div><label>Dictamen Control Médico (Art. 210 LCT) *</label>
        <select id="ausDictamen">
          <option value="HOMOLOGADO — JUSTIFICA REPOSO INDICADO">🟢 Homologar Licencia (Justificada)</option>
          <option value="DISCREPANCIA CLÍNICA — CITAR A JUNTA MÉDICA">🟠 Discrepancia Clínica — Citar a Junta Médica</option>
          <option value="ALTA MÉDICA — RETORNO TAREAS HABITUALES">🔵 Alta Médica — Retorno Tareas Habituales</option>
          <option value="RETORNO CON TAREAS LIVIANAS / ACORDES (ART. 212 LCT)">🟡 Retorno con Tareas Livianas / Acordes</option>
          <option value="AUSENCIA EN DOMICILIO / SIN ACREDITACIÓN VÁLIDA">🔴 Ausencia en Domicilio / Certificado Inválido (Art. 209 LCT)</option>
        </select>
      </div>
      <div><label>Plazo Tareas Livianas / Fecha Junta Médica</label><input type="text" id="ausPlazoExtra" placeholder="Ej: 15 días corridos / Junta: 22/12 10:00 hs"></div>
      <div><label>Plantilla de Impresión</label><select id="ausPlantilla"></select></div>
    </div>

    <div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
      <label style="margin:0;flex:1;">Informe / Restricciones para RRHH y Empleado (Art. 156 CP — Sin diagnóstico) *</label>
      <button type="button" onclick="redactarInformeAusentismoIA()" style="background:#7c3aed;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-size:0.78rem;font-weight:700;cursor:pointer;">🤖 Redactar Informe con IA Gratis</button>
    </div>
    <textarea id="ausObsRRHH" rows="2" style="margin-top:4px;" placeholder="Tocá el botón 'Redactar Informe con IA' o escribí las indicaciones laborales..."></textarea>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-top:12px;">
      <button type="button" class="btn" style="margin:0;background:#15803d;" onclick="guardarYEmitirAusentismo('guardar')">🔒 Guardar en HCO (Sin Imprimir)</button>
      <button type="button" class="btn" style="margin:0;background:#14223f;color:#FFC72C;" onclick="guardarYEmitirAusentismo('constancia')">🖨️ Imprimir Constancia Empresa</button>
      <button type="button" class="btn" style="margin:0;background:#d97706;" onclick="guardarYEmitirAusentismo('junta')">⚖️ Imprimir Citación Junta</button>
      <button type="button" class="btn" style="margin:0;background:#16a34a;" onclick="notificarAusentismoWsp()">📲 Enviar al Empleado WhatsApp</button>
    </div>
    <div id="historialAusentismo" style="margin-top:14px;"></div>
  `;
  const selP = document.getElementById('ausPlantilla');
  if (typeof PLANTILLAS_DOC !== 'undefined') PLANTILLAS_DOC.forEach(p => { const o = document.createElement('option'); o.value = p.id; o.innerText = p.nom; selP.appendChild(o); });
  renderizarHistorialAusentismo();
}

function redactarInformeAusentismoIA() {
  const dict = document.getElementById('ausDictamen').value, dias = document.getElementById('ausDias').value, ret = document.getElementById('ausRetorno').value, extra = document.getElementById('ausPlazoExtra').value.trim(), mod = document.getElementById('ausModalidadCtrl').value;
  const gpsTxt = (typeof gpsVisitaActual !== 'undefined' && gpsVisitaActual.lat) ? " constatado mediante visita médica domiciliaria georreferenciada (GPS " + gpsVisitaActual.lat + ", " + gpsVisitaActual.lon + ")" : " evaluado en " + mod.toLowerCase();
  let txt = "Se deja constancia que el trabajador fue" + gpsTxt + " conforme Arts. 209 y 210 de la Ley de Contrato de Trabajo. Dictamen: " + dict + ". ";
  if (dict.includes('HOMOLOGADO')) txt += "Se justifican " + dias + " días de reposo laboral, estimándose reintegro a sus tareas habituales el día " + ret + ". ";
  else if (dict.includes('LIVIANAS')) txt += "Se indica retorno laboral con adecuación de tareas (Art. 212 LCT: evitar esfuerzos físicos intensos y carga de pesos) por el plazo de " + (extra || '15 días') + ". ";
  else if (dict.includes('JUNTA')) txt += "Atento a discrepancia médico-laboral, se cita al trabajador a Junta Médica Obligatoria (" + (extra || 'fecha a confirmar') + ") con estudios originales. ";
  else if (dict.includes('AUSENCIA')) txt += "Al momento de la auditoría domiciliaria georreferenciada no se constató reposo ni acreditación médica válida conforme Art. 209 LCT. ";
  txt += "(Diagnóstico y tratamiento resguardados en Historia Clínica Ocupacional bajo Art. 156 CP y Ley 26.529).";
  document.getElementById('ausObsRRHH').value = txt;
}

function guardarYEmitirAusentismo(tipoDoc) {
  const dni = document.getElementById('ausDni').value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  if (!t) { alert('⚠️ Ingresá un DNI registrado en el Padrón.'); return; }
  const emp = document.getElementById('ausEmpresa').value, enc = document.getElementById('ausEncuadre').value, computa = document.getElementById('ausComputa').value, modCtrl = document.getElementById('ausModalidadCtrl').value;
  const inicio = document.getElementById('ausInicio').value, dias = document.getElementById('ausDias').value, retorno = document.getElementById('ausRetorno').value, dict = document.getElementById('ausDictamen').value;
  const diag = document.getElementById('ausDiagClinico').value.trim() || 'S/D', trat = document.getElementById('ausTratamiento').value.trim() || 'S/D', medExt = document.getElementById('ausMedicoExt').value.trim() || 'No consignado', obs = document.getElementById('ausObsRRHH').value.trim() || 'Sin observaciones.';
  const g = (typeof gpsVisitaActual !== 'undefined') ? gpsVisitaActual : { lat: null, kmTotal: 0, costoTotal: 0 };
  const gpsInfo = g.lat ? "GPS: " + g.lat + "," + g.lon + " (" + g.kmTotal + " km | $" + g.costoTotal + ")" : "Consultorio SSO Salta";

  const hco = JSON.parse(localStorage.getItem('aegis_hco_bd') || '[]');
  const regHCO = { id: Date.now(), paciente: t.nombre + " — DNI " + dni, sector: emp + " — Ausentismo (" + enc + ")", evolucion: "[AUSENTISMO " + modCtrl + "] Inicio: " + inicio + " (" + dias + "d, Retorno: " + retorno + "). Computa índice: " + computa + ". DIAGNÓSTICO HCO: " + diag + " | TRATAMIENTO: " + trat + " | Emisor: " + medExt + ". Dictamen: " + dict + ". " + gpsInfo + ". Informe RRHH: " + obs, fechaCierre: new Date().toLocaleString('es-AR'), gpsCoords: gpsInfo, huella: 'AUS-' + Date.now(), firmaPacienteImg: fotoCertificadoBase64 || (typeof fotoDomicilioBase64 !== 'undefined' ? fotoDomicilioBase64 : ''), profesional: 'Dr. Claudio M. Navarrete', firmaProfImg: (JSON.parse(localStorage.getItem('aegis_firma_root') || '{}')).img || '', cerrada: true };
  hco.unshift(regHCO); localStorage.setItem('aegis_hco_bd', JSON.stringify(hco));
  if (typeof encolarParaNube === 'function') encolarParaNube('hco_evoluciones', regHCO);

  const hist = JSON.parse(localStorage.getItem('aegis_ausentismo_bd') || '[]');
  hist.unshift({ dni, nombre: t.nombre, emp, inicio, dias, retorno, dict, computa, km: g.kmTotal, costo: g.costoTotal });
  localStorage.setItem('aegis_ausentismo_bd', JSON.stringify(hist));
  renderizarHistorialAusentismo();
  if (typeof sonarSistema === 'function') sonarSistema('ok');
  if (tipoDoc === 'guardar') { alert("🔒 Auditoría guardada en Historia Clínica.\n" + gpsInfo); return; }

  const leyenda = '<div style="margin-top:10px;padding:8px;border:1px solid #94a3b8;font-size:8pt;text-align:justify;"><strong>MARCO LEGAL:</strong> Arts. 208–212 LCT, Res. SRT 905/15 y Res. SRT 37/10 Art. 5°. ' + (computa === 'NO' ? '<b>EXCLUSIÓN ESTADÍSTICA:</b> No suma al índice de ausentismo inculpable.' : '<b>CÓMPUTO:</b> Suma al índice mensual.') + ' Diagnóstico y tratamiento resguardados exclusivamente en HCO (Art. 156 CP y Ley 26.529). ' + (g.kmTotal > 0 ? '<b>Traslado Domiciliario:</b> ' + g.kmTotal + ' km ($' + g.costoTotal.toLocaleString('es-AR') + ' ARS).' : '') + '</div>';
  const cuerpo = '<table><tr><th colspan="2">' + (tipoDoc === 'junta' ? 'ACTA DE CITACIÓN FEHACIENTE A JUNTA MÉDICA (ART. 210 LCT)' : 'CONSTANCIA DE CONTROL DE AUSENTISMO (ARTS. 208–212 LCT)') + '</th></tr><tr><td><b>Empresa:</b> ' + emp + '</td><td><b>Trabajador:</b> ' + t.nombre + ' (DNI ' + dni + ')</td></tr><tr><td><b>Período:</b> ' + inicio + ' (' + dias + ' días)</td><td><b>Retorno Estimado:</b> <b>' + retorno + '</b></td></tr><tr><td colspan="2"><b>Dictamen Médico Patronal:</b> <b>' + dict + '</b></td></tr><tr><td colspan="2"><b>Informe Laboral (Sin Diagnóstico — Art. 156 CP):</b> ' + obs + '</td></tr></table>' + leyenda;
  if (typeof exportarDocumentoPro === 'function') exportarDocumentoPro("Ausentismo_" + t.nombre, cuerpo, document.getElementById('ausPlantilla').value, 'pdf', 'color');
}

function notificarAusentismoWsp() {
  const dni = document.getElementById('ausDni').value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  if (!t || !t.wsp) { alert('⚠️ El trabajador no tiene WhatsApp cargado en el Padrón.'); return; }
  let tel = String(t.wsp).replace(/\D/g, '');
  if (tel.length === 10) tel = '549' + tel;
  const msg = encodeURIComponent("Hola " + t.nombre + ", comunicación del Servicio de Medicina del Trabajo (Aegis Salud - " + document.getElementById('ausEmpresa').value + "):\nDictamen: " + document.getElementById('ausDictamen').value + ".\nFecha estimada de retorno: " + document.getElementById('ausRetorno').value + ".\nIndicaciones: " + document.getElementById('ausObsRRHH').value);
  const proto = String.fromCharCode(104,116,116,112,115,58,47,47);
  const dom = String.fromCharCode(119,97,46,109,101,47);
  window.open(proto + dom + tel + "?text=" + msg, '_blank');
}


function renderizarHistorialAusentismo() {
  const cont = document.getElementById('historialAusentismo'); if (!cont) return;
  const hist = JSON.parse(localStorage.getItem('aegis_ausentismo_bd') || '[]');
  cont.innerHTML = hist.slice(0, 10).map(a => '<div style="font-size:0.8rem;padding:7px;border:1px solid #cbd5e1;border-left:4px solid ' + (a.computa === 'NO' ? '#64748b' : '#14223f') + ';border-radius:6px;margin-top:6px;">📅 ' + a.inicio + ' (' + a.dias + 'd → Retorno: <b>' + a.retorno + '</b>) | <b>' + (a.computa === 'NO' ? '🚫 NO SUMA' : '✅ SUMA') + '</b>' + (a.km > 0 ? ' | 🚗 ' + a.km + ' km ($' + a.costo + ')' : '') + '<br>👤 <b>' + a.nombre + '</b> (' + a.emp + ') — ' + a.dict + '</div>').join('');
}
window.addEventListener('DOMContentLoaded', () => { iniciarModuloAusentismo(); iniciarAusentismoParte2(); });
function iniciarAusentismoParte2() {
  const cont = document.getElementById('zonaAusentismoParte2'); if (!cont || cont.innerHTML.trim() !== '') return;
  cont.innerHTML = `
    <div class="grid-calc" style="margin-top:10px;">
      <div><label>Dictamen Control Médico (Art. 210 LCT) *</label>
        <select id="ausDictamen">
          <option value="HOMOLOGADO — JUSTIFICA REPOSO INDICADO">🟢 Homologar Licencia (Justificada)</option>
          <option value="DISCREPANCIA CLÍNICA — CITAR A JUNTA MÉDICA">🟠 Discrepancia Clínica — Citar a Junta Médica</option>
          <option value="ALTA MÉDICA — RETORNO TAREAS HABITUALES">🔵 Alta Médica — Retorno Tareas Habituales</option>
          <option value="RETORNO CON TAREAS LIVIANAS / ACORDES (ART. 212 LCT)">🟡 Retorno con Tareas Livianas / Acordes</option>
          <option value="AUSENCIA EN DOMICILIO / SIN ACREDITACIÓN VÁLIDA">🔴 Ausencia en Domicilio / Certificado Inválido (Art. 209 LCT)</option>
        </select>
      </div>
      <div><label>Plazo Tareas Livianas / Fecha Junta Médica</label><input type="text" id="ausPlazoExtra" placeholder="Ej: 15 días corridos / Junta: 22/12 10:00 hs"></div>
      <div><label>Plantilla de Impresión</label><select id="ausPlantilla"></select></div>
    </div>

    <div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
      <label style="margin:0;flex:1;">Informe / Restricciones para RRHH y Empleado (Art. 156 CP — Sin diagnóstico) *</label>
      <button type="button" onclick="redactarInformeAusentismoIA()" style="background:#7c3aed;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-size:0.78rem;font-weight:700;cursor:pointer;">🤖 Redactar Informe con IA Gratis</button>
    </div>
    <textarea id="ausObsRRHH" rows="2" style="margin-top:4px;" placeholder="Tocá el botón 'Redactar Informe con IA' o escribí las indicaciones laborales..."></textarea>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-top:12px;">
      <button type="button" class="btn" style="margin:0;background:#15803d;" onclick="guardarYEmitirAusentismo('guardar')">🔒 Guardar en HCO (Sin Imprimir)</button>
      <button type="button" class="btn" style="margin:0;background:#14223f;color:#FFC72C;" onclick="guardarYEmitirAusentismo('constancia')">🖨️ Imprimir Constancia Empresa</button>
      <button type="button" class="btn" style="margin:0;background:#d97706;" onclick="guardarYEmitirAusentismo('junta')">⚖️ Imprimir Citación Junta</button>
      <button type="button" class="btn" style="margin:0;background:#16a34a;" onclick="notificarAusentismoWsp()">📲 Enviar al Empleado WhatsApp</button>
    </div>
    <div id="historialAusentismo" style="margin-top:14px;"></div>
  `;
  const selP = document.getElementById('ausPlantilla');
  if (typeof PLANTILLAS_DOC !== 'undefined') PLANTILLAS_DOC.forEach(p => { const o = document.createElement('option'); o.value = p.id; o.innerText = p.nom; selP.appendChild(o); });
  renderizarHistorialAusentismo();
}

function redactarInformeAusentismoIA() {
  const dict = document.getElementById('ausDictamen').value, dias = document.getElementById('ausDias').value, ret = document.getElementById('ausRetorno').value, extra = document.getElementById('ausPlazoExtra').value.trim(), mod = document.getElementById('ausModalidadCtrl').value;
  const gpsTxt = (typeof gpsVisitaActual !== 'undefined' && gpsVisitaActual.lat) ? ` constatado mediante visita médica domiciliaria georreferenciada (GPS ${gpsVisitaActual.lat}, ${gpsVisitaActual.lon})` : ` evaluado en ${mod.toLowerCase()}`;
  let txt = `Se deja constancia que el trabajador fue${gpsTxt} conforme Arts. 209 y 210 de la Ley de Contrato de Trabajo. Dictamen: ${dict}. `;
  if (dict.includes('HOMOLOGADO')) txt += `Se justifican ${dias} días de reposo laboral, estimándose reintegro a sus tareas habituales el día ${ret}. `;
  else if (dict.includes('LIVIANAS')) txt += `Se indica retorno laboral con adecuación de tareas (Art. 212 LCT: evitar esfuerzos físicos intensos y carga de pesos) por el plazo de ${extra || '15 días'}. `;
  else if (dict.includes('JUNTA')) txt += `Atento a discrepancia médico-laboral, se cita al trabajador a Junta Médica Obligatoria (${extra || 'fecha a confirmar'}) con estudios originales. `;
  else if (dict.includes('AUSENCIA')) txt += `Al momento de la auditoría domiciliaria georreferenciada no se constató reposo ni acreditación médica válida conforme Art. 209 LCT. `;
  txt += `(Diagnóstico y tratamiento resguardados en Historia Clínica Ocupacional bajo Art. 156 CP y Ley 26.529).`;
  document.getElementById('ausObsRRHH').value = txt;
}

function guardarYEmitirAusentismo(tipoDoc) {
  const dni = document.getElementById('ausDni').value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  if (!t) { alert('⚠️ Ingresá un DNI registrado en el Padrón.'); return; }

  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Dr. Claudio M. Navarrete","esRoot":true}');
  const firmaGuardada = sesion.esRoot ? JSON.parse(localStorage.getItem('aegis_firma_root') || '{}') : JSON.parse(localStorage.getItem('aegis_firma_' + sesion.id) || '{}');
  if (!firmaGuardada.img) { alert('⚠️ ' + sesion.nombre + ' debe registrar primero su firma profesional en Perfil.'); return; }

  const emp = document.getElementById('ausEmpresa').value, enc = document.getElementById('ausEncuadre').value, computa = document.getElementById('ausComputa').value, modCtrl = document.getElementById('ausModalidadCtrl').value;
  const inicio = document.getElementById('ausInicio').value, dias = document.getElementById('ausDias').value, retorno = document.getElementById('ausRetorno').value, dict = document.getElementById('ausDictamen').value;
  const diag = document.getElementById('ausDiagClinico').value.trim() || 'S/D', trat = document.getElementById('ausTratamiento').value.trim() || 'S/D', medExt = document.getElementById('ausMedicoExt').value.trim() || 'No consignado', obs = document.getElementById('ausObsRRHH').value.trim() || 'Sin observaciones.';
  const g = (typeof gpsVisitaActual !== 'undefined') ? gpsVisitaActual : { lat: null, kmTotal: 0, costoTotal: 0 };
  const gpsInfo = g.lat ? `GPS: ${g.lat},${g.lon} (${g.kmTotal} km | $${g.costoTotal})` : 'Consultorio SSO Salta';

  const hco = JSON.parse(localStorage.getItem('aegis_hco_bd') || '[]');
  const regHCO = { id: Date.now(), paciente: `${t.nombre} — DNI ${dni}`, sector: `${emp} — Ausentismo (${enc})`, evolucion: `[AUSENTISMO ${modCtrl}] Inicio: ${inicio} (${dias}d, Retorno: ${retorno}). Computa índice: ${computa}. DIAGNÓSTICO HCO: ${diag} | TRATAMIENTO: ${trat} | Emisor: ${medExt}. Dictamen: ${dict}. ${gpsInfo}. Informe RRHH: ${obs}`, fechaCierre: new Date().toLocaleString('es-AR'), gpsCoords: gpsInfo, huella: 'AUS-' + Date.now(), firmaPacienteImg: fotoCertificadoBase64 || (typeof fotoDomicilioBase64 !== 'undefined' ? fotoDomicilioBase64 : ''), profesional: sesion.nombre, firmaProfImg: firmaGuardada.img, cerrada: true };
  hco.unshift(regHCO); localStorage.setItem('aegis_hco_bd', JSON.stringify(hco));
  if (typeof encolarParaNube === 'function') encolarParaNube('hco_evoluciones', regHCO);

  const hist = JSON.parse(localStorage.getItem('aegis_ausentismo_bd') || '[]');
  hist.unshift({ dni, nombre: t.nombre, emp, inicio, dias, retorno, dict, computa, km: g.kmTotal, costo: g.costoTotal });
  localStorage.setItem('aegis_ausentismo_bd', JSON.stringify(hist));
  renderizarHistorialAusentismo();
  if (typeof sonarSistema === 'function') sonarSistema('ok');
  if (tipoDoc === 'guardar') { alert(`🔒 Auditoría guardada por ${sesion.nombre}.\n${gpsInfo}`); return; }

  const leyenda = `<div style="margin-top:10px;padding:8px;border:1px solid #94a3b8;font-size:8pt;text-align:justify;"><strong>MARCO LEGAL:</strong> Arts. 208–212 LCT, Res. SRT 905/15 y Res. SRT 37/10 Art. 5°. ${computa === 'NO' ? '<b>EXCLUSIÓN ESTADÍSTICA:</b> No suma al índice.' : '<b>CÓMPUTO:</b> Suma al índice.'} Diagnóstico resguardado en HCO (Art. 156 CP). ${g.kmTotal > 0 ? `<b>Traslado:</b> ${g.kmTotal} km ($${g.costoTotal.toLocaleString('es-AR')}).` : ''}</div>`;
  const cuerpo = `<table><tr><th colspan="2">${tipoDoc === 'junta' ? 'ACTA DE CITACIÓN A JUNTA MÉDICA (ART. 210 LCT)' : 'CONSTANCIA CONTROL DE AUSENTISMO (ARTS. 208–212 LCT)'}</th></tr><tr><td><b>Empresa:</b> ${emp}</td><td><b>Trabajador:</b> ${t.nombre} (DNI ${dni})</td></tr><tr><td><b>Período:</b> ${inicio} (${dias} días)</td><td><b>Retorno Estimado:</b> <b>${retorno}</b></td></tr><tr><td colspan="2"><b>Dictamen Médico Patronal:</b> <b>${dict}</b></td></tr><tr><td colspan="2"><b>Informe Laboral (Sin Diagnóstico — Art. 156 CP):</b> ${obs}</td></tr></table>${leyenda}`;
  if (typeof exportarDocumentoPro === 'function') exportarDocumentoPro(`Ausentismo_${t.nombre}`, cuerpo, document.getElementById('ausPlantilla').value, 'pdf', 'color');
}

function notificarAusentismoWsp() {
  const dni = document.getElementById('ausDni').value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  if (!t || !t.wsp) { alert('⚠️ El trabajador no tiene WhatsApp cargado en el Padrón.'); return; }
  let tel = String(t.wsp).replace(/\D/g, '');
  if (tel.length === 10) tel = '549' + tel;
  const msg = encodeURIComponent("Hola " + t.nombre + ", comunicación del Servicio de Medicina del Trabajo (Aegis Salud - " + document.getElementById('ausEmpresa').value + "):\nDictamen: " + document.getElementById('ausDictamen').value + ".\nFecha estimada de retorno: " + document.getElementById('ausRetorno').value + ".\nIndicaciones: " + document.getElementById('ausObsRRHH').value);
  const base = String.fromCharCode(104,116,116,112,115,58,47,47,119,97,46,109,101,47);
  window.open(base + tel + "?text=" + msg, '_blank');
}

function renderizarHistorialAusentismo() {
  const cont = document.getElementById('historialAusentismo'); if (!cont) return;
  const hist = JSON.parse(localStorage.getItem('aegis_ausentismo_bd') || '[]');
  cont.innerHTML = hist.slice(0, 10).map(a => `<div style="font-size:0.8rem;padding:7px;border:1px solid #cbd5e1;border-left:4px solid ${a.computa === 'NO' ? '#64748b' : '#14223f'};border-radius:6px;margin-top:6px;">📅 ${a.inicio} (${a.dias}d → Retorno: <b>${a.retorno}</b>) | <b>${a.computa === 'NO' ? '🚫 NO SUMA' : '✅ SUMA'}</b> ${a.km > 0 ? `| 🚗 ${a.km} km ($${a.costo})` : ''}<br>👤 <b>${a.nombre}</b> (${a.emp}) — ${a.dict}</div>`).join('');
}
window.addEventListener('DOMContentLoaded', () => { iniciarModuloAusentismo(); iniciarAusentismoParte2(); });

