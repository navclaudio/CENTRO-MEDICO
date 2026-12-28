// ex_3_lab_scores_rx.js — Laboratorio (Valores Ref.), Scores Framingham/Epworth y Rx/Estudios
function iniciarEx3() {
  const cont = document.getElementById('zonaEx3LabScores'); if (!cont) return;

  cont.innerHTML = `
    <div style="margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;">
      <strong>6. LABORATORIO BÁSICO DE LEY Y PERFIL LIPÍDICO (Con Valores de Referencia — Sin Chagas/VIH)</strong>
      <div class="grid-calc" style="margin-top:8px;">
        <div><label>Hemograma / Hto / Hb <small>(Ref: Hto 36-50% | GB 4-10mil)</small></label><input type="text" id="labHemo" value="Normal (Hto/Hb/GB/Plaq dentro de rango)"></div>
        <div><label>Eritrosedimentación VSG <small>(Ref: &lt; 15-20 mm/1°h)</small></label><input type="text" id="labVsg" value="8 mm/1°h (Normal)"></div>
        <div><label>Glucemia Basal (mg/dL) <small>(Ref: 70–100 mg/dL)</small></label><input type="number" id="labGlu" value="88" oninput="calcularScoresLaborales()"></div>
        <div><label>Uremia / Creatininemia <small>(Ref: U 15-45 | Cr 0.6-1.3)</small></label><input type="text" id="labRenal" value="Urea 28 mg/dL | Creat 0.9 mg/dL (Normal)"></div>
        <div><label>Ácido Úrico (mg/dL) <small>(Ref: 2.5–7.0 mg/dL)</small></label><input type="text" id="labUrico" value="4.8 mg/dL (Normal)"></div>
        <div><label>Orina Completa <small>(Ref: Límpida, pH 5-7, sed. s/p)</small></label><input type="text" id="labOrina" value="Normal (Sin proteinuria ni hematuria)"></div>
        <div><label>Colesterol Total (mg/dL) <small>(Ref: &lt; 200 mg/dL)</small></label><input type="number" id="labCol" value="180" oninput="calcularScoresLaborales()"></div>
        <div><label>HDL Colesterol (mg/dL) <small>(Ref: &gt; 40-50 mg/dL)</small></label><input type="number" id="labHdl" value="50" oninput="calcularScoresLaborales()"></div>
        <div><label>LDL / Triglicéridos <small>(Ref: LDL &lt;130 | TG &lt;150 mg/dL)</small></label><input type="text" id="labTg" value="LDL 105 mg/dL | Triglicéridos 115 mg/dL (Normal)"></div>
        <div><label>Grupo Sanguíneo y Factor Rh</label><input type="text" id="labGrupo" value="O Positivo (+)"></div>
      </div>
    </div>

    <div style="margin-top:12px;padding:12px;border:1px solid #0284c7;border-radius:8px;background:rgba(2,132,199,0.04);">
      <strong>7. SCORES DE VALORACIÓN OCUPACIONAL (Riesgo Cardiovascular y Aptitud Conducción/Altura)</strong>
      <div class="grid-calc" style="margin-top:8px;">
        <div><label>Score Framingham (Riesgo CV 10 años — Auto)</label><input type="text" id="scoreFramingham" readonly value="Bajo Riesgo (< 5%)"></div>
        <div><label>Escala Somnolencia Epworth (Choferes/Altura)</label>
          <select id="scoreEpworth">
            <option value="0-7 pts (Normal — Sin somnolencia diurna)">0–7 pts: Normal (Sin somnolencia)</option>
            <option value="8-9 pts (Somnolencia leve — Observar)">8–9 pts: Somnolencia leve</option>
            <option value="10-15 pts (Moderada — Evaluar polisomnografía)">10–15 pts: Moderada (Riesgo conducción)</option>
            <option value="16-24 pts (Grave — Contraindica altura/conducción)">16–24 pts: Grave (Contraindica tarea crítica)</option>
          </select>
        </div>
        <div><label>Capacidad Funcional Ergonómica (Res. 886/15)</label>
          <select id="scoreErgo">
            <option value="Sin limitación de carga ni bipedestación">Sin limitación física</option>
            <option value="Tareas livianas / Carga máx. 10 kg">Tareas livianas (Carga máx. 10 kg)</option>
            <option value="Exclusivo tareas administrativas / sedentarias">Exclusivo sedentario / administrativo</option>
          </select>
        </div>
      </div>
    </div>

    <div style="margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;">
      <strong>8. RADIOLOGÍA, AUDIOMETRÍA, AGUDEZA VISUAL Y ESTUDIOS COMPLEMENTARIOS</strong>
      <div class="grid-calc" style="margin-top:8px;">
        <div><label>Rx Tórax Frente (OIT / Campos Pulmonares)</label><input type="text" id="rxTorax" value="Campos pulmonares libres, índice cardiotorácico normal (s/p)"></div>
        <div><label>Rx Columna Lumbosacra F y P</label><input type="text" id="rxColumna" value="Eje conservado, cuerpos vertebrales y espacios s/p"></div>
        <div><label>Rx Columna Cervical / Pelvis / Otras</label><input type="text" id="rxOtras" value="No solicitada / Sin hallazgos patológicos"></div>
        <div><label>Audiometría Tonal (Oído Derecho — OD)</label><input type="text" id="audOd" value="OD: Audición bilateral conservada (≤ 25 dB)"></div>
        <div><label>Audiometría Tonal (Oído Izquierdo — OI)</label><input type="text" id="audOi" value="OI: Audición bilateral conservada (≤ 25 dB)"></div>
        <div><label>Agudeza Visual (VC / VL / Ishihara Cromática)</label><input type="text" id="agVisual" value="OD 10/10 | OI 10/10 (VC/VL) | Test Ishihara Normal"></div>
        <div><label>Electrocardiograma (ECG) / Ergometría</label><input type="text" id="estEcg" value="Ritmo sinusal normal, eje conservado, sin signos de isquemia"></div>
        <div><label>Espirometría Computarizada (CVF / VEF1)</label><input type="text" id="estEspiro" value="Patrón ventilatorio normal (CVF y VEF1 > 80%)"></div>
      </div>
    </div>
  `;
  calcularScoresLaborales();
}

function calcularScoresLaborales() {
  const col = parseFloat(document.getElementById('labCol')?.value) || 180;
  const hdl = parseFloat(document.getElementById('labHdl')?.value) || 50;
  const pas = parseFloat(document.getElementById('efPas')?.value) || 120;
  const fuma = document.getElementById('dj6_resp')?.value === 'SÍ';
  const dni = document.getElementById('exDni')?.value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  const edad = t ? parseInt(t.edad) || 35 : 35;

  let pts = 0;
  if (edad >= 45) pts += 3; if (edad >= 55) pts += 3;
  if (col >= 200) pts += 2; if (col >= 240) pts += 3;
  if (hdl < 40) pts += 2;
  if (pas >= 140) pts += 2; if (pas >= 160) pts += 3;
  if (fuma) pts += 3;

  const pct = pts <= 2 ? '< 5% (Bajo Riesgo)' : pts <= 5 ? '6% – 10% (Riesgo Leve)' : pts <= 8 ? '11% – 20% (Riesgo Moderado)' : '> 20% (Alto Riesgo CV)';
  const el = document.getElementById('scoreFramingham');
  if (el) el.value = pct;
}
window.addEventListener('DOMContentLoaded', iniciarEx3);
