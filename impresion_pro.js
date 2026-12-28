// impresion_pro.js — Impresión Infalible A4 (Diseño Legajo Ejecutivo), 5 Plantillas, Word y Excel
const PLANTILLAS_DOC = [
  { id: 'clinico', nom: '1. Ejecutivo Clínico (Azul & Dorado • Sans)', font: "'Segoe UI', Arial, sans-serif", color: '#0284c7', border: '3px solid #FFC72C', bgHdr: '#f8fafc' },
  { id: 'juridico', nom: '2. Dictamen Pericial (Gris Oxford • Serif Clásico)', font: "Georgia, 'Times New Roman', serif", color: '#1e293b', border: '3px double #334155', bgHdr: '#f8fafc' },
  { id: 'esmeralda', nom: '3. Salud Preventiva (Verde Esmeralda • Moderno)', font: "'Trebuchet MS', Verdana, sans-serif", color: '#065f46', border: '2px solid #059669', bgHdr: '#ecfdf5' },
  { id: 'salta', nom: '4. Institucional Salta (Azul Marino & Dorado • Palatino)', font: "Palatino, 'Book Antiqua', serif", color: '#1e3a8a', border: '2px solid #b45309', bgHdr: '#fffbeb' },
  { id: 'minimal', nom: '5. Minimalista Ejecutivo (Negro Puro • Helvetica)', font: "Helvetica, Arial, sans-serif", color: '#000000', border: '1.5px solid #000000', bgHdr: '#ffffff' }
];

function exportarDocumentoPro(titulo, cuerpoHTML, estiloId = 'clinico', modoSalida = 'pdf', modoImpresora = 'color') {
  const est = PLANTILLAS_DOC.find(p => p.id === estiloId) || PLANTILLAS_DOC[0];
  const logo = localStorage.getItem('aegis_logo') || '';
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{"nombre":"Dr. Claudio M. Navarrete","esRoot":true}');
  const firma = sesion.esRoot
    ? JSON.parse(localStorage.getItem('aegis_firma_root') || 'null')
    : JSON.parse(localStorage.getItem('aegis_firma_' + sesion.id) || 'null');
  const fechaEmision = new Date().toLocaleString('es-AR');

  const filtroBN = modoImpresora === 'laser_bn' ? 'filter: grayscale(100%) contrast(115%);' : '';
  const colorFinal = modoImpresora === 'laser_bn' ? '#000000' : est.color;
  const bgFinal = modoImpresora === 'laser_bn' ? '#f3f4f6' : est.bgHdr;

  const docCompleto = `
    <!DOCTYPE html><html lang="es"><head><meta charset="UTF-8"><title>${titulo}</title>
    <style>
      @page { size: A4 portrait; margin: 12mm; }
      body { font-family: ${est.font}; color: #0f172a; margin: 0; padding: 14px; line-height: 1.42; font-size: 9.6pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; ${filtroBN} }
      .hdr { border-bottom: ${est.border}; background: ${bgFinal}; padding: 12px 16px; border-radius: 6px; display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
      .hdr-sub { color: ${colorFinal}; font-size: 8pt; font-weight: 800; letter-spacing: 0.4px; }
      .hdr h1 { margin: 2px 0; font-size: 14pt; color: #14223f; text-transform: uppercase; }
      .sec-a4 { border: 1px solid #cbd5e1; border-left: 4px solid ${colorFinal}; border-radius: 6px; padding: 9px 13px; margin-bottom: 10px; page-break-inside: avoid; }
      .sec-a4 h3 { margin: 0 0 5px 0; font-size: 8.8pt; color: ${colorFinal}; text-transform: uppercase; }
      table { width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 9pt; page-break-inside: auto; }
      tr { page-break-inside: avoid; }
      th, td { border: 1px solid #94a3b8; padding: 6px 8px; text-align: left; vertical-align: top; }
      th { background: ${bgFinal}; color: ${colorFinal}; font-weight: 700; }
      .firma-box { margin-top: 16px; text-align: right; page-break-inside: avoid; }
      .pie { margin-top: 14px; border-top: 1.5px solid #cbd5e1; padding-top: 6px; font-size: 7.8pt; color: #334155; text-align: justify; }
    </style></head><body>
      <div class="hdr">
        <div>
          <div class="hdr-sub">SERVICIO DE MEDICINA DEL TRABAJO • SALTA, ARGENTINA</div>
          <h1>${titulo.replace(/_/g, ' ')}</h1>
          <div style="font-size:8pt;color:#475569;">Ley 19.587 • Dto. 1338/96 • Res. SRT 37/10 y 905/15 • Emitido: ${fechaEmision}</div>
        </div>
        ${logo ? `<img src="${logo}" style="height:60px;width:60px;object-fit:contain;border-radius:50%;border:2px solid #FFC72C;">` : ''}
      </div>
      ${cuerpoHTML}
      <div class="firma-box">
        ${firma && firma.img ? `<img src="${firma.img}" style="height:56px;"><br><strong>${firma.autor || sesion.nombre}</strong><br><small>Médico Especialista en Medicina del Trabajo • Sello: ${firma.hash || 'SHA-AEGIS'}</small>` : `<strong>${sesion.nombre} — Servicio de Medicina del Trabajo</strong>`}
      </div>
      <div class="pie"><b>Fundamento Legal:</b> Documento Médico-Legal confidencial expedido conforme Ley 19.587, Dto. 1338/96, Res. SRT 905/15, Ley 26.529 (Derechos del Paciente) y Art. 156 Código Penal • Proyecto Aegis Salud (Salta, Argentina).</div>
    </body></html>
  `;

  if (modoSalida === 'word') {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff', docCompleto], { type: 'application/msword' }));
    a.download = `${titulo.replace(/\s+/g, '_')}.doc`; a.click(); return;
  }
  if (modoSalida === 'excel') {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff', docCompleto], { type: 'application/vnd.ms-excel' }));
    a.download = `${titulo.replace(/\s+/g, '_')}.xls`; a.click(); return;
  }

  let iframe = document.getElementById('marcoImpresionOculto');
  if (iframe) iframe.remove();
  iframe = document.createElement('iframe');
  iframe.id = 'marcoImpresionOculto';
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  document.body.appendChild(iframe);
  const docIf = iframe.contentWindow.document;
  docIf.open(); docIf.write(docCompleto); docIf.close();
  setTimeout(() => { iframe.contentWindow.focus(); iframe.contentWindow.print(); }, 450);
}

async function compartirInformeNativo(titulo, textoPlano, emailDestino = '') {
  if (navigator.share) { try { await navigator.share({ title: titulo, text: textoPlano }); return; } catch (e) {} }
  if (emailDestino) window.open(`mailto:${emailDestino}?subject=${encodeURIComponent(titulo)}&body=${encodeURIComponent(textoPlano)}`, '_blank');
  else { navigator.clipboard.writeText(textoPlano); alert('📋 Resumen copiado al portapapeles.'); }
}
