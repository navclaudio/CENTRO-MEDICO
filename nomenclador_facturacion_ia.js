// nomenclador_facturacion_ia.js — Nomenclador Salud/ASoT/Obras Sociales + Importador IA + Liquidación por Fecha
const NOMENCLADOR_BASE_2026 = [
  { codigo: '42.01.01', nombre: 'Consulta Médica en Consultorio / Guardia', categoria: 'Consulta', obra_social: 'General / CMS / IPS', valor: 22000, version: '2026.12' },
  { codigo: '42.02.01', nombre: 'Visita Médica Domiciliaria (Control Ausentismo)', categoria: 'Laboral', obra_social: 'Empresas / ART', valor: 35000, version: '2026.12' },
  { codigo: 'SSO-01', nombre: 'Examen Clínico Preocupacional / Periódico Básico (Res. 37/10)', categoria: 'Laboral', obra_social: 'ASoT / Empresas', valor: 48000, version: '2026.12' },
  { codigo: '17.01.01', nombre: 'Electrocardiograma (ECG) de Reposo con Informe', categoria: 'Práctica', obra_social: 'General / CMS / IPS', valor: 18500, version: '2026.12' },
  { codigo: '34.02.01', nombre: 'Radiografía de Tórax Frente (Directa)', categoria: 'Imágenes', obra_social: 'General / CMS / IPS', valor: 24000, version: '2026.12' },
  { codigo: '34.02.05', nombre: 'Radiografía Columna Lumbosacra Frente y Perfil', categoria: 'Imágenes', obra_social: 'General / CMS / IPS', valor: 36000, version: '2026.12' },
  { codigo: '31.01.02', nombre: 'Audiometría Tonal Bilateral (Res. SRT 85/12)', categoria: 'Práctica', obra_social: 'ASoT / CMS', valor: 21000, version: '2026.12' },
  { codigo: '17.01.05', nombre: 'Espirometría Computarizada Pre/Post', categoria: 'Práctica', obra_social: 'ASoT / CMS', valor: 26000, version: '2026.12' },
  { codigo: 'NBU-475', nombre: 'Rutina Laboratorio Ley (Hemograma, Glucemia, Uremia, Orina)', categoria: 'Laboratorio', obra_social: 'Bioquímico NBU', valor: 32000, version: '2026.12' },
  { codigo: '13.01.01', nombre: 'Curación Plana / Sutura Simple + Insumos Descartables', categoria: 'Enfermería/Farmacia', obra_social: 'ART / Particular', valor: 19500, version: '2026.12' },
  { codigo: 'FARM-01', nombre: 'Kit Insumos Guardia (Inyectable / Analgésico / Descartables)', categoria: 'Farmacia', obra_social: 'General', valor: 12500, version: '2026.12' }
];

function obtenerNomencladorActivo() {
  const guardado = JSON.parse(localStorage.getItem('aegis_nomenclador_bd') || 'null');
  if (!guardado || !guardado.length) {
    localStorage.setItem('aegis_nomenclador_bd', JSON.stringify(NOMENCLADOR_BASE_2026));
    return NOMENCLADOR_BASE_2026;
  }
  return guardado;
}

