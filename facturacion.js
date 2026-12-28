// facturacion.js — Liquidación y Facturación Mensual por Empresa (Multi-Formato)
function iniciarModuloFacturacion() {
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{}');
  const esAdmin = sesion.esRoot || (sesion.rol && sesion.rol.toLowerCase().includes('admin'));
  if (!esAdmin) return;

  const cont = document.querySelector('.container');
  if (!cont) return;

  const card = document.createElement('div');
  card.className = 'card';
  card.id = 'panelFacturacionCard';
  card.innerHTML = `
    <h2>💳 5. Facturación y Resumen de Prestaciones por Empresa</h2>
    <div class="grid-calc">
      <div><label>Empresa Cliente a Facturar *</label><select id="factEmpresa" onchange="calcularLiquidacionEmpresa()"></select></div>
      <div><label>Período / Mes *</label><input type="month" id="factMes" onchange="calcularLiquidacionEmpresa()"></div>
      <div><label>Abono Mensual Dirección Médica ($ ARS)</label><input type="number" id="factAbono" value="0" min="0" oninput="calcularLiquidacionEmpresa()"></div>
      <div><label>Valor Unitario por Examen/Atención ($ ARS)</label><input type="number" id="factUnitario" value="25000" min="0" oninput="calcularLiquidacionEmpresa()"></div>
      <div><label>Plantilla de Diseño del Documento</label><select id="factPlantilla"></select></div>
    </div>

    <div id="detalleLiquidacionBox" style="margin-top:12px;padding:12px;border:1px solid #cbd5e1;border-radius:8px;font-size:0.86rem;"></div>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;margin-top:10px;">
      <button type="button" class="btn" style="margin:0;background:#0284c7;" onclick="emitirFactura('pdf')">🖨️ Imprimir / PDF</button>
      <button type="button" class="btn" style="margin:0;background:#1d4ed8;" onclick="emitirFactura('word')">📄 Bajar Word (.doc)</button>
      <button type="button" class="btn" style="margin:0;background:#15803d;" onclick="emitirFactura('excel')">📊 Bajar Excel (.xls)</button>
      <button type="button" class="btn" style="margin:0;background:#0f766e;" onclick="enviarFacturaEmailWsp()">📧 Compartir / Email</button>
    </div>
  `;

  const ref = document.getElementById('cardCalculadoraLegal');
  if (ref && ref.nextSibling) cont.insertBefore(card, ref.nextSibling); else cont.appendChild(card);

  document.getElementById('factMes').value = new Date().toISOString().slice(0, 7);
  const selPlant = document.getElementById('factPlantilla');
  if (typeof PLANTILLAS_DOC !== 'undefined') {
    PLANTILLAS_DOC.forEach(p => { const o = document.createElement('option'); o.value = p.id; o.innerText = p.nom; selPlant.appendChild(o); });
  }
  cargarEmpresasFacturacion();
}

function cargarEmpresasFacturacion() {
  const sel = document.getElementById('factEmpresa'); if (!sel) return;
  const emps = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  sel.innerHTML = emps.length ? '' : '<option value="">-- Sin empresas cargadas --</option>';
  emps.forEach(e => { const o = document.createElement('option'); o.value = e.razon; o.innerText = `${e.razon} (${e.cuit})`; sel.appendChild(o); });
  calcularLiquidacionEmpresa();
}

