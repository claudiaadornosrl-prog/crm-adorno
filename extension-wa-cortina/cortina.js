// Claudia Adorno · cortina de WhatsApp Web (30-nov-2026, JP: «que vean la pantalla en blanco y solo tengan que apretar
// Enter, y que no puedan ver el fondo del WhatsApp Web»).
// Tapa TODA la página con blanco y deja un solo hueco: el cuadro donde está escrito el mensaje. No escribe ni lee
// nada. Desde la 1.2.0 aprieta una vez el botón de enviar (el mensaje ya lo mandó la persona desde el CRM); si no
// sale, lo manda la persona con Enter. Si no encuentra el cuadro, la página queda tapada entera.
(() => {
  if (window.top !== window || window.__caCortina) return;
  window.__caCortina = true;
  const Z = 2147483647;
  const host = document.createElement('div');
  host.id = 'ca-cortina';
  host.style.cssText = `position:fixed;inset:0;z-index:${Z};pointer-events:none`;
  const sh = host.attachShadow({ mode: 'closed' });
  sh.innerHTML = `<style>
    .p { position:fixed; background:#fff; pointer-events:auto; }
    .cab { position:fixed; left:0; right:0; top:0; padding:18px 22px; font:15px/1.45 system-ui,Segoe UI,Arial,sans-serif; color:#1f2937; pointer-events:none; }
    .cab b { display:block; font-size:17px; color:#128c7e; margin-bottom:4px; }
    .cab small { display:block; color:#4b5563; margin-top:6px; font-size:13px; }
    .msg { display:none; margin:10px 0 2px; padding:10px 14px; border-radius:16px; background:#e7f6f3; color:#111827; white-space:pre-wrap; overflow-wrap:anywhere; max-height:38vh; overflow:auto; font-size:15px; }
    .cab { padding-right:110px; }
    .adj { display:none; margin:6px 0 0; font-size:13px; color:#111827; }
    .dx { display:none; margin-top:6px; font:11px/1.3 monospace; color:#6b7280; }
    button { position:fixed; right:16px; top:14px; pointer-events:auto; border:0; border-radius:999px; padding:8px 18px; background:#e5e7eb; color:#111827; font:600 14px system-ui,Segoe UI,Arial,sans-serif; cursor:pointer; }
    button:hover { background:#d1d5db; }
  </style>
  <div class="p" id="a"></div><div class="p" id="b"></div><div class="p" id="c"></div><div class="p" id="d"></div>
  <div class="cab"><b id="t">Abriendo la charla…</b><span id="s">Esperá un momento.</span><div class="msg" id="m"></div><div class="adj" id="j"></div><small id="n"></small><div class="dx" id="dx"></div></div>
  <button id="x" type="button">Cerrar</button>`;
  const $ = id => sh.getElementById(id);
  const P = { a: $('a'), b: $('b'), c: $('c'), d: $('d') };
  const poner = () => { if (!host.isConnected && document.documentElement) document.documentElement.appendChild(host); };
  // (1.3.0) la ventanita puede estar oculta: cada novedad se le avisa al complemento, que se la pasa al CRM y, si hace
  // falta una persona, muestra la ventana. Cada aviso sale una sola vez.
  const avisado = {};
  const avisar = (estado, extra) => { if (avisado[estado]) return; avisado[estado] = 1; try { chrome.runtime.sendMessage(Object.assign({ tipo: 'estado', estado }, extra || {}), () => void chrome.runtime.lastError); } catch (_) {} };
  const texto = (t, s) => {
    $('t').textContent = t; $('s').textContent = s || '';
    if (/^Mensaje enviado/.test(t)) avisar('enviado');
    else if (/^(Apretá Enter|Falta vincular|No se pudo)/.test(t)) avisar('atencion', { grande: /^Falta vincular/.test(t) });
  };
  // hueco: null = todo tapado
  let huecoAnt = '';
  function hueco(r) {
    const W = innerWidth, H = innerHeight;
    const k = r ? [r.left, r.top, r.right, r.bottom, W, H].map(Math.round).join() : 'no';
    if (k === huecoAnt) return;
    huecoAnt = k;
    const set = (el, l, t, w, h) => { el.style.cssText = `left:${l}px;top:${t}px;width:${Math.max(0, w)}px;height:${Math.max(0, h)}px`; };
    if (!r) { set(P.a, 0, 0, W, H); set(P.b, 0, 0, 0, 0); set(P.c, 0, 0, 0, 0); set(P.d, 0, 0, 0, 0); return; }
    set(P.a, 0, 0, W, r.top);                       // arriba
    set(P.b, 0, r.bottom, W, H - r.bottom);         // abajo
    set(P.c, 0, r.top, r.left, r.bottom - r.top);   // izquierda
    set(P.d, r.right, r.top, W - r.right, r.bottom - r.top);   // derecha
  }
  let para = '', msj = '';
  try { const q = new URLSearchParams(location.search); para = (q.get('phone') || '').replace(/\D/g, ''); msj = q.get('text') || ''; } catch (_) {}
  const verMsj = si => { const m = $('m'); m.textContent = msj; m.style.display = si && msj ? 'block' : 'none'; const j = $('j'); j.textContent = adjPend.map(f => '📎 ' + f.name).join('   '); j.style.display = si && adjPend.length ? 'block' : 'none'; };
  // (1.1.0, JP: «que en el mensaje por WhatsApp Web pueda adjuntar archivos también») Los archivos los deja el CRM en
  // el complemento; acá se piden y se le pasan al cuadro de WhatsApp como si la persona los pegara. WhatsApp abre su
  // pantalla de enviar archivo (tapada) y el Enter de la persona los manda. Nada se manda solo.
  let adjPend = [], adjListo = false, adjEstado = '', tPegado = 0, dxOn = false;
  const aArchivo = a => { const bin = atob(a.b64), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return new File([u], a.nombre || 'archivo', { type: a.tipo || 'application/octet-stream' }); };
  const recibir = r => { try { if (r && r.archivos && r.archivos.length) { adjPend = r.archivos.map(aArchivo); dxOn = !!r.dx; } } catch (_) {} adjListo = true; };
  try {
    if (typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage && para) chrome.runtime.sendMessage({ tipo: 'pedir', phone: para }, r => { void chrome.runtime.lastError; recibir(r); });
    else recibir(window.__caAdjPrueba ? { archivos: window.__caAdjPrueba, dx: true } : null);
  } catch (_) { adjListo = true; }
  setTimeout(() => { adjListo = true; }, 4000);
  // la pantalla de «enviar archivo» de WhatsApp: un cuadro editable fuera del pie de la charla y de la lista
  const editor = () => [...document.querySelectorAll('[contenteditable="true"]')].find(e => !e.closest('#side') && !e.closest('#main footer') && e.getBoundingClientRect().width > 40) || null;
  const dx = () => { if (!dxOn) return; const a = document.activeElement, ce = document.querySelectorAll('[contenteditable="true"]').length; $('dx').style.display = 'block'; $('dx').textContent = `dx ${adjEstado || '-'} auto=${autoComo || '-'} ce=${ce} ed=${editor() ? 1 : 0} pie=${document.querySelector('#main footer') ? 1 : 0} foco=${a ? (a.closest && a.closest('#main footer') ? 'pie' : a.tagName + (a.isContentEditable ? '*' : '')) : '-'} blob=${document.querySelectorAll('img[src^="blob:"]').length} env=${document.querySelectorAll('[data-icon*="send"], [aria-label="Enviar"], [aria-label="Send"]').length} dlg=${document.querySelectorAll('[role="dialog"]').length}`; };
  $('n').textContent = para ? 'Para el +' + para : '';
  $('x').addEventListener('click', () => { avisar('cerrar'); try { window.close(); } catch (_) {} texto('Ya podés cerrar esta ventana', 'Volvé al sistema.'); });

  // El cuadro de escribir de la charla abierta: el pie de #main. Si WhatsApp cambia la pantalla, el último cuadro
  // editable que no esté en la lista de charlas.
  function cuadro() {
    const pie = document.querySelector('#main footer');
    if (pie) return { caja: pie, edit: pie.querySelector('[contenteditable="true"]') };
    const eds = [...document.querySelectorAll('[contenteditable="true"]')].filter(e => !e.closest('#side') && e.getBoundingClientRect().top > innerHeight / 2);
    const e = eds[eds.length - 1];
    return e ? { caja: e.closest('footer') || e.parentElement || e, edit: e } : null;
  }
  const salientes = () => document.querySelectorAll('#main .message-out').length;
  const qr = () => (document.querySelector('#side') ? null : document.querySelector('canvas'));

  let estado = 'abriendo', tuvoTexto = false, salAntes = -1, vacioDesde = 0, foco = false, gesto = 0, agrandada = false;
  // (1.0.1) el envío se reconoce por el gesto de mandar (Enter sin Shift, o un clic dentro del hueco) seguido del
  // cuadro vacío: en WhatsApp Web real el contador de mensajes salientes no cambió (probado en Unicenter, 30-nov-2026).
  addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { gesto = Date.now(); return; }
    // (1.0.2) con todo tapado, lo único que llega a WhatsApp es el Enter: nada de escribir a ciegas ni atajos
    if (estado === 'listo' || adjEstado) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  addEventListener('click', e => { const t = e.target; if (t !== host && !(t.closest && t.closest('[contenteditable="true"]'))) gesto = Date.now(); }, true);
  // (1.1.1, JP: «¿hay forma de que la ventana se cierre más rápido? queda como 2 o 3 segundos») La ventanita se cierra
  // apenas pasa el mínimo, salvo que WhatsApp todavía muestre el relojito de «enviando» en algún mensaje: ahí espera a
  // que se vaya (hasta el máximo), para no cortar un envío a medias.
  const pendiente = () => !!document.querySelector('#main [data-icon="msg-time"], #main [data-icon^="msg-time"]');
  // (1.3.2, 15-dic-2026) Lo mandado por acá a veces no dejaba copia en el CRM (WhatsApp no le avisaba al sistema). Se espera
  // 7 s con la ventana oculta abierta, para darle tiempo a avisar. El CRM ya recibió «enviado»: la persona no espera nada.
  function cerrarAlSalir(min, max) {
    const t = Date.now();
    const fin = () => { avisar('cerrar'); try { window.close(); } catch (_) {} estado = 'fin'; texto('Mensaje enviado ✓', 'Ya podés cerrar esta ventana.'); };
    const ver = () => { const d = Date.now() - t; if (d >= max || (d >= min && !pendiente())) fin(); else setTimeout(ver, 100); };
    setTimeout(ver, min);
  }
  // (1.2.0, JP: «¿hay forma de que no haga falta apretar Enter? Que sea solo con el botón de mandar por WhatsApp Web»)
  // Envío solo: apenas la charla está lista, el complemento aprieta el botón de enviar de WhatsApp (una vez). Si a los
  // 2,5 s no salió, vuelve el cartel «Apretá Enter» y la persona lo manda como antes: no se pierde nada.
  const SEL_ENVIAR = '[data-icon="send"], [data-icon*="send"], [aria-label="Enviar"], [aria-label="Send"]';
  function botonEnviar(enPie) {
    const bs = [...document.querySelectorAll(SEL_ENVIAR)].filter(b => !b.closest('#side') && !!b.closest('#main footer') === enPie && b.getBoundingClientRect().width > 0);
    const b = bs[bs.length - 1];
    return b ? (b.closest('button, [role="button"]') || b) : null;
  }
  let autoT = 0, autoHecho = 0, autoComo = '';
  function autoEnviar(enPie, edit) {
    autoHecho = Date.now();
    const b = botonEnviar(enPie);
    try {
      if (b) { autoComo = 'boton'; gesto = Date.now(); b.click(); }
      else if (edit) { autoComo = 'tecla'; edit.focus(); edit.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true })); }
    } catch (_) {}
  }
  // (1.4.0, JP: tres números en la oficina, un perfil de Chrome por número) Control de número: si el CRM dijo desde qué
  // número tiene que salir, se compara con el del WhatsApp Web de este perfil ANTES de mandar. Si es otro, o no se puede
  // saber cuál es, no se manda nada: se avisa y la ventanita se cierra.
  let esperado = '', esperadoListo = false, intentosEsp = 0;
  // «Lanzada»: la ventanita la abrió el programita de la compu en el Chrome escondido de una línea (link calinea://),
  // no el CRM de este perfil. El número esperado viene en la dirección (ca_num). El complemento la minimiza y, si hace
  // falta una persona (QR, otro número), la muestra.
  let lanzada = '';
  try { lanzada = (new URLSearchParams(location.search).get('ca_num') || '').replace(/\D/g, ''); } catch (_) {}
  function pedirEsperado() {
    try {
      if (lanzada) { esperado = lanzada; esperadoListo = true; try { chrome.runtime.sendMessage({ tipo: 'lanzada' }, () => void chrome.runtime.lastError); } catch (_) {} return; }
      if (!(typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage)) { esperadoListo = true; return; }
      chrome.runtime.sendMessage({ tipo: 'esperado' }, r => {
        void chrome.runtime.lastError;
        if (r && r.sabe) { esperado = String(r.numero || '').replace(/\D/g, ''); esperadoListo = true; }
        else if (++intentosEsp < 12) setTimeout(pedirEsperado, 300);
        else esperadoListo = true;   // ventana que no abrió el complemento (el modo de antes): sin control
      });
    } catch (_) { esperadoListo = true; }
  }
  pedirEsperado();
  // el número con que está vinculado este WhatsApp Web: lo guarda WhatsApp en la página («549…:12@c.us»)
  function miNumero() {
    for (const k of ['last-wid-md', 'last-wid']) {
      try {
        let v = localStorage.getItem(k);
        if (!v) continue;
        try { v = JSON.parse(v); } catch (_) {}
        const n = String(v).split('@')[0].split(':')[0].replace(/\D/g, '');
        if (n.length >= 8) return n;
      } catch (_) {}
    }
    return '';
  }
  function frenar(motivo, t, s) { estado = 'fin'; hueco(null); verMsj(false); texto(t, s); avisar(motivo); }
  const t0 = Date.now();
  function paso() {
    poner();
    if (estado === 'enviado' || estado === 'fin') { hueco(null); return; }
    if (!esperadoListo) { hueco(null); return; }
    if (esperado && (document.querySelector('#side') || document.querySelector('#main'))) {   // ya entró a WhatsApp: se puede comparar
      const mio = miNumero();
      if (!mio) { frenar('sin_numero', 'El número de este WhatsApp no se pudo comprobar', 'El mensaje no se mandó. Cerrá esta ventana y avisá.'); return; }
      if (mio.slice(-10) !== esperado.slice(-10)) { frenar('otro_numero', 'Este Chrome está vinculado a otro número', 'El mensaje no se mandó. Abrí el Chrome del número de esa charla.'); return; }
    }
    dx();
    if (adjEstado === 'pegado' || adjEstado === 'editor') {   // (1.1.0) ya se le pasaron los archivos a WhatsApp
      hueco(null);
      const ed = editor();
      if (ed) {
        if (adjEstado !== 'editor') { adjEstado = 'editor'; if (!autoHecho) { autoT = Date.now(); texto('Mandando el mensaje…', 'Esperá un momento.'); } else texto('Apretá Enter para mandar el mensaje', ''); verMsj(true); }
        if (document.activeElement !== ed && !(gesto && Date.now() - gesto < 4000)) { try { ed.focus(); } catch (_) {} }
        if (!autoHecho && Date.now() - autoT > 700) autoEnviar(false, ed);
        else if (autoHecho && Date.now() - autoHecho > 3000) texto('Apretá Enter para mandar el mensaje', '');
      } else if (adjEstado === 'editor' && gesto && Date.now() - gesto < 6000) {   // Enter y la pantalla de archivo se cerró: salió
        estado = 'enviado';
        texto('Mensaje enviado ✓', 'Esta ventana se cierra sola. Seguí en el sistema.'); verMsj(false);
        cerrarAlSalir(7000, 20000);
      } else if (adjEstado === 'pegado' && Date.now() - tPegado > 8000) {
        texto('No se pudo adjuntar el archivo', 'Cerrá esta ventana. Mandalo sin el archivo, o desde el celular del local, y avisá.'); verMsj(false);
      } else if (adjEstado === 'editor') {
        adjEstado = 'pegado'; tPegado = Date.now();   // la pantalla de archivo se cerró sin Enter: se espera a que vuelva
      }
      return;
    }
    const c = cuadro();
    if (c && c.edit) {
      const r = c.caja.getBoundingClientRect();
      if (r.width > 50 && r.height > 20) {
        // (1.0.2, JP: «prefiero que no se vea… una entrada más chiquita que diga apretar Enter para mandar mensaje»)
        // Sin hueco: todo tapado. El cuadro de WhatsApp queda con el foco detrás de la cortina, así que el Enter de la
        // persona lo manda. El mensaje se muestra en el cartel (es el mismo texto que viene en la dirección).
        hueco(null);
        if (!adjListo) { texto('Abriendo la charla…', 'Esperá un momento.'); return; }
        if (adjPend.length) {   // (1.1.0) se le pasan los archivos al cuadro, como un pegado
          if (!tPegado) { tPegado = Date.now(); texto('Preparando el archivo…', 'Esperá un momento.'); try { c.edit.focus(); } catch (_) {} return; }
          if (Date.now() - tPegado < 900) return;   // un respiro para que WhatsApp termine de escribir el texto
          try {
            const dt = new DataTransfer(); adjPend.forEach(f => dt.items.add(f));
            c.edit.focus();
            c.edit.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
          } catch (_) {}
          adjEstado = 'pegado'; tPegado = Date.now();
          return;
        }
        if (estado !== 'listo') { estado = 'listo'; texto(autoHecho ? 'Apretá Enter para mandar el mensaje' : 'Mandando el mensaje…', autoHecho ? '' : 'Esperá un momento.'); verMsj(true); }
        if (document.activeElement !== c.edit) { try { c.edit.focus(); } catch (_) {} }
        const hay = (c.edit.textContent || '').trim().length > 0;
        if (salAntes < 0) salAntes = salientes();
        if (hay) {
          tuvoTexto = true; vacioDesde = 0;
          if (!autoHecho) { if (!autoT) autoT = Date.now(); else if (Date.now() - autoT > 400) autoEnviar(true, c.edit); }
          else if (Date.now() - autoHecho > 2500) texto('Apretá Enter para mandar el mensaje', '');
        }
        else if (tuvoTexto) {
          if (!vacioDesde) vacioDesde = Date.now();
          if (salientes() > salAntes || (gesto && Date.now() - gesto < 3000)) {   // el mensaje ya salió
            estado = 'enviado'; hueco(null);
            texto('Mensaje enviado ✓', 'Esta ventana se cierra sola. Seguí en el sistema.'); verMsj(false);
            cerrarAlSalir(7000, 20000);
          }
        }
        return;
      }
    }
    const q = qr();
    if (q) {
      const r = q.getBoundingClientRect();
      if (r.width > 100) { if (!agrandada) { agrandada = true; try { window.resizeTo(620, 700); } catch (_) {} } verMsj(false); hueco(r); texto('Falta vincular esta compu con el WhatsApp del local', 'Con el celular del local: WhatsApp › Dispositivos vinculados › Vincular un dispositivo, y escaneá este código. Es una sola vez.'); return; }
    }
    hueco(null);
    if (estado === 'listo') { estado = 'abriendo'; foco = false; verMsj(false); texto('Abriendo la charla…', 'Esperá un momento.'); }
    if (Date.now() - t0 > 40000) texto('No se pudo abrir la charla', 'Cerrá esta ventana y probá de nuevo. Si sigue igual, mandalo desde el celular del local y avisá.');
  }
  hueco(null);
  paso();
  setInterval(paso, 150);
  addEventListener('resize', () => { huecoAnt = ''; paso(); });
  document.addEventListener('DOMContentLoaded', poner);
})();
