// protocolos_poe.js — Generador IA de Protocolos (POE) por Sector, Autorización Médica y Notificación Firmada
const PLANTILLAS_POE_SECTOR = {
  MINERIA: 'POE-MIN-01 (MINERÍA Y ALTURA GEOGRÁFICA — DTO. 249/07 Y RES. SRT 905/15): 1) Ante cefalea, disnea, SpO2 < 88% o ataxia en altura (>3000 msnm), administrar O2 suplementario 2-4 L/min, reposo en decúbito, control TA/FC/SpO2 cada 10 min y activar descenso inmediato + aviso a ART. 2) Prohibido administrar medicación endovenosa sin orden médica directa.',
  INDUSTRIA: 'POE-IND-02 (INDUSTRIA, TALLERES Y CONSTRUCCIÓN — DTO. 351/79 Y 911/96): 1) Ante trauma o herida cortante: compresión directa con gasa estéril, control de signos vitales, inmovilización preventiva y derivación inmediata a prestador ART. 2) Descartar todo material con sangre en bolsa roja y descartador rígido (Ord. Salta Capital 11.625).',
  OFICINA: 'POE-COM-03 (COMERCIO, ADMINISTRACIÓN Y ATENCIÓN AL PÚBLICO): 1) Ante lipotimia o crisis hipertensiva: recostar en lugar ventilado, control TA/FC/Glucemia capilar (HGT). Si TA > 160/100 mmHg o dolor precordial, activar Código Rojo y derivar a Obra Social / emergency services. 2) Registrar en Libro de Guardia.',
  ENFERMERIA: 'POE-ENF-04 (INCUMBENCIAS Y LÍMITES DE ENFERMERÍA — LEY 24.004 Y LEY SALTA 6.836): El personal de enfermería queda autorizado exclusivamente a realizar triage, curaciones planas, control de signos vitales y primeros auxilios de estabilización. Queda estrictamente prohibido diagnosticar o prescribir fármacos fuera de este POE (Art. 208 CP).'
};

function iniciarProtocolosPOE() {
  const cont = document.getElementById('zonaProtocolosPOE'); if (!cont) return;
  cont.innerHTML = `
    <div style="padding:12px;border:2px solid #14223f;border-radius:10px;background:#f8fafc;">
      <strong style="color:#14223f;">📋 GENERADOR DE PROTOCOLOS (POE) POR SECTOR — AUTORIZACIÓN Y NOTIFICACIÓN AL PERSONAL</strong>
      <div class="grid-calc" style="margin-top:8px;">
        <div><label>Sector / Rubro del Establecimiento</label>
          <select id="poeSector" onchange="cargarPlantillaPOE()">
            <option value="MINERIA">⛏️ Minería y Trabajo en Altura (Dto. 249/07)</option>
            <option value="INDUSTRIA">🏭 Industria / Construcción (Dto. 351/79)</option>
            <option value="OFICINA">🏢 Comercio / Oficinas / Servicios</option>
            <option value="ENFERMERIA">🩺 Protocolo General Enfermería (Ley 24.004)</option>
          </select>
        </div>
        <div><label>Empresa Destinataria</label><select id="poeEmpresa"></select></div>
        <div><label>Empleado / Enfermero Notificado (Nombre y DNI)</label><input type="text" id="poeEmpleado" placeholder="Ej: Enf. Laura Gómez — DNI 34.555.666"></div>
      </div>
      <textarea id="poeTexto" rows="3" style="margin-top:6px;">${PLANTILLAS_POE_SECTOR.MINERIA}</textarea>
      <label style="margin-top:6px;">✍️ Firma de Notificación y Aceptación del Empleado / Personal (Obligatorio Res. SRT 905/15):</label>
      <canvas id="padFirmaPoe" width="320" height="85" style="border:2px solid #14223f;border-radius:8px;background:#fff;width:100%;touch-action:none;"></canvas>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
        <button type="button" class="btn" style="margin:0;background:#64748b;" onclick="limpiarPadPoe()">🧹 Borrar Firma</button>
        <button type="button" class="btn" style="margin:0;background:#14223f;color:#FFC72C;" onclick="autorizarYNotificarPOE()">🖨️ Autorizar e Imprimir POE Notificado</button>
      </div>
    </div>
  `;
  const sel = document.getElementById('poeEmpresa');
  const emps = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  sel.innerHTML = '<option value="Todas las Empresas Cliente">Todas las Empresas Cliente</option>' + emps.map(e => '<option value="' + e.razon + '">' + e.razon + '</option>').join('');
  activarPadPoe();
}

