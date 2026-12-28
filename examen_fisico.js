// examen_fisico.js — Examen Físico por Aparatos, IMC, Estudios Legales y Firma con Lápiz/Dedo
function iniciarExamenFisico() {
  let cont = document.getElementById('zonaExamenFisicoYEstudios');
  if (!cont) return;
  if (cont.innerHTML.trim() !== '') return;

  cont.innerHTML = `
    <div style="margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;font-size:0.84rem;">
      <strong>3. EXAMEN FÍSICO POR APARATOS Y BIOMETRÍA</strong>
      <div class="grid-calc" style="margin-top:8px;">
        <div><label>Talla (mts) *</label><input type="number" id="efTalla" step="0.01" value="1.70" oninput="calcularIMCExamen()"></div>
        <div><label>Peso (kg) *</label><input type="number" id="efPeso" step="0.1" value="70" oninput="calcularIMCExamen()"></div>
        <div><label>IMC (Automático)</label><input type="text" id="efImc" readonly value="24.2 (Normal)"></div>
        <div><label>Tensión Arterial / FC / SatO2 *</label><input type="text" id="efTa" value="120/80 mmHg | 72 lpm | 98%"></div>
        <div><label>Cabeza y Cuello</label><input type="text" id="efCabeza" value="Sin hallazgos patológicos (s/p)"></div>
        <div><label>Dentadura / Prótesis</label><input type="text" id="efBoca" value="Conservada / Sin prótesis"></div>
        <div><label>Aparato Respiratorio</label><input type="text" id="efResp" value="Murmullo vesicular conservado, s/p"></div>
        <div><label>Aparato Cardiovascular</label><input type="text" id="efCardio" value="R1-R2 normofonéticos, sin soplos"></div>
        <div><label>Abdomen y Región Anal</label><input type="text" id="efAbd" value="Blando, depresible, indoloro, s/p"></div>
        <div><label>Hernias (Inguinal/Umbilical)</label><input type="text" id="efHernias" value="No se constatan hernias"></div>
        <div><label>Columna y Miembros (Osteoarticular)</label><input type="text" id="efMiembros" value="Movilidad y ejes conservados, s/p"></div>
      </div>
    </div>

    <div style="margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;font-size:0.84rem;">
      <strong>4. ESTUDIOS COMPLEMENTARIOS PERMITIDOS (Anexos I y II Res. SRT 37/10 • Dto. 658/96)</strong>
      <div class="grid-calc" style="margin-top:8px;">
        <div><label>Hemograma / Eritro / Plaquetas</label><input type="text" id="estHemo" value="Normal (Hb/Hto/GB/Plaq s/p)"></div>
        <div><label>Glucemia / Uremia / Ác. Úrico</label><input type="text" id="estQuim" value="Glucemia y función renal normales"></div>
        <div><label>Orina Completa / Colesterol</label><input type="text" id="estOrina" value="Orina s/p | Perfil lipídico s/p"></div>
        <div><label>Rx Tórax / Rx Columna Lumbosacra</label><input type="text" id="estRx" value="Campos pulmonares libres / Columna s/p"></div>
        <div><label>Agudeza Visual (OD / OI / Cromática)</label><input type="text" id="estVista" value="OD 10/10 | OI 10/10 | Cromática Normal"></div>
        <div><label>Audiometría / ECG / Espirometría</label><input type="text" id="estFunc" value="Normal según profesiograma del puesto"></div>
      </div>
    </div>

    <div style="margin-top:12px;padding:12px;border:1px solid #0284c7;border-radius:8px;background:rgba(2,132,199,0.05);font-size:0.84rem;">
      <strong>5. DICTAMEN Y RATIFICACIÓN CON FIRMA DEL POSTULANTE / TRABAJADOR</strong>
      <div class="grid-calc" style="margin-top:8px;">
        <div><label>Calificación de Aptitud *</label>
          <select id="exAptitud">
            <option value="APTO">🟢 APTO</option>
            <option value="APTO CON PREEXISTENCIAS NO INCAPACITANTES">🟡 APTO CON PREEXISTENCIAS</option>
            <option value="APTO CON RESTRICCIONES">🟠 APTO CON RESTRICCIONES</option>
            <option value="NO APTO">🔴 NO APTO</option>
          </select>
        </div>
        <div><label>Incapacidad Preexistente (Baremo 659/96)</label><input type="text" id="exIncap" value="0% (Sin incapacidad preexistente)"></div>
        <div><label>Plantilla de Impresión</label><select id="exPlantilla"></select></div>
      </div>
      <label style="margin-top:8px;">Observaciones, Restricciones Ergonómicas y Propuesta Médica *</label>
      <textarea id="exObs" rows="2" style="width:100%;padding:8px;border-radius:8px;border:1px solid #cbd5e1;" placeholder="Ej: Apto para tareas administrativas sedentarias, sin carga de pesos..."></textarea>

      <div style="margin-top:10px;padding:8px;background:#fff;border:1px solid #94a3b8;border-radius:6px;">
        <button type="button" onclick="mostrarResumenParaPaciente()" style="background:#0369a1;color:#fff;border:none;padding:6px 10px;border-radius:6px;font-size:0.8rem;font-weight:700;cursor:pointer;">👁️ Mostrar Resumen al Paciente Antes de Firmar</button>
        <div id="resumenLecturaPaciente" style="margin-top:6px;font-size:0.8rem;color:#0f172a;"></div>
        <label style="margin-top:6px;font-weight:700;color:#0f172a;"><input type="checkbox" id="chkRatificaDJ" style="width:auto;"> El postulante/trabajador leyó y ratifica bajo juramento (Art. 254 LCT) los datos declarados.</label>
      </div>

      <label style="margin-top:8px;">✍️ Firma del Postulante / Trabajador (Con Dedo o Lápiz Táctil):</label>
      <canvas id="padFirmaExamen" width="340" height="110" style="border:2px solid #0284c7;border-radius:8px;background:#fff;width:100%;touch-action:none;"></canvas>
      <button type="button" onclick="limpiarFirmaExamen()" style="margin-top:4px;padding:5px 10px;border:none;border-radius:6px;background:#64748b;color:#fff;font-size:0.78rem;cursor:pointer;">🧹 Borrar Trazo</button>
    </div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:8px;margin-top:12px;">
      <button type="button" class="btn" style="margin:0;background:#16a34a;" onclick="procesarLegajoExamen('hco_pdf')">🖨️ Imprimir Legajo Completo (SMT)</button>
      <button type="button" class="btn" style="margin:0;background:#0284c7;" onclick="procesarLegajoExamen('apto_pdf')">🖨️ Imprimir Solo Certificado Aptitud</button>
      <button type="button" class="btn" style="margin:0;background:#1d4ed8;" onclick="procesarLegajoExamen('hco_word')">📄 Bajar Legajo Word (.doc)</button>
    </div>
  `;
  const selP = document.getElementById('exPlantilla');
  if (typeof PLANTILLAS_DOC !== 'undefined') PLANTILLAS_DOC.forEach(p => { const o = document.createElement('option'); o.value = p.id; o.innerText = p.nom; selP.appendChild(o); });
  activarPadExamen();
}

