// emergencias_art.js — Área 3: Triage (Ley 24.004), ART (Ley 24.557), Obra Social y Patogénicos Salta
function iniciarModuloEmergencias() {
  const cont = document.getElementById('area3');
  if (!cont || document.getElementById('panelEmergenciasUnico')) return;

  const box = document.createElement('div');
  box.id = 'panelEmergenciasUnico';
  box.style.cssText = 'margin-top:14px;padding-top:14px;border-top:3px solid #dc2626;';
  box.innerHTML = `
    <div style="background:#14223f;color:#fff;padding:12px 14px;border-radius:10px;border-bottom:3px solid #dc2626;margin-bottom:12px;">
      <strong style="color:#FFC72C;font-size:1rem;">🚨 GUARDIA MÉDICA, TRIAGE ENFERMERÍA, DENUNCIA ART Y PATOGÉNICOS SALTA</strong><br>
      <small>Ley 24.557 • Dto. 717/96 • Ley 24.004 / Ley Salta 6.836 • Ley Salta 6.313 • Ley 7.070 / Ord. Salta Capital 11.625 • OIT 155/161</small>
    </div>

    <div class="grid-calc">
      <div><label>DNI Trabajador (Autocompleta) *</label><input type="number" id="artDni" placeholder="Ej: 30123456" oninput="cargarTrabajadorART()"></div>
      <div><label>Paciente, Grupo Rh y Tel. Emergencia</label><input type="text" id="artNombre" readonly></div>
      <div><label>Empresa / Establecimiento *</label><select id="artEmpresa"></select></div>
      <div><label>Clasificación Médico-Legal del Evento *</label>
        <select id="artTipo" onchange="ajustarDestinoART()">
          <option value="ACCIDENTE DE TRABAJO EN PLANTA (ART — LEY 24.557)">🚨 Accidente de Trabajo en Planta (Denuncia ART)</option>
          <option value="ACCIDENTE IN ITINERE (ART — ART. 6 LEY 24.557)">🚑 Accidente In Itinere (Trayecto Domicilio-Trabajo)</option>
          <option value="SOSPECHA ENFERMEDAD PROFESIONAL (DTO. 658/96)">⚠️ Enfermedad Profesional Listada (Dto. 658/96)</option>
          <option value="CONTINGENCIA INCULPABLE (OBRA SOCIAL / ART. 208 LCT)">🏥 Contingencia Inculpable (Sin nexo laboral -> Obra Social)</option>
          <option value="ATENCIÓN PROTOCOLO ENFERMERÍA (LEY 24.004)">🩹 Atención Primaria Enfermería (Protocolo Firmado)</option>
          <option value="MANIFIESTO RESIDUOS BIOPATOGÉNICOS (SALTA CAPITAL)">☣️ Manifiesto Residuos Biopatogénicos (Ley 7.070 / Ord. 11.625)</option>
        </select>
      </div>
      <div><label>Nivel de Triage (Prioridad Clínica) *</label>
        <select id="artTriage">
          <option value="VERDE — Leve (Estable / Sin riesgo vital)">🟢 Verde — Leve (Estable / Resolución primaria)</option>
          <option value="AMARILLO — Urgencia Relativa (Requiere evaluación médica)">🟡 Amarillo — Urgencia (Derivación asistida)</option>
          <option value="ROJO — Emergencia Crítica (Código Rojo / Traslado inmediato)">🔴 Rojo — Emergencia Vital (Traslado ambulancia inmediato)</option>
        </select>
      </div>
      <div><label>Destino y Supervisión Asistencial *</label>
        <select id="artDestino">
          <option value="DERIVACIÓN A PRESTADOR ART (CON DENUNCIA DE SINIESTRO)">🏢 Derivación a Prestador ART (Con Denuncia ART)</option>
          <option value="DERIVACIÓN A OBRA SOCIAL / GUARDIA HOSPITALARIA (INCULPABLE)">🏥 Derivación a Obra Social / Hospital Público (Inculpable)</option>
          <option value="CONTINÚA BAJO SUPERVISIÓN DE SU MÉDICO TRATANTE / CABECERA">👨‍⚕️ Continúa bajo supervisión de su Médico Tratante / Particular</option>
          <option value="ALTA DE GUARDIA / REINTEGRO A PUESTO DE TRABAJO">✅ Alta de Guardia / Reintegro a Tareas Habituales</option>
        </select>
      </div>
    </div>

    <div class="grid-calc" style="margin-top:8px;">
      <div><label>Vitales Guardia (TA • FC • SatO2 • HGT) *</label><input type="text" id="artVitales" value="TA 120/80 mmHg | FC 76 lpm | SatO2 98% | HGT 95 mg/dL"></div>
      <div><label>ART Aseguradora / Obra Social / Médico Tratante</label><input type="text" id="artEntidad" placeholder="Ej: Prevención ART / IPS Salta / Dr. Tratante"></div>
      <div><label>N° Siniestro ART / N° Manifiesto Patogénicos / Precinto</label><input type="text" id="artNro" placeholder="Ej: Sin. ART #99412 o Manif. Salta #0045 (2.5 kg Bolsa Roja)"></div>
    </div>

    <div style="margin-top:8px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;font-size:0.8rem;">
      <strong>☑️ Verificación de Protocolos y Resguardo Legal (Tildar):</strong><br>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-art" checked style="width:auto;"> Actuación bajo POE firmado (Ley 24.004)</label>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-art" checked style="width:auto;"> Consentimiento informado traslado (Ley 26.529)</label>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-art" checked style="width:auto;"> Aviso inmediato a RRHH / HyS</label>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-art" style="width:auto;"> Segregación bolsa roja / descartador (Ord. Salta 11.625)</label>
    </div>
    <div id="zonaEmergenciasParte2"></div>
  `;
  cont.appendChild(box);
}
function ajustarDestinoART() {
  const tipo = document.getElementById('artTipo').value, dest = document.getElementById('artDestino');
  if (tipo.includes('ACCIDENTE') || tipo.includes('ENFERMEDAD PROFESIONAL')) dest.value = 'DERIVACIÓN A PRESTADOR ART (CON DENUNCIA DE SINIESTRO)';
  else if (tipo.includes('INCULPABLE')) dest.value = 'DERIVACIÓN A OBRA SOCIAL / GUARDIA HOSPITALARIA (INCULPABLE)';
  else dest.value = 'ALTA DE GUARDIA / REINTEGRO A PUESTO DE TRABAJO';
}

