'use strict';
(() => {
  const $ = s => document.querySelector(s), stage = $('#stage'), panel = $('#panel'), text = $('#text'), NS = 'http://www.w3.org/2000/svg';
  document.body.insertAdjacentHTML('afterbegin', A.defs);
  const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };
  const sess = (k, v) => { try { if (v === undefined) return JSON.parse(sessionStorage.getItem(k)); sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } };

  /* Names live only in this browser and in the part of the link after "#",
     which browsers never send to the server. */
  const clean = s => s.split(',').map(x => x.replace(/[<>&"]/g, '').trim().slice(0, 14)).filter(Boolean).slice(0, 5);
  const hash = new URLSearchParams(location.hash.slice(1));
  let names = hash.has('for') ? clean(hash.get('for')) : (store('nbc-names') || []);
  if (hash.has('for')) store('nbc-names', names);
  const setNames = n => { names = n; store('nbc-names', n); history.replaceState(null, '', n.length ? '#for=' + n.map(encodeURIComponent).join(',') : location.pathname + location.search); };

  const mice = new Set(sess('nbc-mice') || []);
  const seen = new Set([0]);
  let cur = -1, live = null, ready = false;

  /* ---------- layout ---------- */
  let W = 1, H = 1, side = false;
  function layout() {
    W = innerWidth; H = innerHeight; side = H < 520 && W / H > 1.45;
    document.body.classList.toggle('side', side);
    const tall = H > W * 1.02;
    let fs = side ? Math.min(W * .46 / 26.5, H * .052) : tall ? (W >= 600 ? W / 28 : Math.min(W * .051, H * .028)) : Math.min(W * .0325, H * .0435);
    fs = Math.max(side ? 13 : 16.5, Math.min(58, fs));
    const st = document.documentElement.style;
    st.setProperty('--fs', fs + 'px');
    st.setProperty('--gh', Math.max(46, Math.min(74, H * .075)) + 'px');
    panel.style.paddingLeft = panel.style.paddingRight = side ? '' : tall ? '18px' : '';
    panel.style.paddingBottom = tall && !side ? 'calc(70px + env(safe-area-inset-bottom))' : '';
    st.setProperty('--ph', (tall && !side ? 78 : panel.offsetHeight) + 'px');
    place(); garland();
  }
  function place() {
    const gh = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gh')), ph = side ? 0 : panel.offsetHeight;
    document.querySelectorAll('.scene>svg').forEach(s => {
      s.style.top = gh * .62 + 'px'; s.style.height = Math.max(120, H - ph - gh * .62 - (side ? 6 : 8)) + 'px';
      s.style.left = side ? '46%' : '0'; s.style.width = side ? '54%' : '100%';
    });
  }

  /* ---------- the string of lights that picks pages ---------- */
  const COL = ['#ff5d5d', '#ffd84d', '#5fd38a', '#6fb7ff', '#ff8ad0'];
  function garland() {
    const nav = $('#garland'), n = PAGES.length, gh = nav.offsetHeight, m = Math.max(16, W * .025), step = (W - 2 * m) / (n - 1), pts = [];
    for (let i = 0; i < n; i++) pts.push([m + i * step, gh * .3 + (i % 2 ? gh * .14 : 0) + Math.sin(i * 1.3) * gh * .05]);
    let d = `M-10,${gh * .1} Q${m * .3},${gh * .3} ${pts[0][0]},${pts[0][1]}`;
    for (let i = 1; i < n; i++) d += ` Q${(pts[i - 1][0] + pts[i][0]) / 2},${Math.max(pts[i - 1][1], pts[i][1]) + gh * .1} ${pts[i][0]},${pts[i][1]}`;
    d += ` Q${W - m * .3},${gh * .3} ${W + 10},${gh * .1}`;
    const r = Math.min(step * .3, gh * .15, 11), sc = r / 10;
    nav.innerHTML = `<svg><path d="${d}" fill="none" stroke="#0d3a2c" stroke-width="${3.4 * sc + 1}"/>${pts.map(([x, y], i) => `<g class="b ${seen.has(i) ? 'seen' : ''} ${i === cur ? 'now' : ''}" transform="translate(${x},${y}) scale(${sc * (i === cur ? 1.35 : 1)})"><circle class="hl" cy="12" r="30" fill="url(#gHalo)"/><rect x="-4" y="-3" width="8" height="8" rx="2" fill="#1d5c45"/><path d="M0,4 C9,6 10,16 0,27 C-10,16 -9,6 0,4Z" fill="${i === cur || seen.has(i) ? COL[i % 5] : '#7b87b8'}"/><path d="M-3,9 Q-5,13 -3,17" stroke="#fff" stroke-width="2" fill="none" opacity=".7" stroke-linecap="round"/></g>`).join('')}</svg>` +
      pts.map(([x], i) => `<button data-p="${i}" style="left:${x}px;width:${Math.max(20, step)}px" aria-label="${i === 0 ? 'Cover' : i === n - 1 ? 'The end' : 'Page ' + i}"${i === cur ? ' aria-current="page"' : ''}></button>`).join('');
  }
  $('#garland').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.p); });

  /* ---------- sparkles, snow, soot: one canvas over the picture ---------- */
  const fx = (() => {
    const c = $('#fx'), x = c.getContext('2d'); let P = [], raf = 0, last = 0, flakes = [], wx = null, w = 1, h = 1;
    const shapes = {};
    const mk = (k, d) => shapes[k] = new Path2D(d);
    mk('star', 'M0,-10 Q1.4,-1.4 10,0 Q1.4,1.4 0,10 Q-1.4,1.4 -10,0 Q-1.4,-1.4 0,-10Z');
    mk('heart', 'M0,9 C-14,-2 -9,-12 -3.500,-9 C-1,-8 0,-5 0,-4 C0,-5 1,-8 3.500,-9 C9,-12 14,-2 0,9Z');
    mk('note', 'M-6,7 a4,3.200 0 1 0 6,-2.500 V-8 L7,-10 V-6 L2,-4.500 V7 a4,3 0 0 1 -8,0Z');
    mk('leaf', A.leafPath); mk('petal', 'M0,-9 C8,-7 8,5 0,9 C-8,5 -8,-7 0,-9Z');
    mk('flake', 'M-1,-10 H1 V-1.700 L8.200,-5.900 L9.200,-4.100 L2,0 L9.200,4.100 L8.200,5.900 L1,1.700 V10 H-1 V1.700 L-8.200,5.900 L-9.200,4.100 L-2,0 L-9.200,-4.100 L-8.200,-5.900 L-1,-1.700Z');
    mk('seed', 'M-.6,0 H.6 V9 H-.6Z M0,0 L-9,-8 L-8,-9 L0,-1.500 L-4,-12 L-3,-12 L0,-2 L0,-13 L1,-13 L1,-2 L4,-12 L5,-12 L1.500,-1.500 L9,-9 L10,-8Z');
    const K = {
      star: { c: ['#ffe27a', '#fff6d8', '#ffc94d'], g: 60, v: 170, s: [5, 13], l: 1 }, note: { c: ['#ffe27a', '#ff9ad5', '#8fd0ff', '#a6f0b8'], g: -50, v: 80, s: [11, 17], l: 1.8, up: 1 },
      heart: { c: ['#ff6a7e', '#ff9ab0', '#ffd0d8'], g: -50, v: 90, s: [8, 15], l: 1.6, up: 1 }, snow: { c: ['#fff', '#e3ecff'], g: 190, v: 210, s: [2, 6], l: 1.3, o: 1 },
      flake: { c: ['#fff', '#cfe0ff'], g: 34, v: 120, s: [7, 14], l: 2.4 }, soot: { c: ['#2a1d22', '#40303a', '#1a1116'], g: -10, v: 120, s: [9, 26], l: 1.3, o: 1, grow: 1, a: .55 },
      smoke: { c: ['#e8edff', '#cfd8f5'], g: -36, v: 40, s: [10, 24], l: 2, o: 1, grow: 1, a: .4 }, leaf: { c: ['#d9793a', '#c94f3a', '#e0a83c', '#9c5f36'], g: 20, v: 240, s: [10, 18], l: 2.6 },
      petal: { c: ['#ff6a7e', '#e2323c', '#ff9ab0'], g: 90, v: 170, s: [7, 13], l: 1.8 }, spark: { c: ['#ffb52e', '#ff7a2f', '#fff0a0'], g: -60, v: 150, s: [2, 5], l: 1.1, o: 1, up: 1 },
      jelly: { c: ['#ff6b8f', '#e8396d', '#ffb1c4'], g: 420, v: 260, s: [3, 9], l: 1, o: 1 }, seed: { c: ['#fff', '#f1ecff'], g: -26, v: 90, s: [9, 18], l: 4, wind: 60 },
      crumb: { c: ['#c98a4b', '#e0a85c', '#8a5a36'], g: 500, v: 150, s: [2, 5], l: .8, o: 1 }, drop: { c: ['#8fd0ff', '#cfe9ff'], g: 300, v: 130, s: [3, 5], l: .8, o: 1 }
    };
    function size() { const r = Math.min(1.5, devicePixelRatio || 1); w = innerWidth; h = innerHeight; c.width = w * r; c.height = h * r; x.setTransform(r, 0, 0, r, 0, 0); weather(wx, true); }
    function burst(k, px, py, n = 10, o = {}) {
      const q = K[k]; if (!q) return; if (P.length > 420) P.splice(0, P.length - 420); const u = Math.max(.6, Math.min(1.6, Math.min(w, h) / 760));
      for (let i = 0; i < n; i++) {
        const a = o.dir !== undefined ? o.dir + (Math.random() - .5) * (o.spread || .8) : q.up ? -Math.PI / 2 + (Math.random() - .5) * 1.8 : Math.random() * Math.PI * 2, v = (o.v || q.v) * u * (.35 + Math.random() * .8);
        P.push({ k, q, x: px + (Math.random() - .5) * (o.w || 14), y: py + (Math.random() - .5) * (o.h || 14), vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: q.g * u * (o.g === undefined ? 1 : o.g), wind: (q.wind || 0) * u, r: Math.random() * 6, vr: (Math.random() - .5) * 5 * (k === 'note' || k === 'heart' ? .15 : 1), t: -(o.lag ? Math.random() * o.lag : 0), l: q.l * (o.life || 1) * (.7 + Math.random() * .6), s: (q.s[0] + Math.random() * (q.s[1] - q.s[0])) * u * (o.size || 1), c: (o.c || q.c)[Math.floor(Math.random() * (o.c || q.c).length)] });
      }
      kick();
    }
    function weather(o, re) {
      wx = o; if (!o) { flakes = []; return kick(); }
      const n = Math.round(o.n * Math.min(1.5, w * h / 900000 + .35)); if (!re) flakes = [];
      while (flakes.length < n) flakes.push({ x: Math.random() * w, y: Math.random() * h, z: .35 + Math.random() * .9, p: Math.random() * 7 });
      flakes.length = n; kick();
    }
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    let gust = 0;
    function frame(t) {
      const dt = Math.min(.05, (t - last) / 1000); last = t; x.clearRect(0, 0, w, h);
      if (wx) {
        x.fillStyle = '#fff'; gust *= Math.pow(.3, dt);
        for (const f of flakes) { f.p += dt; f.x += (Math.sin(f.p) * 12 + (wx.wind || 0) + gust) * f.z * dt; f.y += (34 + 46 * f.z) * (wx.fall || 1) * dt; if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; } if (f.x > w + 8) f.x = -8; if (f.x < -8) f.x = w + 8; x.globalAlpha = .35 + f.z * .5; x.beginPath(); x.arc(f.x, f.y, 1 + f.z * 2.3, 0, 7); x.fill(); }
      }
      P = P.filter(p => p.t < p.l);
      for (const p of P) {
        p.t += dt; if (p.t < 0) continue; p.vy += p.g * dt; const d = Math.pow(p.q.o ? .5 : .35, dt); p.vx = p.vx * d + p.wind * dt; p.vy *= d; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
        const u = p.t / p.l; x.globalAlpha = (p.q.a || 1) * (u < .1 ? u * 10 : u > .6 ? (1 - u) / .4 : 1); x.fillStyle = p.c;
        const s = p.s * (p.q.grow ? .5 + u * 1.5 : 1);
        if (p.q.o) { x.beginPath(); x.arc(p.x, p.y, s, 0, 7); x.fill(); } else { x.save(); x.translate(p.x, p.y); x.rotate(p.k === 'note' || p.k === 'heart' || p.k === 'seed' ? Math.sin(p.r) * .35 : p.r); x.scale(s / 10, s / 10); x.fill(shapes[p.k]); x.restore(); }
      }
      x.globalAlpha = 1;
      raf = (P.length || wx) && !document.hidden ? requestAnimationFrame(frame) : 0;
    }
    document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
    return { burst, weather, size, clear() { P = []; }, set gust(v) { gust = v; } };
  })();

  /* ---------- talk bubbles ---------- */
  const says = $('#says');
  function say(msg, at, ms = 2600) {
    const [x, y] = Array.isArray(at) ? at : (r => [r.left + r.width / 2, r.top + Math.min(12, r.height * .1)])(at.getBoundingClientRect());
    const b = document.createElement('div'); b.className = 'say'; b.dataset.m = msg; b.textContent = msg; says.appendChild(b);
    const w = b.offsetWidth, h = b.offsetHeight, lo = side ? W * .46 : 0, X = Math.max(lo + w / 2 + 8, Math.min(W - w / 2 - 8, x)), Y = Math.max(h + 56, Math.min(H - 20, y - 8));
    b.style.left = X + 'px'; b.style.top = Y + 'px'; b.style.setProperty('--tail', Math.max(16, Math.min(w - 16, w / 2 + x - X)) + 'px');
    const box = o => { const ow = o.offsetWidth / 2, x0 = parseFloat(o.style.left), y0 = parseFloat(o.style.top); return [x0 - ow, x0 + ow, y0 - o.offsetHeight, y0 + 10]; }, n = box(b);
    [...says.children].forEach(o => { if (o === b) return; const q = box(o); if (o.dataset.m === msg || (q[0] < n[1] && q[1] > n[0] && q[2] < n[3] && q[3] > n[2])) o.remove(); });
    requestAnimationFrame(() => b.classList.add('up')); setTimeout(() => { b.classList.remove('up'); setTimeout(() => b.remove(), 300); }, Math.max(ms, 900 + msg.length * 55));
  }

  /* ---------- scenes ---------- */
  function mount(i, dir) {
    const P = PAGES[i], el = document.createElement('div'); el.className = 'scene' + (dir < 0 ? ' from-left' : '');
    el.innerHTML = P.art({ names, mice }).split(A.split).map(s => `<svg viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid meet" xmlns="${NS}">${s}</svg>`).join('');
    const svg = el.lastChild, T = [];
    const S = {
      page: P, el, svg, names, mice, st: {}, fx, Snd, say, go,
      $: q => svg.querySelector(q), $$: q => [...svg.querySelectorAll(q)],
      after: (ms, fn) => { const t = setTimeout(fn, ms); T.push(t); return t; }, every: (ms, fn) => { const t = setInterval(fn, ms); T.push(t); return t; }, clear: t => { clearTimeout(t); clearInterval(t); },
      anim(e, cls = 'go', ms = 1000) { if (typeof e === 'string') e = svg.querySelector(e); if (!e) return; e.classList.remove(cls); void e.getBoundingClientRect(); e.classList.add(cls); clearTimeout(e['_' + cls]); e['_' + cls] = setTimeout(() => e.classList.remove(cls), ms); },
      pt(e, fx = .5, fy = .5) { if (typeof e === 'string') e = svg.querySelector(e); const r = e.getBoundingClientRect(); return [r.left + r.width * fx, r.top + r.height * fy]; },
      px(x, y) { const m = svg.getScreenCTM(); return [m.a * x + m.e, m.d * y + m.f]; },
      get k() { return svg.getScreenCTM().a; },
      burst(k, at, n, o) { const [x, y] = Array.isArray(at) ? at : S.pt(at); fx.burst(k, x, y, n, o); },
      add(parent, markup) { const g = document.createElementNS(NS, 'g'); g.innerHTML = markup; const kids = [...g.childNodes]; const p = typeof parent === 'string' ? svg.querySelector(parent) : parent; kids.forEach(k => p.appendChild(k)); return kids.find(k => k.nodeType === 1); },
      /* move a node through scene coordinates; fn(t) returns a transform string */
      tween(e, ms, fn, done) { const t0 = performance.now(); const step = t => { if (!el.isConnected) return; const u = Math.min(1, (t - t0) / ms); e.setAttribute('transform', fn(u)); if (u < 1) requestAnimationFrame(step); else if (done) done(); }; requestAnimationFrame(step); },
      stop() { T.forEach(t => { clearTimeout(t); clearInterval(t); }); }
    };
    if (mice.has(i)) S.$$('[data-tap="mouse"]').forEach(m => m.classList.add('found'));
    return S;
  }
  function showText(P) {
    text.className = P.html ? 'center' : '';
    if (P.html) text.innerHTML = P.html({ names, mice });
    else {
      text.innerHTML = P.lines.map((l, k) => `<div class="ln" style="animation-delay:${.15 + k * .22}s">${l.replace(/\[([^|\]]+)\|([^\]]+)\]/g, (m, a, b) => `<span role="button" tabindex="0" class="w" data-g="${b}">${a}</span>`).replace(/\{([^|}]+)\|([^}]+)\}/g, (m, a, b) => `<span role="button" tabindex="0" class="w act" data-a="${b}">${a}</span>`)}</div>`).join('');
      const w = document.createTreeWalker(text.firstChild, NodeFilter.SHOW_TEXT), t = w.nextNode(), m = /^[“”’‘]?./u.exec(t.data)[0], s = document.createElement('span');
      s.className = 'cap'; s.textContent = m; t.data = t.data.slice(m.length); t.parentNode.insertBefore(s, t);
    }
  }
  function go(i, force) {
    if (i < 0 || i >= PAGES.length || (i === cur && !force)) return;
    const dir = i >= cur ? 1 : -1, old = live; hush(); hideGloss(); says.innerHTML = '';
    if (old) { old.stop(); if (old.page.leave) old.page.leave(old); old.el.classList.add(dir > 0 ? 'out-left' : 'out-right'); old.el.classList.remove('in'); setTimeout(() => old.el.remove(), 760); }
    cur = i; seen.add(i); const P = PAGES[i]; live = mount(i, dir); stage.appendChild(live.el);
    showText(P); layout(); void live.el.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(() => live && live.el.classList.add('in')));
    fx.clear(); fx.weather(P.weather || null); $('#dim').classList.remove('on');
    $('#prev').hidden = i === 0; $('#next').hidden = i === 0 || i === PAGES.length - 1; $('#next').classList.remove('ready'); clearTimeout(go.t); go.t = setTimeout(() => $('#next').classList.add('ready'), 14000);
    $('#micecount').classList.toggle('show', i > 0 && (i > 1 || mice.size > 0)); count();
    if (old) Snd.noise(0, .28, { f: 1900, to: 700, q: .6, vol: .07, a: .08 });
    if (musicOn) Snd.music.start(P.music || 'silent');
    if (P.enter) P.enter(live);
    const me = live; me.every(5200, () => hint(me));
  }
  /* now and then a sparkle lands on something nobody has touched yet */
  function hint(S) {
    if (S !== live || document.hidden) return; const c = S.$$('[data-tap]:not(.tapped)').filter(e => { if (e.dataset.tap === 'mouse') return false; const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; return x > (side ? W * .46 : 0) && x < W && y > 50 && y < H - (side ? 0 : panel.offsetHeight); });
    if (c.length) S.burst('star', c[Math.floor(Math.random() * c.length)], 4, { v: 46, size: .75 });
  }
  function count(bump) { const m = $('#micecount'); m.innerHTML = `<svg viewBox="-52 -44 116 70">${A.mouse()}</svg><span>${mice.size}/14</span>`; if (bump) { m.classList.add('show'); m.classList.remove('bump'); void m.offsetWidth; m.classList.add('bump'); } }
  function tap(el, e) {
    let name, h; /* a part with nothing of its own to do passes the tap up to whatever holds it */
    while (el) { name = el.dataset.tap; h = live.page.on && live.page.on[name] || COMMON[name]; if (h) break; el = el.parentNode.closest('[data-tap]'); }
    if (!h) return;
    el.classList.add('tapped'); if (e && name !== 'mouse') fx.burst('star', e.clientX, e.clientY, 3, { v: 80, size: .6 });
    h(el, live, e);
  }
  COMMON.mouse = (el, S) => {
    Snd.squeak(); S.anim(el, 'go', 700); S.burst('heart', el, 6);
    const n = cur, first = !mice.has(n); el.classList.add('found');
    if (first) { mice.add(n); sess('nbc-mice', [...mice]); count(true); S.burst('star', el, 16); setTimeout(Snd.chime, 180); }
    const line = S.page.mouse || 'Squeak!';
    if (first && mice.size === 1) say(line + ' There’s a mouse hiding on every page!', el, 5200);
    else if (first && mice.size === 14) say('That’s all 14 mice! They have a surprise for you at the end.', el, 5200);
    else say(line, el, 3000);
  };

  /* ---------- input ---------- */
  let down = null;
  stage.addEventListener('pointerdown', e => { hideGloss(); if (!live) return; const t = e.target.closest && e.target.closest('[data-tap]'); if (t) tap(t, e); else fx.burst('star', e.clientX, e.clientY, 4, { v: 70, size: .6 }); });
  document.addEventListener('pointerdown', e => { down = e.isPrimary ? { x: e.clientX, y: e.clientY, t: performance.now() } : down; });
  document.addEventListener('pointerup', e => {
    Snd.init(); awake(); if (!down || !e.isPrimary) return; const dx = e.clientX - down.x, dy = e.clientY - down.y, dt = performance.now() - down.t; down = null;
    if (dt < 700 && Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.8 && !$('#names').open) { if (dx < 0) { if (cur < PAGES.length - 1) go(cur + 1); } else go(cur - 1); }
  });
  ['touchend', 'click', 'keydown'].forEach(n => document.addEventListener(n, () => Snd.init(), { passive: true }));
  document.addEventListener('keydown', e => {
    if ($('#names').open || e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key;
    if ((k === 'Enter' || k === ' ') && e.target.classList && e.target.classList.contains('w')) { e.preventDefault(); e.target.click(); }
    else if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && e.target === document.body)) { e.preventDefault(); go(cur + 1); }
    else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); go(cur - 1); } else if (k === 'Home') go(0); else if (k === 'Escape') hideGloss();
  });
  document.addEventListener('contextmenu', e => { if (!e.target.closest('input')) e.preventDefault(); });
  document.addEventListener('gesturestart', e => e.preventDefault());
  $('#next').onclick = () => go(cur + 1); $('#prev').onclick = () => go(cur - 1);

  const gl = $('#gloss'); let glT = 0;
  function hideGloss() { gl.classList.remove('up'); }
  text.addEventListener('click', e => {
    const b = e.target.closest('button,.w'); if (!b) return; const d = b.dataset;
    if (d.g) {
      gl.innerHTML = d.g.replace(/\*([^*]+)\*/g, '<b>$1</b>'); const r = b.getBoundingClientRect(), w = Math.min(gl.offsetWidth, W); gl.style.left = Math.max(w / 2 + 8, Math.min(W - w / 2 - 8, r.left + r.width / 2)) + 'px'; gl.style.top = Math.max(gl.offsetHeight + 60, r.top - 8) + 'px';
      gl.classList.add('up'); Snd.boop(); clearTimeout(glT); glT = setTimeout(hideGloss, 6500);
    } else if (d.a) { const [n, i] = d.a.split(':'); const t = live.$(`[data-tap="${n}"]${i ? `[data-i="${i}"]` : ''}`); if (t) tap(t); }
    else if (d.do) DO[d.do]();
  });
  const DO = {
    open: () => { Snd.init(); setTimeout(() => { Snd.magic(); }, 60); go(1); }, again: () => { mice.clear(); sess('nbc-mice', []); seen.clear(); seen.add(0); go(0); Snd.magic(); }, names: () => { $('#nameIn').value = names.join(', '); $('#names').showModal(); },
    night: () => { if (live.page.night) live.page.night(live, () => { $('#dim').classList.add('on'); }); }
  };
  $('#names').addEventListener('close', () => { if ($('#names').returnValue === 'ok') { setNames(clean($('#nameIn').value)); go(cur, true); Snd.jingle(8); } });
  document.addEventListener('pointerdown', () => { if (gl.classList.contains('up')) hideGloss(); if ($('#dim').classList.contains('on')) $('#dim').classList.remove('on'); }, true);

  /* ---------- tools ---------- */
  let musicOn = false;
  const ic = (id, p) => { $(id).innerHTML = `<svg viewBox="0 0 32 32">${p}</svg>`; };
  ic('#bSound', '<path d="M8 12v8M8 12h4l7-6v20l-7-6H8"/><path class="onn" d="M23 11q3 5 0 10"/><path class="off" d="M5 27 27 5"/>');
  ic('#bMusic', '<path d="M12 23V8l12-3v15"/><circle cx="9" cy="23" r="3.200"/><circle cx="21" cy="20" r="3.200"/><path class="off" d="M5 28 28 5"/>');
  ic('#bRead', '<path d="M5 7h10q1 0 1 2v17q0-2-2-2H5zM27 7H17q-1 0-1 2v17q0-2 2-2h9z"/><path d="M8 12h4M8 16h4M20 12h4M20 16h4"/>');
  ic('#bFull', '<path d="M6 12V6h6M20 6h6v6M26 20v6h-6M12 26H6v-6"/>');
  $('#bSound').onclick = e => { Snd.init(); Snd.enabled = !Snd.enabled; e.currentTarget.classList.toggle('on', Snd.enabled); if (Snd.enabled) Snd.pop(); };
  $('#bMusic').onclick = e => { Snd.init(); musicOn = !musicOn; e.currentTarget.classList.toggle('on', musicOn); if (musicOn) setTimeout(() => Snd.music.start(PAGES[cur].music || 'silent'), Snd.ready ? 0 : 250); else Snd.music.stop(); };
  const de = document.documentElement, reqF = de.requestFullscreen || de.webkitRequestFullscreen; if (!reqF || matchMedia('(display-mode: standalone)').matches) $('#bFull').hidden = true;
  $('#bFull').onclick = () => { if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else { const p = reqF.call(de); if (p && p.catch) p.catch(() => {}); } };
  document.addEventListener('fullscreenchange', () => $('#bFull').classList.toggle('on', !!document.fullscreenElement));

  /* read this page aloud, one highlighted line at a time */
  const syn = window.speechSynthesis; let reading = 0; if (!syn) $('#bRead').hidden = true;
  function hush() { reading++; if (syn) syn.cancel(); $('#bRead').classList.remove('on'); text.querySelectorAll('.reading').forEach(l => l.classList.remove('reading')); }
  function voice() { const v = syn.getVoices().filter(x => /^en/i.test(x.lang)); const best = [/natural/i, /google uk english male/i, /google us/i, /daniel|samantha|aaron|serena/i]; for (const r of best) { const m = v.find(x => r.test(x.name)); if (m) return m; } return v.find(x => x.default) || v[0] || null; }
  $('#bRead').onclick = e => {
    if (e.currentTarget.classList.contains('on')) return hush(); hush(); const me = reading, L = [...text.querySelectorAll('.ln')]; if (!L.length) return; e.currentTarget.classList.add('on');
    const next = k => { if (me !== reading) return; L.forEach(l => l.classList.remove('reading')); if (k >= L.length) return hush(); L[k].classList.add('reading'); const u = new SpeechSynthesisUtterance(L[k].textContent.replace(/St\. /g, 'Saint ').replace(/[“”]/g, '').replace(/^’Twas/, 'Twahz').replace(/ere he/, 'air he')); const v = voice(); if (v) u.voice = v; u.lang = 'en-US'; u.rate = .86; u.pitch = 1; u.onend = () => next(k + 1); u.onerror = () => { if (me === reading) hush(); }; syn.speak(u); };
    next(0);
  };

  /* keep the screen from going to sleep while somebody is reading */
  let lock = null; async function awake() { if (lock || !navigator.wakeLock || document.hidden) return; try { lock = await navigator.wakeLock.request('screen'); lock.addEventListener('release', () => { lock = null; }); } catch (e) { lock = null; } }
  document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); else if (ready) awake(); });

  let rz = 0; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { fx.size(); layout(); }, 60); });
  addEventListener('hashchange', () => { const h = new URLSearchParams(location.hash.slice(1)); if (h.has('for')) { names = clean(h.get('for')); store('nbc-names', names); go(cur, true); } });
  fx.size(); go(Math.max(0, Math.min(PAGES.length - 1, +(hash.get('p') || 0)))); ready = true;
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  window.NBC = { go, get cur() { return cur; }, get S() { return live; }, tapName: (n, i) => { const t = live.$(`[data-tap="${n}"]${i !== undefined ? `[data-i="${i}"]` : ''}`); if (t) tap(t); return !!t; } };
})();
