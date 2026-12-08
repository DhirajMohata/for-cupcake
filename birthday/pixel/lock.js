/* Loads the game. At home it reads ../config.js directly. Online that file is not there,
   so she types the secret word, and the sealed config and photos in lock/ are opened in her browser. */
(async () => {
  const V = { sprites: 11, art: 13, world: 11, mini: 18, game: 39, config: 44 };
  const Q = new URLSearchParams(location.search), K = 'cupcake-key';
  const load = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.body.append(s); });
  const game = async () => { for (const f of ['sprites', 'art', 'world', 'mini', 'game']) await load(`${f}.js?${V[f]}`); };
  if (!Q.has('lock') && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)) { try { await load(`../config.js?${V.config}`); return game(); } catch { } }

  const norm = s => s.toLowerCase().normalize('NFKC').replace(/[^a-z0-9]/g, '').replace(/(.)\1+/g, '$1');
  const bytes = async u => new Uint8Array(await (await fetch(u)).arrayBuffer());
  const meta = await (await fetch('lock/salt.json?' + V.config)).json(), salt = Uint8Array.from(atob(meta.salt), c => c.charCodeAt(0));
  const box = await bytes('lock/c.bin?' + V.config);
  const open = (key, b) => crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.slice(0, 12) }, key, b.slice(12));
  const tryWord = async w => {
    const base = await crypto.subtle.importKey('raw', new TextEncoder().encode(norm(w)), 'PBKDF2', false, ['deriveKey']);
    const key = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: meta.iter, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    try { return { key, cfg: new TextDecoder().decode(await open(key, box)) }; } catch { return null; }
  };
  const start = async ({ key, cfg }) => {
    const s = document.createElement('script'); s.textContent = cfg; document.body.append(s);
    for (const m of STORY.memories || []) if (m.photo && m.photo.startsWith('enc:')) m.photo = URL.createObjectURL(new Blob([await open(key, await bytes(m.photo.slice(4) + '?' + V.config))], { type: 'image/jpeg' }));
    await game();
  };

  const saved = localStorage.getItem(K);
  if (saved) { const r = await tryWord(saved); if (r) return start(r); localStorage.removeItem(K); }

  const css = document.createElement('style');
  css.textContent = `#lock { position: fixed; inset: 0; z-index: 50; display: grid; place-items: center; padding: 20px; background: #ffd6e5 repeating-linear-gradient(45deg, #ffd6e5 0 14px, #ffe3ee 14px 28px); }
    #lock .box { width: min(88vw, 380px); padding: 26px 22px; text-align: center; } #lock h2 { margin: 0 0 6px; font-size: 40px; color: #ff4f86; } #lock p { margin: 0 0 16px; font-size: 26px; color: var(--ink); }
    #lock input { width: 100%; box-sizing: border-box; font: 400 28px "Jersey 10", monospace; padding: 10px 12px; border: 4px solid var(--ink); background: #fff; color: var(--ink); text-align: center; outline: none; }
    #lock button { margin-top: 14px; width: 100%; } #lock .no { min-height: 30px; margin: 10px 0 0; font-size: 24px; color: #d93a74; } #lock .shake { animation: lk .4s; } @keyframes lk { 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }`;
  document.head.append(css);
  const L = document.createElement('div'); L.id = 'lock';
  L.innerHTML = `<form class="box"><h2>just for u 💗</h2><p>what do u call me? 🤭</p><input autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="type here 🥹"><button>open 💗</button><p class="no"></p></form>`;
  document.body.append(L);
  const F = L.querySelector('form'), I = L.querySelector('input'), B = L.querySelector('button'), N = L.querySelector('.no');
  F.onsubmit = async e => {
    e.preventDefault(); if (!I.value.trim() || B.disabled) return; B.disabled = true; B.textContent = 'opening... 🥹'; N.textContent = '';
    const r = await tryWord(I.value);
    if (!r) { B.disabled = false; B.textContent = 'open 💗'; N.textContent = 'hmm nope, try again cutuu 🤭'; F.classList.remove('shake'); void F.offsetWidth; F.classList.add('shake'); return; }
    localStorage.setItem(K, I.value); B.textContent = 'yayyy 🥳'; await start(r); L.remove();
  };
  setTimeout(() => I.focus(), 300);
})();
