// sw.js — Service Worker Offline Total (Proyecto Aegis Salud)
const CACHE_AEGIS = 'aegis-sso-offline-v1';
const ARCHIVOS_CORE = [
  './', './index.html', './login.html', './perfil.html',
  './seguridad.js', './guardian_it.js', './tema.js', './nube_supabase.js',
  './empresas.js', './empleados.js', './agenda_ruta.js', './convenios_srt.js',
  './estructura_legal.js', './graficos_kpi.js', './impresion_pro.js', './facturacion.js',
  './hco_visita.js', './ex_1_dj.js', './ex_2_fisico_neuro.js', './ex_3_lab_scores_rx.js',
  './ex_4_impresion.js', './vista_previa_a4.js', './ausentismo.js', './aus_gps_domicilio.js',
  './emergencias_art.js', './protocolos_poe.js', './art_trauma_mapa.js', './art_mapa_forense.js',
  './diccionario_forense.js', './atlas_3d_interactivo.js', './atlas_planos_penfield.js',
  './impresion_consolidada.js', './area4_epidemiologia.js', './area4_formulario_ia.js',
  './receptor_evaluacion_trabajador.js', './area4_plan_anual_15.js', './area5_fehaciente.js',
  './barra_usuario.js', './puente_apk.js', './gps_forzado.js', './usuarios.js', './sync_offline_it.js'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_AEGIS).then(c => c.addAll(ARCHIVOS_CORE)).catch(() => {}));
  self.skipWaiting();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
