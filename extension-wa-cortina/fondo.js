// Claudia Adorno · WhatsApp del sistema — pasa los archivos adjuntos del CRM a la ventanita de WhatsApp Web.
// El CRM los deja acá (marca.js) y la ventanita los pide al abrir (cortina.js). Se guardan en memoria, un solo envío,
// dos minutos como mucho; no se escriben en disco ni salen de la compu.
let pend = null;

// (1.3.0, JP: «ya que no tengo ni que apretar Enter, ¿por qué no ocultamos la pantalla que aparece?») La ventanita la
// abre el complemento, minimizada: la persona no la ve. La cortina avisa acá cómo le fue y esto se lo pasa al CRM.
// Si hace falta una persona (falta el QR, WhatsApp no aceptó el envío solo, no abrió la charla) o pasan 15 s sin
// que salga, la ventanita se muestra como antes, con su cartel.
let envio = null;   // { winId, crmTab, id, enviado, visto, esperado }
// (1.4.0) el número esperado del envío que se está abriendo, por si la ventanita pregunta antes de que Chrome avise que la creó
let abriendo = null;   // { esperado, t }
const guardarEnvio = () => { try { chrome.storage.session.set({ envio }); } catch (_) {} };
const cargarEnvio = () => new Promise(ok => {
  if (envio) return ok();
  try { chrome.storage.session.get('envio', r => { void chrome.runtime.lastError; if (!envio && r && r.envio) envio = r.envio; ok(); }); } catch (_) { ok(); }
});
const alCrm = estado => { if (envio && envio.crmTab != null) { try { chrome.tabs.sendMessage(envio.crmTab, { tipo: 'resultado', id: envio.id, estado }, () => void chrome.runtime.lastError); } catch (_) {} } };
function mostrar(grande) {
  if (!envio || envio.visto || envio.enviado) return;
  envio.visto = true; guardarEnvio();
  const w = envio.winId;
  chrome.windows.update(w, { state: 'normal' }, () => {
    void chrome.runtime.lastError;
    chrome.windows.update(w, { focused: true, width: grande ? 620 : 480, height: grande ? 700 : 300 }, () => void chrome.runtime.lastError);
  });
  alCrm('atencion');
}
// (1.4.0) Ventana «lanzada» por el programita de la compu (una línea de la oficina): no hay CRM en este perfil a quien
// avisarle. Se minimiza al llegar; se muestra si hace falta una persona o si a los 20 s no salió; se cierra al terminar.
let lanz = null;   // { winId, visto, fin }
const guardarLanz = () => { try { chrome.storage.session.set({ lanz }); } catch (_) {} };
const cargarLanz = () => new Promise(ok => {
  if (lanz) return ok();
  try { chrome.storage.session.get('lanz', r => { void chrome.runtime.lastError; if (!lanz && r && r.lanz) lanz = r.lanz; ok(); }); } catch (_) { ok(); }
});
function mostrarLanz(grande) {
  if (!lanz || lanz.visto) return;
  lanz.visto = true; guardarLanz();
  const w = lanz.winId;
  chrome.windows.update(w, { state: 'normal' }, () => {
    void chrome.runtime.lastError;
    chrome.windows.update(w, { focused: true, width: grande ? 620 : 480, height: grande ? 700 : 300 }, () => void chrome.runtime.lastError);
  });
}
const URL_OK = /^https:\/\/web\.whatsapp\.com\/send\?phone=\d{8,15}(&text=[^#]*)?$/;

chrome.runtime.onMessage.addListener((m, s, resp) => {
  if (!m) return false;
  if (m.tipo === 'guardar') { pend = { phone: String(m.phone || ''), archivos: m.archivos || [], dx: !!m.dx, t: Date.now() }; resp({ ok: true }); return false; }
  if (m.tipo === 'pedir') {
    const ok = !!pend && Date.now() - pend.t < 120000 && pend.phone.slice(-10) === String(m.phone || '').slice(-10);
    resp(ok ? { archivos: pend.archivos, dx: pend.dx } : null);
    if (ok) pend = null;
    return false;
  }
  if (m.tipo === 'abrir') {
    const url = String(m.url || '');
    if (!URL_OK.test(url) || !s.tab) { resp({ ok: false }); return false; }
    const esperado = String(m.numero || '').replace(/\D/g, '');
    abriendo = { esperado, t: Date.now() };
    cargarEnvio().then(() => {
      if (envio) { try { chrome.windows.remove(envio.winId, () => void chrome.runtime.lastError); } catch (_) {} envio = null; }
      // (1.3.1) En el Chrome de Unicenter, crear con state:'minimized' abre la ventana normal y a la vista (JP: «todavía
      // me abre la ventanita»). Se crea chica y sin foco, y se minimiza enseguida: eso sí la esconde.
      chrome.windows.create({ url, type: 'popup', focused: false, width: 480, height: 300 }, w => {
        if (chrome.runtime.lastError || !w) { resp({ ok: false }); return; }
        chrome.windows.update(w.id, { state: 'minimized' }, () => void chrome.runtime.lastError);
        envio = { winId: w.id, crmTab: s.tab.id, id: m.id, enviado: false, visto: false, esperado };
        guardarEnvio();
        resp({ ok: true });
        const id = m.id;
        setTimeout(() => { cargarEnvio().then(() => { if (envio && envio.id === id) mostrar(false); }); }, 15000);
      });
    });
    return true;
  }
  // (1.4.0) la ventanita pregunta desde qué número tiene que salir. «sabe: false» = todavía no se sabe (que pregunte de
  // nuevo); con «sabe: true» y número vacío no hay control (los locales, como siempre).
  if (m.tipo === 'lanzada') {
    if (!s.tab) { resp({ ok: false }); return false; }
    const wid = s.tab.windowId;
    // solo una ventana propia (tipo app o popup, con esta sola pestaña): nunca se toca una ventana normal de la persona
    chrome.windows.get(wid, { populate: true }, w => {
      if (chrome.runtime.lastError || !w || (w.type !== 'app' && w.type !== 'popup') || (w.tabs || []).length !== 1) { resp({ ok: false }); return; }
      lanz = { winId: wid, visto: false, fin: false }; guardarLanz();
      chrome.windows.update(wid, { state: 'minimized' }, () => void chrome.runtime.lastError);
      resp({ ok: true });
      setTimeout(() => { cargarLanz().then(() => { if (lanz && lanz.winId === wid && !lanz.fin) mostrarLanz(false); }); }, 20000);
    });
    return true;
  }
  if (m.tipo === 'esperado') {
    cargarEnvio().then(() => {
      if (envio && s.tab && s.tab.windowId === envio.winId) resp({ sabe: true, numero: envio.esperado || '' });
      else if (abriendo && Date.now() - abriendo.t < 20000) resp({ sabe: true, numero: abriendo.esperado || '' });
      else resp({ sabe: false });
    });
    return true;
  }
  if (m.tipo === 'estado') {
    cargarEnvio().then(cargarLanz).then(() => {
      if (lanz && s.tab && s.tab.windowId === lanz.winId && !(envio && envio.winId === lanz.winId)) {   // (1.4.0) ventana lanzada
        if (m.estado === 'enviado') { lanz.fin = true; guardarLanz(); }
        else if (m.estado === 'atencion') mostrarLanz(!!m.grande);
        else if (m.estado === 'otro_numero' || m.estado === 'sin_numero') { lanz.fin = true; mostrarLanz(false); }   // queda a la vista con su cartel
        else if (m.estado === 'cerrar') { const w = lanz.winId; lanz = null; guardarLanz(); try { chrome.windows.remove(w, () => void chrome.runtime.lastError); } catch (_) {} }
        return;
      }
      if (!envio || !s.tab || s.tab.windowId !== envio.winId) return;
      if (m.estado === 'enviado') { envio.enviado = true; guardarEnvio(); alCrm('enviado'); }
      else if (m.estado === 'atencion') mostrar(!!m.grande);
      else if (m.estado === 'otro_numero' || m.estado === 'sin_numero') {   // (1.4.0) no se manda: se avisa al CRM y se cierra
        alCrm(m.estado); envio.enviado = true; guardarEnvio();   // «enviado» acá solo evita el segundo aviso de «cerrada»
        try { chrome.windows.remove(envio.winId, () => void chrome.runtime.lastError); } catch (_) {}
      }
      else if (m.estado === 'cerrar') { try { chrome.windows.remove(envio.winId, () => void chrome.runtime.lastError); } catch (_) {} }
    });
    return false;
  }
  return false;
});
chrome.windows.onRemoved.addListener(id => {
  cargarLanz().then(() => { if (lanz && lanz.winId === id) { lanz = null; guardarLanz(); } });
  cargarEnvio().then(() => {
    if (!envio || envio.winId !== id) return;
    if (!envio.enviado) alCrm('cerrada');
    envio = null; guardarEnvio();
  });
});
