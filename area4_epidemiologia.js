// area4_epidemiologia.js — Área 4 (Res. SRT 905/15): Programas por Sector, IA Forms y Sincronización Nube
function iniciarArea4() {
  const cont = document.getElementById('area4');
  if (!cont || document.getElementById('panelArea4Unico')) return;

  const box = document.createElement('div');
  box.id = 'panelArea4Unico';
  box.style.cssText = 'margin-top:12px;padding-top:12px;border-top:3px solid #059669;';
  box.innerHTML = `
    <div style="background:#14223f;color:#fff;padding:12px 14px;border-radius:10px;border-bottom:3px solid #059669;margin-bottom:12px;">
      <strong style="color:#FFC72C;font-size:1rem;">📊 ÁREA 4: VIGILANCIA EPIDEMIOLÓGICA, VACUNACIÓN Y CAPACITACIÓN ANTI-JUICIO</strong><br>
      <small>Anexo I Res. SRT 905/15 • Ley 19.587 • Dto. 351/79 • Res. SRT 886/15 • Ley 27.491 (Vacunas) • Secreto Estadístico Art. 156 CP</small>
    </div>

    <div class="grid-calc">
      <div><label>Empresa / Establecimiento *</label><select id="a4Empresa"></select></div>
      <div><label>Sector / Rubro Laboral (Autocarga Programa) *</label>
        <select id="a4Sector" onchange="precargarProgramaArea4()">
          <option value="MINERIA">⛏️ Minería, Campamentos y Altura Geográfica (Dto. 249/07)</option>
          <option value="INDUSTRIA">🏭 Industria, Talleres Metalmecánicos y Maquinaria (Dto. 351/79)</option>
          <option value="CONSTRUCCION">🏗️ Construcción, Obras Civiles y Altura (Dto. 911/96)</option>
          <option value="COMERCIO">🏢 Comercio, Logística, Administración y Atención al Público</option>
          <option value="SALUD">🩺 Salud, Enfermería, Laboratorio y Residuos Patogénicos</option>
        </select>
      </div>
      <div><label>Función Específica Área 4 *</label>
        <select id="a4Tipo" onchange="precargarProgramaArea4()">
          <option value="CAPACITACION">🎓 Capacitación Preventiva Anual + Evaluación (Res. SRT 905/15)</option>
          <option value="ERGONOMIA">🦴 Prevención Trastornos Musculoesqueléticos (Res. SRT 886/15)</option>
          <option value="VACUNACION">💉 Esquema de Inmunización Ocupacional (Ley 27.491)</option>
          <option value="EPIDEMIOLOGIA">📈 Vigilancia Epidemiológica Colectiva y Morbilidad por Sector</option>
        </select>
      </div>
      <div><label>DNI Trabajador (Autocompleta) / Legajo</label><input type="number" id="a4Dni" placeholder="Ej: 30123456" oninput="cargarTrabajadorArea4()"></div>
      <div><label>Trabajador / Población Expuesta *</label><input type="text" id="a4Sujeto" placeholder="Apellido y Nombre (o Dotación del Sector)"></div>
      <div><label>Fecha • Duración • Lote Vacuna / N° Acta *</label><input type="text" id="a4DatoExtra" value="Duración: 2 hs cátedra | Evaluación Oral/Escrita: APROBADA"></div>
    </div>

    <div style="margin-top:8px;padding:8px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;font-size:0.8rem;">
      <strong>☑️ Constancias Probatorias Anti-Juicio (Tildar cumplimiento efectivo):</strong><br>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-a4" checked style="width:auto;"> Explicación de riesgos específicos del puesto (Dto. 658/96)</label>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-a4" checked style="width:auto;"> Entrega de cartilla / material didáctico escrito</label>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-a4" checked style="width:auto;"> Evaluación de comprensión aprobada por el trabajador</label>
      <label style="display:inline-block;margin-right:10px;"><input type="checkbox" class="chk-a4" checked style="width:auto;"> Instrucción sobre uso obligatorio y conservación de EPP</label>
    </div>

    <div style="margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
      <label style="margin:0;flex:1;">Programa Analítico / Esquema Vacunal / Informe Epidemiológico (Precargado y Editable) *</label>
      <button type="button" onclick="abrirEstudioIAyFormularioArea4()" style="background:#7c3aed;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-size:0.78rem;font-weight:700;cursor:pointer;">🤖 Justificación IA por DNI + Formulario Celular</button>
    </div>
    <textarea id="a4Detalle" rows="4" style="margin-top:4px;"></textarea>

    <label style="margin-top:8px;">✍️ Firma Hológrafa/Digital del Trabajador (Acredita Recepción, Comprensión y Conformidad):</label>
    <canvas id="padFirmaArea4" width="320" height="85" style="border:2px solid #059669;border-radius:8px;background:#fff;width:100%;touch-action:none;"></canvas>

    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:8px;margin-top:10px;">
      <button type="button" class="btn" style="margin:0;background:#64748b;" onclick="limpiarPadA4()">🧹 Borrar Firma</button>
      <button type="button" class="btn" style="margin:0;background:#15803d;" onclick="guardarArea4(false)">🔒 Guardar en Dispositivo + Supabase</button>
      <button type="button" class="btn" style="margin:0;background:#14223f;color:#FFC72C;" onclick="guardarArea4(true)">🖨️ Guardar e Imprimir Acta A4</button>
    </div>
    <div id="historialArea4" style="margin-top:12px;"></div>
  `;
  cont.appendChild(box);
  const emps = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  document.getElementById('a4Empresa').innerHTML = emps.length ? emps.map(e => `<option value="${e.razon}">${e.razon}</option>`).join('') : '<option value="Empresa Cliente">Empresa Cliente</option>';
  activarPadA4();
  precargarProgramaArea4();
}
const CONTENIDO_LEGAL_AREA4 = {
  MINERIA: {
    CAPACITACION: 'PROGRAMA PREVENCIÓN EN MINERÍA Y ALTURA GEOGRÁFICA (DTO. 249/07 • RES. SRT 905/15): 1) Fisiopatología de la hipoxia hipobárica, Mal Agudo de Montaña (MAM), Edema Pulmonar y Cerebral de Altura (Score Lake Louise). 2) Protocolo de aclimatación, hidratación, prohibición de alcohol/sedantes y signos de alarma para descenso inmediato. 3) Primeros auxilios, hipotermia, RCP básico y uso de DEA en campamento.',
    ERGONOMIA: 'PREVENCIÓN ERGONÓMICA EN OPERACIÓN MINERA (RES. SRT 886/15): Prevención de vibraciones de cuerpo entero y mano-brazo (Dto. 658/96), higiene postural en cabina de maquinaria pesada, pausas activas y técnica segura de manejo manual de cargas (<25 kg).',
    VACUNACION: 'ESQUEMA INMUNIZACIÓN MINERÍA / SALTA (LEY 27.491): Control y aplicación de Doble Adultos (dT cada 10 años), Hepatitis B (esquema completo 0-1-6 meses), Antigripal anual y profilaxis endémica regional (Fiebre Amarilla / Antirrábica según frente de obra).',
    EPIDEMIOLOGIA: 'VIGILANCIA EPIDEMIOLÓGICA SECTOR MINERÍA (RES. SRT 905/15): Monitoreo colectivo de poliglobulia/hematocrito de altura, audiometría tonal (conservación auditiva >85 dB), espirometría (exposición a sílice/polvo respirable) y riesgo cardiovascular (Framingham).'
  },
  INDUSTRIA: {
    CAPACITACION: 'PROGRAMA PRIMEROS AUXILIOS Y PREVENCIÓN INDUSTRIAL (DTO. 351/79 • RES. SRT 905/15): 1) Actuación ante heridas cortantes, atrapamientos, hemorragias (compresión directa/torniquete), quemaduras térmicas/químicas (lavado profuso) y cuerpo extraño ocular. 2) Electrocución y arco eléctrico: corte de suministro y RCP. 3) Uso obligatorio de protección auditiva, ocular y calzado de seguridad.',
    ERGONOMIA: 'ERGONOMÍA EN TALLERES Y LÍNEA DE PRODUCCIÓN (RES. SRT 886/15): Prevención de tendinopatías de manguito rotador, epicondilitis, síndrome de túnel carpiano y lumbalgia mecánica por movimientos repetitivos o bipedestación prolongada.',
    VACUNACION: 'ESQUEMA INMUNIZACIÓN INDUSTRIA Y TALLERES (LEY 27.491): Verificación obligatoria de vacuna Antitetánica / Doble Adultos (dT vigente) ante riesgo de heridas punzocortantes con metales, más Antigripal anual.',
    EPIDEMIOLOGIA: 'VIGILANCIA EPIDEMIOLÓGICA SECTOR INDUSTRIAL: Seguimiento colectivo de trauma acústico (audiometrías periódicas), dermatitis de contacto por solventes/aceites minerales y patología osteomuscular de columna y miembros superiores.'
  },
  CONSTRUCCION: {
    CAPACITACION: 'PROGRAMA PREVENCIÓN EN OBRA CIVIL Y TRABAJO EN ALTURA (DTO. 911/96 • RES. SRT 905/15): 1) Prevención de síndrome del arnés (trauma por suspensión), caídas de distinto nivel e inmovilización cervical preventiva. 2) Golpe de calor, insolación e hidratación en intemperie (clima Salta). 3) RCP y activación de emergencia ART.',
    ERGONOMIA: 'ERGONOMÍA EN CONSTRUCCIÓN (RES. SRT 886/15): Técnica de levantamiento de cargas con flexión de rodillas y columna neutra, uso de ayudas mecánicas y prevención de hernias discales y epicondilitis.',
    VACUNACION: 'ESQUEMA INMUNIZACIÓN OBRA CIVIL (LEY 27.491): Doble Adultos (dT antitetánica al día — indispensable en obra) y Hepatitis A/B según saneamiento de obrador.',
    EPIDEMIOLOGIA: 'VIGILANCIA EPIDEMIOLÓGICA OBRA CIVIL: Control colectivo de lumbalgias agudas/crónicas, patología respiratoria por polvo de cemento/áridos y controles de tensión arterial pre-tarea en altura.'
  },
  COMERCIO: {
    CAPACITACION: 'PROGRAMA PRIMEROS AUXILIOS, RCP Y EMERGENCIAS EN COMERCIO/OFICINAS (RES. SRT 905/15): 1) Cadena de supervivencia, RCP solo con manos, maniobra de Heimlich (obstrucción vía aérea) y uso de DEA. 2) Actuación ante lipotimia, crisis hipertensiva, hipoglucemia y evacuación.',
    ERGONOMIA: 'ERGONOMÍA EN PVD / OFICINAS Y DEPÓSITO (RES. SRT 886/15): Ajuste de pantalla a nivel ocular, apoyo lumbar, prevención de fatiga visual, pausas activas cada 2 horas y manejo seguro de zorras/cajas en depósito.',
    VACUNACION: 'ESQUEMA INMUNIZACIÓN COMERCIO Y SERVICIOS (LEY 27.491): Doble Adultos (dT cada 10 años) y campaña Antigripal anual preventiva para reducción de ausentismo estacional.',
    EPIDEMIOLOGIA: 'VIGILANCIA EPIDEMIOLÓGICA COMERCIO / ADMINISTRACIÓN: Monitoreo colectivo de factores de riesgo cardiovascular (sedentarismo, HTA, dislipemia), cervicalgias posturales y fatiga visual.'
  },
  SALUD: {
    CAPACITACION: 'PROGRAMA BIOSEGURIDAD Y ACCIDENTE CORTOPUNZANTE (LEY 24.004 • RES. SRT 905/15): 1) Precauciones estándar, lavado de manos, prohibición de reencapuchar agujas y segregación en descartador rígido y bolsa roja (Ord. Salta Capital 11.625). 2) Protocolo post-exposición a sangre/fluidos (aviso inmediato a ART < 2 hs).',
    ERGONOMIA: 'ERGONOMÍA EN MOVILIZACIÓN DE PACIENTES (RES. SRT 886/15): Mecánica corporal en transferencia de pacientes, prevención de lumbalgia y lesiones de hombro en personal asistencial.',
    VACUNACION: 'ESQUEMA INMUNIZACIÓN PERSONAL DE SALUD (LEY 27.491): Obligatoriedad de Hepatitis B con dosaje de Anti-HBs (>10 mUI/mL), Doble Adultos (dT), Triple Viral, Antigripal anual y Varicela/Hepatitis A según serología.',
    EPIDEMIOLOGIA: 'VIGILANCIA EPIDEMIOLÓGICA SANITARIA: Control colectivo de accidentes cortopunzantes, inmunidad serológica Hepatitis B, estrés laboral/burnout y patología lumbar.'
  }
};

