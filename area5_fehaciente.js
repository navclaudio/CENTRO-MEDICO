// area5_fehaciente.js — Área 5 (Punto 19 Res. SRT 905/15): Relevamiento HyS + Notificación Fehaciente + Marco Legal
function iniciarArea5() {
  const cont = document.getElementById('area5');
  if (!cont || document.getElementById('panelArea5Unico')) return;

  const box = document.createElement('div');
  box.id = 'panelArea5Unico';
  box.style.cssText = 'margin-top:12px;padding-top:12px;border-top:3px solid #FFC72C;';
  box.innerHTML = `
    <div style="background:#14223f;color:#fff;padding:12px 14px;border-radius:10px;border-bottom:3px solid #FFC72C;margin-bottom:12px;">
      <strong style="color:#FFC72C;font-size:1rem;">⚖️ ÁREA 5: RELEVAMIENTO HYS Y NOTIFICACIÓN FEHACIENTE A GERENCIA (RES. SRT 905/15)</strong><br>
      <small>Anexo I Punto 19 Res. SRT 905/15 • Ley 19.587 • Dto. 351/79 • Res. SRT 886/15 • Ord. Salta 11.625 • Arts. 59 y 274 Ley 19.550 (Deslinde Médico)</small>
    </div>

    <div style="margin-bottom:10px;padding:10px 12px;border:1.5px solid #0284c7;border-radius:8px;background:#eff6ff;font-size:0.8rem;color:#1e3a8a;text-align:justify;line-height:1.42;">
      <strong>📜 JUSTIFICACIÓN LEGAL DEL LLENADO Y BLINDAJE MÉDICO-PERICIAL (NACIÓN • SALTA • PENAL • OIT):</strong><br>
      <b>1. Deber de Advertencia y Deslinde Societario:</b> Conforme al <b>Anexo I, Punto 19 de la Res. SRT N° 905/15</b>, <b>Ley N° 19.587</b>, <b>Dto. N° 351/79</b> y <b>Dto. N° 1338/96</b>, el Servicio de Medicina del Trabajo tiene la obligación legal de realizar visitas conjuntas con Higiene y Seguridad y notificar fehacientemente al empleador los riesgos detectados. La ejecución material y presupuestaria compete exclusivamente al Directorio/Gerencia (<b>Arts. 59 y 274 Ley 19.550</b>), eximiendo de responsabilidad solidaria al profesional médico.<br>
      <b>2. Responsabilidad Civil, Penal y Ambiental:</b> La omisión patronal tras la notificación fehaciente configura culpa grave o dolo eventual ante contingencias laborales (<b>Art. 1724 CCyCN</b>; <b>Arts. 84 y 94 Código Penal</b>; <b>Ley 24.557</b>). En Salta Capital rigen además la <b>Ley Prov. 6.313</b> (Colegio de Médicos), <b>Ley Prov. 7.070</b> y <b>Ord. Municipal 11.625</b> (Residuos Biopatogénicos), junto a los <b>Convenios OIT N° 155 y 161</b>.
    </div>

    <div class="grid-calc">
      <div><label>Empresa Empleadora Notificada *</label><select id="a5Empresa"></select></div>
      <div><label>Sector Relevado (Visita Conjunta HyS) *</label><input type="text" id="a5Sector" placeholder="Ej: Planta Producción / Taller / Frente Mina"></div>
      <div><label>Gerente / Apoderado / Responsable HyS Receptor *</label><input type="text" id="a5Destinatario" placeholder="Ej: Ing. Carlos Pérez (Gerente / Lic. HyS)"></div>
      <div><label>Tipo de Actuación / Notificación Fehaciente *</label>
        <select id="a5Motivo" onchange="redactarArea5IA()">
          <option value="ACTA RELEVAMIENTO CONJUNTO MEDICINA + HYG Y SEGURIDAD (RES. SRT 905/15)">🏭 Acta de Relevamiento Conjunto Medicina + HyS (Puestos y Riesgos)</option>
          <option value="NOTIFICACIÓN FEHACIENTE EXPOSICIÓN AGENTES DE RIESGO SIN EXÁMENES PERIÓDICOS (RES. 37/10)">⚠️ Intimación: Exposición a Riesgos sin Exámenes Periódicos (Res. 37/10)</option>
          <option value="NOTIFICACIÓN FEHACIENTE INCUMPLIMIENTO DE EPP / CONDICIONES INSEGURAS (DTO. 351/79)">🦺 Intimación: Falta de EPP / Condiciones Inseguras en Puesto</option>
          <option value="NOTIFICACIÓN FEHACIENTE RIESGO ERGONÓMICO Y CARGA MANUAL (RES. SRT 886/15)">🦴 Intimación: Riesgo Ergonómico / Planilla NAM (Res. SRT 886/15)</option>
          <option value="NOTIFICACIÓN FEHACIENTE NEGATIVA REUBICACIÓN TAREAS LIVIANAS (ART. 212 LCT)">⚖️ Deslinde: Incumplimiento Reubicación Tareas Acordes (Art. 212 LCT)</option>
          <option value="NOTIFICACIÓN FEHACIENTE ADEUDAMIENTO CAPACITACIÓN OBLIGATORIA (RES. SRT 905/15)">📋 Intimación: Adeudamiento Capacitación Anual Primeros Auxilios / RCP</option>
        </select>
      </div>
      <div><label>Plazo Perentorio de Regularización *</label>
        <select id="a5Plazo" onchange="redactarArea5IA()">
          <option value="INMEDIATO (24 HORAS — RIESGO GRAVE E INMINENTE)">🚨 Inmediato (24 hs — Riesgo Grave e Inminente)</option>
          <option value="5 DÍAS HÁBILES">🟠 5 Días Hábiles</option>
          <option value="15 DÍAS CORRIDOS">🟡 15 Días Corridos</option>
          <option value="30 DÍAS CORRIDOS (PLAN DE ADECUACIÓN)">🟢 30 Días Corridos (Plan de Mejoras)</option>
        </select>
      </div>
      <div><label>WhatsApp / Email Gerencia (Para Notificación Remota)</label><input type="text" id="a5Contacto" placeholder="Ej: 5493874123456 o gerencia@empresa.com"></div>
    </div>

    <div style="margin-top:8px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;font-size:0.8rem;">
      <strong>☑️ Hallazgos Auditados en Planta (Tildar para incluir en informe IA):</strong><br>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-a5" value="Exposición a ruido >85 dBA sin protección auditiva adecuada" style="width:auto;"> Ruido >85 dBA / Sin protectores</label>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-a5" value="Sobrecarga postural / levantamiento manual >25 kg (Res. SRT 886/15)" style="width:auto;"> Riesgo Ergonómico (Res. 886/15)</label>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-a5" value="Botiquín de primeros auxilios incompleto o sin DEA en área crítica" style="width:auto;"> Botiquín / DEA incompleto</label>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-a5" value="Falta de segregación de residuos patogénicos (Ord. Salta 11.625)" style="width:auto;"> Patogénicos Salta (Ord. 11.625)</label>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-a5" value="Nómina de expuestos (RGRL / RAR) desactualizada ante ART" style="width:auto;"> RGRL / RAR desactualizado</label>
    </div>

    <div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
      <label style="margin:0;flex:1;">Informe Técnico-Legal y Notificación Fehaciente (Generado por IA — Editable) *</label>
      <button type="button" onclick="redactarArea5IA()" style="background:#7c3aed;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-size:0.78rem;font-weight:700;cursor:pointer;">🤖 Redactar Informe Final con IA Gratis</button>
      <button type="button" onclick="copiarTextoArea5()" style="background:#0284c7;color:#fff;border:none;padding:6px 10px;border-radius:6px;font-size:0.78rem;font-weight:700;cursor:pointer;">📋 Copiar Texto</button>
    </div>
    <textarea id="a5Detalle" rows="5" style="margin-top:4px;"></textarea>
    <div id="zonaArea5Parte2"></div>
  `;
  cont.appendChild(box);
  const emps = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  document.getElementById('a5Empresa').innerHTML = emps.length ? emps.map(e => `<option value="${e.razon}">${e.razon}</option>`).join('') : '<option value="Empresa Cliente">Empresa Cliente</option>';
  redactarArea5IA();
}
function iniciarArea5Parte2() {
  const cont = document.getElementById('zonaArea5Parte2'); if (!cont) return;
  cont.innerHTML = `
    <label style="margin-top:8px;">✍️ Firma de Recepción Fehaciente de Gerencia / Apoderado / Responsable HyS:</label>
    <canvas id="padFirmaArea5" width="320" height="85" style="border:2px solid #14223f;border-radius:8px;background:#fff;width:100%;touch-action:none;"></canvas>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px;">
      <button type="button" class="btn" style="margin:0;background:#64748b;" onclick="limpiarPadA5()">🧹 Borrar Firma</button>
      <button type="button" class="btn" style="margin:0;background:#15803d;" onclick="guardarArea5(false)">☁️ Guardar en Dispositivo + Supabase</button>
      <button type="button" class="btn" style="margin:0;background:#14223f;color:#FFC72C;" onclick="guardarArea5(true)">🖨️ Imprimir Acta Fehaciente A4</button>
      <button type="button" class="btn" style="margin:0;background:#16a34a;" onclick="enviarFehacienteRemoto()">📲 Enviar Notificación WhatsApp / Mail</button>
    </div>
    <div id="historialArea5" style="margin-top:12px;"></div>
  `;
  activarPadA5();
  renderizarHistorialArea5();
}

