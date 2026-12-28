// receptor_evaluacion_trabajador.js — Vista Autónoma en Celular del Trabajador (?eval=...) -> Directo a Supabase
(function verificarModoEvaluacionTrabajador() {
  const params = new URLSearchParams(location.search);
  const evalCode = params.get('eval');
  if (!evalCode) return;

  let datos = { dni: '', nom: 'Trabajador', emp: 'Empresa', sec: 'INDUSTRIA' };
  try { datos = JSON.parse(decodeURIComponent(escape(atob(evalCode)))); } catch (e) {}

  window.addEventListener('DOMContentLoaded', () => {
    const cartilla = (typeof CARTILLAS_IA_SECTOR !== 'undefined' && CARTILLAS_IA_SECTOR[datos.sec]) || 'Material preventivo obligatorio Res. SRT 905/15.';
    document.body.innerHTML = `
      <div style="max-width:650px;margin:15px auto;background:#fff;padding:18px;border-radius:12px;box-shadow:0 4px 20px rgba(0,0,0,0.15);font-family:system-ui,sans-serif;border-top:6px solid #14223f;">
        <div style="background:#14223f;color:#fff;padding:12px;border-radius:8px;border-bottom:3px solid #FFC72C;">
          <strong style="color:#FFC72C;">🏥 EVALUACIÓN DE CAPACITACIÓN OBLIGATORIA (RES. SRT 905/15)</strong><br>
          <small>Trabajador: <b>${datos.nom}</b> (DNI ${datos.dni}) • Empresa: <b>${datos.emp}</b></small>
        </div>
        <h4 style="margin:12px 0 6px 0;color:#0369a1;">1. Material de Lectura Obligatoria (${datos.sec}):</h4>
        <div style="background:#f8fafc;padding:10px;border:1px solid #cbd5e1;border-radius:8px;font-size:0.85rem;white-space:pre-line;line-height:1.45;">${cartilla}</div>

        <h4 style="margin:12px 0 6px 0;color:#0369a1;">2. Cuestionario de Comprensión (Marcar respuestas):</h4>
        <label style="font-size:0.84rem;font-weight:700;">Pregunta 1: ¿Comprendió los riesgos específicos de su puesto y los EPP obligatorios?</label>
        <select id="evP1" style="width:100%;padding:9px;margin:4px 0 8px 0;border-radius:8px;"><option value="SÍ — Comprendido">✅ Sí, comprendí los riesgos y el uso de EPP</option><option value="NO — Solicito refuerzo">⚠️ Solicito refuerzo presencial</option></select>

        <label style="font-size:0.84rem;font-weight:700;">Pregunta 2: ¿Conoce el protocolo de aviso inmediato ante accidente o síntoma de alarma?</label>
        <select id="evP2" style="width:100%;padding:9px;margin:4px 0 8px 0;border-radius:8px;"><option value="SÍ — Conoce protocolo ART">✅ Sí, conozco el protocolo de emergencia y ART</option></select>

        <label style="font-size:0.84rem;font-weight:700;">Pregunta 3: ¿Declara haber leído el material y prestar conformidad?</label>
        <select id="evP3" style="width:100%;padding:9px;margin:4px 0 8px 0;border-radius:8px;"><option value="CONFORME — Declaración Jurada">✅ Sí, declaro bajo juramento haber leído y comprendido</option></select>

        <h4 style="margin:10px 0 4px 0;color:#0369a1;">3. Firma Digital en Pantalla (Con el dedo):</h4>
        <canvas id="padEvTrab" width="320" height="110" style="border:2px solid #0284c7;border-radius:8px;background:#fff;width:100%;touch-action:none;"></canvas>
        <button type="button" id="btnEnviarEvNube" style="width:100%;padding:14px;margin-top:12px;background:#16a34a;color:#fff;border:none;border-radius:10px;font-size:1rem;font-weight:800;cursor:pointer;">✅ ENVIAR EVALUACIÓN FIRMADA AL SERVICIO MÉDICO</button>
      </div>
    `;
    const c = document.getElementById('padEvTrab'), ctx = c.getContext('2d'); ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    let dib = false;
    const pos = e => { const r = c.getBoundingClientRect(); const cx = e.touches ? e.touches[0].clientX : e.clientX; const cy = e.touches ? e.touches[0].clientY : e.clientY; return { x: (cx - r.left) * (c.width / r.width), y: (cy - r.top) * (c.height / r.height) }; };
    c.addEventListener('pointerdown', e => { dib = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); });
    c.addEventListener('pointermove', e => { if (!dib) return; const p = pos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); });
    window.addEventListener('pointerup', () => { dib = false; });

    document.getElementById('btnEnviarEvNube').onclick = async () => {
      const reg = { id: Date.now(), fecha: new Date().toLocaleDateString('es-AR'), emp: datos.emp, sec: datos.sec, tipo: 'EVALUACIÓN CELULAR TRABAJADOR (RES. SRT 905/15)', suj: `${datos.nom} (DNI ${datos.dni})`, extra: 'Completado vía Enlace Remoto Celular', det: `P1: ${document.getElementById('evP1').value} | P2: ${document.getElementById('evP2').value} | P3: ${document.getElementById('evP3').value}\n${cartilla}`, prof: 'Remoto Validado', adjunto: c.toDataURL('image/png') };
      if (typeof encolarParaNube === 'function') encolarParaNube('area4_registros', reg);
      setTimeout(() => { document.body.innerHTML = '<div style="max-width:500px;margin:40px auto;background:#fff;padding:24px;border-radius:12px;text-align:center;font-family:sans-serif;"><h2 style="color:#16a34a;">✅ ¡Evaluación Enviada con Éxito!</h2><p>Tu constancia firmada ya quedó registrada en el Servicio de Medicina del Trabajo (Aegis Salud).</p></div>'; }, 1200);
    };
  });
})();
