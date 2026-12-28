// puente_apk.js — Puente Nativo APK Android (PDF Directo, GPS Nativo y Descargas)
(function(){
  var NB = window.AndroidPrintBridge;
  window.NBPrint = { app: !!NB, html: function(){ return false; } };
  if (!NB) return;

  function call(m){ try { if (typeof NB[m] === 'function') return NB[m].apply(NB, [].slice.call(arguments, 1)); } catch(e){} }
  call('requestAllPermissions');

  function openExt(u){ u = String(u || ''); if (!u) return; if (NB.openExternal) call('openExternal', u); else location.href = u; }
  window.NBOpenExt = openExt;

  var _open = window.open;
  window.open = function(u){
    u = u == null ? '' : String(u);
    if (!u || u === 'about:blank') {
      var buf = '', doc = { title: '', write: function(){ buf += [].join.call(arguments, ''); }, writeln: function(){ buf += [].join.call(arguments, '') + '\n'; }, open: function(){ buf = ''; return doc; }, close: function(){} };
      return { closed: false, opener: window, document: doc, focus: function(){}, close: function(){}, print: function(){ try { NB.printHtml(buf, doc.title || 'Documento_Aegis'); } catch(e){} } };
    }
    if (/^(mailto:|tel:|https:\/\/wa\.me)/i.test(u)) { openExt(u); return { closed: false, close: function(){} }; }
    return _open.apply(window, arguments);
  };

  if (navigator.geolocation) {
    var G = navigator.geolocation, _gcp = G.getCurrentPosition.bind(G);
    G.getCurrentPosition = function(ok, err, opt){
      call('requestAllPermissions'); call('startLocation');
      var done = false, t0 = Date.now(), lim = Math.max(8000, (opt && opt.timeout) || 12000);
      function fin(p){ if (done) return; done = true; try { ok(p); } catch(e){} }
      try { _gcp(fin, function(){}, { enableHighAccuracy: true, timeout: lim }); } catch(e){}
      (function poll(){
        if (done) return;
        var r = String(call('getNativeLocation') || '');
        if (r.indexOf(',') > -1) {
          var p = r.split(',');
          if (Date.now() - (+p[3] || 0) < 120000) { fin({ coords: { latitude: +p[0], longitude: +p[1], accuracy: +p[2] || 20 }, timestamp: +p[3] || Date.now() }); return; }
        }
        if (Date.now() - t0 > lim) { done = true; if (err) err({ code: 3, message: 'Sin GPS' }); return; }
        setTimeout(poll, 500);
      })();
    };
  }
})();
