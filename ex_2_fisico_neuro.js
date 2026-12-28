// ex_2_fisico_neuro.js — Vitales (PAM Automática), Examen Físico por Aparatos y Neurológico/Vestibular
const APARATOS_EF = [
  { id: 'efCabeza', nom: 'Cabeza y Cuello', def: 'Normocéfalo, cuello cilíndrico, simétrico, sin adenopatías ni bocio, s/p' },
  { id: 'efBoca', nom: 'Dentadura y Prótesis', def: 'Piezas dentarias en buen estado de conservación, mucosas húmedas, sin prótesis' },
  { id: 'efMamas', nom: 'Glándulas Mamarias', def: 'Simétricas, sin nódulos palpables ni secreciones (o diferido según protocolo)' },
  { id: 'efResp', nom: 'Aparato Respiratorio', def: 'Tórax simétrico, buena entrada bilateral de aire, murmullo vesicular conservado, sin ruidos agregados' },
  { id: 'efCardio', nom: 'Aparato Cardiovascular', def: 'Ruidos cardíacos R1 y R2 normofonéticos en 4 focos, ritmo regular, sin soplos ni edemas periféricos' },
  { id: 'efAbd', nom: 'Abdomen y Región Anal', def: 'Abdomen blando, depresible, indoloro a la palpación superficial y profunda, RHA (+), región anal s/p' },
  { id: 'efHernias', nom: 'Pared Abdominal / Hernias', def: 'Orificios inguinales y umbilical continentes, maniobra de Valsalva negativa, sin hernias ni eventraciones' },
  { id: 'efMiembros', nom: 'Columna y Miembros (Osteoarticular)', def: 'Ejes vertebrales conservados, movilidad articular completa, pulsos periféricos presentes, marcha eubásica' },
  { id: 'efPiel', nom: 'Piel y Faneras', def: 'Normocoloreada, elástica, hidratada, sin lesiones dermatológicas agudas ni micosis activas' }
];

const PRUEBAS_NEURO = [
  'Signo de Romberg Simple (Equilibrio estático)',
  'Signo de Romberg Sensibilizado (Tándem ojos cerrados)',
  'Prueba Índice-Nariz / Talón-Rodilla (Coordinación)',
  'Marcha en Tándem y Prueba de Unterberger (Vestibular)',
  'Motilidad Ocular y Nistagmo Espontáneo / Provocado',
  'Pupilas (Isocóricas, reactivas) y Pares Craneales',
  'Reflejos Osteotendinosos (Bicipital, Rotuliano, Aquiliano)',
  'Fuerza Muscular (Escala Daniels 5/5) y Sensibilidad'
];

function iniciarEx2() {
  const cont = document.getElementById('zonaEx2Fisico'); if (!cont) return;

  let htmlAparatos = APARATOS_EF.map(a => `
    <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:6px 0;border-bottom:1px solid #e2e8f0;">
      <span style="width:195px;font-weight:700;font-size:0.82rem;">${a.nom}:</span>
      <select id="${a.id}_est" onchange="if(this.value==='Normal') document.getElementById('${a.id}_txt').value='${a.def}'; else document.getElementById('${a.id}_txt').focus();" style="width:115px;padding:6px;font-weight:700;">
        <option value="Normal">✅ Normal</option>
        <option value="Hallazgo">⚠️ Hallazgo</option>
      </select>
      <input type="text" id="${a.id}_txt" value="${a.def}" style="flex:1;min-width:220px;padding:6px;font-size:0.84rem;">
    </div>`).join('');

  let htmlNeuro = PRUEBAS_NEURO.map((n, i) => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:0.8rem;">
      <span>${n}</span>
      <select id="neuro_${i}" data-nom="${n}" style="width:120px;padding:4px;font-weight:700;">
        <option value="Normal / Negativo">✅ Normal</option>
        <option value="Positivo / Alterado">⚠️ Positivo (+)</option>
      </select>
    </div>`).join('');

  cont.innerHTML = `
    <div style="margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;">
      <strong>3. BIOMETRÍA Y SIGNOS VITALES (Cálculo Automático IMC y PAM)</strong>
      <div class="grid-calc" style="margin-top:8px;">
        <div><label>Talla (mts) *</label><input type="number" id="efTalla" step="0.01" value="1.70" oninput="calcularVitalesEx2()"></div>
        <div><label>Peso (kg) *</label><input type="number" id="efPeso" step="0.1" value="70" oninput="calcularVitalesEx2()"></div>
        <div><label>IMC (Automático)</label><input type="text" id="efImc" readonly value="24.2 kg/m² (Normal)"></div>
        <div><label>TA Sistólica (mmHg) *</label><input type="number" id="efPas" value="120" oninput="calcularVitalesEx2()"></div>
        <div><label>TA Diastólica (mmHg) *</label><input type="number" id="efPad" value="80" oninput="calcularVitalesEx2()"></div>
        <div><label>PAM Calculada (mmHg)</label><input type="text" id="efPam" readonly value="93 mmHg (Normal)"></div>
        <div><label>FC (lpm) *</label><input type="number" id="efFc" value="72"></div>
        <div><label>Frec. Resp. (rpm) *</label><input type="number" id="efFr" value="16"></div>
        <div><label>Saturación O2 (%) *</label><input type="number" id="efSat" value="98"></div>
        <div><label>Llenado Capilar *</label><select id="efCapilar"><option>&lt; 2 seg (Normal)</option><option>&gt; 2 seg (Enlentecido)</option></select></div>
        <div><label>Glucemia Capilar HGT (mg/dL)</label><input type="number" id="efHgt" value="90"></div>
      </div>
    </div>

    <div style="margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;">
      <strong>4. EXAMEN FÍSICO POR APARATOS (Predeterminado Normal — Editable ante Hallazgos)</strong>
      ${htmlAparatos}
    </div>

    <div style="margin-top:12px;padding:12px;border:1px solid #0284c7;border-radius:8px;background:rgba(2,132,199,0.04);">
      <strong>5. EXAMEN NEUROLÓGICO Y VESTIBULAR ESPECIAL (Altura / Conducción — Res. SRT 37/10)</strong>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:6px;margin-top:8px;">${htmlNeuro}</div>
      <input type="text" id="neuroObs" style="margin-top:8px;" placeholder="Observaciones neurológicas / vestibulares adicionales (opcional)...">
    </div>
  `;
}

function calcularVitalesEx2() {
  const t = parseFloat(document.getElementById('efTalla').value) || 0;
  const p = parseFloat(document.getElementById('efPeso').value) || 0;
  if (t > 0 && p > 0) {
    const imc = (p / (t * t)).toFixed(1);
    const cat = imc < 18.5 ? 'Bajo peso' : imc < 25 ? 'Normal' : imc < 30 ? 'Sobrepeso' : 'Obesidad';
    document.getElementById('efImc').value = `${imc} kg/m² (${cat})`;
  }
  const pas = parseFloat(document.getElementById('efPas').value) || 0;
  const pad = parseFloat(document.getElementById('efPad').value) || 0;
  if (pas > 0 && pad > 0) {
    const pam = Math.round(pad + (pas - pad) / 3);
    const estPam = pam > 105 ? '⚠️ Elevada' : pam < 70 ? '⚠️ Baja' : 'Normal';
    document.getElementById('efPam').value = `${pam} mmHg (${estPam})`;
  }
}
window.addEventListener('DOMContentLoaded', iniciarEx2);