function cargarTrabajadorART() {
  const dni = document.getElementById('artDni').value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  const sel = document.getElementById('artEmpresa');
  if (t) {
    document.getElementById('artNombre').value = t.nombre + ' | Grupo ' + t.sangre + ' | Emerg: ' + (t.emerg || 'S/D');
    sel.innerHTML = ''; t.empresas.forEach(x => { const o = document.createElement('option'); o.value = x.empresa; o.innerText = x.empresa; sel.appendChild(o); });
  } else {
    document.getElementById('artNombre').value = '';
    const emps = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
    sel.innerHTML = '<option value="Planta / Sede General">Planta / Sede General</option>' + emps.map(e => '<option value="' + e.razon + '">' + e.razon + '</option>').join('');
  }
}

function iniciarEmergenciasParte2() {
  const cont = document.getElementById('zonaEmergenciasParte2'); if (!cont || cont.innerHTML.trim() !== '') return;
  cont.innerHTML = `
    <div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
      <label style="margin:0;flex:1;">Relato del Evento, Conducta Clínica y Pautas de Alarma *</label>
      <button type="button" onclick="redactarEmergenciaIA()" style="background:#7c3aed;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-size:0.78rem;font-weight:700;cursor:pointer;">🤖 Redactar Acta Clínica con IA Gratis</button>
    </div>
    <textarea id="artDetalle" rows="2" style="margin-top:4px;" placeholder="Tocá 'Redactar Acta Clínica con IA' o describí la atención..."></textarea>

    <div style="margin-top:10px;padding:10px;border:1.5px solid #0284c7;border-radius:8px;background:rgba(2,132,199,0.05);font-size:0.82rem;">
      <strong>✍️ CONSENTIMIENTO INFORMADO EN EMERGENCIA / TRASLADO O RECHAZO (LEY 26.529 ARTS. 5° Y 9°)</strong>
      <select id="artTipoConsent" style="margin-top:6px;">
        <option value="ACEPTA ATENCIÓN Y DERIVACIÓN ASISTIDA (ART / OBRA SOCIAL)">✅ ACEPTA atención primaria, derivación y traslado médico indicado</option>
        <option value="ESTADO DE NECESIDAD / URGENCIA CRÍTICA (ART. 9 LEY 26.529)">🚨 URGENCIA CRÍTICA: Paciente imposibilitado de consentir (Actuación salvadora Art. 34 inc. 3 CP)</option>
        <option value="RECHAZA TRASLADO / DERIVACIÓN BAJO SU EXCLUSIVA RESPONSABILIDAD">⚠️ RECHAZA traslado o derivación propuesta habiendo sido informado de los riesgos (Ley 26.529)</option>
      </select>
      <canvas id="padFirmaArt" width="320" height="95" style="border:2px solid #0284c7;border-radius:8px;background:#fff;width:100%;margin-top:6px;touch-action:none;"></canvas>
      <button type="button" onclick="limpiarPadArt()" style="margin-top:4px;padding:4px 10px;border:none;border-radius:6px;background:#64748b;color:#fff;font-size:0.75rem;cursor:pointer;">🧹 Borrar Firma Paciente</button>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-top:10px;">
      <button type="button" class="btn" style="margin:0;background:#15803d;" onclick="guardarEventoART(false)">🔒 Guardar en HCO (Sin Imprimir)</button>
      <button type="button" class="btn" style="margin:0;background:#dc2626;" onclick="guardarEventoART(true)">🖨️ Guardar e Imprimir Acta + Consentimiento</button>
    </div>
    <div id="zonaProtocolosPOE" style="margin-top:16px;"></div>
    <div id="historialART" style="margin-top:14px;"></div>
  `;
  activarPadArt(); renderizarHistorialART();
}

