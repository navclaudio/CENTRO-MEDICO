// ex_1_dj.js — Paso 1 Examen Clínico: Filiatorios + Encuesta Laboral (Art. 254 LCT) + Antecedentes 1-Clic
const PREGUNTAS_DJ = [
  { id: 'dj1', txt: '¿Efectuó trabajo insalubre previo?', det: 'Cuál / Empresa' },
  { id: 'dj2', txt: '¿Dejó algún empleo por razones de salud?', det: 'Motivo' },
  { id: 'dj3', txt: '¿Recibió o tramita indemnización ART / Enf. Prof.?', det: 'Motivo / %' },
  { id: 'dj4', txt: '¿Le rechazaron empleo o seguro por salud?', det: 'Causa' },
  { id: 'dj5', txt: '¿Tuvo operaciones o internaciones previas?', det: 'Cuáles y Hospital/Sanatorio' },
  { id: 'dj6', txt: '¿Fuma cigarrillos actualmente?', det: 'Cuántos por día' },
  { id: 'dj7', txt: '¿Consume bebidas alcohólicas?', det: 'Cuál (Vino/Cerveza/Otro) y cantidad' },
  { id: 'dj8', txt: '¿Practica deportes o actividad física?', det: 'Cuáles y frecuencia' },
  { id: 'dj9', txt: '¿Toma algún medicamento actualmente?', det: 'Cuál y desde cuándo' }
];

const LISTA_ANTECEDENTES = [
  'Hipertensión Arterial', 'Cardiopatías / Palpitaciones', 'Asma / Bronquitis / Tos Crónica',
  'Tuberculosis / Neumopatías', 'Diabetes / Azúcar en orina', 'Epilepsia / Desmayos / Síncope',
  'Alergia a Medicamentos', 'Sordera / Zumbidos / Supuración Oídos', 'Usa Lentes / Alteración Visual / Cromática',
  'Mareos / Vértigo / Pérdida Equilibrio', 'Dolor Espalda / Columna / Articular', 'Hernias (Inguinal / Umbilical)',
  'Gastritis / Úlcera / Melena', 'Litiasis Renal / Hematuria', 'Salud Mental / Tratamiento Neurológico',
  'Tendencia a Hemorragias', 'Ant. Familiares (HTA/DBT/CA/TBC)', 'Gineco-Obstétricos (FUM / Pat. Mamaria / Partos)'
];

function iniciarEx1() {
  const cont = document.getElementById('area1'); if (!cont) return;
  const box = document.createElement('div');
  box.style.cssText = 'margin-top:14px;padding-top:14px;border-top:3px solid #0369a1;';

  let htmlPreg = PREGUNTAS_DJ.map(p => `
    <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid #e2e8f0;">
      <span style="flex:1;min-width:210px;font-weight:600;font-size:0.83rem;">${p.txt}</span>
      <select id="${p.id}_resp" style="width:85px;padding:6px;font-weight:700;"><option value="NO">NO</option><option value="SÍ">SÍ</option></select>
      <input type="text" id="${p.id}_det" placeholder="${p.det} (opcional)" style="flex:1;min-width:160px;padding:6px;">
    </div>`).join('');

  let htmlAnt = LISTA_ANTECEDENTES.map((a, i) => `
    <label style="display:flex;align-items:center;gap:6px;padding:5px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:0.8rem;cursor:pointer;">
      <input type="checkbox" class="ant-chk" value="${a}" style="width:auto;margin:0;"> <span>${a}</span>
    </label>`).join('');

  box.innerHTML = `
    <button type="button" onclick="abrirArea('area5', document.querySelectorAll('.tab-btn')[4])" style="background:#0f766e;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-weight:700;margin-bottom:10px;cursor:pointer;">📂 Ir a Historia Clínica Ocupacional (Área 5)</button>
    <h3 style="margin:0 0 8px 0;color:#0369a1;">📑 EXAMEN CLÍNICO INTEGRAL (Pre-Laboral • Periódico • Cambio Puesto • Egreso)</h3>

    <div class="grid-calc">
      <div><label>DNI Trabajador (Autocompleta) *</label><input type="number" id="exDni" placeholder="Ej: 38746260" oninput="autocompletarEx1()"></div>
      <div><label>Apellido y Nombre</label><input type="text" id="exNombre" readonly></div>
      <div><label>Filiatorios (Edad • F.Nac • Civil • Sangre)</label><input type="text" id="exFiliatorioResumen" readonly></div>
      <div><label>Empresa Solicitante *</label><select id="exEmpresa"></select></div>
      <div><label>Modalidad de Examen *</label><select id="exModalidad"><option>PRE-LABORAL (INGRESO)</option><option>PERIÓDICO ANUAL (DTO. 658/96)</option><option>CAMBIO DE PUESTO / TRANSFERENCIA</option><option>POSTERIOR A AUSENCIA PROLONGADA</option><option>DE EGRESO</option></select></div>
      <div><label>Tarea / Puesto Propuesto *</label><input type="text" id="exTarea" placeholder="Puesto a desempeñar"></div>
    </div>

    <div style="margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;">
      <strong>1. ENCUESTA LABORAL Y HÁBITOS (DDJJ ART. 254 LCT — Selección Rápida SÍ/NO)</strong>
      <div style="display:flex;gap:8px;margin:6px 0;"><input type="text" id="djHoras" value="Sueño: 8 hs/día | Trabajo: 8 hs/día" style="padding:6px;"></div>
      ${htmlPreg}
    </div>

    <div style="margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;">
      <strong>2. ANTECEDENTES PERSONALES, FAMILIARES Y GINECO-OBSTÉTRICOS (Tildar los Positivos)</strong>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:6px;margin-top:8px;">${htmlAnt}</div>
      <input type="text" id="djAntDetalle" style="margin-top:8px;" placeholder="Ampliar antecedentes positivos marcados (fechas, tratamientos o FUM si aplica)...">
    </div>
    <div id="zonaEx2Fisico"></div>
    <div id="zonaEx3LabScores"></div>
    <div id="zonaEx4Impresion"></div>
  `;
  cont.appendChild(box);
}

function autocompletarEx1() {
  const dni = document.getElementById('exDni').value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  const sel = document.getElementById('exEmpresa');
  if (t) {
    document.getElementById('exNombre').value = t.nombre;
    document.getElementById('exFiliatorioResumen').value = `${t.edad} | Nac: ${t.nac} | ${t.civil} | Grupo ${t.sangre}`;
    sel.innerHTML = ''; t.empresas.forEach(x => { const o = document.createElement('option'); o.value = x.empresa; o.innerText = x.empresa; sel.appendChild(o); });
    if (t.empresas[0]) document.getElementById('exTarea').value = t.empresas[0].puesto;
  } else { document.getElementById('exNombre').value = ''; document.getElementById('exFiliatorioResumen').value = ''; sel.innerHTML = '<option value="">-- DNI no encontrado --</option>'; }
}
window.addEventListener('DOMContentLoaded', iniciarEx1);
