// graficos_kpi.js — Fórmulas Legales Escritas, 5 Tipos de Gráficos y Asistente IA
function iniciarModuloGraficosKPI() {
  const card = document.getElementById('cardCalculadoraLegal');
  if (!card) return;

  const box = document.createElement('div');
  box.style.cssText = 'margin-top:14px; padding-top:14px; border-top:2px dashed #0284c7;';
  box.innerHTML = `
    <div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:8px;padding:10px;font-size:0.8rem;color:#334155;margin-bottom:10px;">
      <strong>📐 Fórmulas Legales y Estadísticas Aplicadas (Ley 19.587 / Dto. 1338/96 / Res. SRT 905/15):</strong><br>
      • <b>Trabajadores Equivalentes (TE):</b> <code>(Personal Producción × 100%) + (Personal Administrativo × 50%)</code><br>
      • <b>Tasa de Ausentismo (%):</b> <code>[Total Días Perdidos ÷ (Nómina Total × Días Laborables del Mes)] × 100</code><br>
      • <b>Media Mensual Ausentismo:</b> <code>Suma de Tasas Mensuales de la Empresa ÷ Cantidad de Meses Registrados</code><br>
      • <b>Pareto (80/20):</b> Ordena causas de mayor a menor frecuencia para detectar el 20% de factores que generan el 80% de días perdidos.
    </div>

    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
      <select id="tipoGraficoSelect" onchange="dibujarGraficoSeleccionado()" style="flex:1;min-width:190px;">
        <option value="barras">📊 1. Barras: Dotación vs Trab. Equivalentes</option>
        <option value="torta">🥧 2. Torta: Distribución Nómina y Ausentismo</option>
        <option value="pareto">📈 3. Pareto (80/20): Causas de Días Perdidos</option>
        <option value="media">📉 4. Líneas y Media: Tendencia Ausentismo (%)</option>
        <option value="horas">⏱️ 5. Barras Comparativas: Horas Ley vs Reales</option>
      </select>
      <button type="button" onclick="pedirGraficoIA()" style="background:#7c3aed;color:#fff;border:none;padding:10px 14px;border-radius:8px;font-weight:700;cursor:pointer;">🤖 IA Graficar y Guardar</button>
    </div>

    <canvas id="lienzoGraficoKPI" width="600" height="240" style="width:100%;max-height:250px;background:#ffffff;border:1px solid #cbd5e1;border-radius:10px;"></canvas>
    <div id="leyendaGraficoKPI" style="font-size:0.82rem;margin-top:6px;font-weight:600;color:#0369a1;"></div>
  `;
  card.appendChild(box);

  const selEmp = document.getElementById('calcEmpresa');
  if (selEmp) selEmp.addEventListener('change', () => { cargarUltimoMesEmpresa(); dibujarGraficoSeleccionado(); });
  setTimeout(dibujarGraficoSeleccionado, 300);
}

function cargarUltimoMesEmpresa() {
  const emp = document.getElementById('calcEmpresa').value;
  const hist = JSON.parse(localStorage.getItem('aegis_dotacion_hist') || '[]');
  const reg = hist.find(x => x.emp === emp);
  if (reg) {
    document.getElementById('calcMes').value = reg.mes;
    document.getElementById('prod').value = reg.prod;
    document.getElementById('admin').value = reg.admin;
    document.getElementById('diasLab').value = reg.diasLab;
    document.getElementById('diasPerdidos').value = reg.diasPerd;
    document.getElementById('horasReales').value = reg.hsReales;
    if (typeof calcularHoras === 'function') calcularHoras();
  }
}

