// ex_4_impresion.js — Guardado HCO, Firma Individual y Emisión de Legajo Clínico Completo A4
function guardarActoMedicoHCO(imprimirDespues) {
  const dni = document.getElementById('exDni')?.value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  if (!t) { alert('⚠️ Ingresá un DNI registrado en el Padrón antes de guardar o imprimir.'); return; }

  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Dr. Claudio M. Navarrete","esRoot":true}');
  const firmaGuardada = sesion.esRoot
    ? JSON.parse(localStorage.getItem('aegis_firma_root') || '{}')
    : JSON.parse(localStorage.getItem('aegis_firma_' + sesion.id) || '{}');
  if (!firmaGuardada.img) { alert('⚠️ ' + sesion.nombre + ' debe registrar su firma profesional en Perfil primero.'); return; }

  const emp = document.getElementById('exEmpresa')?.value || 'PARTICULAR / SIN EMPRESA';
  const mod = document.getElementById('exModalidad')?.value || 'PRE-LABORAL (INGRESO)';
  const puesto = document.getElementById('exPuesto')?.value || t.puesto || 'Operativo';
  const aptitud = document.getElementById('exAptitud')?.value || 'APTO';
  const obs = document.getElementById('exObs')?.value.trim() || 'Apto para las tareas propuestas.';

  const vit = `Talla ${document.getElementById('exTalla')?.value || '-'}m | Peso ${document.getElementById('exPeso')?.value || '-'}kg | IMC <b>${document.getElementById('exImc')?.value || '-'}</b> | TA ${document.getElementById('exPas')?.value || '-'}/${document.getElementById('exPad')?.value || '-'} mmHg | FC ${document.getElementById('exFc')?.value || '-'} lpm | SatO2 ${document.getElementById('exSat')?.value || '-'}%`;
  const examFis = document.getElementById('exFisicoResumen')?.value || 'Cabeza/Cuello, Respiratorio, Cardiovascular, Abdomen, Pared Abdominal y Osteoarticular evaluados según protocolo semiológico.';
  const neuro = document.getElementById('exNeuroResumen')?.value || 'Romberg, Tándem, Barany, ROT y Pares Craneales evaluados.';
  const scores = `Riesgo CV Framingham: <b>${document.getElementById('exFramingham')?.value || 'Bajo Riesgo'}</b> | Epworth: <b>${document.getElementById('exEpworth')?.value || '0-7 pts (Normal)'}</b>`;
  const est = `Rx Tórax: ${document.getElementById('exRxTorax')?.value || 'Campos pulmonares libres, ICT normal (s/p)'} | Columna: ${document.getElementById('exRxCol')?.value || 'Eje conservado, cuerpos vertebrales y espacios s/p'} | Audiometría OD/OI y Agudeza Visual consignadas.`;

  const regHCO = {
    id: Date.now(), paciente: `${t.nombre} — DNI ${dni}`, sector: `${emp} — ${mod}`,
    evolucion: `[${mod}] Puesto: ${puesto}. ${vit.replace(/<[^>]*>/g, '')}. ${scores.replace(/<[^>]*>/g, '')}. Dictamen: ${aptitud}. ${obs}`,
    fechaCierre: new Date().toLocaleString('es-AR'), gpsCoords: 'Consultorio SSO Salta', huella: 'EX-' + Date.now(),
    firmaPacienteImg: document.getElementById('padFirmaPacienteEx')?.toDataURL('image/png') || '',
    profesional: sesion.nombre, firmaProfImg: firmaGuardada.img, cerrada: true
  };
  const hco = JSON.parse(localStorage.getItem('aegis_hco_bd') || '[]');
  hco.unshift(regHCO); localStorage.setItem('aegis_hco_bd', JSON.stringify(hco));
  if (typeof encolarParaNube === 'function') encolarParaNube('hco_evoluciones', regHCO);
  if (typeof sonarSistema === 'function') sonarSistema('ok');

  const html4Secciones = `
    <div class="sec-a4">
      <h3>1. IDENTIFICACIÓN DEL TRABAJADOR Y EMPRESA SOLICITANTE</h3>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:8.8pt;">
        <div><b>Trabajador:</b> ${t.nombre}</div><div><b>DNI:</b> ${dni} (${t.edad || '-'} años)</div>
        <div><b>Empresa:</b> ${emp}</div><div><b>Modalidad:</b> ${mod}</div>
        <div><b>Puesto / Tarea:</b> ${puesto}</div><div><b>Grupo/Rh:</b> ${t.sangre || '-'}</div>
      </div>
    </div>
    <div class="sec-a4">
      <h3>2. BIOMETRÍA, VITALES, EXAMEN FÍSICO Y NEUROLÓGICO/VESTIBULAR</h3>
      <p style="margin:3px 0;"><b>Vitales:</b> ${vit}</p>
      <p style="margin:3px 0;"><b>Examen Físico:</b> ${examFis}</p>
      <p style="margin:3px 0;"><b>Neurológico y Vestibular (Altura/Conducción):</b> ${neuro}</p>
    </div>
    <div class="sec-a4">
      <h3>3. LABORATORIO DE LEY, SCORES OCUPACIONALES Y ESTUDIOS COMPLEMENTARIOS</h3>
      <p style="margin:3px 0;"><b>Scores:</b> ${scores}</p>
      <p style="margin:3px 0;"><b>Estudios:</b> ${est}</p>
    </div>
    <div class="sec-a4" style="border-left-color:#16a34a;">
      <h3>4. DICTAMEN MÉDICO LABORAL DE APTITUD (RES. SRT 37/10)</h3>
      <div style="font-size:11pt;font-weight:800;color:#14223f;margin:4px 0;">${aptitud}</div>
      <p style="margin:3px 0;"><b>Observaciones y Recomendaciones:</b> ${obs}</p>
    </div>
    <div style="font-size:7.6pt;color:#475569;text-align:justify;margin-top:6px;">
      <b>Exclusiones Legales:</b> Se excluyen serologías de Chagas (Ley 26.281 Art. 5°) y VIH/ITS (Ley 27.675 Art. 8°). Copia entregada al trabajador conforme Art. 6° Res. SRT 37/10.
    </div>
  `;

  if (!imprimirDespues) { alert('✅ Legajo guardado en Historia Clínica Ocupacional por ' + sesion.nombre); return; }
  const estilo = document.getElementById('exPlantilla')?.value || 'clinico';
  if (typeof exportarDocumentoPro === 'function') {
    exportarDocumentoPro('LEGAJO DE EXAMEN CLÍNICO OCUPACIONAL', html4Secciones, estilo, 'pdf', 'color');
  }
}
