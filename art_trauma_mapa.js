// art_trauma_mapa.js — Vitales, RTS (ACS), Benaim/Garcés (SACPER) y Redactor Médico-Legal (Patitó/Bonnet/Rojas)
let listaLesionesForenses = [];

const SEMIOLOGIA_LEGAL = {
  INCISA: { nom: 'Herida Incisa / Cortante', marca: 'LINEA', cie: 'T14.1', desc: 'Solución de continuidad de bordes netos, regulares y lineales, sin puentes de tejido, con extremos angulados (colas), compatible con mecanismo cortante (Patitó / Bonnet).' },
  CONTUSO_CORT: { nom: 'Herida Contuso-Cortante', marca: 'LINEA', cie: 'T14.1', desc: 'Solución de continuidad de bordes irregulares, contundidos, equimóticos y deshilachados, compatible con traumatismo contuso-cortante (Nerio Rojas).' },
  CONTUSION: { nom: 'Contusión / Equimosis / Hematoma', marca: 'X', cie: 'T14.0', desc: 'Lesión contusa cerrada con infiltración hemática subcutánea (equimosis/hematoma) y tumefacción local, sin solución de continuidad epidérmica.' },
  EXCORIACION: { nom: 'Excoriación / Erosión Apergaminada', marca: 'X', cie: 'T14.0', desc: 'Pérdida traumática de capas superficiales de la epidermis con costra serohemática, compatible con mecanismo de roce o fricción tangencial.' },
  FRACTURA: { nom: 'Fractura / Luxación Osteoarticular', marca: 'O', cie: 'T14.2', desc: 'Deformidad anatómica, edema local, dolor exquisito e impotencia funcional, compatible con lesión osteoarticular traumática.' },
  QUEMADURA: { nom: 'Quemadura Térmica / Química (Benaim)', marca: 'O', cie: 'T30.0', desc: 'Lesión dermoepidérmica por agente térmico/químico clasificada según profundidad de Benaim (SACPER).' }
};

function iniciarTraumaYMapa() {
  const ref = document.getElementById('zonaEmergenciasParte2');
  if (!ref || document.getElementById('panelTraumaMapa')) return;

  const box = document.createElement('div');
  box.id = 'panelTraumaMapa';
  box.style.cssText = 'margin-top:10px;padding:10px;border:1.5px solid #0284c7;border-radius:8px;background:#f8fafc;font-size:0.82rem;';
  box.innerHTML = `
    <strong style="color:#0369a1;">🩺 1. PARÁMETROS VITALES Y SCORES DE TRAUMA / QUEMADOS (ACS • BENAIM SACPER • SRT)</strong>
    <div class="grid-calc" style="margin-top:6px;">
      <div><label>TA Sistólica (mmHg)</label><input type="number" id="tvPas" value="120" oninput="calcularScoresTrauma()"></div>
      <div><label>TA Diastólica (mmHg)</label><input type="number" id="tvPad" value="80" oninput="calcularScoresTrauma()"></div>
      <div><label>FC (lpm)</label><input type="number" id="tvFc" value="76" oninput="calcularScoresTrauma()"></div>
      <div><label>FR (rpm)</label><input type="number" id="tvFr" value="16" oninput="calcularScoresTrauma()"></div>
      <div><label>SatO2 (%)</label><input type="number" id="tvSat" value="98"></div>
      <div><label>Temp (°C) / HGT (mg/dL)</label><input type="text" id="tvTempHgt" value="36.5 °C | 95 mg/dL"></div>
      <div><label>Glasgow (3–15 pts)</label><input type="number" id="tvGcs" value="15" min="3" max="15" oninput="calcularScoresTrauma()"></div>
      <div><label>RTS (ACS) + Índice Shock</label><input type="text" id="resScoreRTS" readonly value="RTS 12/12 (Estable) | Shock Idx: 0.63"></div>
    </div>

    <div class="grid-calc" style="margin-top:8px;">
      <div><label>Forma del Accidente (Tabla SRT)</label>
        <select id="srtForma">
          <option value="Caída de personas a distinto nivel (Altura)">Caída a distinto nivel (Altura)</option>
          <option value="Caída de personas al mismo nivel / Resbalón">Caída al mismo nivel / Resbalón</option>
          <option value="Golpeado por objeto móvil / Caída de objetos">Golpeado por objeto / Caída objeto</option>
          <option value="Atrapamiento por o entre objetos / Maquinaria">Atrapamiento en maquinaria / prensado</option>
          <option value="Esfuerzo físico excesivo / Falso movimiento">Sobreesfuerzo / Falso movimiento</option>
          <option value="Exposición a temperaturas extremas / Fuego / Químicos">Quemadura térmica / química / arco eléctrico</option>
          <option value="Accidente de tránsito / Vehículo (In Itinere / Ruta)">Accidente vehicular / tránsito</option>
        </select>
      </div>
      <div><label>Clasificación Benaim (SACPER) + % SCQ</label>
        <div style="display:flex;gap:4px;">
          <select id="benaimTipo" onchange="calcularScoresTrauma()"><option value="0">Sin Quemadura</option><option value="1">Benaim Tipo A (Superficial)</option><option value="2">Benaim Tipo AB (Intermedia)</option><option value="3">Benaim Tipo B (Profunda)</option></select>
          <input type="number" id="benaimScq" value="0" min="0" max="100" placeholder="%SCQ" style="width:70px;" oninput="calcularScoresTrauma()">
        </div>
      </div>
      <div><label>Gravedad Quemado (Garcés / SACPER)</label><input type="text" id="resGarces" readonly value="No aplica (0% SCQ)"></div>
    </div>
    <div id="zonaLaminasForenses"></div>
  `;
  ref.parentNode.insertBefore(box, ref);
}