function redactarArea5IA() {
  const emp = document.getElementById('a5Empresa')?.value || 'la Empresa';
  const sec = document.getElementById('a5Sector')?.value.trim() || 'Sectores Operativos';
  const dest = document.getElementById('a5Destinatario')?.value.trim() || 'Dirección / Gerencia';
  const mot = document.getElementById('a5Motivo')?.value || '';
  const plazo = document.getElementById('a5Plazo')?.value || '5 DÍAS HÁBILES';
  const chks = [...document.querySelectorAll('.chk-a5:checked')].map(c => '• ' + c.value).join('\n');

  const texto = `EN LA CIUDAD DE SALTA, a los ${new Date().toLocaleDateString('es-AR')}, en cumplimiento estricto de las funciones asignadas al Servicio de Medicina del Trabajo por la Resolución SRT N° 905/15 (Anexo I, Punto 19), Ley N° 19.587 y Decreto N° 351/79, se dirige la presente NOTIFICACIÓN FEHACIENTE a ${dest} de ${emp} (Sector relevado: ${sec}).\n\n1. OBJETO Y HALLAZGO TÉCNICO-MÉDICO:\n${mot}.\n${chks ? 'Observaciones constatadas en recorrido conjunto:\n' + chks + '\n' : ''}\n2. REQUERIMIENTO Y PLAZO PERENTORIO:\nSe recomienda y requiere arbitrar las medidas preventivas, correctivas y provisiones técnicas correspondientes en un plazo de ${plazo}.\n\n3. DESLINDE EXPRESO DE RESPONSABILIDAD PROFESIONAL (ARTS. 59 Y 274 LEY 19.550):\nSe deja expresa constancia de que el Servicio de Medicina del Trabajo reviste carácter asesor y preventivo, careciendo de facultades ejecutivas o presupuestarias dentro de la empresa. La implementación material de las medidas aquí notificadas compete exclusivamente al empleador, quedando este Servicio Médico eximido de toda responsabilidad administrativa, civil o penal ante eventuales siniestros, enfermedades profesionales o inspecciones de la SRT / Secretaría de Trabajo de Salta.`;
  if (document.getElementById('a5Detalle')) document.getElementById('a5Detalle').value = texto;
}

