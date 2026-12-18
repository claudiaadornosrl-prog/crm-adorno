// Le avisa al CRM que esta compu tiene el complemento: recién ahí el CRM muestra «Mandar por WhatsApp Web».
document.documentElement.setAttribute('data-ca-wa-cortina', '1.4.0');
// (1.1.0) adjuntos: el CRM manda los archivos con postMessage y acá se pasan al complemento, que se los da a la ventanita
// (1.4.0) «abrir» puede traer «numero»: el número desde el que tiene que salir (una línea de la oficina). La ventanita
// no manda si el WhatsApp Web de este perfil está vinculado a otro; el motivo vuelve como «resultado».
// (1.3.0) «abrir»: el CRM le pide al complemento que abra la ventanita (oculta); el resultado vuelve como «resultado»
window.addEventListener('message', e => {
  if (e.source !== window || e.origin !== location.origin) return;
  const d = e.data;
  if (!d) return;
  if (d.caWaCortina === 'adjuntos') {
    const fin = ok => window.postMessage({ caWaCortina: 'adjuntos-ok', id: d.id, ok }, location.origin);
    try { chrome.runtime.sendMessage({ tipo: 'guardar', phone: d.phone, archivos: d.archivos, dx: !!d.dx }, r => fin(!chrome.runtime.lastError && !!(r && r.ok))); }
    catch (_) { fin(false); }
  } else if (d.caWaCortina === 'abrir') {
    const fin = ok => window.postMessage({ caWaCortina: 'abrir-ok', id: d.id, ok }, location.origin);
    try { chrome.runtime.sendMessage({ tipo: 'abrir', id: d.id, url: d.url, numero: d.numero }, r => fin(!chrome.runtime.lastError && !!(r && r.ok))); }
    catch (_) { fin(false); }
  }
});
try {
  chrome.runtime.onMessage.addListener(m => {
    if (m && m.tipo === 'resultado') window.postMessage({ caWaCortina: 'resultado', id: m.id, estado: m.estado }, location.origin);
  });
} catch (_) {}
