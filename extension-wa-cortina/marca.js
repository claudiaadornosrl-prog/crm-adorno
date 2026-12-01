// Le avisa al CRM que esta compu tiene el complemento: recién ahí el CRM muestra «Mandar por WhatsApp Web».
document.documentElement.setAttribute('data-ca-wa-cortina', '1.1.1');
// (1.1.0) adjuntos: el CRM manda los archivos con postMessage y acá se pasan al complemento, que se los da a la ventanita
window.addEventListener('message', e => {
  if (e.source !== window || e.origin !== location.origin) return;
  const d = e.data;
  if (!d || d.caWaCortina !== 'adjuntos') return;
  const fin = ok => window.postMessage({ caWaCortina: 'adjuntos-ok', id: d.id, ok }, location.origin);
  try { chrome.runtime.sendMessage({ tipo: 'guardar', phone: d.phone, archivos: d.archivos, dx: !!d.dx }, r => fin(!chrome.runtime.lastError && !!(r && r.ok))); }
  catch (_) { fin(false); }
});
