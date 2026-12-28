// examen_dj.js — Examen Clínico Completo (Parte 1: Declaración Jurada Art. 254 LCT y Antecedentes)
function iniciarExamenCompleto() {
  const cont = document.getElementById('area1');
  if (!cont) return;

  const box = document.createElement('div');
  box.id = 'contenedorExamenCompleto';
  box.style.cssText = 'margin-top:16px; padding-top:16px; border-top:3px solid #0369a1;';
  box.innerHTML = `
    <button type="button" onclick="abrirArea('area5', document.querySelectorAll('.tab-btn')[4])" style="background:#0f766e;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-weight:700;margin-bottom:10px;cursor:pointer;">📂 Abrir Historia Clínica Ocupacional (Área 5)</button>
    <h3 style="margin:0 0 8px 0;color:#0369a1;">📑 LEGAJO DE EXAMEN CLÍNICO (Pre-Laboral • Periódico • Cambio Puesto • Egreso)</h3>
    <p style="font-size:0.8rem;color:#475569;margin-top:0;">Declaración Jurada a los efectos del <b>Art. 254 LCT</b>. Completar sin omitir respuestas ni manifestar reticencia.</p>

    <div class="grid-calc">
      <div><label>DNI Trabajador (Autocompleta) *</label><input type="number" id="exDni" placeholder="Ej: 38746260" oninput="autocompletarExamenDni()"></div>
      <div><label>Apellido y Nombre</label><input type="text" id="exNombre" readonly></div>
      <div><label>Empresa Solicitante *</label><select id="exEmpresa"></select></div>
      <div><label>Modalidad de Examen *</label><select id="exModalidad"><option>PRE-LABORAL (INGRESO)</option><option>PERIÓDICO ANUAL (DTO. 658/96)</option><option>CAMBIO DE PUESTO / TRANSFERENCIA</option><option>POSTERIOR A AUSENCIA PROLONGADA</option><option>DE EGRESO</option></select></div>
      <div><label>Tarea / Puesto Propuesto *</label><input type="text" id="exTarea" placeholder="Ej: Pasante de Compras / Operario"></div>
      <div><label>Edad / F. Nac. / Estado Civil</label><input type="text" id="exFiliatorioResumen" readonly></div>
    </div>

    <div style="margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;font-size:0.84rem;">
      <strong>1. ENCUESTA LABORAL Y HÁBITOS (DECLARACIÓN JURADA ART. 254 LCT)</strong>
      <div class="grid-calc" style="margin-top:8px;">
        <div><label>¿Efectuó trabajo insalubre? (Cuál)</label><input type="text" id="djInsalubre" value="NO"></div>
        <div><label>¿Dejó empleo por salud? (Motivo)</label><input type="text" id="djDejoEmpleo" value="NO"></div>
        <div><label>¿Indemnización ART / Enf. Prof.?</label><input type="text" id="djIndemnizacion" value="NO"></div>
        <div><label>¿Rechazo laboral/seguro por salud?</label><input type="text" id="djRechazo" value="NO"></div>
        <div><label>Cirugías / Internaciones previas</label><input type="text" id="djCirugias" placeholder="Ej: Ninguna / Detallar año y centro"></div>
        <div><label>Horas Sueño/día | Horas Trabajo/día</label><input type="text" id="djHoras" value="8 hs sueño / 8 hs trabajo"></div>
        <div><label>Tabaco (Cant./día) | Alcohol</label><input type="text" id="djHabitos" value="No fuma / Alcohol ocasional"></div>
        <div><label>Deportes / Medicación actual</label><input type="text" id="djMedDeporte" value="Sin medicación habitual"></div>
      </div>
    </div>

    <div style="margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;font-size:0.83rem;">
      <strong>2. ANTECEDENTES PERSONALES Y HEREDOFAMILIARES (Marcar los positivos)</strong><br>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:4px;margin-top:6px;">
        <label><input type="checkbox" class="ant-chk" value="Hipertensión Arterial" style="width:auto;"> Hipertensión Arterial</label>
        <label><input type="checkbox" class="ant-chk" value="Cardiopatías / Arritmias" style="width:auto;"> Cardiopatías</label>
        <label><input type="checkbox" class="ant-chk" value="Asma / Bronquitis / Disnea" style="width:auto;"> Asma / Respiratorio</label>
        <label><input type="checkbox" class="ant-chk" value="Diabetes / Endocrino" style="width:auto;"> Diabetes</label>
        <label><input type="checkbox" class="ant-chk" value="Epilepsia / Convulsiones / Síncope" style="width:auto;"> Epilepsia / Síncope</label>
        <label><input type="checkbox" class="ant-chk" value="Alergia a Medicamentos" style="width:auto;"> Alergia Medicamentos</label>
        <label><input type="checkbox" class="ant-chk" value="Hipoacusia / Zumbidos / Vértigo" style="width:auto;"> Hipoacusia / Vértigo</label>
        <label><input type="checkbox" class="ant-chk" value="Alteración Visual / Usa Lentes" style="width:auto;"> Usa Lentes / Visual</label>
        <label><input type="checkbox" class="ant-chk" value="Lumbalgia / Hernia Discal / Articular" style="width:auto;"> Columna / Articular</label>
        <label><input type="checkbox" class="ant-chk" value="Hernia Inguinal / Umbilical" style="width:auto;"> Hernias</label>
        <label><input type="checkbox" class="ant-chk" value="Salud Mental / Tratamiento Neurológico" style="width:auto;"> Salud Mental (Ley 26.657)</label>
        <label><input type="checkbox" class="ant-chk" value="Antecedentes Familiares (HTA/DBT/CA)" style="width:auto;"> Ant. Familiares Directos</label>
      </div>
      <input type="text" id="djAntDetalle" style="margin-top:6px;" placeholder="Detalle de antecedentes marcados o gineco-obstétricos pertinentes (solo si aplica por riesgo)...">
    </div>
    <div id="zonaExamenFisicoYEstudios"></div>
  `;
  cont.appendChild(box);
  if (typeof iniciarExamenFisico === 'function') iniciarExamenFisico();
}

function autocompletarExamenDni() {
  const dni = document.getElementById('exDni').value.trim();
  const bd = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}');
  const t = bd[dni];
  const sel = document.getElementById('exEmpresa');
  if (t) {
    document.getElementById('exNombre').value = t.nombre;
    document.getElementById('exFiliatorioResumen').value = `${t.edad} | Nac: ${t.nac} | ${t.civil} | Grupo ${t.sangre}`;
    sel.innerHTML = '';
    t.empresas.forEach(x => { const o = document.createElement('option'); o.value = x.empresa; o.innerText = x.empresa; sel.appendChild(o); });
    if (t.empresas[0]) document.getElementById('exTarea').value = t.empresas[0].puesto;
  } else {
    document.getElementById('exNombre').value = '';
    document.getElementById('exFiliatorioResumen').value = '';
    sel.innerHTML = '<option value="">-- DNI no encontrado --</option>';
  }
}
window.addEventListener('DOMContentLoaded', iniciarExamenCompleto);
