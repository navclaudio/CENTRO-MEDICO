// estructura_legal.js — Dictamen Automático de Estructura SSO (Dto. 1338/96 y Res. SRT 905/15)
function iniciarDictamenEstructura() {
  const card = document.getElementById('cardCalculadoraLegal');
  if (!card) return;

  const box = document.createElement('div');
  box.id = 'dictamenEstructuraBox';
  box.style.cssText = 'margin-top:12px;padding:14px;background:#fffbeb;border:1px solid #f59e0b;border-left:5px solid #d97706;border-radius:8px;font-size:0.84rem;color:#451a03;';
  card.appendChild(box);

  ['prod', 'admin', 'horasReales'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', actualizarDictamenEstructura);
  });
  actualizarDictamenEstructura();
}

function actualizarDictamenEstructura() {
  const box = document.getElementById('dictamenEstructuraBox');
  if (!box) return;

  const prod = parseInt(document.getElementById('prod').value) || 0;
  const admin = parseInt(document.getElementById('admin').value) || 0;
  const te = Math.ceil(prod + admin * 0.5);

  let hsMed = 0;
  if (te >= 151 && te <= 300) hsMed = 5;
  else if (te >= 301 && te <= 500) hsMed = 10;
  else if (te >= 501 && te <= 700) hsMed = 15;
  else if (te >= 701 && te <= 1000) hsMed = 20;
  else if (te >= 1001 && te <= 1500) hsMed = 25;
  else if (te > 1500) hsMed = 25 + Math.ceil((te - 1500) / 100);

  const medicosSugeridos = hsMed <= 25 ? '1 Médico Especialista en Medicina del Trabajo (Jefe de Servicio)' : `1 Médico Jefe (25 hs) + ${Math.ceil((hsMed - 25) / 15)} Médico/s Auxiliar/es de Planta`;
  const reqEnfermeria = prod >= 200
    ? `<b>OBLIGATORIA (Art. 8° Dto. 1338/96):</b> Mínimo <b>1 Enfermero/a Matriculado/a (Ley 24.004) por turno operativo</b> (en esquema 24/7 = 3 enfermeros/as bajo Protocolos firmados).`
    : `<b>No obligatoria en planta (&lt; 200 operarios):</b> Cubrir con botiquín reglamentario y socorristas capacitados.`;

  const reqEdilicio = te > 150
    ? 'Consultorio Médico Interno habilitado (Municipalidad Salta: lavabo, ventilación, privacidad acústica, archivo HCO bajo custodia y manifiesto de residuos patogénicos).'
    : 'Atención en Consultorio Externo habilitado y visitas programadas a planta.';

  box.innerHTML = `
    <strong>⚖️ DICTAMEN LEGAL DE ESTRUCTURA MÍNIMA DEL SSO (Dto. 1338/96 • Res. SRT 905/15 • Ley 6.313 Salta)</strong><br>
    <div style="margin-top:6px;line-height:1.45;">
      • <b>Dotación Computable:</b> ${prod} Producción (100%) + ${admin} Admin (50%) = <b>${te} Trabajadores Equivalentes (TE)</b>.<br>
      • <b>Dirección y Carga Médica (Arts. 6° y 7° Dto. 1338/96):</b> ${medicosSugeridos} — <b>${hsMed > 0 ? hsMed + ' hs/semana obligatorias' : 'Sin horas fijas (Modalidad Visitas)'}</b>.<br>
      • <b>Personal de Enfermería:</b> ${reqEnfermeria}<br>
      • <b>Infraestructura y Gestión (Res. SRT 905/15):</b> ${reqEdilicio} Articulación obligatoria con Servicio de Higiene y Seguridad (Nómina de Expuestos, Mapa de Riesgos y Notificaciones Fehacientes).
    </div>
  `;
}
window.addEventListener('DOMContentLoaded', iniciarDictamenEstructura);
