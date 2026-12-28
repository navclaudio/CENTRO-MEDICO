// hco_visita.js — Historia Clínica Ocupacional, Consentimiento y Cierre Inmutable
function iniciarModuloHCO() {
  const cont = document.getElementById('area5');
  if (!cont) return;

  const box = document.createElement('div');
  box.style.cssText = 'margin-top:15px; padding-top:15px; border-top:2px solid #0284c7;';
  box.innerHTML = `
    <h3 style="margin:0 0 10px 0; color:#0369a1;">📋 Nueva Evolución HCO y Consentimiento (Ley 26.529)</h3>
    <label>Trabajador (Apellido, Nombre y DNI / CUIL)</label>
    <input type="text" id="hcoPaciente" placeholder="Ej: Pérez, Juan Carlos — DNI 30.123.456">
    <label>Empresa / Sector / Puesto (Salta)</label>
    <input type="text" id="hcoSector" placeholder="Ej: Planta Industrial — Operario de Línea">
    <label>Motivo / Evolución Clínica (Confidencial — Secreto Médico Art. 156 CP)</label>
    <textarea id="hcoEvolucion" rows="3" style="width:100%;padding:10px;border-radius:8px;border:1px solid #cbd5e1;font-size:0.95rem;" placeholder="Anamnesis, signos vitales, examen físico e indicaciones..."></textarea>

    <div style="margin-top:12px; padding:10px; border:1px solid #0284c7; border-radius:8px; background:rgba(2,132,199,0.06);">
      <small style="display:block; margin-bottom:6px; font-weight:600;">
        ⚖️ <b>Consentimiento Informado (Ley 26.529):</b> Declaro haber sido informado sobre el acto médico/ocupacional y autorizo su registro confidencial.
      </small>
      <label>✍️ Firma Táctil del Trabajador / Paciente:</label>
      <canvas id="padFirmaPaciente" width="320" height="110" style="border:2px dashed #0284c7; border-radius:8px; background:#fff; width:100%; touch-action:none;"></canvas>
      <button type="button" onclick="limpiarFirmaPaciente()" style="margin-top:4px;padding:6px 12px;border:none;border-radius:6px;background:#64748b;color:#fff;font-size:0.8rem;cursor:pointer;">🧹 Borrar Firma Paciente</button>
    </div>

    <button class="btn" style="background:#16a34a;margin-top:12px;" onclick="cerrarYGuardarHCO()">🔒 Cerrar y Guardar Historia Clínica (Sellar con GPS y Hash)</button>
    <div id="historialHCO" style="margin-top:18px;"></div>
  `;
  cont.appendChild(box);
  activarPadPaciente();
  renderizarHistorialHCO();
}

let ctxPac = null, dibujandoPac = false;
function activarPadPaciente() {
  const c = document.getElementById('padFirmaPaciente');
  if (!c) return;
  ctxPac = c.getContext('2d');
  ctxPac.lineWidth = 2.2; ctxPac.lineCap = 'round'; ctxPac.strokeStyle = '#0f172a';
  const pos = e => {
    const r = c.getBoundingClientRect();
    const cx = e.touches ? e.touches[0].clientX : e.clientX;
    const cy = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: (cx - r.left) * (c.width / r.width), y: (cy - r.top) * (c.height / r.height) };
  };
  c.addEventListener('pointerdown', e => { dibujandoPac = true; const p = pos(e); ctxPac.beginPath(); ctxPac.moveTo(p.x, p.y); });
  c.addEventListener('pointermove', e => { if (!dibujandoPac) return; const p = pos(e); ctxPac.lineTo(p.x, p.y); ctxPac.stroke(); });
  window.addEventListener('pointerup', () => { dibujandoPac = false; });
}

function limpiarFirmaPaciente() {
  const c = document.getElementById('padFirmaPaciente');
  if (c && ctxPac) ctxPac.clearRect(0, 0, c.width, c.height);
}
