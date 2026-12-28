// diccionario_forense.js — Vademécum Médico-Legal Creciente (Patitó/Bonnet/Rojas • Arts. 89-91 CP • Dto. 659/96)
const LESIONES_BASE_FORENSES = [
  { id: 'INCISA', titulo: 'Herida Incisa / Cortante (Etiología: Arma blanca / Chapa / Vidrio)', cie: 'T14.1', penal: 'Art. 89 CP (Leve <30d) / Art. 90 CP (Si compromete tendón/nervio o rostro)', texto: 'Solución de continuidad de bordes netos, regulares y lineales, sin puentes de tejido entre paredes, con extremos angulados (colas de entrada y salida de Lacassagne) y paredes lisas que convergen en profundidad (Patitó / Bonnet). Riesgo pericial: evaluar sección tendinosa, vascular o nerviosa distal y cicatriz queloide/retráctil (Baremo Dto. 659/96).' },
  { id: 'CONTUSO_CORT', titulo: 'Herida Contuso-Cortante (Etiología: Herramienta pesada / Golpe contra filo romo)', cie: 'T14.1', penal: 'Art. 89 o Art. 90 CP según debilitamiento permanente', texto: 'Solución de continuidad de bordes irregulares, contundidos, equimóticos, excoriados y deshilachados, con puentes de tejido dérmico en el fondo y hemorragia moderada por aplastamiento vascular (Nerio Rojas). Alta probabilidad de infección y secuela cicatrizal adherente o disfuncional.' },
  { id: 'CONTUSION', titulo: 'Contusión Profunda / Equimosis / Hematoma (Mecanismo: Choque / Golpe romo)', cie: 'T14.0', penal: 'Art. 89 CP (Lesión Leve — Curación < 1 mes)', texto: 'Traumatismo cerrado sin solución de continuidad epidérmica, con ruptura de capilares dérmicos/subcutáneos e infiltración hemática laminar (equimosis) o colección hemática (hematoma) y edema perilesional. Cronodiagnóstico evolutivo por coloración (violáceo-negruzco inicial; Bonnet). Descartar lesión ósea o visceral subyacente.' },
  { id: 'FRACTURA', titulo: 'Fractura / Luxación Osteoarticular (Mecanismo: Caída altura / Atrapamiento)', cie: 'T14.2', penal: 'Art. 90 CP (Lesión Grave: inutilidad laboral > 30 días / debilitamiento)', texto: 'Pérdida de solución de continuidad ósea / incongruencia articular con dolor exquisito, edema, deformidad anatómica e impotencia funcional absoluta. Requiere inmovilización y confirmación radiológica. Proyección médico-legal: posible limitación funcional residual, rigidez articular o material de osteosíntesis indemnizable según Tabla de Incapacidades Laborales (Dto. 659/96).' },
  { id: 'APLASTAMIENTO', titulo: 'Traumatismo por Aplastamiento / Atrición (Mecanismo: Prensa / Maquinaria)', cie: 'T14.7', penal: 'Art. 90 o Art. 91 CP (Pérdida de miembro / incapacidad permanente)', texto: 'Compresión mecánica intensa de partes blandas y estructuras osteovasculares con atrición tisular, edema compartimental y compromiso neurovascular distal (Patitó). Vigilar síndrome compartimental agudo y necrosis isquémica.' },
  { id: 'QUEMADURA', titulo: 'Quemadura Térmica / Química / Arco Eléctrico (Clasificación Benaim - SACPER)', cie: 'T30.0', penal: 'Art. 90 CP (Deformación permanente de rostro / >30d) o Art. 91 CP', texto: 'Lesión dermoepidérmica por agente físico/químico evaluada según profundidad de Benaim (Tipo A superficial eritematosa/flictenular; Tipo AB intermedia; Tipo B profunda hipoalgésica) y extensión (% SCQ Wallace / Índice de Garcés). Secuela potencial: retracción cicatrizal funcional o estética.' }
];

function obtenerVademecumForense() {
  const custom = JSON.parse(localStorage.getItem('aegis_vademecum_forense') || '[]');
  return [...LESIONES_BASE_FORENSES, ...custom];
}

