'use strict';
/* Every sound is synthesized here, so there are no audio files. */
const Snd = (() => {
  let ctx = null, master, sfx, mus, noiseBuf, on = true;
  const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const hz = n => { // "C4", "F#5", "Bb3"
    const m = /^([A-G])([#b]?)(\d)$/.exec(n); if (!m) return 0;
    return 440 * Math.pow(2, (N[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) + (+m[3] + 1) * 12 - 69) / 12);
  };
  function init() {
    if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => {}); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return;
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* older iOS */ }
    ctx = new C();
    master = ctx.createGain(); master.gain.value = .8;
    const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
    sfx = ctx.createGain(); sfx.gain.value = on ? 1 : 0; sfx.connect(master);
    mus = ctx.createGain(); mus.gain.value = .42; mus.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    ctx.resume().catch(() => {});
  }
  const ok = () => ctx && ctx.state === 'running';
  const env = (g, t, a, peak, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); };
  function tone(freq, t = 0, dur = .4, o = {}) {
    if (!ok()) return; const { type = 'sine', vol = .2, to = 0, a = .005, dest = sfx, vib = 0, vibHz = 6 } = o;
    const T = ctx.currentTime + t, os = ctx.createOscillator(), g = ctx.createGain();
    os.type = type; os.frequency.setValueAtTime(freq, T); if (to) os.frequency.exponentialRampToValueAtTime(to, T + dur);
    if (vib) { const l = ctx.createOscillator(), lg = ctx.createGain(); l.frequency.value = vibHz; lg.gain.value = vib; l.connect(lg); lg.connect(os.frequency); l.start(T); l.stop(T + dur + .1); }
    env(g, T, a, vol, dur); os.connect(g); g.connect(dest); os.start(T); os.stop(T + a + dur + .05);
  }
  function noise(t = 0, dur = .3, o = {}) {
    if (!ok()) return; const { type = 'bandpass', f = 1000, to = 0, q = 1, vol = .2, a = .01, dest = sfx } = o;
    const T = ctx.currentTime + t, s = ctx.createBufferSource(), fl = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; s.loop = true; fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f, T); if (to) fl.frequency.exponentialRampToValueAtTime(to, T + a + dur);
    env(g, T, a, vol, dur); s.connect(fl); fl.connect(g); g.connect(dest); s.start(T, Math.random()); s.stop(T + a + dur + .05);
  }
  const box = (n, t = 0, vol = .2, dest) => { const f = typeof n === 'string' ? hz(n) : n; tone(f, t, 1.5, { vol, dest: dest || sfx }); tone(f * 2, t, .8, { vol: vol * .35, dest: dest || sfx }); tone(f * 4.02, t, .28, { vol: vol * .2, dest: dest || sfx }); };
  const bell = (n, t = 0, vol = .16) => { const f = typeof n === 'string' ? hz(n) : n;[1, 2.76, 5.4, 8.9].forEach((m, i) => tone(f * m, t, 1.8 / (i + 1), { vol: vol / (i * 1.6 + 1) })); };
  const jingle = (n = 6, t = 0, vol = .1) => { for (let i = 0; i < n; i++) { const T = t + i * .11 + Math.random() * .02;[4300, 5300, 6700, 7900].forEach(f => tone(f * (1 + (Math.random() - .5) * .03), T, .13, { vol: vol * .4, type: 'triangle' })); noise(T, .07, { type: 'highpass', f: 6500, vol: vol * .5 }); } };
  /* a vowel sound: buzz through formant filters */
  function vowel(f0, t, dur, o = {}) {
    if (!ok()) return; const { F = [430, 820, 2500], vol = .5, to = 0 } = o, T = ctx.currentTime + t;
    const s = ctx.createOscillator(); s.type = 'sawtooth'; s.frequency.setValueAtTime(f0 * 1.12, T); s.frequency.exponentialRampToValueAtTime(to || f0 * .86, T + dur);
    const g = ctx.createGain(); env(g, T, .045, vol, dur);
    F.forEach((f, i) => { const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 7; const k = ctx.createGain(); k.gain.value = [1, .55, .12][i]; s.connect(b); b.connect(k); k.connect(g); });
    g.connect(sfx); s.start(T); s.stop(T + dur + .1); noise(t - .03 > 0 ? t - .03 : 0, .07, { f: 900, q: .8, vol: .05 });
  }
  const S = {
    init, hz, tone, noise, box, bell, jingle, vowel,
    get ready() { return ok(); },
    get enabled() { return on; }, set enabled(v) { on = v; if (sfx) sfx.gain.value = v ? 1 : 0; },
    pop: () => tone(320, 0, .09, { to: 900, vol: .22 }),
    tick: (t = 0) => { noise(t, .03, { f: 2400, q: 6, vol: .3 }); },
    ticktock: () => { [0, .5, 1, 1.5].forEach((t, i) => noise(t, .035, { f: i % 2 ? 1500 : 2300, q: 8, vol: .5 })); },
    cuckoo: (n = 1) => { for (let i = 0; i < n; i++) { tone(hz('G5'), i * .95, .28, { vol: .2, a: .03 }); tone(hz('E5'), i * .95 + .36, .42, { vol: .2, a: .03 }); } },
    chime: () => ['E5', 'G5', 'C6', 'E6'].forEach((n, i) => box(n, i * .09, .16)),
    sparkle: () => ['C6', 'E6', 'G6', 'B6', 'D7', 'G7'].forEach((n, i) => box(n, i * .055, .07)),
    magic: () => { ['C5', 'E5', 'G5', 'B5', 'D6', 'E6', 'G6', 'B6', 'D7', 'E7', 'G7'].forEach((n, i) => box(n, i * .07, .09)); noise(0, 1.1, { f: 900, to: 7000, q: .7, vol: .06, a: .2 }); },
    squeak: () => { tone(1900, 0, .08, { to: 3000, vol: .13 }); tone(2300, .11, .1, { to: 3300, vol: .13 }); },
    snore: () => { noise(0, 1.1, { f: 170, to: 330, q: 2.2, vol: .9, a: .5 }); tone(62, .1, 1, { type: 'sawtooth', vol: .05, vib: 9, vibHz: 24, a: .3 }); tone(900, 1.5, .55, { to: 380, vol: .05, a: .1 }); },
    purr: () => { for (let i = 0; i < 26; i++) noise(i * .045, .03, { f: 130, q: 1.5, vol: .75 }); },
    meow: () => { vowel(420, 0, .5, { F: [800, 1500, 2800], vol: .3, to: 330 }); },
    whoosh: (d = .8) => noise(0, d, { f: 350, to: 1900, q: .9, vol: .3, a: d * .35 }),
    wind: () => { noise(0, 1.6, { f: 260, to: 900, q: 2.6, vol: .55, a: .6 }); noise(.5, 1.5, { f: 900, to: 320, q: 2.4, vol: .38, a: .4 }); },
    thud: () => { tone(120, 0, .22, { to: 46, vol: .55 }); noise(0, .12, { type: 'lowpass', f: 420, vol: .4 }); },
    bang: () => { noise(0, .16, { f: 700, q: .7, vol: .6 }); tone(170, 0, .16, { to: 70, vol: .4 }); },
    clatter: () => { [0, .09, .16, .28, .36, .5, .58, .7].forEach(t => { tone(500 + Math.random() * 1500, t, .13, { type: 'triangle', vol: .13 }); noise(t, .07, { f: 1200 + Math.random() * 2600, q: 3, vol: .32 }); }); },
    slide: () => { noise(0, .5, { f: 500, to: 1500, q: 2, vol: .25 }); tone(90, .48, .12, { vol: .3 }); },
    hoof: (t = 0, k = 0) => { tone(k ? 880 : 660, t, .055, { vol: .3, type: 'triangle', to: k ? 640 : 480 }); noise(t, .03, { f: 1700, q: 4, vol: .22 }); },
    hooves: () => { [0, .13, .26, .52, .65, .78, 1.04, 1.17, 1.3, 1.43].forEach((t, i) => S.hoof(t, i % 3 === 0)); },
    ho: () => { vowel(150, 0, .26, { vol: .75 }); vowel(140, .38, .26, { vol: .75 }); vowel(124, .76, .42, { vol: .8 }); },
    giggle: () => { [0, .15, .3, .45, .6].forEach((t, i) => vowel(290 - i * 16, t, .1, { F: [700, 1200, 2600], vol: .42 })); },
    gasp: () => { noise(0, .35, { f: 900, to: 2200, q: 1.2, vol: .22, a: .15 }); },
    boing: () => { tone(150, 0, .7, { vol: .32, vib: 60, vibHz: 11, to: 105, type: 'triangle' }); tone(300, 0, .4, { vol: .09, vib: 90, vibHz: 11 }); },
    honk: () => { tone(233, 0, .16, { type: 'sawtooth', vol: .1 }); tone(294, 0, .16, { type: 'square', vol: .06 }); tone(196, .2, .22, { type: 'sawtooth', vol: .11 }); tone(247, .2, .22, { type: 'square', vol: .06 }); },
    whistle: () => { tone(1200, 0, .22, { to: 2100, vol: .15, a: .03 }); tone(1500, .28, .55, { to: 2300, vol: .15, a: .03, vib: 40, vibHz: 8 }); },
    munch: () => { [0, .14, .28].forEach(t => noise(t, .06, { f: 1500, q: 1.4, vol: .4 })); },
    gulp: () => { [0, .22, .44].forEach(t => tone(240, t, .12, { to: 420, vol: .25 })); },
    fizzle: () => noise(0, .9, { type: 'highpass', f: 2600, to: 800, vol: .15 }),
    ignite: () => { noise(0, .5, { f: 300, to: 1200, vol: .35, a: .2 }); for (let i = 0; i < 6; i++) noise(.3 + Math.random() * .7, .02, { f: 2500, q: 4, vol: .4 }); },
    crackle: () => { for (let i = 0; i < 8; i++) noise(Math.random() * .8, .018, { f: 1500 + Math.random() * 2500, q: 5, vol: .45 }); },
    thunder: () => { noise(0, 1.8, { type: 'lowpass', f: 190, to: 60, vol: 1, a: .05 }); noise(.4, 1.5, { type: 'lowpass', f: 130, vol: .7, a: .2 }); },
    zap: () => { tone(1600, 0, .2, { type: 'sawtooth', to: 130, vol: .12 }); noise(0, .2, { type: 'highpass', f: 3000, vol: .2 }); },
    screech: () => { tone(2300, 0, .4, { to: 1500, vol: .11, vib: 180, vibHz: 26, type: 'sawtooth' }); },
    hoot: () => { tone(390, 0, .18, { vol: .22, a: .04 }); tone(390, .3, .45, { vol: .22, a: .05, to: 350 }); },
    boop: () => tone(520, 0, .12, { to: 760, vol: .22 }),
    clack: () => { S.tick(); S.tick(.12); S.tick(.24); },
    poof: () => noise(0, .5, { type: 'lowpass', f: 900, to: 200, vol: .45 }),
    toot: () => { [523, 659, 784].forEach(f => tone(f, 0, .3, { type: 'square', vol: .045 })); [523, 659, 784].forEach(f => tone(f, .4, .5, { type: 'square', vol: .045 })); },
    drumroll: () => { for (let i = 0; i < 12; i++) noise(i * .055, .05, { f: 260, q: 1, vol: .5 }); S.thud(); },
    fanfare: () => { [['G4', 0], ['C5', .14], ['E5', .28], ['G5', .42], ['E5', .62], ['G5', .76]].forEach(([n, t]) => { box(n, t, .2); tone(hz(n), t, .22, { type: 'triangle', vol: .12 }); }); jingle(9, .4, .12); }
  };

  /* ---------- tunes, all long in the public domain ---------- */
  const P = s => s.trim().split(/\s+/).map(x => { const [n, d] = x.split(':'); return [n, +d]; });
  const TUNES = {
    silent: { bpm: 100, m: P('G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1.5 G4:.5 E4:1 G4:1.5 F4:.5 D4:1 C4:6'), bar: 3, ch: 'C C C C G G C C F F C C F F C C G G C C C G C C' },
    jingle: { bpm: 176, m: P('E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2 E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:.5 E4:4 F4:1 F4:1 F4:1.5 F4:.5 F4:1 E4:1 E4:1 E4:.5 E4:.5 G4:1 G4:1 F4:1 D4:1 C4:4'), bar: 4, ch: 'C C C C F C G G C C C C F C G C' },
    jolly: { bpm: 138, m: P('E4:1 E4:1 E4:1 E4:1 D4:1 D4:1 D4:2 C4:1 C4:1 C4:1 C4:1 E4:4 A3:1 A3:1 A3:1 A3:1 G3:1 G3:1 C4:2 D4:1 C4:1 D4:1 E4:1 D4:4 E4:1 E4:1 E4:1 E4:1 D4:1 D4:1 D4:2 C4:1 C4:1 C4:1 C4:1 E4:4 A3:1 A3:1 A3:1 A3:1 G3:1 G3:1 C4:2 D4:1 C4:1 D4:1 E4:1 C4:4'), bar: 4, ch: 'C G a C F C G G C G a C F C G C', up: 12 },
    wish: { bpm: 150, m: P('G4:1 C5:1 C5:.5 D5:.5 C5:.5 B4:.5 A4:1 A4:1 A4:1 D5:1 D5:.5 E5:.5 D5:.5 C5:.5 B4:1 G4:1 G4:1 E5:1 E5:.5 F5:.5 E5:.5 D5:.5 C5:1 A4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:2'), bar: 3, off: 1, ch: 'C F D G E a G C' },
    deck: { bpm: 152, m: P('G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 D4:.5 E4:.5 F4:.5 D4:.5 E4:1.5 D4:.5 C4:1 B3:1 C4:2 D4:1.5 E4:.5 F4:1 D4:1 E4:1.5 F4:.5 G4:1 D4:1 E4:.5 F#4:.5 G4:1 A4:.5 B4:.5 C5:1 B4:1 A4:1 G4:2 G4:1.5 F4:.5 E4:1 D4:1 C4:1 D4:1 E4:1 C4:1 A4:.5 A4:.5 A4:.5 A4:.5 G4:1.5 F4:.5 E4:1 D4:1 C4:2'), bar: 4, ch: 'C C G G C C G C G C G G C C F C' },
    sugar: { bpm: 116, m: P('G5:.5 E5:.5 G5:1 F#5:1 D#5:1 E5:1 D5:.5 D5:.5 D5:1 C#5:.5 C#5:.5 C#5:1 C5:.5 C5:.5 C5:1 B4:.5 E5:.5 C5:.5 E5:.5 B4:2 R:2'), bar: 4, ch: 'e e e e' }
  };
  const CH = { C: ['C3', 'G3', 'E4'], G: ['G2', 'D3', 'B3'], F: ['F2', 'C3', 'A3'], a: ['A2', 'E3', 'C4'], D: ['D3', 'A3', 'F#4'], E: ['E2', 'B2', 'G#3'], e: ['E3', 'B3', 'G4'] };
  let play = null;
  function start(name) {
    stop(); if (!ok() || !TUNES[name]) return;
    const T = TUNES[name], spb = 60 / T.bpm, tot = T.m.reduce((s, n) => s + n[1], 0), ev = []; let b = 0;
    T.m.forEach(([n, d]) => { if (n !== 'R') ev.push([b, () => { const f = hz(n) * Math.pow(2, 1 + (T.up || 0) / 12 - (T.up ? 1 : 0)); return f; }, .2]); b += d; });
    T.ch.split(' ').forEach((c, i) => { CH[c].forEach((n, k) => ev.push([(T.off || 0) + i * T.bar + (T.bar === 3 ? k : k * (T.bar / 4) + (k === 2 ? T.bar / 4 : 0)), () => hz(n), .075])); });
    ev.sort((x, y) => x[0] - y[0]);
    const me = play = { name, i: 0, t0: ctx.currentTime + .08, ev, tm: 0 };
    const pump = () => {
      if (play !== me) return;
      while (true) {
        const e = me.ev[me.i], t = me.t0 + e[0] * spb;
        if (t > ctx.currentTime + .45) break;
        if (t > ctx.currentTime - .05) box(e[1](), Math.max(0, t - ctx.currentTime), e[2], mus);
        if (++me.i >= me.ev.length) { me.i = 0; me.t0 += (tot + T.bar) * spb; }
      }
      me.tm = setTimeout(pump, 120);
    };
    pump();
  }
  function stop() { if (play) { clearTimeout(play.tm); play = null; } }
  S.music = { start, stop, get now() { return play && play.name; }, fade(v, s = 1) { if (mus) { mus.gain.cancelScheduledValues(ctx.currentTime); mus.gain.setTargetAtTime(v, ctx.currentTime, s / 3); } } };
  S.sugarNotes = TUNES.sugar.m.filter(n => n[0] !== 'R').map(n => n[0]);
  document.addEventListener('visibilitychange', () => { if (!ctx) return; if (document.hidden) ctx.suspend().catch(() => {}); else ctx.resume().catch(() => {}); });
  return S;
})();