function calcularScoresTrauma() {
  const pas = parseFloat(document.getElementById('tvPas').value) || 120, fc = parseFloat(document.getElementById('tvFc').value) || 76, fr = parseFloat(document.getElementById('tvFr').value) || 16, gcs = parseInt(document.getElementById('tvGcs').value) || 15;
  const pGcs = gcs >= 13 ? 4 : gcs >= 9 ? 3 : gcs >= 6 ? 2 : gcs >= 4 ? 1 : 0;
  const pPas = pas > 89 ? 4 : pas >= 76 ? 3 : pas >= 50 ? 2 : pas >= 1 ? 1 : 0;
  const pFr = (fr >= 10 && fr <= 29) ? 4 : fr > 29 ? 3 : fr >= 6 ? 2 : fr >= 1 ? 1 : 0;
  const rts = pGcs + pPas + pFr, shockIdx = (fc / pas).toFixed(2);
  document.getElementById('resScoreRTS').value = 'RTS ' + rts + '/12 (' + (rts < 11 ? '⚠️ CRÍTICO' : 'Estable') + ') | Shock: ' + shockIdx + (shockIdx > 0.9 ? ' 🚨' : '');
  if (rts < 11 || shockIdx > 0.9) document.getElementById('artTriage').value = 'ROJO — Emergencia Crítica (Código Rojo / Traslado inmediato)';

  const bTipo = parseInt(document.getElementById('benaimTipo').value) || 0, scq = parseFloat(document.getElementById('benaimScq').value) || 0;
  if (bTipo > 0 && scq > 0) {
    const garces = 40 + (scq * bTipo);
    const grp = garces <= 60 ? 'Grupo I (Leve)' : garces <= 90 ? 'Grupo II (Moderado)' : garces <= 120 ? 'Grupo III (Grave)' : 'Grupo IV (Crítico)';
    document.getElementById('resGarces').value = 'Garcés ' + garces + ' pts — ' + grp + ' (' + scq + '% SCQ)';
    if (garces > 60) document.getElementById('artTriage').value = 'ROJO — Emergencia Crítica (Código Rojo / Traslado inmediato)';
  } else document.getElementById('resGarces').value = 'No aplica (0% SCQ)';
}
window.addEventListener('DOMContentLoaded', iniciarTraumaYMapa);