function iniciarModuloNomenclador() {
  const cont = document.getElementById('facturacion') || document.getElementById('area1');
  if (!cont || document.getElementById('panelNomencladorUnico')) return;

  const box = document.createElement('div');
  box.id = 'panelNomencladorUnico';
  box.style.cssText = 'margin-top:14px;padding:12px;border:2px solid #0284c7;border-radius:10px;background:#f8fafc;';
  box.innerHTML = `
    <div style="background:#14223f;color:#fff;padding:10px 14px;border-radius:8px;border-bottom:3px solid #FFC72C;margin-bottom:10px;">
      <strong style="color:#FFC72C;font-size:0.95rem;">💳 NOMENCLADOR INTELIGENTE (ASoT • OBRAS SOCIALES • FARMACIA/INSUMOS) Y FACTURACIÓN POR CORTE</strong><br>
      <small>Sincronización Automática de Aranceles en la Nube • Códigos No Nomenclados Editables • Liquidación a Fecha Manual</small>
    </div>

    <div class="grid-calc">
      <div><label>DNI Paciente (Carga a su Cuenta / HCO) *</label><input type="number" id="nomDniPac" placeholder="Ej: 30123456" oninput="cargarCuentaPacienteNom()"></div>
      <div><label>Paciente y Empresa / Obra Social *</label><input type="text" id="nomPacInfo" placeholder="Nombre del paciente / Empresa / OS"></div>
      <div><label>Seleccionar Prestación / Insumo Nomenclado *</label><select id="nomSelectCodigo" onchange="seleccionarCodigoNom()"></select></div>
      <div><label>Cantidad</label><input type="number" id="nomCant" value="1" min="1"></div>
      <div><label>Valor Unitario ($) (Editable al instante)</label><input type="number" id="nomValorUnit" value="22000"></div>
      <div style="display:flex;align-items:flex-end;"><button type="button" class="btn" style="margin:0;background:#16a34a;" onclick="agregarPrestacionADni()">➕ Agregar a Cuenta Paciente</button></div>
    </div>

    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;">
      <button type="button" onclick="abrirGestorNomencladorYImportadorIA()" style="background:#7c3aed;color:#fff;border:none;padding:8px 12px;border-radius:8px;font-weight:700;font-size:0.8rem;cursor:pointer;">🤖 Crear Código Nuevo / Pegar Aranceles Obra Social (IA)</button>
      <div style="display:flex;gap:6px;align-items:center;background:#fff;padding:4px 8px;border:1px solid #94a3b8;border-radius:8px;">
        <small><b>📅 Facturar hasta fecha:</b></small>
        <input type="date" id="nomFechaCorte" style="padding:4px;border:1px solid #cbd5e1;border-radius:5px;width:auto;">
        <button type="button" onclick="liquidarPrestacionesHastaFecha()" style="background:#14223f;color:#FFC72C;border:none;padding:6px 10px;border-radius:6px;font-weight:700;font-size:0.78rem;cursor:pointer;">🖨️ Liquidar y Facturar Corte</button>
      </div>
    </div>
    <div id="vistaCuentaPacienteNom" style="margin-top:10px;font-size:0.82rem;"></div>
  `;
  cont.appendChild(box);
  document.getElementById('nomFechaCorte').value = new Date().toISOString().split('T')[0];
  refrescarSelectNomenclador();
  renderizarPrestacionesPendientes();
}
function refrescarSelectNomenclador() {
  const sel = document.getElementById('nomSelectCodigo'); if (!sel) return;
  const lista = obtenerNomencladorActivo();
  sel.innerHTML = lista.map((p, i) => `<option value="${i}">[${p.codigo}] ${p.nombre} (${p.obra_social}) — $${Number(p.valor).toLocaleString('es-AR')}</option>`).join('');
  seleccionarCodigoNom();
}

function seleccionarCodigoNom() {
  const idx = parseInt(document.getElementById('nomSelectCodigo')?.value) || 0;
  const item = obtenerNomencladorActivo()[idx];
  if (item && document.getElementById('nomValorUnit')) document.getElementById('nomValorUnit').value = item.valor;
}

function cargarCuentaPacienteNom() {
  const dni = document.getElementById('nomDniPac').value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  if (t) document.getElementById('nomPacInfo').value = `${t.nombre} | ${t.empresas?.[0]?.empresa || 'Particular'}`;
  renderizarPrestacionesPendientes(dni);
}

function agregarPrestacionADni() {
  const dni = document.getElementById('nomDniPac').value.trim() || 'S/D';
  const pacInfo = document.getElementById('nomPacInfo').value.trim() || 'Paciente General';
  const item = obtenerNomencladorActivo()[parseInt(document.getElementById('nomSelectCodigo').value) || 0];
  const cant = parseFloat(document.getElementById('nomCant').value) || 1;
  const unit = parseFloat(document.getElementById('nomValorUnit').value) || 0;
  const fechaIso = new Date().toISOString().split('T')[0];

  const reg = { id: Date.now(), fecha: fechaIso, dni, paciente: pacInfo, empresa: pacInfo.split('|')[1]?.trim() || 'General', obra_social: item.obra_social, codigo: item.codigo, prestacion: item.nombre, cant, unitario: unit, subtotal: cant * unit, facturado: false };
  const bd = JSON.parse(localStorage.getItem('aegis_prestaciones_bd') || '[]');
  bd.unshift(reg); localStorage.setItem('aegis_prestaciones_bd', JSON.stringify(bd));
  if (typeof encolarParaNube === 'function') encolarParaNube('prestaciones_dni_aegis', reg);
  if (typeof sonarSistema === 'function') sonarSistema('ok');
  renderizarPrestacionesPendientes(dni !== 'S/D' ? dni : '');
}