let ctxArt = null, dibArt = false;
function activarPadArt() {
  const c = document.getElementById('padFirmaArt'); if (!c) return;
  ctxArt = c.getContext('2d'); ctxArt.lineWidth = 2.2; ctxArt.lineCap = 'round'; ctxArt.strokeStyle = '#0f172a';
  const pos = e => { const r = c.getBoundingClientRect(); const cx = e.touches ? e.touches[0].clientX : e.clientX; const cy = e.touches ? e.touches[0].clientY : e.clientY; return { x: (cx - r.left) * (c.width / r.width), y: (cy - r.top) * (c.height / r.height) }; };
  c.addEventListener('pointerdown', e => { dibArt = true; const p = pos(e); ctxArt.beginPath(); ctxArt.moveTo(p.x, p.y); });
  c.addEventListener('pointermove', e => { if (!dibArt) return; const p = pos(e); ctxArt.lineTo(p.x, p.y); ctxArt.stroke(); });
  window.addEventListener('pointerup', () => { dibArt = false; });
}
function limpiarPadArt() { const c = document.getElementById('padFirmaArt'); if (c && ctxArt) ctxArt.clearRect(0, 0, c.width, c.height); }

function redactarEmergenciaIA() {
  const vit = `TA ${document.getElementById('tvPas')?.value}/${document.getElementById('tvPad')?.value} mmHg, FC ${document.getElementById('tvFc')?.value} lpm, FR ${document.getElementById('tvFr')?.value} rpm, SatO2 ${document.getElementById('tvSat')?.value}%, ${document.getElementById('tvTempHgt')?.value}, Glasgow ${document.getElementById('tvGcs')?.value}/15 (${document.getElementById('resScoreRTS')?.value})`;
  const diag = document.getElementById('diagPresuntivoCie')?.value || '';
  const forma = document.getElementById('srtForma')?.value || '';
  const quem = document.getElementById('resGarces')?.value !== 'No aplica (0% SCQ)' ? ' | Quemadura: ' + document.getElementById('resGarces')?.value : '';
  document.getElementById('artDetalle').value = `Mecanismo (SRT): ${forma}. Diagnóstico presuntivo: ${diag}${quem}. Vitales y Scores: ${vit}. Conducta: ${document.getElementById('artDestino').value} (${document.getElementById('artEntidad').value || 'Prestador habilitado'}), explicando pautas de alarma conforme Ley 26.529.`;
}