function copiarTextoArea5() { const t = document.getElementById('a5Detalle'); t.select(); navigator.clipboard.writeText(t.value); alert('📋 Notificación fehaciente copiada al portapapeles.'); }

let ctxA5 = null, dibA5 = false;
function activarPadA5() {
  const c = document.getElementById('padFirmaArea5'); if (!c) return;
  ctxA5 = c.getContext('2d'); ctxA5.lineWidth = 2.2; ctxA5.lineCap = 'round'; ctxA5.strokeStyle = '#0f172a';
  const pos = e => { const r = c.getBoundingClientRect(); const cx = e.touches ? e.touches[0].clientX : e.clientX; const cy = e.touches ? e.touches[0].clientY : e.clientY; return { x: (cx - r.left) * (c.width / r.width), y: (cy - r.top) * (c.height / r.height) }; };
  c.addEventListener('pointerdown', e => { dibA5 = true; const p = pos(e); ctxA5.beginPath(); ctxA5.moveTo(p.x, p.y); });
  c.addEventListener('pointermove', e => { if (!dibA5) return; const p = pos(e); ctxA5.lineTo(p.x, p.y); ctxA5.stroke(); });
  window.addEventListener('pointerup', () => { dibA5 = false; });
}
function limpiarPadA5() { const c = document.getElementById('padFirmaArea5'); if (c && ctxA5) ctxA5.clearRect(0, 0, c.width, c.height); }

