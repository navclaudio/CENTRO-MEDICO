/* ==========================================================================
   AEGIS SALUD SSO — ESCUDO ANTI-TRAMPA APK Y BOTÓN DE RESCATE / REGRESO
   Evita que enlaces externos (WhatsApp, Meet, VDO) secuestren el WebView
   ========================================================================== */
(function () {
  if (window.__AEGIS_ESCUDO_APK__) return;
  window.__AEGIS_ESCUDO_APK__ = true;

  // 1. Interceptar window.open para que enlaces externos no rompan el APK
  const _openOriginal = window.open;
  window.open = function (url, target, features) {
    if (url && /^https?:\/\//i.test(url) && !url.includes('localhost') && !url.includes('netlify.app')) {
      try {
        const a = document.createElement('a');
        a.href = url;
        a.target = '_system'; // Fuerza navegador externo en Capacitor/Cordova
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        a.remove();
        return null;
      } catch (e) {
        return _openOriginal.call(window, url, '_blank', features);
      }
    }
    return _openOriginal.call(window, url, target, features);
  };

  // 2. Interceptar clics en enlaces <a href="https://..."> dentro del APK
  document.addEventListener('click', function (ev) {
    const enlace = ev.target.closest('a');
    if (!enlace || !enlace.href) return;
    const href = enlace.href;
    if (/^https?:\/\//i.test(href) && !href.includes('localhost') && !href.includes('netlify.app')) {
      ev.preventDefault();
      window.open(href, '_system');
    }
  }, true);

  // 3. Botón flotante permanente de Rescate / Modo Fallo para volver al inicio sin matar el APK
  function crearBotonRescateAPK() {
    if (document.getElementById('aegis-btn-rescate-apk')) return;
    const btn = document.createElement('button');
    btn.id = 'aegis-btn-rescate-apk';
    btn.type = 'button';
    btn.innerHTML = '🛡️ Regresar';
    btn.title = 'Modo Fallo: Regresar a pantalla principal sin cerrar la App';
    btn.style.cssText = [
      'position:fixed',
      'bottom:68px',
      'left:10px',
      'z-index:999999',
      'background:rgba(15,23,42,0.88)',
      'color:#ffffff',
      'border:1px solid #38bdf8',
      'border-radius:20px',
      'padding:6px 12px',
      'font-size:0.75rem',
      'font-weight:700',
      'box-shadow:0 3px 10px rgba(0,0,0,0.35)',
      'cursor:pointer',
      'backdrop-filter:blur(4px)'
    ].join(';');

    btn.onclick = function () {
      const ruta = location.pathname.toLowerCase();
      if (!ruta.endsWith('index.html') && !ruta.endsWith('/')) {
        location.href = 'index.html';
      } else {
        location.reload();
      }
    };
    document.body.appendChild(btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', crearBotonRescateAPK);
  } else {
    crearBotonRescateAPK();
  }
})();