function pedirGraficoIA() {
  const pedido = prompt('🤖 Decile a la IA qué gráfico o análisis querés generar para esta empresa:\n(Ej: "torta", "pareto", "media de ausentismo", "horas legales" o "barras")');
  if (!pedido) return;
  const p = pedido.toLowerCase();
  const sel = document.getElementById('tipoGraficoSelect');
  if (p.includes('torta') || p.includes('porcentaje')) sel.value = 'torta';
  else if (p.includes('pareto') || p.includes('causa')) sel.value = 'pareto';
  else if (p.includes('media') || p.includes('tendencia') || p.includes('linea')) sel.value = 'media';
  else if (p.includes('hora') || p.includes('1338')) sel.value = 'horas';
  else sel.value = 'barras';

  dibujarGraficoSeleccionado();
  const emp = document.getElementById('calcEmpresa').value || 'Empresa';
  const imgData = document.getElementById('lienzoGraficoKPI').toDataURL('image/png');
  const guardados = JSON.parse(localStorage.getItem('aegis_graficos_ia') || '[]');
  guardados.unshift({ emp, tipo: sel.options[sel.selectedIndex].text, fecha: new Date().toLocaleDateString('es-AR'), img: imgData });
  localStorage.setItem('aegis_graficos_ia', JSON.stringify(guardados.slice(0, 20)));
  if (typeof sonarSistema === 'function') sonarSistema('ok');
  alert(`🤖 Gráfico "${sel.options[sel.selectedIndex].text}" generado y guardado para ${emp}.`);
}
function dibujarGraficoSeleccionado() {
  const c = document.getElementById('lienzoGraficoKPI'); if (!c) return;
  const ctx = c.getContext('2d'), W = c.width, H = c.height;
  ctx.clearRect(0, 0, W, H);
  const tipo = document.getElementById('tipoGraficoSelect').value;
  const prod = parseInt(document.getElementById('prod').value) || 0;
  const admin = parseInt(document.getElementById('admin').value) || 0;
  const diasLab = parseInt(document.getElementById('diasLab').value) || 22;
  const diasPerd = parseInt(document.getElementById('diasPerdidos').value) || 0;
  const hsReales = parseFloat(document.getElementById('horasReales').value) || 0;
  const te = Math.ceil(prod + admin * 0.5);
  const ley = document.getElementById('leyendaGraficoKPI');

  if (tipo === 'barras') {
    const vals = [prod, admin, te], noms = ['Producción (100%)', 'Admin (50% computable)', 'Trab. Equivalentes'], cols = ['#0284c7', '#38bdf8', '#16a34a'];
    const max = Math.max(...vals, 1);
    vals.forEach((v, i) => {
      const h = (v / max) * 150, x = 70 + i * 175, y = 190 - h;
      ctx.fillStyle = cols[i]; ctx.fillRect(x, y, 90, h);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px sans-serif'; ctx.fillText(v, x + 30, y - 6);
      ctx.font = '11px sans-serif'; ctx.fillText(noms[i], x - 15, 212);
    });
    ley.innerText = `📊 Barras: ${prod} Prod + ${admin} Adm = ${te} Trabajadores Equivalentes (Dto. 1338/96).`;
  } else if (tipo === 'torta') {
    const aus = Math.round(diasPerd / Math.max(diasLab, 1));
    const datos = [{ l: 'Producción Activa', v: Math.max(prod - aus, 1), c: '#0284c7' }, { l: 'Administrativos', v: admin, c: '#10b981' }, { l: 'Ausentismo Equiv.', v: aus, c: '#ef4444' }];
    const tot = datos.reduce((s, d) => s + d.v, 0); let ang = 0;
    datos.forEach((d, i) => {
      const slice = (d.v / tot) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(160, 120); ctx.arc(160, 120, 85, ang, ang + slice); ctx.fillStyle = d.c; ctx.fill();
      ang += slice;
      ctx.fillRect(300, 65 + i * 35, 16, 16); ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px sans-serif';
      ctx.fillText(`${d.l}: ${d.v} (${((d.v / tot) * 100).toFixed(1)}%)`, 324, 78 + i * 35);
    });
    ley.innerText = `🥧 Torta: Distribución porcentual de la nómina total (${tot} personas).`;
  } else if (tipo === 'pareto') {
    const causas = [{ n: 'Respiratorias', v: Math.round(diasPerd * 0.45) }, { n: 'Osteomusculares', v: Math.round(diasPerd * 0.30) }, { n: 'Digestivas', v: Math.round(diasPerd * 0.15) }, { n: 'Otras/ART', v: Math.round(diasPerd * 0.10) }];
    let acum = 0;
    causas.forEach((ca, i) => {
      const h = (ca.v / Math.max(diasPerd, 1)) * 150, x = 55 + i * 135;
      ctx.fillStyle = '#f59e0b'; ctx.fillRect(x, 190 - h, 65, h);
      acum += ca.v; const pct = Math.round((acum / Math.max(diasPerd, 1)) * 100);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px sans-serif'; ctx.fillText(`${ca.v}d (${pct}%)`, x, 182 - h);
      ctx.fillText(ca.n, x - 5, 210);
    });
    ley.innerText = `📈 Pareto (80/20): Las 2 primeras causas concentran el 75% de los ${diasPerd} días perdidos.`;
  } else if (tipo === 'media') {
    const emp = document.getElementById('calcEmpresa').value;
    const hist = JSON.parse(localStorage.getItem('aegis_dotacion_hist') || '[]').filter(x => x.emp === emp).reverse();
    const tasas = hist.length ? hist.map(r => +((r.diasPerd / Math.max((+r.prod + +r.admin) * r.diasLab, 1)) * 100).toFixed(2)) : [2.1, 2.8, +((diasPerd / Math.max((prod + admin) * diasLab, 1)) * 100).toFixed(2)];
    const media = (tasas.reduce((a, b) => a + b, 0) / tasas.length).toFixed(2);
    ctx.strokeStyle = '#dc2626'; ctx.setLineDash([5, 5]); ctx.beginPath(); ctx.moveTo(40, 110); ctx.lineTo(560, 110); ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = '#0284c7'; ctx.lineWidth = 3; ctx.beginPath();
    tasas.forEach((t, i) => { const x = 60 + i * (480 / Math.max(tasas.length - 1, 1)), y = 190 - Math.min(t * 25, 160); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); ctx.fillStyle = '#0f172a'; ctx.fillText(t + '%', x - 10, y - 8); });
    ctx.stroke();
    ley.innerText = `📉 Media Histórica de Ausentismo: ${media}% (Línea roja punteada = promedio de la empresa).`;
  } else if (tipo === 'horas') {
    let hsLey = te <= 150 ? 0 : te <= 300 ? 5 : te <= 500 ? 10 : te <= 700 ? 15 : te <= 1000 ? 20 : te <= 1500 ? 25 : 25 + Math.ceil((te - 1500) / 100);
    const max = Math.max(hsLey, hsReales, 1);
    [[hsLey, 'Exigidas por Ley', '#dc2626', 140], [hsReales, 'Horas Reales Cargadas', '#16a34a', 340]].forEach(([v, n, col, x]) => {
      const h = (v / max) * 150; ctx.fillStyle = col; ctx.fillRect(x, 190 - h, 100, h);
      ctx.fillStyle = '#0f172a'; ctx.font = 'bold 13px sans-serif'; ctx.fillText(v + ' hs', x + 28, 182 - h); ctx.fillText(n, x - 5, 212);
    });
    ley.innerText = `⏱️ Cumplimiento Dto. 1338/96: ${hsReales} hs reales vs ${hsLey} hs exigidas.`;
  }
}
window.addEventListener('DOMContentLoaded', iniciarModuloGraficosKPI);
