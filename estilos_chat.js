// estilos_chat.js — Selector Exclusivo de Chat: WhatsApp iOS, WhatsApp Android y Apple iMessage
const DISEÑOS_CHAT = [
  { id: 'wsp-ios', nom: '🍏 WhatsApp iOS Claro', hdr: '#f6f6f6', hdrTxt: '#111b21', bg: '#efeae2', burbuja: '#d9fdd3', bTxt: '#111b21', radio: '18px', acc: '#007aff', tilde: '✓✓' },
  { id: 'wsp-ios-dark', nom: '🍏 WhatsApp iOS Oscuro', hdr: '#1c1c1e', hdrTxt: '#ffffff', bg: '#0b141a', burbuja: '#005c4b', bTxt: '#e9edef', radio: '18px', acc: '#0a84ff', tilde: '✓✓' },
  { id: 'wsp-and', nom: '🤖 WhatsApp Android Claro', hdr: '#008069', hdrTxt: '#ffffff', bg: '#efeae2', burbuja: '#d9fdd3', bTxt: '#111b21', radio: '8px', acc: '#008069', tilde: '✓✓' },
  { id: 'wsp-and-dark', nom: '🤖 WhatsApp Android Oscuro', hdr: '#202c33', hdrTxt: '#e9edef', bg: '#0b141a', burbuja: '#005c4b', bTxt: '#e9edef', radio: '8px', acc: '#00a884', tilde: '✓✓' },
  { id: 'imessage', nom: '💬 Apple iMessage Claro', hdr: '#ffffff', hdrTxt: '#000000', bg: '#ffffff', burbuja: '#007aff', bTxt: '#ffffff', radio: '22px', acc: '#007aff', tilde: 'Entregado' },
  { id: 'imessage-dark', nom: '💬 Apple iMessage Oscuro', hdr: '#1c1c1e', hdrTxt: '#ffffff', bg: '#000000', burbuja: '#0a84ff', bTxt: '#ffffff', radio: '22px', acc: '#0a84ff', tilde: 'Entregado' }
];

const cssChat = document.createElement('style');
document.head.appendChild(cssChat);

function aplicarEstiloChat(id) {
  const d = DISEÑOS_CHAT.find(x => x.id === id) || DISEÑOS_CHAT[0];
  localStorage.setItem('aegis_estilo_chat', d.id);
  window.TILDE_CHAT_ACTUAL = d.tilde;

  cssChat.innerHTML = `
    .ios-header { background: ${d.hdr} !important; color: ${d.hdrTxt} !important; border-bottom: 1px solid #8883; }
    .ios-select { background: rgba(128,128,128,0.18) !important; color: ${d.hdrTxt} !important; }
    .ios-sub { color: ${d.acc} !important; font-weight: 600; }
    .hdr-btn { background: rgba(128,128,128,0.18) !important; color: ${d.hdrTxt} !important; }
    .chat-box { background: ${d.bg} !important; background-image: none !important; }
    .msg { border-radius: ${d.radio} !important; }
    .msg-root { background: ${d.burbuja} !important; color: ${d.bTxt} !important; }
    .msg-root .msg-meta, .msg-root .ticks { color: ${d.bTxt}cc !important; }
    .send-circle { background: ${d.acc} !important; color: #fff !important; }
    .ios-footer { padding-bottom: 62px !important; }
  `;
  if (typeof renderizarSala === 'function') renderizarSala();
}

window.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.ios-header div');
  if (!header) return;

  const sel = document.createElement('select');
  sel.style.cssText = 'margin-top:4px;padding:4px 8px;border-radius:8px;border:1px solid #8885;font-size:0.78rem;font-weight:700;display:block;';
  DISEÑOS_CHAT.forEach(d => {
    const opt = document.createElement('option');
    opt.value = d.id; opt.innerText = d.nom;
    sel.appendChild(opt);
  });

  const guardado = localStorage.getItem('aegis_estilo_chat') || 'wsp-ios';
  sel.value = guardado;
  sel.onchange = () => aplicarEstiloChat(sel.value);
  header.appendChild(sel);
  aplicarEstiloChat(guardado);
});