function calcularIMCExamen() {
  const t = parseFloat(document.getElementById('efTalla').value) || 0;
  const p = parseFloat(document.getElementById('efPeso').value) || 0;
  if (t > 0 && p > 0) {
    const imc = (p / (t * t)).toFixed(1);
    const cat = imc < 18.5 ? 'Bajo peso' : imc < 25 ? 'Normal' : imc < 30 ? 'Sobrepeso' : 'Obesidad';
    document.getElementById('efImc').value = `${imc} kg/m² (${cat})`;
  }
}

function mostrarResumenParaPaciente() {
  const pos = Array.from(document.querySelectorAll('.ant-chk:checked')).map(c => c.value);
  const antTxt = pos.length ? pos.join(', ') : 'Ningún antecedente patológico declarado';
  document.getElementById('resumenLecturaPaciente').innerHTML = `<b>Lectura para el Paciente:</b> Declara antecedentes: <u>${antTxt}</u>. Cirugías: <u>${document.getElementById('djCirugias').value || 'Ninguna'}</u>. Medicación: <u>${document.getElementById('djMedDeporte').value}</u>.`;
}

let ctxEx = null, dibEx = false;
function activarPadExamen() {
  const c = document.getElementById('padFirmaExamen'); if (!c) return;
  ctxEx = c.getContext('2d'); ctxEx.lineWidth = 2.2; ctxEx.lineCap = 'round'; ctxEx.strokeStyle = '#0f172a';
  const pos = e => { const r = c.getBoundingClientRect(); const cx = e.touches ? e.touches[0].clientX : e.clientX; const cy = e.touches ? e.touches[0].clientY : e.clientY; return { x: (cx - r.left) * (c.width / r.width), y: (cy - r.top) * (c.height / r.height) }; };
  c.addEventListener('pointerdown', e => { dibEx = true; const p = pos(e); ctxEx.beginPath(); ctxEx.moveTo(p.x, p.y); });
  c.addEventListener('pointermove', e => { if (!dibEx) return; const p = pos(e); ctxEx.lineTo(p.x, p.y); ctxEx.stroke(); });
  window.addEventListener('pointerup', () => { dibEx = false; });
}
function limpiarFirmaExamen() { const c = document.getElementById('padFirmaExamen'); if (c && ctxEx) ctxEx.clearRect(0, 0, c.width, c.height); }
window.addEventListener('DOMContentLoaded', iniciarExamenFisico);