function precargarProgramaArea4() {
  const sec = document.getElementById('a4Sector')?.value || 'INDUSTRIA';
  const tipo = document.getElementById('a4Tipo')?.value || 'CAPACITACION';
  const txt = (CONTENIDO_LEGAL_AREA4[sec] && CONTENIDO_LEGAL_AREA4[sec][tipo]) || '';
  if (document.getElementById('a4Detalle')) document.getElementById('a4Detalle').value = txt;
}

function cargarTrabajadorArea4() {
  const dni = document.getElementById('a4Dni').value.trim();
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni];
  if (t) document.getElementById('a4Sujeto').value = `${t.nombre} (DNI ${dni} — Puesto: ${t.puesto || 'Operativo'})`;
}

let ctxA4 = null, dibA4 = false;
function activarPadA4() {
  const c = document.getElementById('padFirmaArea4'); if (!c) return;
  ctxA4 = c.getContext('2d'); ctxA4.lineWidth = 2.2; ctxA4.lineCap = 'round'; ctxA4.strokeStyle = '#0f172a';
  const pos = e => { const r = c.getBoundingClientRect(); const cx = e.touches ? e.touches[0].clientX : e.clientX; const cy = e.touches ? e.touches[0].clientY : e.clientY; return { x: (cx - r.left) * (c.width / r.width), y: (cy - r.top) * (c.height / r.height) }; };
  c.addEventListener('pointerdown', e => { dibA4 = true; const p = pos(e); ctxA4.beginPath(); ctxA4.moveTo(p.x, p.y); });
  c.addEventListener('pointermove', e => { if (!dibA4) return; const p = pos(e); ctxA4.lineTo(p.x, p.y); ctxA4.stroke(); });
  window.addEventListener('pointerup', () => { dibA4 = false; });
}
function limpiarPadA4() { const c = document.getElementById('padFirmaArea4'); if (c && ctxA4) ctxA4.clearRect(0, 0, c.width, c.height); }

