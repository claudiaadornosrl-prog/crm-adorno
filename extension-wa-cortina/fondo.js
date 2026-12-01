// Claudia Adorno · WhatsApp del sistema — pasa los archivos adjuntos del CRM a la ventanita de WhatsApp Web.
// El CRM los deja acá (marca.js) y la ventanita los pide al abrir (cortina.js). Se guardan en memoria, un solo envío,
// dos minutos como mucho; no se escriben en disco ni salen de la compu.
let pend = null;
chrome.runtime.onMessage.addListener((m, _s, resp) => {
  if (!m) return false;
  if (m.tipo === 'guardar') { pend = { phone: String(m.phone || ''), archivos: m.archivos || [], dx: !!m.dx, t: Date.now() }; resp({ ok: true }); }
  else if (m.tipo === 'pedir') {
    const ok = !!pend && Date.now() - pend.t < 120000 && pend.phone.slice(-10) === String(m.phone || '').slice(-10);
    resp(ok ? { archivos: pend.archivos, dx: pend.dx } : null);
    if (ok) pend = null;
  }
  return false;
});
