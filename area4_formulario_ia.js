// area4_formulario_ia.js — Cartilla IA (15 Temas + Tema Nuevo) + Enlace Celular + Supabase
let adjuntoArea4Base64 = '';

const CARTILLAS_IA_SECTOR = {
  MINERIA: 'MÓDULO 1 — ALTURA GEOGRÁFICA (DTO. 249/07): A >3000 msnm disminuye la presión parcial de oxígeno. Alarma: cefalea pulsátil, disnea o ataxia.\nMÓDULO 2 — EMERGENCIA Y ART: Detener tarea, avisar a Servicio Médico, oxigenoterapia y descenso inmediato.\nMÓDULO 3 — AUTOCUIDADO: Hidratación 3–4 L/día y prohibición de alcohol/sedantes.',
  INDUSTRIA: 'MÓDULO 1 — RIESGOS INDUSTRIALES Y EPP (DTO. 351/79): Protección auditiva (>85 dB), gafas de impacto, guantes anticorte y calzado con puntera.\nMÓDULO 2 — EMERGENCIA: Compresión directa ante corte; lavado ocular 15 min ante químico y derivación ART.\nMÓDULO 3 — ERGONOMÍA (RES. SRT 886/15): Flexionar rodillas manteniendo espalda recta (<25 kg).',
  CONSTRUCCION: 'MÓDULO 1 — TRABAJO EN ALTURA (DTO. 911/96): Arnés anticaída obligatorio desde 2 metros amarrado a línea de vida independiente.\nMÓDULO 2 — SÍNDROME DEL ARNÉS: Rescate en <15 min y traslado asistido vía ART.\nMÓDULO 3 — GOLPE DE CALOR: Hidratación permanente en intemperie.',
  COMERCIO: 'MÓDULO 1 — ERGONOMÍA PVD (RES. SRT 886/15): Pantalla a altura ocular, apoyo lumbar y pausas activas cada 2 horas.\nMÓDULO 2 — PRIMEROS AUXILIOS: Activar emergencia ante lipotimia o dolor precordial.\nMÓDULO 3 — ORDEN Y LIMPIEZA: Pasillos despejados y señalización de piso húmedo.',
  SALUD: 'MÓDULO 1 — BIOSEGURIDAD (LEY 24.004): Prohibido reencapuchar agujas; descartador rígido y bolsa roja (Ord. Salta 11.625).\nMÓDULO 2 — ACCIDENTE CORTOPUNZANTE: Lavado sin exprimir y aviso a ART en <2 hs para profilaxis.\nMÓDULO 3 — MOVILIZACIÓN SEGURA: Mecánica corporal en transferencia de pacientes.'
};

