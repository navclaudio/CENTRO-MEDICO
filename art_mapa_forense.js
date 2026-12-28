// art_mapa_forense.js — Láminas Esqueléticas Cuerpo y Mano (Palmar/Dorsal) + Trazado Táctil Multi-Lesión
function iniciarLaminasForenses() {
  const cont = document.getElementById('zonaLaminasForenses');
  if (!cont) return;

  cont.innerHTML = `
    <div style="margin-top:10px;padding:10px;border:1.5px solid #14223f;border-radius:8px;background:#fff;">
      <strong style="color:#14223f;">🦴 2. MAPA ESQUELÉTICO Y DE MANO (MARCAR CON DEDO O LÁPIZ MÚLTIPLES LESIONES)</strong>
      <div class="grid-calc" style="margin-top:6px;">
        <div><label>1° Elegí Tipo de Lesión (Patitó / Bonnet)</label>
          <select id="selTipoLesionForense">
            <option value="INCISA">🔪 Herida Incisa / Cortante (Dibuja Línea —)</option>
            <option value="CONTUSO_CORT">🪓 Herida Contuso-Cortante (Dibuja Línea —)</option>
            <option value="CONTUSION">🟣 Contusión / Equimosis / Hematoma (Dibuja X)</option>
            <option value="EXCORIACION">🩹 Excoriación / Erosión (Dibuja X)</option>
            <option value="FRACTURA">🦴 Fractura / Luxación Ósea (Dibuja O)</option>
            <option value="QUEMADURA">🔥 Quemadura Benaim (Dibuja O)</option>
          </select>
        </div>
        <div><label>2° Región Anatómica (Auto al tocar o elegir)</label>
          <select id="selRegionAnatomica">
            <optgroup label="Cabeza, Cuello y Columna">
              <option>Cráneo (Bóveda / Cuero Cabelludo)</option><option>Rostro / Región Facial / Ocular</option><option>Base de Cráneo / Región Mastoidea</option>
              <option>Cuello Anterior / Columna Cervical (C1–C7)</option><option>Columna Dorsal / Torácica (D1–D12)</option><option>Columna Lumbar (L1–L5) / Sacro-Coxígea</option>
            </optgroup>
            <optgroup label="Tórax, Abdomen y Pelvis">
              <option>Clavícula / Región Acromioclavicular</option><option>Omóplato / Región Escapular</option><option>Tórax Anterior / Parrilla Costal / Esternón</option>
              <option>Abdomen (Epigastrio / Hipocondrios / Fosas)</option><option>Cadera / Pelvis / Pubis / Región Inguinal</option>
            </optgroup>
            <optgroup label="Miembro Superior (Huesos y Articulaciones)">
              <option>Hombro / Brazo (Diáfisis Humeral)</option><option>Codo (Olécranon / Epicóndilo)</option>
              <option>Antebrazo — Borde Radial (Radio)</option><option>Antebrazo — Borde Cubital (Cúbito)</option><option>Muñeca / Carpo</option>
            </optgroup>
            <optgroup label="Mano Detallada (Terminología Forense)">
              <option>Mano — Cara Palmar / Volar (Eminencia Tenar)</option><option>Mano — Cara Palmar / Volar (Eminencia Hipotenar)</option>
              <option>Mano — Palma Central / Región Metacarpiana</option><option>Mano — Cara Dorsal</option>
              <option>1° Dedo (Pulgar) — Falange Proximal / Distal</option><option>2° Dedo (Índice) — Falange Prox./Media/Distal</option>
              <option>3° Dedo (Mayor/Medio) — Falange Prox./Media/Distal</option><option>4° Dedo (Anular) — Falange Prox./Media/Distal</option><option>5° Dedo (Meñique) — Falange Prox./Media/Distal</option>
            </optgroup>
            <optgroup label="Miembro Inferior (Huesos y Articulaciones)">
              <option>Muslo (Diáfisis Femoral)</option><option>Rodilla (Rótula / Meseta Tibial)</option>
              <option>Pierna — Cara Anterior/Interna (Tibia)</option><option>Pierna — Cara Externa (Peroné)</option><option>Tobillo (Maléolo Interno/Externo)</option><option>Pie (Tarso / Metatarso / Dedos 1° a 5°)</option>
            </optgroup>
          </select>
        </div>
        <div><label>Lateralidad</label><select id="selLateralidad"><option>Derecho/a</option><option>Izquierdo/a</option><option>Bilateral / Línea Media</option></select></div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:8px;">
        <div style="text-align:center;"><small><b>🦴 Esqueleto Corporal (Tocar para marcar)</b></small><br><canvas id="cvCuerpo" width="210" height="260" style="border:1.5px solid #94a3b8;border-radius:8px;background:#f8fafc;touch-action:none;"></canvas></div>
        <div style="text-align:center;"><small><b>🖐️ Mano Palmar / Volar y Dedos (Tocar)</b></small><br><canvas id="cvMano" width="210" height="260" style="border:1.5px solid #94a3b8;border-radius:8px;background:#f8fafc;touch-action:none;"></canvas></div>
      </div>

      <div style="display:flex;gap:8px;margin-top:6px;flex-wrap:wrap;">
        <button type="button" onclick="agregarLesionManual()" style="background:#0284c7;color:#fff;border:none;padding:6px 10px;border-radius:6px;font-size:0.78rem;font-weight:700;cursor:pointer;">➕ Agregar Lesión Seleccionada</button>
        <button type="button" onclick="limpiarLaminasForenses()" style="background:#64748b;color:#fff;border:none;padding:6px 10px;border-radius:6px;font-size:0.78rem;cursor:pointer;">🧹 Limpiar Láminas y Lista</button>
      </div>

      <div id="listaLesionesHtml" style="margin-top:8px;font-size:0.8rem;"></div>
      <label style="margin-top:6px;">Diagnóstico Presuntivo + Código CIE-10 (Consolidado Auto)</label>
      <input type="text" id="diagPresuntivoCie" value="Sin lesiones marcadas aún">
    </div>
  `;
  dibujarBaseEsqueleto(); dibujarBaseMano();
  activarToqueLamina('cvCuerpo', 'cuerpo'); activarToqueLamina('cvMano', 'mano');
}