function obtenerItemsFacturacion() {
  const emp = document.getElementById('factEmpresa').value;
  const mes = document.getElementById('factMes').value;
  const abono = parseFloat(document.getElementById('factAbono').value) || 0;
  const unit = parseFloat(document.getElementById('factUnitario').value) || 0;

  const agenda = JSON.parse(localStorage.getItem('aegis_agenda') || '[]');
  const atendidos = agenda.filter(t => t.empresa === emp && t.fecha.startsWith(mes) && t.estado === 'ATENDIDO');
  const totalPrestaciones = atendidos.length * unit;
  const totalFinal = abono + totalPrestaciones;
  return { emp, mes, abono, unit, atendidos, totalPrestaciones, totalFinal };
}
function calcularLiquidacionEmpresa() {
  const box = document.getElementById('detalleLiquidacionBox'); if (!box) return;
  const d = obtenerItemsFacturacion();
  box.innerHTML = `
    <strong>📋 Resumen Previo — ${d.emp || 'Sin empresa'} (Período ${d.mes})</strong><br>
    • Abono Mensual Dirección Médica: <b>$${d.abono.toLocaleString('es-AR')}</b><br>
    • Prestaciones Atendidas en Agenda: <b>${d.atendidos.length}</b> × $${d.unit.toLocaleString('es-AR')} = <b>$${d.totalPrestaciones.toLocaleString('es-AR')}</b><br>
    <div style="margin-top:6px;font-size:1rem;color:#0369a1;">💰 <b>TOTAL A FACTURAR: $${d.totalFinal.toLocaleString('es-AR')} ARS</b></div>
  `;
}

function emitirFactura(formato) {
  const d = obtenerItemsFacturacion();
  if (!d.emp) { alert('⚠️ Seleccioná una empresa cliente.'); return; }
  const emps = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  const infoEmp = emps.find(x => x.razon === d.emp) || { cuit: '-', dom: '-', email: '-' };

  let filas = `<tr><td>1</td><td>Abono Mensual Servicio de Medicina del Trabajo (Dto. 1338/96)</td><td>1</td><td>$${d.abono.toLocaleString('es-AR')}</td></tr>`;
  d.atendidos.forEach((t, i) => {
    filas += `<tr><td>${i + 2}</td><td>${t.fecha} — ${t.motivo} | Trabajador: ${t.nombre} (DNI ${t.dni})</td><td>1</td><td>$${d.unit.toLocaleString('es-AR')}</td></tr>`;
  });

  const cuerpoHTML = `
    <p><strong>Cliente:</strong> ${d.emp} &nbsp;|&nbsp; <strong>CUIT:</strong> ${infoEmp.cuit}<br>
    <strong>Domicilio:</strong> ${infoEmp.dom} &nbsp;|&nbsp; <strong>Período Liquidado:</strong> ${d.mes}</p>
    <table>
      <thead><tr><th>Ítem</th><th>Detalle de Prestación / Legajo</th><th>Cant.</th><th>Importe ($ ARS)</th></tr></thead>
      <tbody>${filas}</tbody>
      <tfoot><tr><th colspan="3" style="text-align:right;">TOTAL LIQUIDACIÓN MENSUAL:</th><th>$${d.totalFinal.toLocaleString('es-AR')}</th></tr></tfoot>
    </table>
  `;
  const estilo = document.getElementById('factPlantilla').value;
  if (typeof exportarDocumentoPro === 'function') exportarDocumentoPro(`Detalle_Facturacion_${d.emp}_${d.mes}`, cuerpoHTML, estilo, formato);
}

function enviarFacturaEmailWsp() {
  const d = obtenerItemsFacturacion();
  const emps = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  const infoEmp = emps.find(x => x.razon === d.emp) || {};
  const texto = `Detalle de Servicios SSO - Proyecto Aegis Salud\nEmpresa: ${d.emp} (CUIT: ${infoEmp.cuit || '-'})\nPeríodo: ${d.mes}\nAbono Mensual: $${d.abono.toLocaleString('es-AR')}\nPrestaciones Atendidas (${d.atendidos.length}): $${d.totalPrestaciones.toLocaleString('es-AR')}\nTOTAL: $${d.totalFinal.toLocaleString('es-AR')} ARS`;

  if (typeof compartirInformeNativo === 'function') compartirInformeNativo(`Liquidación SSO ${d.emp} - ${d.mes}`, texto, infoEmp.email || '');
}
window.addEventListener('DOMContentLoaded', iniciarModuloFacturacion);
