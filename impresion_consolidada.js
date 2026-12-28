// impresion_consolidada.js — Centro de Impresión Unificada: Color / Láser B&N + 5 Formatos + Todo Junto
function iniciarImpresionConsolidada() {
  const cont = document.getElementById('area1');
  if (!cont || document.getElementById('panelImpresionTotal')) return;

  const box = document.createElement('div');
  box.id = 'panelImpresionTotal';
  box.style.cssText = 'margin:12px 0;padding:12px;border:2px solid #14223f;border-radius:10px;background:#f8fafc;';
  box.innerHTML = `
    <strong style="color:#14223f;font-size:0.92rem;">🖨️ CENTRO DE IMPRESIÓN PRO (COLOR / LÁSER B&N • 5 FORMATOS • INDIVIDUAL O TODO JUNTO)</strong>
    <div class="grid-calc" style="margin-top:8px;">
      <div>
        <label>🎨 Diseño, Color y Tipografía</label>
        <select id="impEstiloGlobal">
          <option value="clinico">1. Ejecutivo Clínico (Azul & Dorado • Sans)</option>
          <option value="juridico">2. Dictamen Pericial (Gris Oxford • Serif Clásico)</option>
          <option value="esmeralda">3. Salud Preventiva (Verde Esmeralda • Moderno)</option>
          <option value="salta">4. Institucional Salta (Azul Marino & Dorado • Palatino)</option>
          <option value="minimal">5. Minimalista Ejecutivo (Negro Puro • Helvetica)</option>
        </select>
      </div>
      <div>
        <label>🖨️ Tipo de Impresora</label>
        <select id="impModoLaser">
          <option value="color">🌈 Impresora Color (Tonos Institucionales)</option>
          <option value="laser_bn">⚫ Impresora Láser Blanco y Negro (Alto Contraste)</option>
        </select>
      </div>
    </div>

    <div class="grid-calc" style="margin-top:8px;">
      <div>
        <label>1. Legajo Completo de un Trabajador (Todas sus Áreas)</label>
        <div style="display:flex;gap:6px;">
          <input type="number" id="impDniTotal" placeholder="DNI del Trabajador">
          <button type="button" onclick="imprimirHistoriaCompletaDNI()" style="background:#0284c7;color:#fff;border:none;padding:8px 12px;border-radius:8px;font-weight:700;cursor:pointer;white-space:nowrap;">🖨️ Todo el Paciente</button>
        </div>
      </div>
      <div>
        <label>2. Informe Ejecutivo Empresa (Áreas 1, 2, 3, 4 y 5 Juntas)</label>
        <div style="display:flex;gap:6px;">
          <select id="impEmpTotal"></select>
          <button type="button" onclick="imprimirInformeIntegralEmpresa()" style="background:#14223f;color:#FFC72C;border:none;padding:8px 12px;border-radius:8px;font-weight:700;cursor:pointer;white-space:nowrap;">🖨️ Todo la Empresa</button>
        </div>
      </div>
    </div>
  `;
  cont.insertBefore(box, cont.firstChild);
  const emps = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  document.getElementById('impEmpTotal').innerHTML = emps.length ? emps.map(e => `<option value="${e.razon}">${e.razon}</option>`).join('') : '<option value="Todas">Todas las Empresas</option>';
}