function guardarEventoART(imprimir) {
  const dni = document.getElementById('artDni').value.trim() || 'S/D', nom = document.getElementById('artNombre').value || 'Registro Operativo Planta', emp = document.getElementById('artEmpresa').value;
  const tipo = document.getElementById('artTipo').value, triage = document.getElementById('artTriage').value, dest = document.getElementById('artDestino').value, nro = document.getElementById('artNro').value.trim() || 'N/A', det = document.getElementById('artDetalle').value.trim(), consent = document.getElementById('artTipoConsent').value;
  if (!det) { alert('⚠️ Completá o generá con IA el relato clínico.'); return; }

  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Dr. Claudio M. Navarrete","esRoot":true}');
  const firmaGuardada = sesion.esRoot ? JSON.parse(localStorage.getItem('aegis_firma_root') || '{}') : JSON.parse(localStorage.getItem('aegis_firma_' + sesion.id) || '{}');
  if (!firmaGuardada.img) { alert('⚠️ ' + sesion.nombre + ' debe registrar su firma profesional en Perfil.'); return; }

  const firmaPac = document.getElementById('padFirmaArt').toDataURL('image/png'), fecha = new Date().toLocaleString('es-AR');
  const regHCO = { id: Date.now(), paciente: nom + ' — DNI ' + dni, sector: emp + ' — Guardia/ART', evolucion: '[' + tipo + '] ' + triage + ' | Destino: ' + dest + ' | Ref: ' + nro + ' | Consentimiento: ' + consent + '. ' + det, fechaCierre: fecha, gpsCoords: 'Guardia SSO Salta', huella: 'ART-' + Date.now(), firmaPacienteImg: firmaPac, profesional: sesion.nombre, firmaProfImg: firmaGuardada.img, cerrada: true };
  const hco = JSON.parse(localStorage.getItem('aegis_hco_bd') || '[]'); hco.unshift(regHCO); localStorage.setItem('aegis_hco_bd', JSON.stringify(hco));
  if (typeof encolarParaNube === 'function') encolarParaNube('hco_evoluciones', regHCO);

  const hist = JSON.parse(localStorage.getItem('aegis_art_bd') || '[]'); hist.unshift({ fecha, nom, dni, emp, tipo, triage, dest, nro, det, prof: sesion.nombre }); localStorage.setItem('aegis_art_bd', JSON.stringify(hist));
  if (typeof sonarSistema === 'function') sonarSistema('ok'); renderizarHistorialART();
  if (!imprimir) { alert('🔒 Evento registrado y firmado por ' + sesion.nombre + '.'); return; }

  const leyenda = '<div style="margin-top:10px;padding:8px;border:1px solid #94a3b8;font-size:7.8pt;text-align:justify;"><strong>BLINDAJE NORMATIVO Y JURISPRUDENCIAL (NACIÓN • SALTA • OIT):</strong> Actuación conforme <b>Ley 24.557</b> y <b>Dto. 717/96</b> (denuncia obligatoria ART en contingencias laborales), <b>Art. 208 LCT</b> y <b>Ley 23.660</b> (derivación a Obra Social/Médico Tratante en patologías inculpables sin nexo laboral), <b>Ley 24.004</b> y <b>Ley Prov. Salta 6.836</b> (actuación de enfermería bajo POE médico firmado, Arts. 84/94/208 CP), <b>Ley 26.529</b> (Consentimiento Informado / Estado de Necesidad Art. 34 inc. 3 CP), <b>Ley Prov. Salta 6.313</b> (Colegio de Médicos de Salta), <b>Ley 24.051 / Ley Salta 7.070 / Ord. Municipal Salta Capital 11.625</b> (gestión de residuos biopatogénicos) y <b>Convenios OIT 155 y 161</b>.</div>';
  const cuerpo = '<table><tr><th colspan="2">' + tipo + '</th></tr><tr><td><b>Empresa:</b> ' + emp + '</td><td><b>Fecha/Hora:</b> ' + fecha + '</td></tr><tr><td><b>Paciente:</b> ' + nom + ' (DNI ' + dni + ')</td><td><b>Triage / Ref:</b> ' + triage + ' (' + nro + ')</td></tr><tr><td colspan="2"><b>Destino Asistencial:</b> <b>' + dest + '</b></td></tr><tr><td colspan="2"><b>Consentimiento Informado (Ley 26.529):</b> <b>' + consent + '</b></td></tr><tr><td colspan="2"><b>Detalle Clínico y Conducta:</b> ' + det + '</td></tr></table>' + leyenda + '<table style="margin-top:12px;border:none;"><tr><td style="border:none;width:50%;text-align:center;"><img src="' + firmaPac + '" style="height:48px;border-bottom:1px solid #000;"><br><b>Firma Paciente / Testigo</b></td><td style="border:none;width:50%;text-align:center;"><img src="' + firmaGuardada.img + '" style="height:48px;border-bottom:1px solid #000;"><br><b>' + sesion.nombre + '</b></td></tr></table>';
  if (typeof exportarDocumentoPro === 'function') exportarDocumentoPro('Acta_Guardia_ART_' + emp, cuerpo, 'clinico', 'pdf', 'color');
}

function renderizarHistorialART() {
  const cont = document.getElementById('historialART'); if (!cont) return;
  const hist = JSON.parse(localStorage.getItem('aegis_art_bd') || '[]');
  cont.innerHTML = hist.slice(0, 8).map(x => '<div style="font-size:0.8rem;padding:7px;border:1px solid #cbd5e1;border-left:4px solid #dc2626;border-radius:6px;margin-top:6px;"><b>' + x.triage + '</b> | ' + x.fecha + ' | 👨‍⚕️ ' + x.prof + '<br><b>' + x.tipo + '</b> → <u>' + x.dest + '</u> (' + x.emp + ')<br><small>' + x.det + '</small></div>').join('');
}
window.addEventListener('DOMContentLoaded', () => { iniciarModuloEmergencias(); iniciarEmergenciasParte2(); });