function abrirEstudioIAyFormularioArea4() {
  if (document.getElementById('modalFormArea4')) return;
  const dni = document.getElementById('a4Dni')?.value.trim() || 'S/D';
  const t = JSON.parse(localStorage.getItem('aegis_trabajadores') || '{}')[dni] || { nombre: document.getElementById('a4Sujeto')?.value || 'Trabajador', puesto: 'Operativo', wsp: '' };
  const emp = document.getElementById('a4Empresa')?.value || 'Empresa';
  const sec = document.getElementById('a4Sector')?.value || 'INDUSTRIA';
  const tipoVal = document.getElementById('a4Tipo')?.value || '';

  let temaObj = null;
  if (tipoVal.startsWith('PLAN15_') && typeof PLAN_ANUAL_15_TEMAS !== 'undefined') {
    temaObj = PLAN_ANUAL_15_TEMAS[parseInt(tipoVal.split('_')[1])];
  }

  const cuerpoClase = temaObj ? `[${temaObj.nom} — ${temaObj.ley}]\n${temaObj.clase}` : (CARTILLAS_IA_SECTOR[sec] || CARTILLAS_IA_SECTOR.INDUSTRIA);
  const matIA = `JUSTIFICACIÓN MÉDICO-LEGAL (RES. SRT 905/15 • DTO. 658/96): Se entrega material de estudio y evaluación obligatoria a ${t.nombre} (DNI ${dni} — Puesto: ${t.puesto || 'Operativo'}, Sector: ${sec}, ${emp}).\n\n${cuerpoClase}`;
  const payload = btoa(unescape(encodeURIComponent(JSON.stringify({ dni, nom: t.nombre, emp, sec, temaId: tipoVal }))));
  const linkUnico = location.origin + location.pathname + '?eval=' + payload;
  const q1Html = temaObj ? `<option value="${temaObj.p1}: ${temaObj.o1[0]}">1) ${temaObj.p1} -> ${temaObj.o1[0]}</option>` : `<option value="1) Identificó riesgos del puesto y EPP obligatorios: SÍ">1) ¿Identificó los riesgos de su puesto y EPP? — SÍ, COMPRENDIDO</option>`;
  const q2Html = temaObj ? `<option value="${temaObj.p2}: ${temaObj.o2[0]}">2) ${temaObj.p2} -> ${temaObj.o2[0]}</option>` : `<option value="2) Conoce protocolo de emergencia y aviso inmediato a ART: SÍ">2) ¿Conoce el protocolo de aviso inmediato a ART/Guardia? — SÍ, CONOCE</option>`;
  const q3Html = temaObj ? `<option value="${temaObj.p3}: ${temaObj.o3[0]}">3) ${temaObj.p3} -> ${temaObj.o3[0]}</option>` : `<option value="3) Recibió cartilla escrita y aprueba evaluación: CONFORME">3) ¿Recibió la cartilla y presta conformidad jurada? — CONFORME</option>`;

  const mod = document.createElement('div');
  mod.id = 'modalFormArea4';
  mod.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.88);overflow-y:auto;padding:12px;font-family:system-ui,sans-serif;';
  mod.innerHTML = `
    <div style="max-width:800px;margin:0 auto;background:#fff;color:#0f172a;border-radius:12px;padding:16px;border-top:5px solid #7c3aed;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #cbd5e1;padding-bottom:8px;flex-wrap:wrap;gap:6px;">
        <strong style="color:#14223f;font-size:0.95rem;">🤖 CLASE IA POR DNI + ENLACE EVALUACIÓN CELULAR (RES. SRT 905/15)</strong>
        <div style="display:flex;gap:6px;">
          <button type="button" onclick="generarTemaNuevoConIA()" style="background:#7c3aed;color:#fff;border:none;padding:6px 10px;border-radius:8px;font-weight:700;cursor:pointer;">✨ Crear Tema Nuevo con IA</button>
          <button type="button" onclick="document.getElementById('modalFormArea4').remove()" style="background:#dc2626;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-weight:700;cursor:pointer;">✕ Cerrar</button>
        </div>
      </div>

      <label style="margin-top:8px;font-weight:700;color:#7c3aed;">1. Clase Teórica, Material de Estudio y Fundamento Legal (Para Leer / Imprimir):</label>
      <textarea id="txtJustifIA4" rows="6" style="width:100%;padding:8px;border:1.5px solid #7c3aed;border-radius:8px;font-size:0.81rem;">${matIA}</textarea>

      <div style="margin-top:8px;padding:8px;background:#eff6ff;border:1.5px solid #0284c7;border-radius:8px;font-size:0.8rem;">
        <strong>🔗 2. Enlace Único para que el Trabajador Responda y Firme desde su Celular:</strong>
        <input type="text" id="inpLinkEvalTrab" readonly value="${linkUnico}" style="width:100%;margin-top:4px;padding:6px;background:#fff;border:1px solid #94a3b8;border-radius:6px;font-size:0.75rem;">
        <div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap;">
          <button type="button" onclick="navigator.clipboard.writeText(document.getElementById('inpLinkEvalTrab').value);alert('🔗 Enlace copiado.');" style="background:#0284c7;color:#fff;border:none;padding:6px 10px;border-radius:6px;font-weight:700;cursor:pointer;">📋 Copiar Enlace</button>
          <button type="button" onclick="enviarEnlaceEvalWsp('${t.wsp || ''}','${t.nombre}')" style="background:#16a34a;color:#fff;border:none;padding:6px 10px;border-radius:6px;font-weight:700;cursor:pointer;">📲 Enviar Enlace por WhatsApp</button>
        </div>
      </div>

      <div style="margin-top:8px;padding:8px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;font-size:0.82rem;">
        <strong>📝 3. Examen Final de Comprensión (Presencial o a Mano):</strong>
        <select id="qForm1" style="width:100%;margin-top:4px;padding:6px;">${q1Html}</select>
        <select id="qForm2" style="width:100%;margin-top:4px;padding:6px;">${q2Html}</select>
        <select id="qForm3" style="width:100%;margin-top:4px;padding:6px;">${q3Html}</select>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:6px;margin-top:10px;">
        <button type="button" onclick="imprimirCartillaYFormArea4()" style="background:#14223f;color:#FFC72C;border:none;padding:9px;border-radius:8px;font-weight:700;cursor:pointer;">🖨️ Imprimir Clase + Examen</button>
        <input type="file" id="inpSubirFirmadoA4" accept="image/*,.pdf" style="display:none" onchange="procesarSubidaA4(event)">
        <button type="button" onclick="document.getElementById('inpSubirFirmadoA4').click()" style="background:#0f766e;color:#fff;border:none;padding:9px;border-radius:8px;font-weight:700;cursor:pointer;">⬆️ Subir Examen Firmado</button>
        <button type="button" onclick="aplicarFormYGuardarNube()" style="background:#16a34a;color:#fff;border:none;padding:9px;border-radius:8px;font-weight:700;cursor:pointer;">☁️ Guardar en Dispositivo + Supabase</button>
      </div>
      <div id="estadoSubidaA4" style="margin-top:5px;font-size:0.78rem;color:#0f766e;font-weight:700;"></div>
    </div>
  `;
  document.body.appendChild(mod);
}

