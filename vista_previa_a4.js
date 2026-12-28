// vista_previa_a4.js — Vista Previa A4 y Motor de Impresión Exacta (Fidelidad 100% al PDF)
function abrirVistaPreviaA4(tituloDoc, htmlSecciones, fundamentoLegal) {
  const prev = document.getElementById('modalVistaPreviaA4');
  if (prev) prev.remove();

  const logo = localStorage.getItem('aegis_logo') || '';
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Dr. Claudio M. Navarrete","esRoot":true}');
  const firma = sesion.esRoot
    ? JSON.parse(localStorage.getItem('aegis_firma_root') || '{}')
    : JSON.parse(localStorage.getItem('aegis_firma_' + sesion.id) || '{}');
  const fechaHoy = new Date().toLocaleDateString('es-AR');

  const mod = document.createElement('div');
  mod.id = 'modalVistaPreviaA4';
  mod.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,0.88);overflow-y:auto;padding:16px;font-family:"Segoe UI",Arial,sans-serif;';

  mod.innerHTML = `
    <div style="max-width:820px;margin:0 auto 12px auto;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;background:#14223f;padding:10px 14px;border-radius:10px;border-bottom:3px solid #FFC72C;">
      <strong style="color:#FFC72C;font-size:0.92rem;">📄 VISTA PREVIA OFICIAL A4 (LISTA PARA PDF)</strong>
      <div style="display:flex;gap:8px;">
        <button type="button" onclick="imprimirHojaA4Exacta('${tituloDoc}')" style="background:#16a34a;color:#fff;border:none;padding:8px 16px;border-radius:8px;font-weight:700;cursor:pointer;">🖨️ Imprimir / Guardar este PDF</button>
        <button type="button" onclick="document.getElementById('modalVistaPreviaA4').remove()" style="background:#dc2626;color:#fff;border:none;padding:8px 12px;border-radius:8px;font-weight:700;cursor:pointer;">✕ Cerrar</button>
      </div>
    </div>

    <div id="hojaA4Exacta" style="max-width:820px;margin:0 auto;background:#fff;color:#0f172a;padding:28px 32px;border-radius:6px;box-shadow:0 10px 30px rgba(0,0,0,0.4);border-top:6px solid #14223f;">
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:3px solid #FFC72C;padding-bottom:12px;margin-bottom:16px;">
        <div>
          <div style="color:#0284c7;font-size:0.78rem;font-weight:800;letter-spacing:0.5px;">SERVICIO DE MEDICINA DEL TRABAJO • SALTA, ARGENTINA</div>
          <h1 style="margin:2px 0;font-size:1.35rem;color:#14223f;text-transform:uppercase;">${tituloDoc}</h1>
          <div style="font-size:0.76rem;color:#475569;">Ley 19.587 • Dto. 1338/96 • Res. SRT 37/10 y 905/15 • Emitido: ${fechaHoy}</div>
        </div>
        ${logo ? `<img src="${logo}" style="width:68px;height:68px;object-fit:contain;border-radius:50%;border:2px solid #FFC72C;">` : ''}
      </div>

      <div id="cuerpoA4Dinamico">${htmlSecciones}</div>

      <div style="margin-top:22px;display:flex;justify-content:flex-end;">
        <div style="text-align:center;min-width:230px;">
          ${firma.img ? `<img src="${firma.img}" style="max-height:62px;display:block;margin:0 auto 2px auto;">` : '<div style="height:45px;"></div>'}
          <div style="border-top:1.5px solid #0f172a;padding-top:4px;font-size:0.82rem;font-weight:700;">${sesion.nombre}</div>
          <div style="font-size:0.72rem;color:#475569;">Médico Especialista en Medicina del Trabajo • Sello: ${firma.hash || 'SHA-AEGIS-SSO'}</div>
        </div>
      </div>

      <div style="margin-top:16px;padding-top:10px;border-top:1.5px solid #cbd5e1;font-size:0.72rem;color:#334155;text-align:justify;line-height:1.4;">
        ${fundamentoLegal || '<b>Fundamento Legal:</b> Expedido bajo Ley 19.587, Dto. 351/79, Dto. 1338/96 (Arts. 6° y 7°), Ley 24.557, Res. SRT 37/10, Res. SRT 905/15 y Ley Prov. 6.313 (Salta). Remisión confidencial exclusiva al Servicio de Medicina del Trabajo (Art. 156 CP, Ley 26.529 y Ley 25.326).'}
      </div>
    </div>
  `;
  document.body.appendChild(mod);
}

function imprimirHojaA4Exacta(titulo) {
  const hoja = document.getElementById('hojaA4Exacta');
  if (!hoja) return;
  const win = window.open('', '_blank', 'width=900,height=750');
  win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${titulo}</title>
    <style>
      @page { size: A4 portrait; margin: 12mm; }
      body { font-family: 'Segoe UI', Arial, sans-serif; color: #0f172a; margin: 0; padding: 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .sec-a4 { border: 1px solid #cbd5e1; border-left: 4px solid #0284c7; border-radius: 6px; padding: 10px 14px; margin-bottom: 10px; page-break-inside: avoid; }
      .sec-a4 h3 { margin: 0 0 6px 0; font-size: 0.85rem; color: #0284c7; text-transform: uppercase; }
      table { width: 100%; border-collapse: collapse; font-size: 0.82rem; margin-bottom: 8px; }
      th, td { border: 1px solid #cbd5e1; padding: 6px 8px; text-align: left; }
      th { background: #14223f; color: #FFC72C; }
    </style>
  </head><body>${hoja.outerHTML}</body></html>`);
  win.document.close();
  win.focus();
  setTimeout(() => { win.print(); }, 350);
}