function cargarPlantillaPOE() { document.getElementById('poeTexto').value = PLANTILLAS_POE_SECTOR[document.getElementById('poeSector').value] || ''; }

let ctxPoe = null, dibPoe = false;
function activarPadPoe() {
  const c = document.getElementById('padFirmaPoe'); if (!c) return;
  ctxPoe = c.getContext('2d'); ctxPoe.lineWidth = 2.2; ctxPoe.lineCap = 'round'; ctxPoe.strokeStyle = '#0f172a';
  const pos = e => { const r = c.getBoundingClientRect(); const cx = e.touches ? e.touches[0].clientX : e.clientX; const cy = e.touches ? e.touches[0].clientY : e.clientY; return { x: (cx - r.left) * (c.width / r.width), y: (cy - r.top) * (c.height / r.height) }; };
  c.addEventListener('pointerdown', e => { dibPoe = true; const p = pos(e); ctxPoe.beginPath(); ctxPoe.moveTo(p.x, p.y); });
  c.addEventListener('pointermove', e => { if (!dibPoe) return; const p = pos(e); ctxPoe.lineTo(p.x, p.y); ctxPoe.stroke(); });
  window.addEventListener('pointerup', () => { dibPoe = false; });
}
function limpiarPadPoe() { const c = document.getElementById('padFirmaPoe'); if (c && ctxPoe) ctxPoe.clearRect(0, 0, c.width, c.height); }

function autorizarYNotificarPOE() {
  const emp = document.getElementById('poeEmpresa').value, trab = document.getElementById('poeEmpleado').value.trim(), txt = document.getElementById('poeTexto').value.trim();
  if (!trab || !txt) { alert('⚠️ Ingresá el nombre/DNI del personal notificado y el texto del protocolo.'); return; }
  const firmaRoot = JSON.parse(localStorage.getItem('aegis_firma_root') || '{}');
  const firmaEmp = document.getElementById('padFirmaPoe').toDataURL('image/png');
  const cuerpo = '<table><tr><th colspan="2">PROTOCOLO OPERATIVO ESTANDARIZADO (POE) Y CONSTANCIA DE NOTIFICACIÓN FEHACIENTE</th></tr><tr><td><b>Empresa:</b> ' + emp + '</td><td><b>Fecha Vigencia:</b> ' + new Date().toLocaleDateString('es-AR') + '</td></tr><tr><td colspan="2"><b>Personal Notificado y Capacitado:</b> ' + trab + '</td></tr><tr><td colspan="2" style="white-space:pre-line;line-height:1.45;">' + txt + '</td></tr><tr><td colspan="2" style="font-size:8pt;"><b>Aceptación:</b> El trabajador/personal arriba individualizado declara haber recibido capacitación y copia del presente Protocolo Operativo, comprometiéndose a su estricto cumplimiento conforme Ley 19.587, Ley 24.004, Ley Salta 6.836 y Res. SRT 905/15.</td></tr></table><table style="margin-top:14px;border:none;"><tr><td style="border:none;width:50%;text-align:center;"><img src="' + firmaEmp + '" style="height:48px;border-bottom:1px solid #000;"><br><b>Firma Aceptación Personal Notificado</b><br>' + trab + '</td><td style="border:none;width:50%;text-align:center;"><img src="' + (firmaRoot.img || '') + '" style="height:48px;border-bottom:1px solid #000;"><br><b>Autorizado por Dirección Médica SSO</b><br>Dr. Claudio Marcelo Navarrete</td></tr></table>';
  if (typeof exportarDocumentoPro === 'function') exportarDocumentoPro('POE_Notificado_' + trab, cuerpo, 'juridico', 'pdf', 'color');
}
window.addEventListener('DOMContentLoaded', iniciarProtocolosPOE);