function guardarArea4(imprimir) {
  const emp = document.getElementById('a4Empresa').value, sec = document.getElementById('a4Sector').value, tipo = document.getElementById('a4Tipo').options[document.getElementById('a4Tipo').selectedIndex].text;
  const suj = document.getElementById('a4Sujeto').value.trim(), extra = document.getElementById('a4DatoExtra').value.trim(), det = document.getElementById('a4Detalle').value.trim();
  if (!suj || !det) { alert('⚠️ Completá el trabajador/población y el contenido.'); return; }

  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Dr. Claudio M. Navarrete","esRoot":true}');
  const firmaProf = sesion.esRoot ? JSON.parse(localStorage.getItem('aegis_firma_root') || '{}') : JSON.parse(localStorage.getItem('aegis_firma_' + sesion.id) || '{}');
  if (!firmaProf.img) { alert('⚠️ ' + sesion.nombre + ' debe registrar su firma profesional en Perfil.'); return; }

  const firmaTrab = document.getElementById('padFirmaArea4').toDataURL('image/png'), fecha = new Date().toLocaleDateString('es-AR');
  const reg = { id: Date.now(), fecha, emp, sec, tipo, suj, extra, det, prof: sesion.nombre, adjunto: (typeof adjuntoArea4Base64 !== 'undefined' ? adjuntoArea4Base64 : '') };
  const bd = JSON.parse(localStorage.getItem('aegis_area4_bd') || '[]'); bd.unshift(reg); localStorage.setItem('aegis_area4_bd', JSON.stringify(bd));
  if (typeof encolarParaNube === 'function') encolarParaNube('area4_registros', reg);

  if (typeof sonarSistema === 'function') sonarSistema('ok');
  document.getElementById('historialArea4').innerHTML = bd.slice(0, 6).map(x => `<div style="font-size:0.79rem;padding:6px;border:1px solid #cbd5e1;border-left:4px solid #059669;border-radius:6px;margin-top:5px;">📅 ${x.fecha} | <b>${x.tipo}</b> (${x.sec})<br>👤 ${x.suj} — ${x.extra}</div>`).join('');
  if (!imprimir) { alert('🔒 Registro Área 4 guardado en Dispositivo y Supabase por ' + sesion.nombre); return; }

  const html = `<div class="sec-a4"><h3>ACTA PROBATORIA DE CAPACITACIÓN, VACUNACIÓN Y VIGILANCIA EPIDEMIOLÓGICA (RES. SRT 905/15)</h3><p><b>Empresa:</b> ${emp} | <b>Sector:</b> ${sec} | <b>Fecha:</b> ${fecha}</p><p><b>Actividad:</b> ${tipo}</p><p><b>Trabajador / Dotación:</b> <b>${suj}</b> | <b>Acreditación:</b> ${extra}</p><p style="text-align:justify;white-space:pre-line;">${det}</p><p style="font-size:8pt;"><b>Declaración Jurada de Recepción:</b> El trabajador deja constancia fehaciente de haber recibido instrucción teórica-práctica comprensible sobre los riesgos específicos de su puesto (Dto. 658/96), uso de EPP y medidas preventivas (Ley 19.587, Dto. 351/79, Res. SRT 886/15 y 905/15).</p></div><table style="border:none;margin-top:12px;"><tr><td style="border:none;width:50%;text-align:center;"><img src="${firmaTrab}" style="height:48px;border-bottom:1px solid #000;"><br><b>Firma Conformidad Trabajador</b><br>${suj}</td><td style="border:none;width:50%;text-align:center;"><img src="${firmaProf.img}" style="height:48px;border-bottom:1px solid #000;"><br><b>${sesion.nombre}</b><br>Servicio de Medicina del Trabajo</td></tr></table>`;
  if (typeof exportarDocumentoPro === 'function') exportarDocumentoPro('ACTA_AREA4_' + emp, html, document.getElementById('impEstiloGlobal')?.value || 'esmeralda', 'pdf', document.getElementById('impModoLaser')?.value || 'color');
}
window.addEventListener('DOMContentLoaded', iniciarArea4);