function dibujarBaseEsqueleto() {
  const c = document.getElementById('cvCuerpo'); if (!c) return; const x = c.getContext('2d');
  x.clearRect(0, 0, c.width, c.height);
  // Silueta corporal sombreada
  x.fillStyle = '#e2e8f0'; x.strokeStyle = '#64748b'; x.lineWidth = 1.5;
  x.beginPath(); x.ellipse(105, 24, 15, 19, 0, 0, Math.PI * 2); x.fill(); x.stroke(); // Cabeza
  x.beginPath(); x.roundRect(76, 46, 58, 86, 14); x.fill(); x.stroke(); // Tronco
  // Órganos internos translúcidos (Pulmones, Corazón, Hígado, Estómago)
  x.fillStyle = 'rgba(244,114,182,0.35)'; x.beginPath(); x.ellipse(92, 70, 10, 16, 0, 0, Math.PI * 2); x.ellipse(118, 70, 10, 16, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = 'rgba(220,38,38,0.5)'; x.beginPath(); x.arc(109, 73, 7, 0, Math.PI * 2); x.fill();
  x.fillStyle = 'rgba(180,83,9,0.4)'; x.beginPath(); x.ellipse(93, 96, 12, 7, 0, 0, Math.PI * 2); x.fill();
  // Columna vertebral segmentada (C, D, L, S) y Costillas
  x.strokeStyle = '#1e293b'; x.lineWidth = 2;
  for (let y = 44; y <= 126; y += 6) { x.strokeRect(102, y, 6, 4); }
  for (let y = 56; y <= 84; y += 7) { x.beginPath(); x.moveTo(82, y); x.lineTo(128, y); x.stroke(); }
  // Clavículas, Pelvis, Húmero, Radio/Cúbito separados, Fémur, Tibia/Peroné separados
  x.beginPath(); x.moveTo(74, 48); x.lineTo(136, 48); // Clavículas
  x.moveTo(84, 126); x.lineTo(126, 126); x.lineTo(118, 136); x.lineTo(92, 136); x.closePath(); // Pelvis
  x.moveTo(74, 50); x.lineTo(60, 95); x.moveTo(60, 95); x.lineTo(48, 142); x.moveTo(63, 96); x.lineTo(53, 142); // Brazo/Antebrazo Der
  x.moveTo(136, 50); x.lineTo(150, 95); x.moveTo(150, 95); x.lineTo(162, 142); x.moveTo(147, 96); x.lineTo(157, 142); // Brazo/Antebrazo Izq
  x.moveTo(92, 136); x.lineTo(86, 190); x.moveTo(86, 190); x.lineTo(83, 246); x.moveTo(89, 190); x.lineTo(88, 246); // Muslo/Pierna Der
  x.moveTo(118, 136); x.lineTo(124, 190); x.moveTo(124, 190); x.lineTo(127, 246); x.moveTo(121, 190); x.lineTo(122, 246); // Muslo/Pierna Izq
  x.stroke();
  x.fillStyle = '#0f172a'; x.font = 'bold 9px sans-serif'; x.fillText('DER', 22, 18); x.fillText('IZQ', 165, 18);
}

function dibujarBaseMano() {
  const c = document.getElementById('cvMano'); if (!c) return; const x = c.getContext('2d');
  x.clearRect(0, 0, c.width, c.height);
  x.fillStyle = '#fef3c7'; x.strokeStyle = '#334155'; x.lineWidth = 1.6;
  x.beginPath(); x.roundRect(70, 122, 70, 88, 14); x.fill(); x.stroke(); // Palma
  // Eminencias Tenar e Hipotenar
  x.fillStyle = 'rgba(2,132,199,0.18)'; x.beginPath(); x.ellipse(88, 168, 14, 30, -0.15, 0, Math.PI * 2); x.fill(); x.stroke();
  x.fillStyle = 'rgba(16,185,129,0.18)'; x.beginPath(); x.ellipse(126, 168, 11, 28, 0.1, 0, Math.PI * 2); x.fill(); x.stroke();
  // 5 Dedos con líneas articulares de falanges (Proximal, Media, Distal)
  [[42, 142, 28, 36, 158], [76, 52, 12, 70, 75, 98], [95, 38, 12, 84, 65, 92], [114, 48, 12, 74, 72, 96], [132, 68, 11, 54, 86, 104]].forEach(d => {
    x.fillStyle = '#fef3c7'; x.beginPath(); x.roundRect(d[0], d[1], d[2], d[3], 5); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(d[0], d[4]); x.lineTo(d[0] + d[2], d[4]); if (d[5]) { x.moveTo(d[0], d[5]); x.lineTo(d[0] + d[2], d[5]); } x.stroke();
  });
  x.fillStyle = '#0f172a'; x.font = 'bold 8px sans-serif';
  x.fillText('TENAR', 72, 170); x.fillText('HIPOT.', 113, 170); x.fillText('1°Pulgar', 22, 136);
  x.fillText('2°', 78, 46); x.fillText('3°', 97, 33); x.fillText('4°', 116, 43); x.fillText('5°', 133, 63);
}


function activarToqueLamina(idCanvas, tipoLamina) {
  const c = document.getElementById(idCanvas); if (!c) return;
  c.addEventListener('pointerdown', e => {
    const r = c.getBoundingClientRect(), px = (e.clientX - r.left) * (c.width / r.width), py = (e.clientY - r.top) * (c.height / r.height);
    if (tipoLamina === 'mano') {
      document.getElementById('selRegionAnatomica').value = py < 125 ? (px < 70 ? '1° Dedo (Pulgar) — Falange Proximal / Distal' : px < 92 ? '2° Dedo (Índice) — Falange Prox./Media/Distal' : px < 110 ? '3° Dedo (Mayor/Medio) — Falange Prox./Media/Distal' : px < 128 ? '4° Dedo (Anular) — Falange Prox./Media/Distal' : '5° Dedo (Meñique) — Falange Prox./Media/Distal') : (px < 105 ? 'Mano — Cara Palmar / Volar (Eminencia Tenar)' : 'Mano — Cara Palmar / Volar (Eminencia Hipotenar)');
    } else {
      document.getElementById('selLateralidad').value = px < 92 ? 'Derecho/a' : px > 118 ? 'Izquierdo/a' : 'Bilateral / Línea Media';
      document.getElementById('selRegionAnatomica').value = py < 38 ? 'Cráneo (Bóveda / Cuero Cabelludo)' : py < 52 ? 'Cuello Anterior / Columna Cervical (C1–C7)' : py < 96 ? (px < 72 || px > 138 ? 'Hombro / Brazo (Diáfisis Humeral)' : 'Tórax Anterior / Parrilla Costal / Esternón') : py < 130 ? (px < 72 || px > 138 ? 'Antebrazo — Borde Radial (Radio)' : 'Abdomen (Epigastrio / Hipocondrios / Fosas)') : py < 185 ? 'Muslo (Diáfisis Femoral)' : 'Pierna — Cara Anterior/Interna (Tibia)';
    }
    const tipo = document.getElementById('selTipoLesionForense').value, marca = SEMIOLOGIA_LEGAL[tipo].marca, ctx = c.getContext('2d');
    ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2.5; ctx.beginPath();
    if (marca === 'LINEA') { ctx.moveTo(px - 10, py - 5); ctx.lineTo(px + 10, py + 5); }
    else if (marca === 'X') { ctx.moveTo(px - 7, py - 7); ctx.lineTo(px + 7, py + 7); ctx.moveTo(px + 7, py - 7); ctx.lineTo(px - 7, py + 7); }
    else { ctx.arc(px, py, 8, 0, Math.PI * 2); }
    ctx.stroke();
    agregarLesionManual();
  });
}

function agregarLesionManual() {
  const k = document.getElementById('selTipoLesionForense').value, info = SEMIOLOGIA_LEGAL[k];
  const reg = document.getElementById('selRegionAnatomica').value, lat = document.getElementById('selLateralidad').value;
  listaLesionesForenses.push({ cie: info.cie, txt: `[${info.nom} — ${reg} (${lat})]: ${info.desc}` });
  document.getElementById('listaLesionesHtml').innerHTML = listaLesionesForenses.map((l, i) => `<div style="padding:5px;border-bottom:1px solid #e2e8f0;"><b>${i + 1}.</b> ${l.txt}</div>`).join('');
  document.getElementById('diagPresuntivoCie').value = listaLesionesForenses.map(l => l.cie).filter((v, i, a) => a.indexOf(v) === i).join(' + ') + ' — Politraumatismo / Lesiones múltiples documentadas';
  if (typeof redactarEmergenciaIA === 'function') redactarEmergenciaIA();
}

function limpiarLaminasForenses() { listaLesionesForenses = []; document.getElementById('listaLesionesHtml').innerHTML = ''; document.getElementById('diagPresuntivoCie').value = 'Sin lesiones marcadas aún'; dibujarBaseEsqueleto(); dibujarBaseMano(); }
window.addEventListener('DOMContentLoaded', iniciarLaminasForenses);