function abrirVademecumForense(destinoTextareaId) {
  if (document.getElementById('modalVademecum')) return;
  const lista = obtenerVademecumForense();
  const mod = document.createElement('div');
  mod.id = 'modalVademecum';
  mod.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(15,23,42,0.85);overflow-y:auto;padding:14px;font-family:system-ui,sans-serif;';
  mod.innerHTML = `
    <div style="max-width:760px;margin:0 auto;background:#fff;color:#0f172a;border-radius:12px;padding:16px;border-top:4px solid #FFC72C;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #cbd5e1;padding-bottom:8px;">
        <strong style="color:#14223f;font-size:1rem;">📚 VADEMÉCUM MÉDICO-LEGAL Y PERICIAL (CRECIENTE)</strong>
        <button type="button" onclick="document.getElementById('modalVademecum').remove()" style="background:#dc2626;color:#fff;border:none;padding:6px 12px;border-radius:8px;font-weight:700;cursor:pointer;">✕ Cerrar</button>
      </div>

      <label style="margin-top:8px;">Seleccioná una Lesión Tipo para Consultar o Cargar al Informe:</label>
      <select id="selVadLesion" onchange="mostrarDetalleVademecum()" style="width:100%;padding:9px;border:1.5px solid #0284c7;border-radius:8px;font-weight:700;">
        ${lista.map((l, i) => `<option value="${i}">${l.titulo} [${l.cie}]</option>`).join('')}
      </select>

      <div id="fichaVademecum" style="margin-top:10px;padding:10px;background:#f8fafc;border:1px solid #cbd5e1;border-left:4px solid #0284c7;border-radius:8px;font-size:0.84rem;"></div>

      <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;">
        <button type="button" onclick="insertarVademecumEnInforme('${destinoTextareaId || 'artDetalle'}')" style="background:#16a34a;color:#fff;border:none;padding:9px 14px;border-radius:8px;font-weight:700;cursor:pointer;">📥 Insertar en Informe / Historia Clínica</button>
        <button type="button" onclick="document.getElementById('formNuevaLesionVad').style.display='block'" style="background:#14223f;color:#FFC72C;border:none;padding:9px 14px;border-radius:8px;font-weight:700;cursor:pointer;">➕ Agregar Nueva Lesión al Vademécum</button>
      </div>

      <div id="formNuevaLesionVad" style="display:none;margin-top:12px;padding:10px;border:1.5px dashed #0284c7;border-radius:8px;background:#eff6ff;">
        <strong>➕ Registrar Nuevo Tipo de Lesión en tu Base Pericial</strong>
        <input type="text" id="nvTitulo" placeholder="Título y Etiología (ej: Lesión por Amoladora / Proyectil / Químico)" style="width:100%;margin-top:6px;padding:8px;">
        <input type="text" id="nvCie" placeholder="Código CIE-10 (ej: S61.0)" style="width:100%;margin-top:6px;padding:8px;">
        <input type="text" id="nvPenal" placeholder="Encuadre Penal / Baremo (ej: Art. 90 CP - Debilitamiento permanente)" style="width:100%;margin-top:6px;padding:8px;">
        <textarea id="nvTexto" rows="3" placeholder="Descripción semiológica forense completa y proyección de secuelas..." style="width:100%;margin-top:6px;padding:8px;"></textarea>
        <button type="button" onclick="guardarNuevaLesionVad('${destinoTextareaId || 'artDetalle'}')" style="background:#0284c7;color:#fff;border:none;padding:8px 14px;border-radius:8px;font-weight:700;margin-top:6px;cursor:pointer;">💾 Guardar en Vademécum Permanente</button>
      </div>
    </div>
  `;
  document.body.appendChild(mod);
  mostrarDetalleVademecum();
}

function mostrarDetalleVademecum() {
  const idx = parseInt(document.getElementById('selVadLesion').value) || 0;
  const item = obtenerVademecumForense()[idx]; if (!item) return;
  document.getElementById('fichaVademecum').innerHTML = `
    <div><b>Código CIE-10:</b> <span style="background:#e0f2fe;padding:2px 6px;border-radius:4px;">${item.cie}</span> | <b>Encuadre Legal:</b> ${item.penal}</div>
    <p style="margin:6px 0 0 0;line-height:1.45;"><b>Semiología Forense y Proyección de Secuelas:</b><br>${item.texto}</p>
  `;
}

function guardarNuevaLesionVad(destId) {
  const titulo = document.getElementById('nvTitulo').value.trim(), cie = document.getElementById('nvCie').value.trim() || 'T14.9';
  const penal = document.getElementById('nvPenal').value.trim() || 'A evaluar según evolución (>30d Art. 90 CP)', texto = document.getElementById('nvTexto').value.trim();
  if (!titulo || !texto) { alert('⚠️ Completá título y descripción forense.'); return; }
  const custom = JSON.parse(localStorage.getItem('aegis_vademecum_forense') || '[]');
  custom.push({ id: 'CUST_' + Date.now(), titulo, cie, penal, texto });
  localStorage.setItem('aegis_vademecum_forense', JSON.stringify(custom));
  document.getElementById('modalVademecum').remove();
  abrirVademecumForense(destId);
}

function insertarVademecumEnInforme(destId) {
  const item = obtenerVademecumForense()[parseInt(document.getElementById('selVadLesion').value) || 0];
  const el = document.getElementById(destId);
  if (el && item) el.value += (el.value ? '\n' : '') + `[${item.titulo} — CIE-10: ${item.cie}] (${item.penal}): ${item.texto}`;
  document.getElementById('modalVademecum').remove();
}
