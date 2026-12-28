// atlas_3d_interactivo.js — Z-Anatomy 3D Integrado en Vivo + Capa Táctil de Marcado + Exportación PDF
let capturaAtlas3D = '', modoMarcadoActivo = false, pinesZ = [], imgCapturaZ = null;

function iniciarVisor3D() {
  const cont = document.getElementById('zonaLaminasForenses');
  if (!cont || document.getElementById('btnAbrirAtlas3D')) return;
  cont.innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;margin-top:8px;">
      <button type="button" id="btnAbrirAtlas3D" class="btn" style="margin:0;background:#14223f;color:#FFC72C;border:2px solid #0284c7;" onclick="abrirEstudio3DFullscreen()">🧬 Abrir Atlas 3D Z-Anatomy en Vivo + Marcador Forense</button>
      <button type="button" class="btn" style="margin:0;background:#7c3aed;color:#fff;" onclick="abrirVademecumForense('artDetalle')">📚 Vademécum Médico-Legal (Arts. 89–91 CP)</button>
    </div>
    <div id="listaLesionesHtml" style="margin-top:8px;font-size:0.8rem;"></div>
  `;
}

function abrirEstudio3DFullscreen() {
  if (document.getElementById('modalAtlasFull')) return;
  modoMarcadoActivo = false; pinesZ = []; imgCapturaZ = null;
  const mod = document.createElement('div');
  mod.id = 'modalAtlasFull';
  mod.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#f1f5f9;color:#0f172a;display:flex;flex-direction:column;font-family:system-ui,sans-serif;';
  const vademecum = typeof obtenerVademecumForense === 'function' ? obtenerVademecumForense() : [];
  const urlZ = String.fromCharCode(104,116,116,112,115,58,47,47,122,45,97,110,97,116,111,109,121,46,99,111,109,47);

  mod.innerHTML = `
    <div style="background:#14223f;color:#fff;padding:8px 12px;border-bottom:3px solid #FFC72C;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
      <strong style="color:#FFC72C;font-size:0.88rem;">🧬 Z-ANATOMY 3D EN VIVO + PERICIA FORENSE</strong>
      <div style="display:flex;gap:5px;flex-wrap:wrap;">
        <button type="button" id="btnToggleMarcado" onclick="alternarModoMarcadoZ()" style="background:#f59e0b;color:#000;border:none;padding:6px 10px;border-radius:7px;font-weight:800;font-size:0.78rem;cursor:pointer;">🖐️ Modo Navegar 3D (Tocar para Marcar)</button>
        <input type="file" id="inpCapturaZ" accept="image/*" style="display:none" onchange="cargarCapturaZ(event)">
        <button type="button" onclick="document.getElementById('inpCapturaZ').click()" style="background:#0284c7;color:#fff;border:none;padding:6px 10px;border-radius:7px;font-weight:700;font-size:0.78rem;cursor:pointer;">📷 Subir/Pegar Captura</button>
        <button type="button" onclick="guardarImagenActualPNG()" style="background:#0f766e;color:#fff;border:none;padding:6px 10px;border-radius:7px;font-weight:700;font-size:0.78rem;cursor:pointer;">💾 Guardar PNG</button>
        <button type="button" onclick="confirmarHallazgos3D()" style="background:#16a34a;color:#fff;border:none;padding:6px 12px;border-radius:7px;font-weight:700;font-size:0.78rem;cursor:pointer;">✅ Guardar y Volver</button>
        <button type="button" onclick="document.getElementById('modalAtlasFull').remove()" style="background:#dc2626;color:#fff;border:none;padding:6px 10px;border-radius:7px;font-weight:700;font-size:0.78rem;cursor:pointer;">✕</button>
      </div>
    </div>

    <div style="background:#e2e8f0;padding:6px 10px;border-bottom:1px solid #cbd5e1;font-size:0.78rem;">
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
        <select id="selLesion3D" style="padding:5px;border-radius:7px;background:#fff;color:#0f172a;border:1.5px solid #0284c7;font-weight:700;flex:1;min-width:200px;">
          ${vademecum.map((l, i) => `<option value="${i}">${l.titulo}</option>`).join('')}
        </select>
        <button type="button" onclick="deshacerUltimoPunto3D()" style="background:#fff;color:#dc2626;border:1.5px solid #dc2626;padding:5px 9px;border-radius:7px;font-weight:700;cursor:pointer;">↩️ Deshacer Pin</button>
        <button type="button" onclick="abrirVademecumForense('txtVocabularioForense')" style="background:#7c3aed;color:#fff;border:none;padding:5px 10px;border-radius:7px;font-weight:700;cursor:pointer;">📚 Vademécum</button>
      </div>
      <div id="controlesPlanosPenfield" style="margin-top:5px;"></div>
    </div>

    <div style="flex:1;position:relative;width:100%;overflow:hidden;background:#1e293b;">
      <iframe id="iframeZAnatomy" src="${urlZ}" style="width:100%;height:100%;border:none;" allow="fullscreen"></iframe>
      <canvas id="capaVidrioForense" width="900" height="500" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;cursor:crosshair;"></canvas>
    </div>

    <div style="background:#fff;border-top:2px solid #0284c7;padding:6px 10px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:3px;">
        <strong style="font-size:0.76rem;color:#14223f;">📝 Pericia Médico-Legal (Planos + Dermatomas + Penfield — Tip: usá ImprPant y Ctrl+V para capturar el 3D):</strong>
        <button type="button" onclick="copiarVocabulario3D()" style="background:#0284c7;color:#fff;border:none;padding:3px 9px;border-radius:6px;font-size:0.74rem;font-weight:700;cursor:pointer;">📋 Copiar</button>
      </div>
      <textarea id="txtVocabularioForense" rows="3" style="width:100%;padding:6px;border:1.5px solid #94a3b8;border-radius:7px;font-size:0.79rem;color:#0f172a;background:#f8fafc;" placeholder="1) Navegá en Z-Anatomy 3D • 2) Tocá 'Modo Navegar 3D' arriba para activar el lápiz rojo y marcar puntos sobre el cuerpo • 3) Pegá captura con Ctrl+V si querés incluir la imagen 3D en el PDF..."></textarea>
    </div>
  `;
  document.body.appendChild(mod);
  if (typeof renderizarControlesPlanos === 'function') renderizarControlesPlanos();
  inicializarVidrioForense();
}
function alternarModoMarcadoZ() {
  modoMarcadoActivo = !modoMarcadoActivo;
  const cv = document.getElementById('capaVidrioForense'), btn = document.getElementById('btnToggleMarcado');
  if (!cv || !btn) return;
  cv.style.pointerEvents = modoMarcadoActivo ? 'auto' : 'none';
  btn.style.background = modoMarcadoActivo ? '#dc2626' : '#f59e0b';
  btn.style.color = modoMarcadoActivo ? '#fff' : '#000';
  btn.innerText = modoMarcadoActivo ? '🖊️ MARCANDO LESIONES (Clic para volver a girar 3D)' : '🖐️ Modo Navegar 3D (Tocar para Marcar)';
}

function inicializarVidrioForense() {
  const cv = document.getElementById('capaVidrioForense'); if (!cv) return;
  cv.addEventListener('pointerdown', e => {
    if (!modoMarcadoActivo) return;
    const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) * (cv.width / r.width), y = (e.clientY - r.top) * (cv.height / r.height);
    pinesZ.push({ x, y }); redibujarVidrioZ();
    if (typeof registrarHallazgoDesde3D === 'function') registrarHallazgoDesde3D(x < cv.width * 0.45 ? -0.1 : 0.1, 1.5 - (y / cv.height) * 1.5);
  });
  window.addEventListener('paste', e => {
    if (!document.getElementById('modalAtlasFull')) return;
    const item = [...(e.clipboardData?.items || [])].find(i => i.type.includes('image'));
    if (item) { const r = new FileReader(); r.onload = ev => { const im = new Image(); im.onload = () => { imgCapturaZ = im; redibujarVidrioZ(); alert('📸 Captura 3D pegada. Ya podés marcar pines encima o Guardar PNG.'); }; im.src = ev.target.result; }; r.readAsDataURL(item.getAsFile()); }
  });
}

function redibujarVidrioZ() {
  const cv = document.getElementById('capaVidrioForense'); if (!cv) return;
  const ctx = cv.getContext('2d'); ctx.clearRect(0, 0, cv.width, cv.height);
  if (imgCapturaZ) ctx.drawImage(imgCapturaZ, 0, 0, cv.width, cv.height);
  pinesZ.forEach((p, i) => {
    ctx.fillStyle = '#dc2626'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(p.x, p.y, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 12px sans-serif'; ctx.fillText(i + 1, p.x - 4, p.y + 4);
  });
}

function cargarCapturaZ(e) { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = ev => { const im = new Image(); im.onload = () => { imgCapturaZ = im; redibujarVidrioZ(); }; im.src = ev.target.result; }; r.readAsDataURL(f); }
function guardarImagenActualPNG() { const cv = document.getElementById('capaVidrioForense'); if (!cv) return; const a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'ZAnatomy_Pericia_' + Date.now() + '.png'; a.click(); }
function deshacerUltimoPunto3D() { pinesZ.pop(); redibujarVidrioZ(); if (typeof listaLesionesForenses !== 'undefined' && listaLesionesForenses.length) { listaLesionesForenses.pop(); document.getElementById('txtVocabularioForense').value = listaLesionesForenses.map((l, i) => `${i + 1}) ${l.txt}`).join('\n\n'); } }
function copiarVocabulario3D() { const t = document.getElementById('txtVocabularioForense'); t.select(); navigator.clipboard.writeText(t.value); alert('📋 Pericia copiada.'); }

function confirmarHallazgos3D() {
  const cv = document.getElementById('capaVidrioForense'), txt = document.getElementById('txtVocabularioForense').value.trim();
  if (cv && (imgCapturaZ || pinesZ.length)) capturaAtlas3D = cv.toDataURL('image/png');
  if (document.getElementById('listaLesionesHtml')) {
    document.getElementById('listaLesionesHtml').innerHTML = (capturaAtlas3D ? `<img src="${capturaAtlas3D}" style="max-height:180px;border-radius:8px;border:1.5px solid #0284c7;display:block;margin:6px auto;">` : '') + `<pre style="white-space:pre-wrap;font-family:inherit;font-size:0.8rem;">${txt}</pre>`;
    if (document.getElementById('artDetalle') && txt) document.getElementById('artDetalle').value += '\n\nPERICIA ANATÓMICA 3D (Z-ANATOMY • PLANOS • DERMATOMAS • PENFIELD):\n' + txt;
  }
  document.getElementById('modalAtlasFull').remove();
}
window.addEventListener('DOMContentLoaded', iniciarVisor3D);

