/* ==========================================================================
   AEGIS SALUD SSO — ADAPTADOR RESPONSIVE TOTAL (PC, IPAD, NOTE 10+ V/H)
   Y FUSIÓN LIMPIA DE CABECERA DE CHAT
   ========================================================================== */
(function () {
  if (document.getElementById('aegis-responsive-style')) return;

  const style = document.createElement('style');
  style.id = 'aegis-responsive-style';
  style.textContent = `
    :root {
      --safe-top: env(safe-area-inset-top, 0px);
      --safe-bottom: env(safe-area-inset-bottom, 0px);
    }

    * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }

    html, body {
      width: 100%;
      max-width: 100vw;
      overflow-x: hidden;
      margin: 0;
      padding: 0;
      padding-top: var(--safe-top);
      padding-bottom: var(--safe-bottom);
    }

    /* Botones y campos táctiles cómodos para Note 10+ e iPad */
    button, select, input, textarea {
      font-family: inherit;
      touch-action: manipulation;
    }

    /* Grillas y tarjetas adaptables en Panel y Perfil */
    @media (max-width: 1024px) {
      .grid-2, .grid-3, .grid-4, .dos-columnas, .tres-columnas {
        display: grid !important;
        grid-template-columns: 1fr !important;
        gap: 10px !important;
      }
      table {
        display: block;
        width: 100%;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }
    }

    /* Modo Horizontal en Celular (Samsung Note 10+ apaisado) */
    @media (max-height: 500px) and (orientation: landscape) {
      .barra-inferior-nav, nav.bottom-nav, #barraInferiorFija {
        padding: 4px 8px !important;
        min-height: 40px !important;
      }
      .barra-inferior-nav button, nav.bottom-nav button {
        padding: 4px 8px !important;
        font-size: 0.78rem !important;
      }
    }

    /* ======================================================================
       CORRECCIÓN DE SUPERPOSICIÓN EN CHAT.HTML (ESTILO WHATSAPP iOS LIMPIO)
       ====================================================================== */
    body.es-pagina-chat {
      display: flex !important;
      flex-direction: column !important;
      height: 100dvh !important;
      max-height: 100dvh !important;
      overflow: hidden !important;
    }

    #aegis-chat-topbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 12px;
      background: linear-gradient(135deg, #075e54, #128c7e);
      color: #ffffff;
      box-shadow: 0 2px 8px rgba(0,0,0,0.18);
      z-index: 50;
      flex-shrink: 0;
    }

    #aegis-chat-topbar .chat-izq {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }

    #aegis-chat-topbar .chat-der {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-wrap: wrap;
    }

    #aegis-chat-topbar button {
      border: none;
      border-radius: 18px;
      padding: 6px 11px;
      font-size: 0.8rem;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      background: rgba(255,255,255,0.18);
      color: #fff;
      transition: transform 0.12s ease, background 0.15s ease;
    }

    #aegis-chat-topbar button:active { transform: scale(0.96); }
    #aegis-chat-topbar button.btn-vivo { background: #25d366; color: #052e16; }

    /* Ocultar el contenedor viejo duplicado que tapaba el chat */
    #panel-chat-nube-video, .chat-nube-superpuesto {
      display: none !important;
    }

    /* Área central de mensajes con scroll fluido */
    #zonaMensajesChat, .chat-messages, #listaMensajes {
      flex: 1 1 auto !important;
      overflow-y: auto !important;
      -webkit-overflow-scrolling: touch;
      padding: 12px !important;
      min-height: 120px;
    }

    /* Barra de escritura y barra inferior ordenadas sin pisarse */
    .chat-input-bar, #zonaEscrituraChat {
      flex-shrink: 0 !important;
      width: 100% !important;
      position: relative !important;
      z-index: 40;
    }

    @media (max-width: 640px) {
      #aegis-chat-topbar { padding: 6px 8px; gap: 5px; }
      #aegis-chat-topbar button { padding: 5px 8px; font-size: 0.74rem; }
    }
  `;
  document.head.appendChild(style);

  function organizarChatSinSuperposicion() {
    const esChat = location.pathname.toLowerCase().includes('chat') ||
                   document.getElementById('listaMensajes') ||
                   document.querySelector('[placeholder*="Mensaje"]');
    if (!esChat) return;

    document.body.classList.add('es-pagina-chat');

    // Eliminar bloques duplicados que flotaban encima
    document.querySelectorAll('div').forEach(el => {
      if (el.id !== 'aegis-chat-topbar' &&
          el.textContent &&
          el.textContent.includes('Sala conectada a Supabase en tiempo real') &&
          el.offsetHeight > 180) {
        el.style.display = 'none';
      }
    });

    if (document.getElementById('aegis-chat-topbar')) return;

    const topbar = document.createElement('header');
    topbar.id = 'aegis-chat-topbar';
    topbar.innerHTML = `
      <div class="chat-izq">
        <span style="font-weight:700;font-size:0.95rem;">🩺 Sala Clínica Aegis</span>
        <span style="font-size:0.72rem;background:rgba(0,0,0,0.22);padding:3px 8px;border-radius:12px;">🟢 En vivo</span>
      </div>
      <div class="chat-der">
        <button type="button" onclick="window.iniciarDictadoVozChat ? iniciarDictadoVozChat() : alert('Activando micrófono...')">🎙️ Dictar</button>
        <button type="button" class="btn-vivo" onclick="window.iniciarVideollamadaJitsi ? iniciarVideollamadaJitsi() : window.open('https://jit.si_' + Date.now(), '_blank')">📹 Videollamada</button>
        <button type="button" onclick="window.iniciarLlamadaVoz ? iniciarLlamadaVoz() : window.open('https://jit.si_' + Date.now(), '_blank')">📞 Voz</button>
        <button type="button" onclick="window.invitarPacienteChat ? invitarPacienteChat() : navigator.clipboard?.writeText(location.href)">🔗 Invitar</button>
      </div>
    `;
    document.body.insertBefore(topbar, document.body.firstChild);
  }

  function ajustarOrientacion() {
    const modo = window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
    document.documentElement.setAttribute('data-orientacion', modo);
  }

  window.addEventListener('resize', ajustarOrientacion);
  window.addEventListener('orientationchange', ajustarOrientacion);
  document.addEventListener('DOMContentLoaded', () => {
    ajustarOrientacion();
    organizarChatSinSuperposicion();
  });
  setTimeout(() => {
    ajustarOrientacion();
    organizarChatSinSuperposicion();
  }, 300);
})();
