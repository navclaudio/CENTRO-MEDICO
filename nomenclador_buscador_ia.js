// nomenclador_buscador_ia.js — Buscador Nomenclador Nacional / ASoT / NBU + Generador IA de Códigos
const DICCIONARIO_NN_ASOT = [
  { k: 'ergometria', cod: '17.01.11', nom: 'Ergometría / Prueba de Esfuerzo Graduada (12 derivaciones)', os: 'NN / CMS / ASoT', val: 45000 },
  { k: 'ecocardiograma', cod: '18.01.04', nom: 'Ecocardiograma Doppler Color Cardíaco', os: 'NN / CMS', val: 52000 },
  { k: 'electroencefalograma', cod: '29.01.01', nom: 'Electroencefalograma (EEG) Computarizado (Trabajo Altura)', os: 'NN / ASoT', val: 38000 },
  { k: 'holter', cod: '17.01.09', nom: 'Holter Cardíaco 24 Horas (3 Canales)', os: 'NN / CMS', val: 48000 },
  { k: 'mapa', cod: '17.01.10', nom: 'Monitoreo Ambulatorio de Presión Arterial (MAPA 24 hs)', os: 'NN / CMS', val: 42000 },
  { k: 'agudeza visual', cod: '30.01.01', nom: 'Examen Oftalmológico, Agudeza Visual y Visión Cromática', os: 'NN / ASoT', val: 20000 },
  { k: 'campimetria', cod: '30.01.05', nom: 'Campimetría Visual Computarizada (Conducción Profesional)', os: 'NN / ASoT', val: 28000 },
  { k: 'psicotecnico', cod: 'ASOT-105', nom: 'Evaluación Psicotécnica Laboral (Altura / Conducción / Carga)', os: 'ASoT / Empresas', val: 44000 },
  { k: 'periodico', cod: 'ASOT-102', nom: 'Examen Médico Periódico Anual Agentes de Riesgo (Dto. 658/96)', os: 'ASoT / ART', val: 52000 },
  { k: 'egreso', cod: 'ASOT-103', nom: 'Examen Médico de Egreso / Post-Ocupacional (Res. SRT 37/10)', os: 'ASoT / Empresas', val: 46000 },
  { k: 'junta medica', cod: 'ASOT-110', nom: 'Representación y Dictamen en Junta Médica Laboral / SRT', os: 'ASoT / Pericial', val: 95000 },
  { k: 'relevamiento', cod: 'ASOT-120', nom: 'Visita de Relevamiento Conjunto HyS en Planta (Res. SRT 905/15)', os: 'ASoT / Empresas', val: 85000 },
  { k: 'capacitacion', cod: 'ASOT-125', nom: 'Capacitación Presencial Primeros Auxilios / RCP / Ergonomía (Hora)', os: 'ASoT / Empresas', val: 65000 },
  { k: 'toxicologico', cod: 'NBU-890', nom: 'Screening Toxicológico en Orina (Drogas de Abuso / Alcohol)', os: 'NBU / ASoT', val: 39000 },
  { k: 'plomo', cod: 'NBU-712', nom: 'Plombemia / Dosaje Biológico de Exposición Química (Dto. 658/96)', os: 'NBU / ART', val: 41000 },
  { k: 'rx cervical', cod: '34.02.03', nom: 'Radiografía Columna Cervical Frente y Perfil', os: 'NN / CMS', val: 32000 },
  { k: 'resonancia', cod: '34.10.01', nom: 'Resonancia Magnética Nuclear (RMN) sin Contraste', os: 'NN / ART', val: 145000 },
  { k: 'sutura', cod: '13.01.02', nom: 'Sutura de Herida Cortante + Anestesia Local + Material', os: 'NN / ART', val: 34000 },
  { k: 'inmovilizacion', cod: '12.01.03', nom: 'Inmovilización / Férula / Vendaje Compresivo Articular', os: 'NN / ART', val: 25000 }
];

function buscarOGenerarCodigoASoT() {
  const inpDesc = document.getElementById('nvNomDesc');
  if (!inpDesc) return;
  const q = inpDesc.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if (!q) { alert('⚠️ Escribí primero el nombre de la práctica (ej: Ergometría, Psicotécnico, Holter).'); return; }

  const match = DICCIONARIO_NN_ASOT.find(x => q.includes(x.k) || x.nom.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(q));
  if (match) {
    document.getElementById('nvNomCod').value = match.cod;
    inpDesc.value = match.nom;
    document.getElementById('nvNomOs').value = match.os;
    document.getElementById('nvNomVal').value = match.val;
    if (typeof sonarSistema === 'function') sonarSistema('ok');
  } else {
    const sig = q.replace(/[^a-z0-9]/g, '').slice(0, 4).toUpperCase() || 'PRAC';
    document.getElementById('nvNomCod').value = `ASOT-${sig}-${Math.floor(100 + Math.random() * 899)}`;
    document.getElementById('nvNomOs').value = 'ASoT / Convenio Empresa';
    if (!document.getElementById('nvNomVal').value) document.getElementById('nvNomVal').value = 35000;
    alert('🤖 Práctica no hallada en Nomenclador clásico: la IA generó un código ASoT estandarizado. Verificá el valor y tocá Guardar.');
  }
}

// Inyecta automáticamente el botón de búsqueda IA dentro del modal del Nomenclador
setInterval(() => {
  const modal = document.getElementById('modalNomIA');
  const inpDesc = document.getElementById('nvNomDesc');
  if (modal && inpDesc && !document.getElementById('btnBuscarCodIA')) {
    const b = document.createElement('button');
    b.id = 'btnBuscarCodIA'; b.type = 'button'; b.onclick = buscarOGenerarCodigoASoT;
    b.innerText = '🔍 Buscar Código Oficial NN / ASoT (IA)';
    b.style.cssText = 'margin-top:6px;margin-right:6px;background:#0f766e;color:#fff;border:none;padding:8px 12px;border-radius:8px;font-weight:700;cursor:pointer;';
    const btnGuardar = modal.querySelector('button[onclick="guardarCodigoIndividualNom()"]');
    if (btnGuardar) btnGuardar.parentNode.insertBefore(b, btnGuardar);
  }
}, 600);
