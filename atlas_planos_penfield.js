// atlas_planos_penfield.js — Láminas Anatómicas Detalladas Offline + Planos + Dermatomas + Penfield
const MAPA_DERMATOMAS_PENFIELD = {
  CABEZA: { reg: 'Cráneo / Rostro / Base Cráneo / Región Ocular', derm: 'Nervio Trigémino (V1, V2, V3) / Plexo Cervical C2–C3', penfield: 'Alta representación cortical facial/labial en Homúnculo de Penfield; alto impacto estético y funcional (Art. 90 CP).' },
  CUELLO: { reg: 'Cuello Anterior / Columna Cervical (C1–C7)', derm: 'Dermatomas Cervicales C2–C4', penfield: 'Región cervical cortical; riesgo de compromiso medular o plexual braquial.' },
  TORAX: { reg: 'Tórax / Parrilla Costal / Clavícula / Omóplato / Columna Dorsal', derm: 'Dermatomas Torácicos T1–T6 (T4 mamilar)', penfield: 'Representación troncal superior en giro poscentral.' },
  MANO_SUP: { reg: 'Miembro Superior (Húmero, Radio/Cúbito, Muñeca, Mano Tenar/Hipotenar y Dedos 1°–5°)', derm: 'Plexo Braquial: C5 (hombro), C6 (pulgar/radial), C7 (medio), C8 (meñique/cubital), T1', penfield: 'MÁXIMA REPRESENTACIÓN CORTICAL en el Homúnculo de Penfield (>30% de corteza motora/sensitiva): elevada incapacidad funcional (Baremo Dto. 659/96).' },
  ABDOMEN: { reg: 'Abdomen / Columna Lumbar (L1–L5) / Pelvis / Pubis', derm: 'Dermatomas T7–T12 (T10 umbilical) y L1 (inguinal)', penfield: 'Representación troncal inferior y lumbar en corteza medial.' },
  INF_PIE: { reg: 'Miembro Inferior (Fémur, Rodilla, Tibia/Peroné, Tobillo, Pie y Dedos 1°–5°)', derm: 'Plexo Lumbosacro: L2–L3 (muslo), L4 (rodilla), L5 (dorso pie), S1 (planta/talón)', penfield: 'Representación en lobulillo paracentral medial; impacto directo en bipedestación y marcha.' }
};