function imprimirHistoriaCompletaDNI() {
  const dni = document.getElementById('impDniTotal').value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  if (!t) { alert('⚠️ Ingresá un DNI válido del Padrón.'); return; }

  const hco = JSON.parse(localStorage.getItem('aegis_hco_bd') || '[]').filter(x => (x.paciente || '').includes(dni));
  if (!hco.length) { alert('⚠️ Este trabajador aún no tiene evoluciones guardadas.'); return; }

  const estilo = document.getElementById('impEstiloGlobal').value;
  const laser = document.getElementById('impModoLaser').value;

  const bloques = hco.map((reg, i) => `
    <div class="sec-a4">
      <h3>ACTO MÉDICO #${i + 1} — ${reg.fechaCierre} (${reg.sector})</h3>
      <p style="margin:4px 0;white-space:pre-line;">${reg.evolucion}</p>
      <div style="font-size:7.5pt;color:#475569;">Profesional actuante: <b>${reg.profesional || 'Servicio Médico'}</b> | Huella: ${reg.huella || 'SHA-AEGIS'}</div>
    </div>
  `).join('');

  const cabecera = `<div class="sec-a4"><h3>HISTORIA CLÍNICA OCUPACIONAL INTEGRAL (LEY 26.529 • RES. SRT 905/15)</h3><p><b>Trabajador:</b> ${t.nombre} | <b>DNI:</b> ${dni} | <b>Edad:</b> ${t.edad || '-'} años | <b>Grupo/Rh:</b> ${t.sangre || '-'}</p></div>`;
  if (typeof exportarDocumentoPro === 'function') exportarDocumentoPro('HCO_COMPLETA_' + t.nombre + '_' + dni, cabecera + bloques, estilo, 'pdf', laser);
}

function imprimirInformeIntegralEmpresa() {
  const emp = document.getElementById('impEmpTotal').value;
  const estilo = document.getElementById('impEstiloGlobal').value;
  const laser = document.getElementById('impModoLaser').value;

  const hco = JSON.parse(localStorage.getItem('aegis_hco_bd') || '[]').filter(x => (x.sector || '').includes(emp));
  const aus = JSON.parse(localStorage.getItem('aegis_ausentismo_bd') || '[]').filter(x => x.emp === emp);
  const art = JSON.parse(localStorage.getItem('aegis_art_bd') || '[]').filter(x => x.emp === emp);

  const html = `
    <div class="sec-a4"><h3>RESUMEN EJECUTIVO DE GESTIÓN MÉDICO-LABORAL (RES. SRT 905/15 — ÁREAS 1 A 5)</h3>
      <p><b>Empresa Empleadora:</b> ${emp} | <b>Total Actos Médicos:</b> ${hco.length} | <b>Controles Ausentismo:</b> ${aus.length} | <b>Eventos Guardia/ART:</b> ${art.length}</p>
    </div>
    <div class="sec-a4"><h3>1. DICTÁMENES Y APTITUDES EMITIDAS (SIN DIAGNÓSTICOS CONFIDENCIALES — ART. 156 CP)</h3>
      ${hco.length ? hco.map(r => `<p style="border-bottom:1px solid #e2e8f0;padding-bottom:4px;">📅 <b>${r.fechaCierre}</b> — ${r.paciente} (${r.sector}) • Firma: ${r.profesional}</p>`).join('') : '<p>Sin registros en este período.</p>'}
    </div>
    <div class="sec-a4"><h3>2. AUDITORÍA DE AUSENTISMO Y CONTROL DOMICILIARIO (ARTS. 208–212 LCT)</h3>
      ${aus.length ? aus.map(a => `<p style="border-bottom:1px solid #e2e8f0;padding-bottom:4px;">📅 ${a.inicio} (${a.dias}d → Retorno: ${a.retorno}) — <b>${a.nombre}</b>: ${a.dict} ${a.km > 0 ? `(Traslado: ${a.km} km / $${a.costo})` : ''}</p>`).join('') : '<p>Sin controles de ausentismo registrados.</p>'}
    </div>
    <div class="sec-a4"><h3>3. SINIESTROS ART, GUARDIAS Y DERIVACIONES (LEY 24.557)</h3>
      ${art.length ? art.map(g => `<p style="border-bottom:1px solid #e2e8f0;padding-bottom:4px;">🚨 ${g.fecha} — <b>${g.nom}</b>: ${g.tipo} → <u>${g.dest}</u></p>`).join('') : '<p>Sin siniestros ni atenciones de guardia.</p>'}
    </div>
  `;
  if (typeof exportarDocumentoPro === 'function') exportarDocumentoPro('INFORME_INTEGRAL_SSO_' + emp, html, estilo, 'pdf', laser);
}
window.addEventListener('DOMContentLoaded', iniciarImpresionConsolidada);