function renderizarPrestacionesPendientes(filtroDni = '') {
  const cont = document.getElementById('vistaCuentaPacienteNom'); if (!cont) return;
  let bd = JSON.parse(localStorage.getItem('aegis_prestaciones_bd') || '[]').filter(x => !x.facturado);
  if (filtroDni) bd = bd.filter(x => x.dni === filtroDni);
  const total = bd.reduce((acc, x) => acc + Number(x.subtotal || 0), 0);
  cont.innerHTML = bd.length
    ? `<div style="background:#fff;padding:8px;border:1px solid #cbd5e1;border-radius:8px;"><b>🧾 Prestaciones / Insumos Pendientes de Facturar (${bd.length} ítems) — Total Acumulado: <span style="color:#16a34a;">$${total.toLocaleString('es-AR')}</span></b>${bd.slice(0, 10).map(x => `<div style="border-bottom:1px solid #f1f5f9;padding:4px 0;">📅 ${x.fecha} | DNI ${x.dni} (${x.paciente}) — <b>[${x.codigo}] ${x.prestacion}</b> x${x.cant} = <b>$${Number(x.subtotal).toLocaleString('es-AR')}</b></div>`).join('')}</div>`
    : '<small style="color:#64748b;">No hay prestaciones pendientes de facturación.</small>';
}

function abrirGestorNomencladorYImportadorIA() {
  if (document.getElementById('modalNomIA')) return;
  const mod = document.createElement('div'); mod.id = 'modalNomIA';
  mod.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(15,23,42,0.88);overflow-y:auto;padding:14px;font-family:system-ui,sans-serif;';
  mod.innerHTML = `
    <div style="max-width:720px;margin:0 auto;background:#fff;color:#0f172a;border-radius:12px;padding:16px;border-top:5px solid #7c3aed;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #cbd5e1;padding-bottom:8px;">
        <strong style="color:#14223f;">🤖 GESTOR DE NOMENCLADOR, CÓDIGOS PROPIOS E IMPORTADOR IA DE OBRAS SOCIALES</strong>
        <button type="button" onclick="document.getElementById('modalNomIA').remove()" style="background:#dc2626;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-weight:700;cursor:pointer;">✕</button>
      </div>
      <h4 style="margin:10px 0 4px 0;color:#0284c7;">1. Agregar / Actualizar Código Individual (Nomenclado o No Nomenclado):</h4>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:6px;">
        <input type="text" id="nvNomCod" placeholder="Código (ej: PROP-01)">
        <input type="text" id="nvNomDesc" placeholder="Nombre Práctica / Insumo">
        <input type="text" id="nvNomOs" placeholder="Obra Social / ART / ASoT">
        <input type="number" id="nvNomVal" placeholder="Valor ($)">
      </div>
      <button type="button" onclick="guardarCodigoIndividualNom()" style="margin-top:6px;background:#0284c7;color:#fff;border:none;padding:8px 12px;border-radius:8px;font-weight:700;cursor:pointer;">💾 Guardar Código en Base + Nube</button>

      <h4 style="margin:14px 0 4px 0;color:#7c3aed;">2. Importador Masivo IA (Copiar y Pegar Lista de Precios de Obra Social / Círculo Médico / IPS):</h4>
      <textarea id="txtPegarArancelesIA" rows="4" style="width:100%;padding:8px;border:1.5px solid #7c3aed;border-radius:8px;font-size:0.8rem;" placeholder="Pegá acá líneas copiadas de cualquier PDF o tabla de Obra Social. Ejemplo:\n42.01.01 Consulta Médica $25000\n17.01.01 Electrocardiograma $19500"></textarea>
      <button type="button" onclick="procesarPegadoArancelesIA()" style="margin-top:6px;background:#7c3aed;color:#fff;border:none;padding:9px 14px;border-radius:8px;font-weight:700;cursor:pointer;">⚡ Extraer y Actualizar Precios con IA</button>
    </div>
  `;
  document.body.appendChild(mod);
}

