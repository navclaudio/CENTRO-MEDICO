// empresas.js — Gestión de Empresas Clientes + Sincronización Real Supabase + Auto-Refresco
function iniciarModuloEmpresas() {
  const sesion = JSON.parse(localStorage.getItem('aegis_sesion') || '{}');
  const esAdmin = sesion.esRoot || (sesion.rol && sesion.rol.toLowerCase().includes('admin'));
  if (!esAdmin) return;

  const cont = document.querySelector('.container');
  if (!cont || document.getElementById('panelEmpresasCard')) return;

  const card = document.createElement('div');
  card.className = 'card';
  card.id = 'panelEmpresasCard';
  card.innerHTML = `
    <h2>🏢 1. Empresas Clientes (Facturación y Envío Documental)</h2>
    <div class="grid-calc">
      <div><label>Razón Social *</label><input type="text" id="empRazon" placeholder="Ej: Minera Andes Salta S.A."></div>
      <div><label>CUIT *</label><input type="text" id="empCuit" placeholder="Ej: 30-71234567-9"></div>
      <div><label>Domicilio / Planta (Salta) *</label><input type="text" id="empDom" placeholder="Ej: Parque Industrial, Salta Capital"></div>
      <div><label>Celular WhatsApp Empresa (sin +) *</label><input type="tel" id="empWsp" placeholder="Ej: 5493874123456"></div>
      <div><label>Email Facturación / Auditoría *</label><input type="email" id="empEmail" placeholder="Ej: administracion@empresa.com.ar"></div>
    </div>
    <button type="button" class="btn" onclick="guardarEmpresa()">💾 Guardar Empresa Cliente</button>
    <div id="listaEmpresas" style="margin-top:14px;"></div>
  `;
  cont.insertBefore(card, cont.firstChild);
  renderizarEmpresas();
}

function guardarEmpresa() {
  const razon = document.getElementById('empRazon').value.trim();
  const cuit = document.getElementById('empCuit').value.trim();
  const direccion = document.getElementById('empDom').value.trim();
  const tel = document.getElementById('empWsp').value.replace(/\D/g, '');
  const email = document.getElementById('empEmail').value.trim().toLowerCase();

  if (!razon || !cuit || !direccion) { alert('⚠️ Completá Razón Social, CUIT y Domicilio.'); return; }
  if (tel.length < 10) { alert('⚠️ Ingresá un WhatsApp válido con código de área (ej: 5493874123456).'); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { alert('⚠️ El formato del Email no es válido.'); return; }

  const nuevaEmp = { id: Date.now(), razon, cuit, direccion, tel, email, dom: direccion, wsp: tel };
  const lista = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  lista.push(nuevaEmp);
  localStorage.setItem('aegis_empresas', JSON.stringify(lista));

  if (typeof encolarParaNube === 'function') {
    encolarParaNube('empresas_aegis', { id: nuevaEmp.id, razon, cuit, direccion, tel, email });
  }

  ['empRazon', 'empCuit', 'empDom', 'empWsp', 'empEmail'].forEach(id => document.getElementById(id).value = '');
  if (typeof sonarSistema === 'function') sonarSistema('ok');
  renderizarEmpresas();
}

function eliminarEmpresa(idx) {
  const lista = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  if (!confirm(`¿Dar de baja a ${lista[idx].razon}?`)) return;
  lista.splice(idx, 1);
  localStorage.setItem('aegis_empresas', JSON.stringify(lista));
  renderizarEmpresas();
}

function renderizarEmpresas() {
  const cont = document.getElementById('listaEmpresas');
  if (!cont) return;
  const lista = JSON.parse(localStorage.getItem('aegis_empresas') || '[]');
  cont.innerHTML = lista.length === 0 ? '<small>No hay empresas cargadas aún.</small>' : '';
  const waBase = String.fromCharCode(104,116,116,112,115,58,47,47,119,97,46,109,101,47);

  lista.forEach((e, i) => {
    const dirTxt = e.direccion || e.dom || '-';
    const telTxt = e.tel || e.wsp || '';
    const div = document.createElement('div');
    div.style.cssText = 'padding:10px;border:1px solid #cbd5e1;border-left:4px solid #0284c7;border-radius:8px;margin-bottom:8px;font-size:0.86rem;';
    div.innerHTML = `
      <strong>🏢 ${e.razon}</strong> (CUIT: ${e.cuit})<br>
      <small>📍 ${dirTxt} | 📧 ${e.email || '-'} | 📲 +${telTxt}</small>
      <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">
        <a href="${waBase}${telTxt}?text=${encodeURIComponent('Hola ' + e.razon + ', comunicación de Proyecto Aegis Salud.')}" target="_blank" style="background:#16a34a;color:#fff;padding:4px 8px;border-radius:6px;text-decoration:none;font-size:0.76rem;font-weight:700;">📲 WhatsApp</a>
        <a href="mailto:${e.email}?subject=${encodeURIComponent('Documentación SSO - ' + e.razon)}" style="background:#0284c7;color:#fff;padding:4px 8px;border-radius:6px;text-decoration:none;font-size:0.76rem;font-weight:700;">📧 Enviar Email</a>
        <button type="button" onclick="eliminarEmpresa(${i})" style="background:#dc2626;color:#fff;border:none;padding:4px 8px;border-radius:6px;font-size:0.76rem;cursor:pointer;">🗑️</button>
      </div>
    `;
    cont.appendChild(div);
  });
}
setInterval(renderizarEmpresas, 15000);
window.addEventListener('DOMContentLoaded', iniciarModuloEmpresas);
