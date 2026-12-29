// compresor_camara.js — Compresión Automática de Cámara/Archivos (<80 KB) + Limpieza Caché Viejo
(function limpiarCacheViejoSW() {
  if ('caches' in window) {
    caches.keys().then(keys => keys.forEach(k => { if (k !== 'aegis-sso-offline-v2') caches.delete(k); }));
  }
})();

function comprimirImagenUniversal(file, maxLado = 800, calidad = 0.65) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      const r = new FileReader(); r.onload = e => resolve(e.target.result); r.onerror = reject; r.readAsDataURL(file); return;
    }
    const reader = new FileReader();
    reader.onload = ev => {
      const img = new Image();
      img.onload = () => {
        let w = img.width, h = img.height;
        if (w > maxLado || h > maxLado) {
          if (w > h) { h = Math.round((h * maxLado) / w); w = maxLado; }
          else { w = Math.round((w * maxLado) / h); h = maxLado; }
        }
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        cv.getContext('2d').drawImage(img, 0, 0, w, h);
        resolve(cv.toDataURL('image/jpeg', calidad));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

// Intercepta automáticamente cualquier input file de cámara/imagen para evitar archivos pesados
document.addEventListener('change', async e => {
  const inp = e.target;
  if (!inp || inp.tagName !== 'INPUT' || inp.type !== 'file' || !inp.files || !inp.files[0]) return;
  const file = inp.files[0];
  if (!file.type.startsWith('image/')) return;
  try {
    const base64Liviano = await comprimirImagenUniversal(file, 800, 0.65);
    inp.dataset.comprimido = base64Liviano;
    window.ultimoAdjuntoComprimido = base64Liviano;
    if (typeof adjuntoArea4Base64 !== 'undefined') adjuntoArea4Base64 = base64Liviano;
    if (typeof adjuntoArtBase64 !== 'undefined') adjuntoArtBase64 = base64Liviano;
    const info = document.getElementById('estadoSubidaA4') || document.getElementById('artAdjuntoInfo');
    if (info) info.innerText = `✅ Imagen optimizada (${Math.round(base64Liviano.length / 1024)} KB) lista para guardar sin tildar.`;
  } catch (err) { console.warn('Compresión:', err); }
}, true);