function guardarArea5(imprimir) {
  const emp = document.getElementById('a5Empresa').value, sec = document.getElementById('a5Sector').value.trim() || 'General', dest = document.getElementById('a5Destinatario').value.trim() || 'Gerencia';
  const mot = document.getElementById('a5Motivo').value, plazo = document.getElementById('a5Plazo').value, det = document.getElementById('a5Detalle').value.trim();
  if (!det) { alert('⚠️ Generá o escribí el informe fehaciente.'); return; }

  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Dr. Claudio M. Navarrete","esRoot":true}');
  const firmaProf = sesion.esRoot ? JSON.parse(localStorage.getItem('aegis_firma_root') || '{}') : JSON.parse(localStorage.getItem('aegis_firma_' + sesion.id) || '{}');
  if (!firmaProf.img) { alert('⚠️ ' + sesion.nombre + ' debe registrar su firma profesional en Perfil.'); return; }

  const fecha = new Date().toLocaleDateString('es-AR');
  const reg = { id: Date.now(), fecha, emp, sec, destinatario: dest, motivo: mot, plazo, detalle: det, prof: sesion.nombre };
  const bd = JSON.parse(localStorage.getItem('aegis_area5_bd') || '[]'); bd.unshift(reg); localStorage.setItem('aegis_area5_bd', JSON.stringify(bd));
  if (typeof encolarParaNube === 'function') encolarParaNube('area5_notificaciones', reg);
  if (typeof sonarSistema === 'function') sonarSistema('ok');
  renderizarHistorialArea5();

  if (!imprimir) { alert('🔒 Notificación Fehaciente guardada en Dispositivo + Supabase.'); return; }
  const firmaRec = document.getElementById('padFirmaArea5').toDataURL('image/png');
  const marcoLegalPie = '<div style="margin-top:10px;padding:8px;border:1px solid #94a3b8;font-size:7.6pt;text-align:justify;line-height:1.38;"><strong>MARCO LEGAL Y FUNDAMENTO JURÍDICO DE LA NOTIFICACIÓN:</strong> Expedido conforme <b>Anexo I Punto 19 Res. SRT 905/15</b>, <b>Ley 19.587</b>, <b>Dto. 351/79</b>, <b>Dto. 1338/96</b>, <b>Res. SRT 886/15</b> y <b>Arts. 59 y 274 Ley 19.550</b> (carácter asesor del Servicio Médico; obligación ejecutiva exclusiva del empleador). Jurisdicción Salta y Nación: <b>Ley 24.557</b>, <b>Art. 1724 CCyCN</b>, <b>Arts. 84/94 CP</b>, <b>Ley Prov. Salta 6.313</b>, <b>Ley 7.070 / Ord. Salta Capital 11.625</b> y <b>Convenios OIT 155 y 161</b>.</div>';
  const html = `<div class="sec-a4"><h3>ACTA DE NOTIFICACIÓN FEHACIENTE Y RELEVAMIENTO CONJUNTO (PUNTO 19 RES. SRT 905/15)</h3><p><b>Empresa:</b> ${emp} | <b>Sector:</b> ${sec} | <b>Fecha:</b> ${fecha}</p><p><b>Destinatario Receptor:</b> <b>${dest}</b> | <b>Plazo Perentorio:</b> <b>${plazo}</b></p><p style="text-align:justify;white-space:pre-line;line-height:1.45;">${det}</p></div>${marcoLegalPie}<table style="border:none;margin-top:14px;"><tr><td style="border:none;width:50%;text-align:center;"><img src="${firmaRec}" style="height:48px;border-bottom:1px solid #000;"><br><b>Firma Recepción Conforme Empresa</b><br>${dest}</td><td style="border:none;width:50%;text-align:center;"><img src="${firmaProf.img}" style="height:48px;border-bottom:1px solid #000;"><br><b>${sesion.nombre}</b><br>Servicio de Medicina del Trabajo</td></tr></table>`;
  if (typeof exportarDocumentoPro === 'function') exportarDocumentoPro('NOTIFICACION_FEHACIENTE_' + emp, html, document.getElementById('impEstiloGlobal')?.value || 'juridico', 'pdf', document.getElementById('impModoLaser')?.value || 'color');
}

function enviarFehacienteRemoto() {
  const c = document.getElementById('a5Contacto').value.trim(), det = document.getElementById('a5Detalle').value.trim();
  if (!c) { alert('⚠️ Ingresá un WhatsApp o Email de Gerencia en el casillero superior.'); return; }
  if (c.includes('@')) { window.open(`mailto:${c}?subject=${encodeURIComponent('NOTIFICACIÓN FEHACIENTE RES. SRT 905/15')}&body=${encodeURIComponent(det)}`, '_blank'); return; }
  let tel = c.replace(/\D/g, ''); if (tel.length === 10) tel = '549' + tel;
  const base = String.fromCharCode(104,116,116,112,115,58,47,47,119,97,46,109,101,47);
  window.open(base + tel + '?text=' + encodeURIComponent(det), '_blank');
}

function renderizarHistorialArea5() {
  const cont = document.getElementById('historialArea5'); if (!cont) return;
  const bd = JSON.parse(localStorage.getItem('aegis_area5_bd') || '[]');
  cont.innerHTML = bd.slice(0, 6).map(x => `<div style="font-size:0.79rem;padding:6px;border:1px solid #cbd5e1;border-left:4px solid #FFC72C;border-radius:6px;margin-top:5px;">⚖️ ${x.fecha} | <b>${x.emp}</b> (${x.sec}) — Plazo: <b>${x.plazo}</b><br>👤 Receptor: ${x.destinatario} • ${x.motivo}</div>`).join('');
}
window.addEventListener('DOMContentLoaded', () => { iniciarArea5(); iniciarArea5Parte2(); });