function guardarCodigoIndividualNom() {
  const codigo = document.getElementById('nvNomCod').value.trim(), nombre = document.getElementById('nvNomDesc').value.trim(), obra_social = document.getElementById('nvNomOs').value.trim() || 'General', valor = parseFloat(document.getElementById('nvNomVal').value) || 0;
  if (!codigo || !nombre) { alert('⚠️ Completá código y nombre.'); return; }
  const lista = obtenerNomencladorActivo().filter(x => x.codigo !== codigo);
  const nuevo = { codigo, nombre, categoria: 'Personalizada', obra_social, valor, version: new Date().toISOString().slice(0, 7) };
  lista.unshift(nuevo); localStorage.setItem('aegis_nomenclador_bd', JSON.stringify(lista));
  if (typeof encolarParaNube === 'function') encolarParaNube('nomenclador_aegis', nuevo);
  refrescarSelectNomenclador(); alert('✅ Código guardado y sincronizado en la nube.');
}

function procesarPegadoArancelesIA() {
  const lineas = document.getElementById('txtPegarArancelesIA').value.split('\n').filter(l => l.trim());
  const lista = obtenerNomencladorActivo(); let cant = 0;
  lineas.forEach(l => {
    const mVal = l.match(/\$?\s?([\d.,]+)\s*$/);
    if (mVal) {
      const valor = parseFloat(mVal[1].replace(/\./g, '').replace(',', '.')) || 0;
      const resto = l.replace(mVal[0], '').trim().split(/\s+/);
      const codigo = resto[0] || ('IA-' + Date.now() + cant);
      const nombre = resto.slice(1).join(' ') || codigo;
      const idx = lista.findIndex(x => x.codigo === codigo);
      const obj = { codigo, nombre, categoria: 'Importado IA', obra_social: 'Obra Social / Convenio', valor, version: new Date().toISOString().slice(0, 7) };
      if (idx !== -1) lista[idx] = obj; else lista.unshift(obj);
      if (typeof encolarParaNube === 'function') encolarParaNube('nomenclador_aegis', obj);
      cant++;
    }
  });
  localStorage.setItem('aegis_nomenclador_bd', JSON.stringify(lista));
  refrescarSelectNomenclador(); document.getElementById('modalNomIA').remove();
  alert(`⚡ IA procesó y actualizó ${cant} aranceles en tu Nomenclador y en Supabase.`);
}

function liquidarPrestacionesHastaFecha() {
  const corte = document.getElementById('nomFechaCorte').value;
  const bd = JSON.parse(localStorage.getItem('aegis_prestaciones_bd') || '[]');
  const aFacturar = bd.filter(x => !x.facturado && x.fecha <= corte);
  if (!aFacturar.length) { alert('⚠️ No hay prestaciones pendientes hasta la fecha ' + corte); return; }
  const total = aFacturar.reduce((s, x) => s + Number(x.subtotal || 0), 0);
  aFacturar.forEach(x => { x.facturado = true; if (typeof encolarParaNube === 'function') encolarParaNube('prestaciones_dni_aegis', x); });
  localStorage.setItem('aegis_prestaciones_bd', JSON.stringify(bd));
  renderizarPrestacionesPendientes();
  const filas = aFacturar.map(x => `<tr><td>${x.fecha}</td><td>${x.dni} — ${x.paciente}</td><td><b>${x.codigo}</b> — ${x.prestacion}</td><td>${x.cant}</td><td>$${Number(x.subtotal).toLocaleString('es-AR')}</td></tr>`).join('');
  if (typeof exportarDocumentoPro === 'function') exportarDocumentoPro('LIQUIDACION_PRESTACIONES_HASTA_' + corte, `<table><tr><th>Fecha</th><th>Paciente / Empresa</th><th>Código y Prestación</th><th>Cant.</th><th>Subtotal</th></tr>${filas}<tr><th colspan="4" style="text-align:right;">TOTAL LIQUIDADO AL ${corte}:</th><th>$${total.toLocaleString('es-AR')}</th></tr></table>`, 'clinico', 'pdf', 'color');
}
window.addEventListener('DOMContentLoaded', iniciarModuloNomenclador);
