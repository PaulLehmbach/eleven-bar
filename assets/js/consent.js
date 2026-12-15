/* ELEVEN · Privatsphäre-Einstellungen
   Externe Inhalte (Instagram-Posts über Behold) laden erst nach Einwilligung.
   Entscheidung liegt im Local Storage, gilt 12 Monate, jederzeit änderbar. */
(() => {
  'use strict';
  const KEY = 'eleven-consent';
  const VERSION = 1;
  const MAX_AGE = 365 * 864e5;
  const listeners = [];

  const read = () => {
    try {
      const c = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (!c || c.v !== VERSION || !c.t || Date.now() - c.t > MAX_AGE) return null;
      return c;
    } catch (e) { return null; }
  };
  // Alte Einwilligung aus dem Instagram-Knopf übernehmen
  try {
    if (!read() && localStorage.getItem('eleven-ig-ok') === '1') {
      localStorage.setItem(KEY, JSON.stringify({ v: VERSION, t: Date.now(), media: true }));
    }
    localStorage.removeItem('eleven-ig-ok');
  } catch (e) {}

  let state = read();
  const write = media => {
    state = { v: VERSION, t: Date.now(), media: !!media };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    listeners.forEach(fn => { try { fn(state); } catch (e) {} });
  };

  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let root, sw, opener;

  const build = () => {
    root = document.createElement('section');
    root.className = 'ck';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'false');
    root.setAttribute('aria-labelledby', 'ck-h');
    root.setAttribute('aria-describedby', 'ck-p');
    root.innerHTML = `
<div class="ck-in">
 <div class="ck-top"><span class="ck-k">Privatsphäre</span><span class="ck-no" aria-hidden="true">11</span></div>
 <h2 class="x" id="ck-h">Erst fragen,<br>dann feiern.</h2>
 <p id="ck-p">Wir tracken dich nicht und setzen keine Werbe-Cookies. Nur unsere neuesten Instagram-Posts laden wir über den Dienst Behold, und das erst, wenn du zustimmst. Dabei wird deine IP-Adresse übertragen. <a href="/datenschutz.html#instagram">Datenschutz</a></p>
 <div class="ck-opts" id="ck-opts" hidden>
  <div class="ck-row"><div><b>Notwendig</b><span>Seite, Tischanfrage und diese Auswahl.</span></div><span class="ck-on">Immer an</span></div>
  <label class="ck-row" for="ck-media"><div><b>Instagram-Posts</b><span>Live-Feed von @eleven.singen über Behold (behold.so).</span></div><input type="checkbox" id="ck-media" class="ck-sw" role="switch"></label>
 </div>
 <div class="ck-act">
  <button type="button" class="ck-b ck-yes" data-ck="all">Alles erlauben</button>
  <button type="button" class="ck-b ck-nec" data-ck="none">Nur notwendige</button>
 </div>
 <div class="ck-foot"><button type="button" class="ck-more" id="ck-more" aria-expanded="false" aria-controls="ck-opts">Auswahl anpassen</button><button type="button" class="ck-b ck-save" data-ck="save" hidden>Auswahl speichern</button></div>
</div>`;
    document.body.appendChild(root);
    sw = root.querySelector('#ck-media');
    const more = root.querySelector('#ck-more'), opts = root.querySelector('#ck-opts'), save = root.querySelector('[data-ck="save"]');
    more.addEventListener('click', () => {
      const open = opts.hidden;
      opts.hidden = !open; save.hidden = !open;
      more.setAttribute('aria-expanded', open);
      more.textContent = open ? 'Weniger anzeigen' : 'Auswahl anpassen';
      if (open) sw.focus();
    });
    root.addEventListener('click', e => {
      const b = e.target.closest('[data-ck]'); if (!b) return;
      const k = b.dataset.ck;
      write(k === 'all' ? true : k === 'none' ? false : sw.checked);
      hide();
    });
    root.addEventListener('keydown', e => { if (e.key === 'Escape' && state) hide(); });
  };

  const show = (fromUser) => {
    if (!root) build();
    sw.checked = !!(state && state.media);
    opener = fromUser ? document.activeElement : null;
    root.hidden = false;
    document.documentElement.classList.add('ck-vis');
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('on')));
    if (fromUser) setTimeout(() => root.querySelector('.ck-yes').focus(), RM ? 0 : 350);
  };
  const hide = () => {
    root.classList.remove('on');
    document.documentElement.classList.remove('ck-vis');
    setTimeout(() => { root.hidden = true; }, RM ? 0 : 700);
    if (opener && opener.focus) opener.focus();
  };

  window.ElevenConsent = {
    media: () => !!(state && state.media),
    decided: () => !!state,
    allowMedia: () => write(true),
    open: () => show(true),
    on: fn => listeners.push(fn)
  };

  const init = () => {
    document.addEventListener('click', e => {
      const t = e.target.closest('[data-consent-open]');
      if (t) { e.preventDefault(); show(true); }
    });
    if (!state) setTimeout(() => show(false), RM ? 0 : 1400);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