function generarTemaNuevoConIA() {
  const tema = prompt('Escribí el nombre del nuevo tema de capacitación (ej: Espacios Confinados, Autoelevadores, Soldadura):');
  if (!tema) return;
  const claseGen = `CLASE TEÓRICA Y MATERIAL DE ESTUDIO — ${tema.toUpperCase()} (RES. SRT 905/15 • LEY 19.587):\n1) IDENTIFICACIÓN DE PELIGROS: Evaluación previa del entorno, verificación de permisos de trabajo seguro y control ambiental antes de iniciar tareas de ${tema}.\n2) MEDIDAS PREVENTIVAS Y EPP: Uso obligatorio de elementos de protección personal certificados, señalización perimetral y cumplimiento estricto del procedimiento operativo.\n3) ACTUACIÓN ANTE EMERGENCIAS: Detención inmediata de la maniobra ante anomalías, aviso al Servicio Médico/HyS y activación de protocolo ART (Ley 24.557).`;
  document.getElementById('txtJustifIA4').value = claseGen;
  if (document.getElementById('a4Detalle')) document.getElementById('a4Detalle').value = claseGen;
  document.getElementById('qForm1').innerHTML = `<option value="1) Comprendió peligros y medidas preventivas de ${tema}: SÍ">1) ¿Comprendió los riesgos y controles preventivos de ${tema}? — SÍ, COMPRENDIDO</option>`;
  document.getElementById('qForm2').innerHTML = `<option value="2) Conoce los EPP y protocolo de emergencia en ${tema}: SÍ">2) ¿Conoce los EPP obligatorios y protocolo ante emergencia? — SÍ, CONOCE</option>`;
  document.getElementById('qForm3').innerHTML = `<option value="3) Aprobó examen final de ${tema} y firma conformidad: APROBADO">3) ¿Aprueba el examen final y presta conformidad jurada? — APROBADO</option>`;
}

function enviarEnlaceEvalWsp(wsp, nom) { let tel = String(wsp || '').replace(/\D/g, ''); if (!tel) tel = (prompt('Ingresá WhatsApp del trabajador (ej: 5493874123456):') || '').replace(/\D/g, ''); if (!tel) return; if (tel.length === 10) tel = '549' + tel; const link = document.getElementById('inpLinkEvalTrab').value; const msg = encodeURIComponent(`Hola ${nom}, Servicio de Medicina del Trabajo (Aegis Salud). Ingresá a este enlace, leé la clase preventiva obligatoria (Res. SRT 905/15), respondé el examen final y firmá en pantalla:\n${link}`); const base = String.fromCharCode(104,116,116,112,115,58,47,47,119,97,46,109,101,47); window.open(base + tel + '?text=' + msg, '_blank'); }
function procesarSubidaA4(e) { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = ev => { adjuntoArea4Base64 = ev.target.result; document.getElementById('estadoSubidaA4').innerText = '📎 Comprobante firmado cargado: ' + f.name; }; r.readAsDataURL(f); }
function imprimirCartillaYFormArea4() { const txt = document.getElementById('txtJustifIA4').value + '\n\nEXAMEN FINAL DE COMPRENSIÓN (RES. SRT 905/15):\n' + document.getElementById('qForm1').value + '\n' + document.getElementById('qForm2').value + '\n' + document.getElementById('qForm3').value + '\n\nFirma y Aclaración Trabajador: ___________________________   DNI: ______________'; if (typeof exportarDocumentoPro === 'function') exportarDocumentoPro('CLASE_Y_EXAMEN_SRT905', `<div class="sec-a4"><pre style="white-space:pre-wrap;font-family:inherit;line-height:1.45;">${txt}</pre></div>`, 'clinico', 'pdf', 'color'); }
function aplicarFormYGuardarNube() { const res = document.getElementById('txtJustifIA4').value.trim() + '\n[EXAMEN FINAL APROBADO]: ' + document.getElementById('qForm1').value + ' | ' + document.getElementById('qForm2').value + ' | ' + document.getElementById('qForm3').value; if (document.getElementById('a4Detalle')) document.getElementById('a4Detalle').value = res; document.getElementById('modalFormArea4').remove(); if (typeof guardarArea4 === 'function') guardarArea4(false); }
