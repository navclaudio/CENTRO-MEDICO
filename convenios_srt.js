// convenios_srt.js — Modalidades de Convenio, Horas Hombre Editables e Índices Oficiales SRT
function iniciarConveniosSRT() {
  const card = document.getElementById('cardCalculadoraLegal');
  const resBox = document.getElementById('resLegal');
  if (!card || !resBox) return;

  const panel = document.createElement('div');
  panel.style.cssText = 'margin-top:12px; padding-top:12px; border-top:1px dashed #0284c7;';
  panel.innerHTML = `
    <div class="grid-calc">
      <div>
        <label>Modalidad / Convenio Colectivo</label>
        <select id="modConvenio" onchange="aplicarModalidadConvenio()">
          <option value="std">1. Estándar LCT (22 días × 8 hs/día)</option>
          <option value="mineria">2. Minería / Roster 14×14 (15 días × 12 hs)</option>
          <option value="comercio">3. Comercio / Servicios (24 días × 8 hs)</option>
          <option value="visitas">4. Abono por Visitas (Sin exigencia fija Dto. 1338)</option>
          <option value="manual">5. Personalizado / Otro Convenio (Editar manual)</option>
        </select>
      </div>
      <div>
        <label>Total Horas Hombre Trabajadas (HHT Mes) ✏️</label>
        <input type="number" id="hhtMes" value="82720" min="1" oninput="calcularIndicesSRT()">
      </div>
      <div>
        <label>Siniestros / Accidentes con Baja (Mes)</label>
        <input type="number" id="siniestrosMes" value="2" min="0" oninput="calcularIndicesSRT()">
      </div>
      <div>
        <label>Visitas Médicas Pactadas/Mes (Si es por visita)</label>
        <input type="number" id="visitasMes" value="4" min="0" oninput="calcularIndicesSRT()">
      </div>
    </div>
    <div id="resSRT" style="margin-top:10px;padding:12px;background:#f0fdf4;border-left:4px solid #16a34a;border-radius:8px;font-size:0.86rem;color:#14532d;"></div>
    <div style="margin-top:8px;font-size:0.78rem;color:#475569;">
      <b>📐 Fórmulas Oficiales SRT:</b> 
      <code>IF = (Siniestros × 1.000.000) ÷ HHT</code> | 
      <code>IG = (Días Perdidos × 1.000) ÷ HHT</code> | 
      <code>II = (Siniestros × 1.000) ÷ Nómina Total</code>
    </div>
  `;
  card.insertBefore(panel, resBox);
  aplicarModalidadConvenio();
}

function aplicarModalidadConvenio() {
  const mod = document.getElementById('modConvenio').value;
  const prod = parseInt(document.getElementById('prod').value) || 0;
  const admin = parseInt(document.getElementById('admin').value) || 0;
  const nomina = prod + admin;
  const dLab = document.getElementById('diasLab');
  const hht = document.getElementById('hhtMes');

  if (mod === 'std') { dLab.value = 22; hht.value = nomina * 22 * 8; }
  else if (mod === 'mineria') { dLab.value = 15; hht.value = nomina * 15 * 12; }
  else if (mod === 'comercio') { dLab.value = 24; hht.value = nomina * 24 * 8; }
  else if (mod === 'visitas') { dLab.value = 22; hht.value = nomina * 22 * 8; }

  if (typeof calcularHoras === 'function') calcularHoras();
  calcularIndicesSRT();
}

function calcularIndicesSRT() {
  const prod = parseInt(document.getElementById('prod').value) || 0;
  const admin = parseInt(document.getElementById('admin').value) || 0;
  const nomina = prod + admin;
  const hht = parseFloat(document.getElementById('hhtMes').value) || 1;
  const sin = parseInt(document.getElementById('siniestrosMes').value) || 0;
  const perd = parseInt(document.getElementById('diasPerdidos').value) || 0;
  const mod = document.getElementById('modConvenio').value;
  const vis = parseInt(document.getElementById('visitasMes').value) || 0;

  const idxFrec = ((sin * 1000000) / hht).toFixed(2);
  const idxGrav = ((perd * 1000) / hht).toFixed(2);
  const idxIncid = nomina > 0 ? ((sin * 1000) / nomina).toFixed(2) : '0.00';
  const notaMod = mod === 'visitas' ? `<br>🏥 <b>Cobertura por Visitas:</b> ${vis} visitas médicas mensuales programadas (Art. 7° Dto. 1338/96).` : '';

  document.getElementById('resSRT').innerHTML = `
    <strong>📊 Índices Estadísticos SRT (Con ${hht.toLocaleString('es-AR')} Horas Hombre Trabajadas):</strong><br>
    • <b>Índice de Frecuencia (IF):</b> ${idxFrec} &nbsp;|&nbsp;
    • <b>Índice de Gravedad (IG):</b> ${idxGrav} &nbsp;|&nbsp;
    • <b>Índice de Incidencia (II):</b> ${idxIncid}‰
    ${notaMod}
  `;
}

window.addEventListener('DOMContentLoaded', () => {
  iniciarConveniosSRT();
  ['prod', 'admin', 'diasPerdidos'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', calcularIndicesSRT);
  });
});
