// aus_gps_domicilio.js — Control Domiciliario GPS (Doble Intento), Km Base Salta y Foto Fachada
let fotoDomicilioBase64 = '';
let gpsVisitaActual = { lat: null, lon: null, kmTotal: 0, costoTotal: 0 };

function iniciarGPSDomicilio() {
  const cont = document.getElementById('zonaAusentismoParte2');
  if (!cont || document.getElementById('boxGpsDomicilio')) return;

  const baseGuardada = JSON.parse(localStorage.getItem('aegis_base_gps') || '{"lat":-24.7859,"lon":-65.4117,"tarifaKm":1200}');
  const box = document.createElement('div');
  box.id = 'boxGpsDomicilio';
  box.style.cssText = 'margin-top:10px;padding:10px;border:1.5px solid #2563eb;border-radius:8px;background:#eff6ff;font-size:0.83rem;';
  box.innerHTML = `
    <strong style="color:#1e3a8a;">🛰️ CONTROL DOMICILIARIO GPS, KILOMETRAJE Y FOTO FACHADA (ART. 210 LCT)</strong>
    <div class="grid-calc" style="margin-top:6px;">
      <div><label>Latitud Base Salta (Editable)</label><input type="number" id="baseLat" step="0.0001" value="${baseGuardada.lat}"></div>
      <div><label>Longitud Base Salta (Editable)</label><input type="number" id="baseLon" step="0.0001" value="${baseGuardada.lon}"></div>
      <div><label>Tarifa por Km ($ ARS — Ida y Vuelta)</label><input type="number" id="tarifaKm" value="${baseGuardada.tarifaKm}"></div>
    </div>
    <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap;align-items:center;">
      <button type="button" onclick="capturarVisitaGPS()" style="background:#2563eb;color:#fff;border:none;padding:7px 12px;border-radius:6px;font-weight:700;cursor:pointer;">📍 Capturar GPS en Domicilio y Calcular Km</button>
      <input type="file" id="fotoDomInput" accept="image/*" capture="environment" style="display:none" onchange="procesarFotoDomicilio(event)">
      <button type="button" onclick="document.getElementById('fotoDomInput').click()" style="background:#0f766e;color:#fff;border:none;padding:7px 12px;border-radius:6px;font-weight:700;cursor:pointer;">📸 Foto Frente Domicilio / Acta</button>
    </div>
    <div id="infoGpsKm" style="margin-top:6px;font-weight:700;color:#1e3a8a;">Sin captura GPS aún (Si es en consultorio: 0 km).</div>
  `;
  cont.parentNode.insertBefore(box, cont);
}

function capturarVisitaGPS() {
  if (!navigator.geolocation) { alert('Dispositivo sin GPS.'); return; }
  const bLat = parseFloat(document.getElementById('baseLat').value) || -24.7859;
  const bLon = parseFloat(document.getElementById('baseLon').value) || -65.4117;
  const tarifa = parseFloat(document.getElementById('tarifaKm').value) || 0;
  localStorage.setItem('aegis_base_gps', JSON.stringify({ lat: bLat, lon: bLon, tarifaKm: tarifa }));
  document.getElementById('infoGpsKm').innerText = '🛰️ Buscando ubicación GPS...';

  const procesarPos = pos => {
    const lat = pos.coords.latitude, lon = pos.coords.longitude;
    const R = 6371, dLat = (lat - bLat) * Math.PI / 180, dLon = (lon - bLon) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(bLat * Math.PI / 180) * Math.cos(lat * Math.PI / 180) * Math.sin(dLon / 2) ** 2;
    const kmIdaVuelta = +(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.25 * 2).toFixed(1);
    const costo = Math.round(kmIdaVuelta * tarifa);
    gpsVisitaActual = { lat: lat.toFixed(5), lon: lon.toFixed(5), kmTotal: kmIdaVuelta, costoTotal: costo };
    document.getElementById('infoGpsKm').innerHTML = `✅ GPS: ${gpsVisitaActual.lat}, ${gpsVisitaActual.lon} | 🚗 Recorrido: <b>${kmIdaVuelta} km</b> | 💰 Traslado: <b>$${costo.toLocaleString('es-AR')} ARS</b>`;
    if (typeof sonarSistema === 'function') sonarSistema('ok');
  };

  navigator.geolocation.getCurrentPosition(procesarPos, () => {
    navigator.geolocation.getCurrentPosition(procesarPos, () => alert('⚠️ Activá la ubicación en tu navegador/celular y volvé a intentar.'), { enableHighAccuracy: false, timeout: 12000, maximumAge: 60000 });
  }, { enableHighAccuracy: true, timeout: 6000 });
}

function procesarFotoDomicilio(e) {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = ev => { const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = 450; c.height = Math.round(450 * (img.height / img.width)); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height); fotoDomicilioBase64 = c.toDataURL('image/jpeg', 0.75); document.getElementById('infoGpsKm').innerHTML += ' | 📸 <b>Foto Domicilio Adjunta</b>'; }; img.src = ev.target.result; };
  r.readAsDataURL(f);
}
window.addEventListener('DOMContentLoaded', iniciarGPSDomicilio);