function renderizarControlesPlanos() {
  const cont = document.getElementById('controlesPlanosPenfield'); if (!cont) return;
  cont.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:5px;">
      <select id="selPlanoTisular" style="padding:5px;border-radius:6px;background:#fff;border:1px solid #64748b;">
        <option value="Piel y Faneras (Epidermis, Dermis Papilar/Reticular, Hipodermis y Anexos)">🧬 Plano 1: Piel y Faneras (Epidermis / Dermis / Hipodermis)</option>
        <option value="Tejido Conectivo, Fascia Superficial/Profunda y Aponeurosis">🕸️ Plano 2: Tejido Conectivo, Fascias y Aponeurosis</option>
        <option value="Tejido Muscular Estriado, Tendones y Vainas Sinoviales">💪 Plano 3: Tejido Muscular, Tendones y Vainas</option>
        <option value="Tejido Óseo, Periostio, Cartílago Articular y Ligamentos">🦴 Plano 4: Tejido Óseo, Periostio y Articulaciones</option>
        <option value="Aparato Circulatorio (Arterias, Venas y Microcirculación Capilar)">🩸 Sistema Circulatorio (Vasos Arteriales / Venosos)</option>
        <option value="Sistema Nervioso Periférico (Troncos Nerviosos, Plexos y Terminales)">⚡ Sistema Nervioso Periférico (Nervios / Plexos)</option>
        <option value="Sistema Linfático e Inmunológico (Vasos Linfáticos, Ganglios y Barrera Tisular)">🛡️ Sistema Linfático e Inmunológico (Ganglios / Linfa)</option>
      </select>
      <select id="selLateralidad3D" style="padding:5px;border-radius:6px;background:#fff;border:1px solid #64748b;">
        <option value="Derecho/a">Lateralidad: Derecho/a</option>
        <option value="Izquierdo/a">Lateralidad: Izquierdo/a</option>
        <option value="Bilateral / Línea Media">Lateralidad: Bilateral / Línea Media</option>
      </select>
    </div>
  `;
}

function redibujarLaminaPericial() {
  const c = document.getElementById('canvasAtlasPericial'); if (!c) return;
  const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height);
  if (imgFondoPericia) { x.drawImage(imgFondoPericia, 0, 0, c.width, c.height); }
  else {
    // 3 Vistas Anatómicas Detalladas Offline: Anterior (Piel+Órganos), Posterior (Esqueleto+Columna) y Mano Detallada
    const dibujarSilueta = (cx, esDorso) => {
      x.fillStyle = '#fde6d8'; x.strokeStyle = '#334155'; x.lineWidth = 1.6;
      x.beginPath(); x.ellipse(cx, 44, 22, 28, 0, 0, Math.PI * 2); x.fill(); x.stroke(); // Cabeza
      x.beginPath(); x.roundRect(cx - 44, 82, 88, 135, 22); x.fill(); x.stroke(); // Tronco
      [[-1, 1], [1, 1]].forEach(s => {
        x.beginPath(); x.roundRect(cx + s[0] * 46, 86, 22, 128, 10); x.fill(); x.stroke(); // Brazos/Manos
        x.beginPath(); x.roundRect(cx + s[0] * 18 - 14, 218, 28, 175, 12); x.fill(); x.stroke(); // Piernas/Pies
      });
      if (esDorso) {
        x.strokeStyle = '#0284c7'; for (let y = 78; y <= 210; y += 9) x.strokeRect(cx - 5, y, 10, 6); // Columna C-D-L-S
      } else {
        x.fillStyle = 'rgba(220,38,38,0.28)'; x.beginPath(); x.ellipse(cx - 18, 118, 14, 24, 0, 0, Math.PI * 2); x.ellipse(cx + 18, 118, 14, 24, 0, 0, Math.PI * 2); x.fill();
      }
    };
    dibujarSilueta(135, false); dibujarSilueta(365, true);
    // Mano Palmar/Dorsal Detallada a la derecha
    x.fillStyle = '#fde6d8'; x.strokeStyle = '#334155'; x.beginPath(); x.roundRect(545, 195, 115, 140, 20); x.fill(); x.stroke();
    [[495, 225, 48, 52], [552, 85, 18, 110], [578, 65, 18, 130], [604, 80, 18, 115], [630, 110, 16, 85]].forEach(d => { x.beginPath(); x.roundRect(d[0], d[1], d[2], d[3], 8); x.fill(); x.stroke(); });
    x.fillStyle = '#14223f'; x.font = 'bold 12px sans-serif';
    x.fillText('VISTA ANTERIOR (ÓRGANOS)', 58, 18); x.fillText('VISTA POSTERIOR (COLUMNA/ÓSEO)', 268, 18); x.fillText('MANO PALMAR / DEDOS', 535, 18);
  }
  pinesCanvas.forEach((p, idx) => {
    x.fillStyle = '#dc2626'; x.strokeStyle = '#fff'; x.lineWidth = 2.5;
    x.beginPath(); x.arc(p.x, p.y, 12, 0, Math.PI * 2); x.fill(); x.stroke();
    x.fillStyle = '#fff'; x.font = 'bold 11px sans-serif'; x.fillText(idx + 1, p.x - 3.5, p.y + 4);
  });
}

function activarClickLaminaPericial() {
  const c = document.getElementById('canvasAtlasPericial'); if (!c) return;
  c.addEventListener('pointerdown', e => {
    const r = c.getBoundingClientRect(), px = (e.clientX - r.left) * (c.width / r.width), py = (e.clientY - r.top) * (c.height / r.height);
    pinesCanvas.push({ x: px, y: py }); redibujarLaminaPericial();

    const claveZona = px > 475 ? 'MANO_SUP' : py < 75 ? 'CABEZA' : py < 95 ? 'CUELLO' : py < 160 ? ((px < 90 || (px > 180 && px < 320) || px > 410) ? 'MANO_SUP' : 'TORAX') : py < 220 ? 'ABDOMEN' : 'INF_PIE';
    const zInfo = MAPA_DERMATOMAS_PENFIELD[claveZona];
    const lat = document.getElementById('selLateralidad3D')?.value || 'Derecho/a';
    const plano = document.getElementById('selPlanoTisular')?.value || 'Piel y Faneras';
    const item = (typeof obtenerVademecumForense === 'function' ? obtenerVademecumForense() : [])[parseInt(document.getElementById('selLesion3D').value) || 0] || { titulo: 'Lesión Traumática', cie: 'T14.9', penal: 'Art. 89/90 CP', texto: '' };

    const relato = `[${item.titulo} | CIE-10: ${item.cie}] — Región: ${zInfo.reg} (${lat}).\n  ▸ Plano/Sistema: ${plano}.\n  ▸ Dermatoma: ${zInfo.derm}.\n  ▸ Homúnculo de Penfield: ${zInfo.penfield}\n  ▸ Semiología Forense (${item.penal}): ${item.texto}`;
    if (typeof listaLesionesForenses !== 'undefined') {
      listaLesionesForenses.push({ cie: item.cie, txt: relato });
      document.getElementById('txtVocabularioForense').value = listaLesionesForenses.map((l, i) => `${i + 1}) ${l.txt}`).join('\n\n');
    }
  });
}
