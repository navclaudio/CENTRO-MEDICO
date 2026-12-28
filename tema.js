// tema.js — 6 Temas + Logo Fondo + Barra Inferior Limpia Sin Choques
const TEMAS = [
  { nombre: '☀️ Claro', bg: '#f1f5f9', card: '#ffffff', txt: '#0f172a', acc: '#008069', chat: '#efeae2', bubble: '#d9fdd3' },
  { nombre: '🌑 1. Aegis', bg: '#0b1120', card: '#1e293b', txt: '#f1f5f9', acc: '#0284c7', chat: '#0b1120', bubble: '#0369a1' },
  { nombre: '🟢 2. iOS', bg: '#0b141a', card: '#202c33', txt: '#e9edef', acc: '#00a884', chat: '#0b141a', bubble: '#005c4b' },
  { nombre: '🏔️ 3. Glaciar', bg: '#082f49', card: '#0c4a6e', txt: '#f0f9ff', acc: '#0284c7', chat: '#082f49', bubble: '#0369a1' },
  { nombre: '🔥 4. Fénix', bg: '#121212', card: '#1f1f1f', txt: '#fef3c7', acc: '#d97706', chat: '#121212', bubble: '#92400e' },
  { nombre: '🌿 5. Salta', bg: '#0f1c18', card: '#182c25', txt: '#ecfdf5', acc: '#059669', chat: '#0f1c18', bubble: '#065f46' }
];

const cssDinamico = document.createElement('style');
document.head.appendChild(cssDinamico);

function aplicarTema(indice) {
  const t = TEMAS[indice] || TEMAS[0];
  localStorage.setItem('aegis_tema_idx', indice);
  cssDinamico.innerHTML = `
    body { background: ${t.bg} !important; color: ${t.txt} !important; padding-bottom: 58px !important; }
    .card, header, .tab-btn, .ios-footer, .msg-user, .pill-input { background: ${t.card} !important; color: ${t.txt} !important; border-color: ${t.acc}44 !important; }
    input, select { background: ${t.bg} !important; color: ${t.txt} !important; border-color: ${t.acc}66 !important; }
    .ios-header, .btn-blue, .send-circle { background: ${t.acc} !important; color: #fff !important; }
    .chat-box { background-color: ${t.chat} !important; background-image: none !important; }
    .msg-root { background: ${t.bubble} !important; color: ${t.txt} !important; }
    #marcaAguaLogo { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 250px; height: 250px; object-fit: contain; opacity: 0.09; pointer-events: none; z-index: 0; border-radius: 50%; }
  `;
  const btn = document.getElementById('btnTemaNav');
  if (btn) btn.innerText = t.nombre;
}

window.addEventListener('DOMContentLoaded', () => {
  const perfil = JSON.parse(localStorage.getItem('aegis_perfil') || '{}');
  const logoUrl = localStorage.getItem('aegis_logo') || perfil.foto;
  if (logoUrl) {
    const img = document.createElement('img');
    img.id = 'marcaAguaLogo'; img.src = logoUrl; document.body.appendChild(img);
  }

  let idxActual = parseInt(localStorage.getItem('aegis_tema_idx') || '0', 10);
  const nav = document.createElement('nav');
  nav.style.cssText = 'position:fixed;bottom:0;left:0;width:100%;height:52px;z-index:998;background:#0f172a;border-top:2px solid #008069;display:flex;justify-content:space-around;align-items:center;padding:0 4px;';

  [{ txt: '🏥 Panel', url: 'index.html' }, { txt: '👤 Perfil', url: 'perfil.html' }, { txt: '💬 Chat', url: 'chat.html' }].forEach(l => {
    const a = document.createElement('a');
    a.href = l.url; a.innerText = l.txt;
    const act = window.location.pathname.endsWith(l.url);
    a.style.cssText = `color:${act ? '#38bdf8' : '#f8fafc'};text-decoration:none;font-weight:700;font-size:0.82rem;padding:6px 8px;border-radius:8px;background:${act ? 'rgba(56,189,248,0.18)' : 'transparent'};`;
    nav.appendChild(a);
  });

  const btnTema = document.createElement('button');
  btnTema.id = 'btnTemaNav';
  btnTema.style.cssText = 'background:#0284c7;color:#fff;border:none;border-radius:8px;padding:6px 8px;font-size:0.78rem;font-weight:700;cursor:pointer;';
  btnTema.onclick = () => { idxActual = (idxActual + 1) % TEMAS.length; aplicarTema(idxActual); };
  nav.appendChild(btnTema);

  if (localStorage.getItem('aegis_sesion')) {
    const btnSalir = document.createElement('button');
    btnSalir.innerText = '🚪 Salir';
    btnSalir.style.cssText = 'background:#dc2626;color:#fff;border:none;border-radius:8px;padding:6px 8px;font-size:0.78rem;font-weight:700;cursor:pointer;';
    btnSalir.onclick = () => { if (typeof cerrarSesionAegis === 'function') cerrarSesionAegis(); };
    nav.appendChild(btnSalir);
  }
  document.body.appendChild(nav);
  aplicarTema(idxActual);
});
