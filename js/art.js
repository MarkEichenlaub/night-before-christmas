'use strict';
/* Hand-drawn SVG parts shared by the scenes. Every function returns SVG markup.
   Animated parts always sit in their own <g> inside a positioned <g transform>,
   so CSS rotations pivot on that group's local origin (0,0). */
const A = {};
(() => {
  const f = A.f = n => Math.round(n * 10) / 10;
  const rnd = A.rnd = seed => () => {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const at = A.at = (x, y, inner, s = 1, r = 0, attrs = '') =>
    `<g transform="translate(${f(x)},${f(y)})${r ? ` rotate(${r})` : ''}${Array.isArray(s) ? ` scale(${s[0]},${s[1]})` : s !== 1 ? ` scale(${s})` : ''}" ${attrs}>${inner}</g>`;
  const g = A.g = (cls, inner, attrs = '') => `<g class="${cls}" ${attrs}>${inner}</g>`;
  const hit = A.hit = (r, x = 0, y = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="transparent"/>`;

  /* closed path whose edges puff outward: clouds, beards, bushes */
  const scallop = A.scallop = (pts, k = .6) => {
    let d = `M${f(pts[0][0])},${f(pts[0][1])}`;
    for (let i = 1; i <= pts.length; i++) {
      const a = pts[i - 1], b = pts[i % pts.length];
      const r = f(Math.hypot(b[0] - a[0], b[1] - a[1]) * k);
      d += `A${r},${r} 0 0 1 ${f(b[0])},${f(b[1])}`;
    }
    return d + 'Z';
  };
  const blob = A.blob = (cx, cy, rx, ry, n, seed = 1, k = .6, j = .07) => {
    const q = rnd(seed), pts = [];
    for (let i = 0; i < n; i++) {
      const a = i / n * 2 * Math.PI - Math.PI / 2, m = 1 + (q() - .5) * 2 * j;
      pts.push([cx + Math.cos(a) * rx * m, cy + Math.sin(a) * ry * m]);
    }
    return scallop(pts, k);
  };
  /* a puffy band along a path: fur trim, snow on a roof edge */
  const fluffy = A.fluffy = (d, w, c = '#fff', shade = '#b9c8ec', gap = .45, dy = .13) =>
    `<path d="${d}" fill="none" stroke="${shade}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray=".1 ${f(w * gap)}" transform="translate(0,${f(w * dy)})"/>` +
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${f(w * .94)}" stroke-linecap="round" stroke-dasharray=".1 ${f(w * gap)}"/>`;

  /* ---------- gradients and patterns ---------- */
  const lin = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join('')}</linearGradient>`;
  const rad = (id, stops, extra = '') => `<radialGradient id="${id}" ${extra}>${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join('')}</radialGradient>`;
  A.defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
  ${lin('gSky', [[0, '#060a20'], [.45, '#111a48'], [.75, '#2a3a80'], [1, '#5f74b8']])}
  ${lin('gSkyB', [[0, '#0b1338'], [.4, '#1d2c6e'], [.75, '#4a63b0'], [1, '#93a9de']])}
  ${lin('gSkyD', [[0, '#04071a'], [.5, '#0f1742'], [1, '#26357a']])}
  ${rad('gMoon', [[0, '#fffef4'], [.6, '#fff4cf'], [1, '#f6dc9a']], 'cx=".4" cy=".36" r=".75"')}
  ${rad('gHalo', [[0, '#fff2c8', .6], [.35, '#ffeebf', .26], [1, '#ffeebf', 0]])}
  ${lin('gSnow', [[0, '#ffffff'], [1, '#cddafa']])}
  ${lin('gSnow2', [[0, '#e6edff'], [1, '#93a8de']])}
  ${lin('gSnow3', [[0, '#b4c5f0'], [1, '#4f66a8']])}
  ${lin('gSnow4', [[0, '#7f95d2'], [1, '#33478c']])}
  ${lin('gRed', [[0, '#e5484a'], [.55, '#c92f3b'], [1, '#96182c']])}
  ${lin('gRedS', [[0, '#d8393f'], [1, '#a11f31']], 1, .3)}
  ${rad('gSkin', [[0, '#ffe6cc'], [.7, '#f8cda6'], [1, '#e9ae85']], 'cx=".45" cy=".4" r=".7"')}
  ${rad('gCheek', [[0, '#ef5f63', .85], [.55, '#ef6a68', .5], [1, '#ef6a68', 0]])}
  ${rad('gNose', [[0, '#ffc2b0'], [.6, '#ef8076'], [1, '#d85a5c']], 'cx=".38" cy=".32" r=".8"')}
  ${rad('gCherry', [[0, '#ff9c94'], [.35, '#e2323c'], [1, '#8f1024']], 'cx=".35" cy=".28" r=".85"')}
  ${lin('gBeard', [[0, '#ffffff'], [.6, '#f1f4ff'], [1, '#c6d2f2']])}
  ${lin('gWin', [[0, '#fff4c0'], [.55, '#ffd06a'], [1, '#ff9f3f']])}
  ${lin('gWood', [[0, '#93593a'], [1, '#5a3222']])}
  ${lin('gWoodD', [[0, '#5d3626'], [1, '#331b18']])}
  ${lin('gGold', [[0, '#fff0ae'], [.5, '#efb945'], [1, '#b97a1e']])}
  ${lin('gGreen', [[0, '#37906a'], [1, '#124a3c']])}
  ${lin('gPine', [[0, '#2f7a68'], [1, '#0e3540']])}
  ${lin('gPineIn', [[0, '#3f9a63'], [1, '#12513a']])}
  ${lin('gCream', [[0, '#fff3dd'], [1, '#d9bf9f']])}
  ${lin('gCreamS', [[0, '#d2b394'], [.18, '#f4e2c8'], [.82, '#f0dcc0'], [1, '#c3a283']], 1, 0)}
  ${rad('gWarm', [[0, '#ffc25e', .75], [.4, '#ff9a3c', .34], [1, '#ff8a30', 0]])}
  ${rad('gWarmSoft', [[0, '#ffd58a', .5], [1, '#ffb35a', 0]])}
  ${rad('gWall', [[0, '#8f4658'], [.4, '#64304f'], [.8, '#3a1e42'], [1, '#291637']], 'gradientUnits="userSpaceOnUse" cx="500" cy="470" r="900"')}
  ${rad('gWallB', [[0, '#465a95'], [.5, '#2d3a72'], [1, '#182050']], 'gradientUnits="userSpaceOnUse" cx="660" cy="330" r="1000"')}
  ${lin('gFloor', [[0, '#7c4733'], [.35, '#5b3128'], [1, '#2c1620']])}
  ${lin('gFloorB', [[0, '#4a4468'], [.4, '#352f54'], [1, '#1b1838']])}
  ${rad('gSoot', [[0, '#241a1e'], [.7, '#3b2a2c'], [1, '#120b10']])}
  ${lin('gFlame', [[0, '#ff5a1f'], [.5, '#ff9a24'], [1, '#ffd658']])}
  ${lin('gFlame2', [[0, '#ffb52e'], [1, '#fff6b0']])}
  ${lin('gSack', [[0, '#c59562'], [1, '#7a4d2e']])}
  ${lin('gFurB', [[0, '#b27c4e'], [1, '#85532f']])}
  ${lin('gMouse', [[0, '#c3b4bd'], [1, '#8b7a88']])}
  ${lin('gNight', [[0, '#dfeaff'], [1, '#9db4e6']])}
  ${lin('gBeam', [[0, '#cfe0ff', .55], [1, '#cfe0ff', 0]])}
  ${rad('gJelly', [[0, '#ffb1c4', .95], [.6, '#ee4f7b', .9], [1, '#b81f55', .95]], 'cx=".4" cy=".25" r=".9"')}
  ${rad('gVig', [[.55, '#050820', 0], [1, '#050820', .75]], 'gradientUnits="userSpaceOnUse" cx="500" cy="400" r="1000"')}
  <pattern id="pWall" width="90" height="120" patternUnits="userSpaceOnUse">
    <g fill="#ffd9b0" opacity=".075"><path d="M45,8 C56,24 58,32 45,46 C32,32 34,24 45,8Z M45,50 C52,58 66,58 70,48 C68,66 54,66 45,60 C36,66 22,66 20,48 C24,58 38,58 45,50Z M45,64 L49,78 L45,88 L41,78Z"/>
    <path d="M0,68 C11,84 13,92 0,106 C-13,92 -11,84 0,68Z M90,68 C101,84 103,92 90,106 C77,92 79,84 90,68Z"/></g></pattern>
  <pattern id="pWallB" width="80" height="80" patternUnits="userSpaceOnUse"><g fill="#dfe9ff" opacity=".1"><path d="M20,12 l3,7 7,1 -5,5 1,7 -6,-4 -6,4 1,-7 -5,-5 7,-1Z"/><circle cx="60" cy="56" r="4"/></g></pattern>
  <pattern id="pPlank" width="240" height="66" patternUnits="userSpaceOnUse"><g stroke="#1d0d14" stroke-opacity=".42" stroke-width="2.5" fill="none"><path d="M0,1H240M0,34H240M70,1V34M190,34V66"/></g><g stroke="#ffcf9a" stroke-opacity=".07" stroke-width="2" fill="none"><path d="M0,4H240M0,37H240M20,18q30,-7 44,0M110,52q40,8 60,0"/></g></pattern>
  <pattern id="pBrick" width="56" height="32" patternUnits="userSpaceOnUse"><rect width="56" height="32" fill="#54282c"/><g fill="#8b4642"><rect x="2" y="2" width="24" height="12" rx="2"/><rect x="30" y="2" width="24" height="12" rx="2" fill="#7d3c3a"/><rect x="-12" y="18" width="24" height="12" rx="2"/><rect x="16" y="18" width="24" height="12" rx="2" fill="#96504a"/><rect x="44" y="18" width="24" height="12" rx="2"/></g></pattern>
  <pattern id="pSoot" width="56" height="32" patternUnits="userSpaceOnUse"><rect width="56" height="32" fill="#160d12"/><g fill="#2f1e22"><rect x="2" y="2" width="24" height="12" rx="2"/><rect x="30" y="2" width="24" height="12" rx="2" fill="#291a1f"/><rect x="-12" y="18" width="24" height="12" rx="2"/><rect x="16" y="18" width="24" height="12" rx="2" fill="#35232a"/><rect x="44" y="18" width="24" height="12" rx="2"/></g></pattern>
  <pattern id="pQuiltA" width="88" height="88" patternUnits="userSpaceOnUse"><rect width="88" height="88" fill="#d9596a"/><rect width="44" height="44" fill="#f3d9a4"/><rect x="44" y="44" width="44" height="44" fill="#5c8fb8"/><path d="M22,10 l4,8 9,1 -7,6 2,9 -8,-4 -8,4 2,-9 -7,-6 9,-1Z" fill="#d9596a"/><circle cx="66" cy="66" r="11" fill="#f3d9a4"/><path d="M66,14 C60,4 46,12 66,32 C86,12 72,4 66,14Z" fill="#f7e5c0"/><path d="M22,56 q12,10 0,22 q-12,-12 0,-22Z" fill="#f7e5c0"/><path d="M0,0H88V88H0Z M44,0V88M0,44H88" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="5 4"/></pattern>
  <pattern id="pQuiltB" width="88" height="88" patternUnits="userSpaceOnUse"><rect width="88" height="88" fill="#6f7fc9"/><rect width="44" height="44" fill="#f6c0c6"/><rect x="44" y="44" width="44" height="44" fill="#8cc4a8"/><path d="M22,14 C16,4 2,12 22,32 C42,12 28,4 22,14Z" fill="#c94f72"/><path d="M66,54 l4,8 9,1 -7,6 2,9 -8,-4 -8,4 2,-9 -7,-6 9,-1Z" fill="#fff2cf"/><circle cx="66" cy="22" r="11" fill="#f9e2a8"/><circle cx="22" cy="66" r="11" fill="#f9e2a8"/><path d="M0,0H88V88H0Z M44,0V88M0,44H88" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="5 4"/></pattern>
  <pattern id="pQuiltC" width="72" height="72" patternUnits="userSpaceOnUse"><rect width="72" height="72" fill="#2f6e74"/><path d="M36,6 L66,36 36,66 6,36Z" fill="#3f8a88"/><circle cx="36" cy="36" r="9" fill="#e9c674"/><path d="M0,0 L10,0 0,10Z M72,0 L62,0 72,10Z M0,72 L10,72 0,62Z M72,72 L62,72 72,62Z" fill="#c9505a"/></pattern>
  <clipPath id="cMoon"><circle r="100"/></clipPath>
  </defs></svg>`;

  /* ---------- sky ---------- */
  A.sky = (fill = 'gSky', y0 = -900, y1 = 720) => `<rect x="-1000" y="${y0}" width="3000" height="${y1 - y0}" fill="url(#${fill})"/><rect x="-1000" y="${y1 - 1}" width="3000" height="1200" fill="#5f74b8"/>`;
  const star4 = A.star4 = r => `M0,${-r} Q${r * .14},${-r * .14} ${r},0 Q${r * .14},${r * .14} 0,${r} Q${-r * .14},${r * .14} ${-r},0 Q${-r * .14},${-r * .14} 0,${-r}Z`;
  A.star5 = (r, k = .45) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * k : r; d += `${i ? 'L' : 'M'}${f(Math.cos(a) * q)},${f(Math.sin(a) * q)}`; } return d + 'Z'; };
  A.stars = (seed, n, x0 = -800, x1 = 1800, y0 = -600, y1 = 420) => {
    const q = rnd(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + q() * (x1 - x0), y = y0 + q() * (y1 - y0), r = .9 + q() * q() * 2.4, tw = q() < .22;
      if (q() < .08) s += at(x, y, `<path d="${star4(5 + q() * 7)}" fill="#fff6d8" class="tw" style="animation-delay:-${f(q() * 6)}s"/>`);
      else s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff8e0" opacity="${f(.4 + q() * .6)}"${tw ? ` class="tw" style="animation-delay:-${f(q() * 6)}s;animation-duration:${f(2 + q() * 4)}s"` : ''}/>`;
    }
    return s;
  };
  /* The dark patches are the real maria of the near side, roughly placed, and the
     Jade Rabbit that Chinese stories see in them fades in when the moon is tapped. */
  /* everything before this mark goes in its own layer, so twinkling stars don't redraw the scenery */
  A.split = '<!--split-->';
  A.moon = (x, y, r, tap = 'moon') => at(x, y, `
    <circle r="275" fill="url(#gHalo)"/>
    <g data-tap="${tap}"><g class="moonb"><circle r="100" fill="url(#gMoon)"/>
      <g clip-path="url(#cMoon)"><g fill="#d9bd86" opacity=".42" class="maria">
        <ellipse cx="-26" cy="-48" rx="31" ry="27"/><ellipse cx="25" cy="-43" rx="19" ry="18"/><ellipse cx="46" cy="-13" rx="23" ry="20"/>
        <ellipse cx="78" cy="-28" rx="8" ry="11"/><ellipse cx="70" cy="13" rx="11" ry="19"/><ellipse cx="52" cy="26" rx="9" ry="9"/>
        <path d="M-66,-62 C-92,-42 -94,14 -74,34 C-58,40 -44,20 -40,-6 C-36,-26 -48,-60 -66,-62Z"/><ellipse cx="-59" cy="41" rx="11" ry="10"/>
        <path d="M-40,20 C-28,14 -6,22 -8,36 C-12,50 -34,50 -42,40Z"/><ellipse cx="0" cy="-83" rx="46" ry="5"/></g>
        <g fill="#fffdf0" opacity=".8"><circle cx="-14" cy="68" r="5"/><path d="M-14,68 L-30,96 M-14,68 L8,98 M-14,68 L-44,54 M-14,68 L22,46 M-14,68 L-8,40" stroke="#fffdf0" stroke-width="2" opacity=".5"/><circle cx="-36" cy="-12" r="4"/><circle cx="-62" cy="-28" r="3"/></g>
        <g class="jade" fill="#a9824e">
          <g transform="translate(-6,12)"><path d="M-14,-24 C-30,-60 -22,-78 -12,-76 C-4,-72 -4,-46 -4,-30Z M2,-28 C-2,-62 8,-78 18,-72 C24,-64 14,-42 10,-26Z"/><circle cx="0" cy="-16" r="19"/><path d="M-20,2 C-34,20 -34,52 -14,56 L18,56 C30,46 26,16 14,2Z"/><circle cx="-30" cy="46" r="9"/><path d="M12,8 L40,0 L42,8 L16,18Z"/><circle cx="7" cy="-19" r="2.6" fill="#fff4cf"/></g>
          <g transform="translate(40,16)"><g class="pestle"><rect x="-3" y="-40" width="6" height="52" rx="3"/><ellipse cx="0" cy="14" rx="6" ry="8"/></g><path d="M-16,24 L16,24 C16,40 10,44 8,50 L12,56 L-12,56 L-8,50 C-10,44 -16,40 -16,24Z"/></g></g>
      </g></g></g>`, r / 100);

  A.cloud = (x, y, w, h, seed = 1, fill = '#fff', op = .16, cls = 'drift') => at(x, y, `<g class="${cls}" style="animation-delay:-${seed * 7 % 40}s"><path d="${blob(0, 0, w / 2, h / 2, 11, seed, .58, .12)}" fill="${fill}" opacity="${op}"/></g>`);

  /* ---------- outdoors ---------- */
  A.pine = (x, y, h, o = {}) => {
    const { flat, snow = true, lights = false, seed = 1, tap = '' } = o, w = h * .36, fill = flat || 'url(#gPine)';
    let s = flat ? '' : `<rect x="${f(-h * .035)}" y="${f(-h * .1)}" width="${f(h * .07)}" height="${f(h * .12)}" fill="#3c241f"/>`;
    const T = [[1, .86, 1], [.78, .64, .84], [.55, .4, .64], [.3, 0, .42]]; // bottom, apex start, width
    T.forEach(([b, , k], i) => {
      const yb = -h * .08 - h * .92 * (1 - b), yt = yb - h * (.38 - i * .02), ww = w * k;
      s += `<path d="M0,${f(yt)} C${f(ww * .16)},${f(yb - h * .2)} ${f(ww * .5)},${f(yb - h * .06)} ${f(ww)},${f(yb)} Q${f(ww * .8)},${f(yb + h * .035)} ${f(ww * .6)},${f(yb + h * .012)} Q${f(ww * .32)},${f(yb + h * .055)} 0,${f(yb + h * .028)} Q${f(-ww * .32)},${f(yb + h * .055)} ${f(-ww * .6)},${f(yb + h * .012)} Q${f(-ww * .8)},${f(yb + h * .035)} ${f(-ww)},${f(yb)} C${f(-ww * .5)},${f(yb - h * .06)} ${f(-ww * .16)},${f(yb - h * .2)} 0,${f(yt)}Z" fill="${fill}"/>`;
      if (snow) s += `<path d="M0,${f(yt)} C${f(ww * .14)},${f(yb - h * .2)} ${f(ww * .42)},${f(yb - h * .1)} ${f(ww * .72)},${f(yb - h * .052)} Q${f(ww * .56)},${f(yb - h * .025)} ${f(ww * .42)},${f(yb - h * .06)} Q${f(ww * .24)},${f(yb - h * .005)} ${f(ww * .06)},${f(yb - h * .07)} Q${f(-ww * .12)},${f(yb - h * .015)} ${f(-ww * .32)},${f(yb - h * .066)} Q${f(-ww * .5)},${f(yb - h * .02)} ${f(-ww * .72)},${f(yb - h * .052)} C${f(-ww * .42)},${f(yb - h * .1)} ${f(-ww * .14)},${f(yb - h * .2)} 0,${f(yt)}Z" fill="${flat ? '#fff' : 'url(#gSnow)'}" opacity="${flat ? .22 : .96}" class="psnow"/>`;
    });
    if (lights) {
      const cols = ['#ff5d5d', '#ffd84d', '#5fd38a', '#6fb7ff', '#ff8ad0'], q = rnd(seed + 5); let l = '';
      for (let r = 0; r < 4; r++) { const yy = -h * (.16 + r * .19), ww = w * (.74 - r * .16), n = 6 - r; for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1; l += `<circle cx="${f(t * ww)}" cy="${f(yy + (1 - t * t) * h * .035)}" r="${f(h * .018)}" fill="${cols[Math.floor(q() * 5)]}" class="bl" style="animation-delay:-${f(q() * 3)}s"/>`; } }
      s += g('plights', l) + at(0, -h * 1.0, `<path d="${A.star5(h * .065)}" fill="#ffe27a" class="plights"/>`);
    }
    return at(x, y, `<g ${tap ? `data-tap="${tap}"` : ''} class="pine">${s}</g>`);
  };
  A.hill = (d, fill) => `<path d="${d} L2000,1600 L-1000,1600Z" fill="${fill}"/>`;
  A.sparkSnow = (seed, n, x0, x1, y0, y1) => { const q = rnd(seed); let s = ''; for (let i = 0; i < n; i++) s += at(x0 + q() * (x1 - x0), y0 + q() * (y1 - y0), `<path d="${star4(3 + q() * 4)}" fill="#fff" class="tw" style="animation-delay:-${f(q() * 6)}s"/>`); return s; };

  A.hwin = (x, y, w, h, o = {}) => {
    const { lit = true, who = '', arch = false } = o;
    const shape = arch ? `M${-w / 2},0 V${-h + w / 2} A${w / 2},${w / 2} 0 0 1 ${w / 2},${-h + w / 2} V0Z` : `M${-w / 2},0 V${-h} H${w / 2} V0Z`;
    return at(x, y, `<g data-tap="win" class="hwin ${lit ? 'lit' : ''}"><path d="${shape}" fill="#1c2450"/><g class="glow"><circle cy="${-h / 2}" r="${f(w * 1.5)}" fill="url(#gWarmSoft)"/><path d="${shape}" fill="url(#gWin)"/>${who}</g><path d="M0,0 V${-h} M${-w / 2},${-h * .5} H${w / 2}" stroke="#eef2ff" stroke-width="3" fill="none"/><path d="${shape}" fill="none" stroke="#eef2ff" stroke-width="5"/>${fluffy(`M${-w / 2 - 3},1 H${w / 2 + 3}`, 10)}</g>`);
  };
  A.smoke = (x, y, n = 4, s = 1) => { let r = ''; for (let i = 0; i < n; i++) r += `<g class="puff" style="animation-delay:-${f(i * 6 / n)}s"><path d="${blob(0, 0, 17, 13, 7, i + 3)}" fill="#dfe7ff" opacity=".5"/></g>`; return at(x, y, r, s); };
  A.wreath = (r, o = {}) => {
    const q = rnd(o.seed || 4), n = Math.round(r * .62); let s = `<circle r="${r}" fill="none" stroke="#1d5c45" stroke-width="${f(r * .42)}"/>`;
    for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, rr = r * (.86 + q() * .28); s += `<ellipse cx="${f(Math.cos(a) * rr)}" cy="${f(Math.sin(a) * rr)}" rx="${f(r * .24)}" ry="${f(r * .1)}" transform="rotate(${f(a * 57.3 + 60 + q() * 60)} ${f(Math.cos(a) * rr)} ${f(Math.sin(a) * rr)})" fill="${i % 3 ? '#2f8a63' : '#4aab78'}"/>`; }
    for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2 + .3; s += `<circle cx="${f(Math.cos(a) * r)}" cy="${f(Math.sin(a) * r)}" r="${f(r * .085)}" fill="#e23b45"/><circle cx="${f(Math.cos(a) * r - r * .02)}" cy="${f(Math.sin(a) * r - r * .03)}" r="${f(r * .025)}" fill="#ffd0c8"/>`; }
    if (o.bow !== false) s += at(0, r * .95, A.bow(), r / 42);
    return s;
  };
  A.bow = (c = '#d5323e', d = '#9c1b2d') => `<path d="M-4,4 L-18,34 L-8,30 L-3,38 L4,6Z M4,4 L18,34 L8,30 L3,38 L-4,6Z" fill="${d}"/><path d="M0,0 C-12,-20 -34,-20 -34,-2 C-34,14 -12,14 0,0Z M0,0 C12,-20 34,-20 34,-2 C34,14 12,14 0,0Z" fill="${c}"/><path d="M-4,-1 C-14,-10 -26,-10 -27,-3 M4,-1 C14,-10 26,-10 27,-3" stroke="${d}" stroke-width="3" fill="none" stroke-linecap="round"/><circle r="7.5" fill="${c}"/><circle r="7.5" fill="none" stroke="${d}" stroke-width="2"/>`;

  A.house = (x, y, s = 1, o = {}) => at(x, y, `
    <path d="M-262,4 Q0,-16 262,4 L262,16 L-262,16Z" fill="#8297d4" opacity=".7"/>
    <g data-tap="chimney"><rect x="68" y="-352" width="48" height="110" fill="url(#pBrick)"/><rect x="62" y="-360" width="60" height="16" rx="3" fill="#6d3636"/>${fluffy('M66,-364 H118', 20)}${hit(40, 92, -330)}</g>
    <path d="M-222,0 V-142 H-108 V0Z" fill="#3b498c"/><path d="M-250,-132 L-108,-222 V-132Z" fill="#26316b"/>
    <path d="M222,0 V-122 H128 V0Z" fill="#3b498c"/><path d="M252,-112 L128,-196 V-112Z" fill="#26316b"/>
    <path d="M-112,0 V-214 L10,-338 L132,-214 V0Z" fill="#4f60aa"/>
    <g stroke="#38468a" stroke-width="2.4" opacity=".75">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<path d="M-112,${-16 - i * 18} H132"/>`).join('')}<path d="M-222,-24H-112M-222,-46H-112M-222,-68H-112M-222,-90H-112M-222,-112H-112M132,-24H222M132,-46H222M132,-68H222M132,-90H222"/></g>
    <path d="M-112,-214 L10,-338 L132,-214" fill="none" stroke="#dfe7ff" stroke-width="9"/>
    ${fluffy('M-252,-132 L-112,-222', 30)}${fluffy('M254,-112 L132,-196', 28)}${fluffy('M-146,-196 L10,-352 L166,-196', 36)}
    ${o.attic || A.hwin(10, -232, 40, 48, { arch: true, lit: o.lit !== false })}
    ${A.hwin(-58, -130, 48, 60, { lit: o.lit !== false, who: o.who || '' })}${o.papaWin || A.hwin(78, -130, 48, 60, { lit: o.lit !== false })}
    ${A.hwin(-66, -30, 50, 62, { lit: o.lit !== false })}${A.hwin(86, -30, 50, 62, { lit: o.lit !== false })}
    ${A.hwin(-166, -34, 54, 60, { lit: o.lit !== false })}${A.hwin(178, -30, 46, 54, { lit: o.lit !== false })}
    <g data-tap="door"><path d="M-18,0 V-78 A28,28 0 0 1 38,-78 V0Z" fill="#e8edff"/><path d="M-13,0 V-76 A23,23 0 0 1 33,-76 V0Z" fill="url(#gRedS)"/><circle cx="26" cy="-38" r="3" fill="#ffd772"/>${at(10, -62, A.wreath(14))}</g>
    <path d="M-34,0 H54 V8 H-34Z M-42,8 H62 V17 H-42Z" fill="#aebfee"/>${fluffy('M-32,-1 H-20 M42,-1 H52', 9)}
    <g fill="none" stroke="#2c376f" stroke-width="2"><path d="M-112,-212 Q-60,-186 10,-206 Q80,-186 132,-212"/></g>
    <g class="eaves">${['#ff5d5d', '#ffd84d', '#5fd38a', '#6fb7ff', '#ff8ad0', '#ffd84d', '#ff5d5d', '#5fd38a', '#6fb7ff'].map((c, i) => { const t = i / 8, X = -108 + t * 236, Y = -212 + Math.abs(Math.sin(t * Math.PI * 2)) * 19; return `<circle cx="${f(X)}" cy="${f(Y + 3)}" r="4.6" fill="${c}"${s > .6 ? ` class="bl" style="animation-delay:-${i * .4}s"` : ''}/>`; }).join('')}</g>`, s);

  A.snowman = (x, y, s = 1) => at(x, y, `<g data-tap="snowman" class="snowman"><ellipse cy="2" rx="60" ry="10" fill="#6f86c8" opacity=".5"/>
    <path d="M44,-92 L88,-122 M76,-114 L82,-130 M76,-114 L94,-112" stroke="#5a3727" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="M-44,-92 L-86,-112 M-74,-106 L-84,-124 M-74,-106 L-92,-104" stroke="#5a3727" stroke-width="5" stroke-linecap="round" fill="none" class="smarm"/>
    <circle cy="-38" r="46" fill="url(#gSnow)"/><circle cy="-98" r="35" fill="url(#gSnow)"/>
    <g fill="#2a2342"><circle cy="-110" r="4"/><circle cy="-94" r="4"/><circle cy="-76" r="4"/></g>
    <g class="smhead"><circle cy="-148" r="27" fill="url(#gSnow)"/><circle cx="-9" cy="-153" r="3.6" fill="#2a2342"/><circle cx="10" cy="-153" r="3.6" fill="#2a2342"/><path d="M0,-147 L27,-141 L1,-139Z" fill="#ff8c3a"/><path d="M-11,-137 Q0,-127 12,-136" stroke="#2a2342" stroke-width="2.6" stroke-dasharray=".1 5" stroke-linecap="round" fill="none"/>
    <g class="smhat"><path d="M-22,-169 V-206 Q0,-212 22,-206 V-169Z" fill="#2c2550"/><path d="M-22,-182 Q0,-176 22,-182 V-170 Q0,-164 -22,-170Z" fill="#d5323e"/><ellipse cy="-169" rx="34" ry="6" fill="#2c2550"/></g></g>
    <path d="M-28,-126 Q0,-112 28,-126 L30,-116 Q0,-100 -30,-116Z" fill="#d5323e"/><path d="M14,-114 L30,-76 L16,-74 L6,-110Z" fill="#b32636"/></g>`, s);

  /* ---------- reindeer: faces right, hooves near y=78 when standing ---------- */
  const leg = (x, y, c, col, hoof) => `<g transform="translate(${x},${y})"><g class="lg ${c}"><path d="M-10,-10 C-12,14 -7,28 -5.5,40 L5.5,40 C8,28 13,12 12,-10Z" fill="${col}"/><g transform="translate(0,38)"><g class="${c}2"><path d="M-5.6,-3 L-4.4,31 H4.4 L5.6,-3Z" fill="${col}"/><path d="M-6,28 L-7.5,41 H7.5 L5.5,28Z" fill="${hoof}"/></g></g></g></g>`;
  A.deer = (o = {}) => {
    const { flat, fur = 'url(#gFurB)', dark = '#7a4b2c', cream = '#f0d9b5', ant = '#e0bd8a', antD = '#b88f5e', blanket = '#c92f3b', nose = '#3a2430', noseGlow = false, gait = 'gal', eye = 'open', back = '', headX = '', under = '', antX = '', tail = '', scarf = '' } = o;
    const F = c => flat || c, L = gait;
    return `<g class="deer ${gait}-body">${under}
      ${leg(50, 12, L + 'F b', F(dark), F('#2b1a20'))}${leg(-44, 10, L + 'H b', F(dark), F('#2b1a20'))}
      <path d="M95,-126 C96,-148 92,-164 104,-184 M97,-150 C108,-154 116,-164 120,-176" stroke="${F(antD)}" stroke-width="7" stroke-linecap="round" fill="none"/>
      ${tail || `<path d="M-62,-28 C-78,-42 -90,-32 -84,-18 C-80,-8 -68,-10 -62,-14Z" fill="${F(cream)}"/>`}
      <path d="M-67,-12 C-71,-36 -48,-45 -22,-40 C4,-36 24,-38 42,-50 C60,-46 72,-24 66,2 C59,25 34,28 10,24 C-16,28 -40,29 -54,20 C-64,13 -66,2 -67,-12Z" fill="${F(fur)}"/>
      ${flat ? '' : `<path d="M-52,18 C-36,28 -10,26 10,22 C32,26 52,22 62,6 C54,14 30,16 8,12 C-18,16 -38,16 -52,18Z" fill="${cream}" opacity=".85"/>`}
      <path d="M32,-44 C48,-58 58,-80 63,-102 L98,-84 C92,-56 86,-24 64,8 C46,-2 32,-22 32,-44Z" fill="${F(fur)}"/>
      ${flat ? '' : `<path d="M70,-76 C82,-66 90,-72 96,-82 C94,-50 88,-18 66,10 Q64,0 58,2 Q60,-10 52,-12 Q60,-24 56,-30 Q66,-40 62,-50 Q72,-60 70,-76Z" fill="${cream}"/>`}
      ${flat ? '' : `<path d="M-30,-42 C-12,-39 8,-37 22,-42 L28,-2 C10,4 -14,4 -32,-1Z" fill="${blanket}"/><path d="M-32,-7 C-14,-2 10,-2 27,-8 L28,-2 C10,4 -14,4 -32,-1Z" fill="url(#gGold)"/>`}${back}
      ${leg(42, 14, L + 'F', F('#9c6840'), F('#33202a'))}${leg(-50, 12, L + 'H', F('#9c6840'), F('#33202a'))}
      <g transform="translate(74,-92)"><g class="dhead"><g transform="translate(-74,92)">
        <path d="M68,-120 C52,-134 38,-130 30,-120 C42,-108 58,-106 70,-110Z" fill="${F(dark)}"/>${flat ? '' : `<path d="M62,-117 C52,-124 44,-123 38,-119 C46,-112 56,-111 64,-113Z" fill="#e8b7a0"/>`}
        <path d="M62,-104 C58,-126 80,-138 100,-131 C114,-127 126,-114 139,-108 C150,-102 150,-85 137,-81 C122,-77 108,-77 94,-79 C76,-79 64,-88 62,-104Z" fill="${F(fur)}"/>
        ${flat ? '' : `<path d="M116,-119 C126,-113 134,-110 140,-107 C150,-101 149,-86 137,-81 C124,-78 112,-79 107,-86 C104,-98 106,-112 116,-119Z" fill="${cream}"/>
        ${eye === 'open' ? `<ellipse cx="101" cy="-109" rx="5.4" ry="6.6" fill="#2a1822"/><circle cx="103" cy="-112" r="2.1" fill="#fff"/>` : eye === 'lash' ? `<ellipse cx="101" cy="-109" rx="5.4" ry="6.6" fill="#2a1822"/><circle cx="103" cy="-112" r="2.1" fill="#fff"/><path d="M96,-114 L89,-119 M98,-116 L93,-123 M101,-117 L99,-125" stroke="#2a1822" stroke-width="2.2" stroke-linecap="round"/>` : `<path d="M95,-108 Q101,-102 107,-108" stroke="#2a1822" stroke-width="3" fill="none" stroke-linecap="round"/>`}
        <circle cx="112" cy="-94" r="9" fill="url(#gCheek)"/><path d="M130,-86 Q121,-80 113,-86" stroke="#7a4b2c" stroke-width="2.6" fill="none" stroke-linecap="round"/>`}
        <g data-nose="1">${noseGlow ? '<circle cx="144" cy="-100" r="26" fill="#ff4040" opacity=".35" class="tw"/>' : ''}<ellipse cx="143" cy="-101" rx="8" ry="7" fill="${F(nose)}" class="dnose"/>${flat ? '' : '<ellipse cx="141" cy="-103.500" rx="2.500" ry="1.800" fill="#fff" opacity=".7"/>'}</g>
        <path d="M83,-130 C75,-150 65,-164 73,-190 M74,-157 C88,-160 96,-172 99,-188 M71,-172 C60,-176 52,-186 51,-199" stroke="${F(ant)}" stroke-width="8" stroke-linecap="round" fill="none"/>${antX}${headX}
      </g></g></g>
      ${flat ? '' : `<path d="M40,-48 C56,-32 74,-34 90,-52" stroke="${scarf || '#c92f3b'}" stroke-width="${scarf ? 16 : 10}" fill="none" stroke-linecap="round"/>${scarf ? `<path d="M44,-44 C24,-52 6,-44 -14,-56 L-12,-40 C6,-30 26,-36 46,-30Z" fill="${scarf}" class="flap"/>` : `<g fill="url(#gGold)" stroke="#8a5a14" stroke-width="1"><circle cx="50" cy="-37" r="5.500"/><circle cx="65" cy="-32" r="6"/><circle cx="80" cy="-39" r="5.500"/></g>`}`}
    </g>`;
  };

  /* ---------- St. Nick ---------- */
  A.santaHead = (o = {}) => {
    const { turn = 0, pipe = false, look = 0, mouth = 'smile', hatFlip = false } = o;
    return `<g class="shead">
      ${at(0, 0, `<path d="M-84,-52 C-92,-150 -26,-200 44,-178 C108,-156 136,-104 130,-44 C128,-30 108,-28 102,-42 C98,-74 88,-94 72,-102 C76,-84 82,-66 84,-52Z" fill="url(#gRed)"/><path d="M44,-178 C76,-148 82,-124 72,-102 C64,-122 50,-134 30,-140 C52,-146 54,-160 44,-178Z" fill="#8a1427" opacity=".5"/><g class="spom"><path d="${blob(117, -30, 21, 21, 9, 4, .56)}" fill="#fff" stroke="#c3cfee" stroke-width="2"/></g>`, hatFlip ? [-1, 1] : 1)}
      <path d="${scallop([[-94, -20], [-112, 22], [-106, 66], [-84, 108], [-48, 142], [0, 162], [48, 142], [84, 108], [106, 66], [112, 22], [94, -20], [0, -36]].reverse(), .56)}" fill="#c3cfee"/>
      <path d="${scallop([[-90, -24], [-107, 18], [-101, 60], [-80, 101], [-46, 134], [0, 153], [46, 134], [80, 101], [101, 60], [107, 18], [90, -24], [0, -36]].reverse(), .56)}" fill="url(#gBeard)"/>
      <path d="M-86,-14 C-106,-30 -108,-44 -100,-52 C-88,-46 -80,-32 -76,-20Z" fill="#f0b58c"/><path d="M86,-14 C106,-30 108,-44 100,-52 C88,-46 80,-32 76,-20Z" fill="#f0b58c"/>
      <path d="M-77,-46 C-84,14 -58,52 0,56 C58,52 84,14 77,-46 C60,-70 -60,-70 -77,-46Z" fill="url(#gSkin)"/>
      <g transform="translate(${turn},0)">
        <circle cx="-46" cy="14" r="23" fill="url(#gCheek)"/><circle cx="46" cy="14" r="23" fill="url(#gCheek)"/>
        <g class="eo"><ellipse cx="-28" cy="-16" rx="7.400" ry="9.400" fill="#2b1c30"/><ellipse cx="28" cy="-16" rx="7.400" ry="9.400" fill="#2b1c30" class="reye"/><circle cx="${-25 + look}" cy="-20" r="3" fill="#fff"/><circle cx="${31 + look}" cy="-20" r="3" fill="#fff" class="reye"/></g>
        <path class="rwink" d="M17,-14 Q28,-26 40,-14" stroke="#2b1c30" stroke-width="5" fill="none" stroke-linecap="round"/>
        <g fill="none" stroke="#d98f68" stroke-width="2.600" stroke-linecap="round" opacity=".8"><path d="M-50,-10 L-58,-14 M-50,-4 L-59,-4 M50,-10 L58,-14 M50,-4 L59,-4"/></g>
        <g fill="#fff" stroke="#c3cfee" stroke-width="1.500"><path class="brow" d="M-46,-34 C-40,-46 -20,-46 -12,-36 C-20,-32 -34,-30 -46,-34Z"/><path class="brow" d="M46,-34 C40,-46 20,-46 12,-36 C20,-32 34,-30 46,-34Z"/></g>
        <path d="${mouth === 'o' ? 'M-9,52 a9,10 0 1 0 18,0 a9,10 0 1 0 -18,0' : mouth === 'laugh' ? 'M-26,44 Q0,46 26,44 Q22,80 0,82 Q-22,80 -26,44Z' : 'M-25,50 Q0,62 25,50 Q18,77 0,78 Q-18,77 -25,50Z'}" fill="#8b2434"/>${mouth === 'smile' ? '<path d="M-12,73 Q0,64 12,73 Q6,77.500 0,77.500 Q-6,77.500 -12,73Z" fill="#f08a8a"/>' : ''}${mouth === 'laugh' ? '<path d="M-14,72 Q0,62 14,72 Q8,81 0,81 Q-8,81 -14,72Z" fill="#f08a8a"/>' : ''}
        <path d="M0,24 C-16,14 -40,20 -56,36 C-68,48 -82,46 -88,38 C-86,62 -58,76 -32,64 C-14,58 -4,48 0,38 C4,48 14,58 32,64 C58,76 86,62 88,38 C82,46 68,48 56,36 C40,20 16,14 0,24Z" fill="#fff" stroke="#c3cfee" stroke-width="2.500" class="stache"/>
        <g class="snose"><ellipse cy="10" rx="17" ry="15" fill="url(#gNose)"/><ellipse cx="-5" cy="4" rx="5" ry="3.500" fill="#fff" opacity=".6"/></g>
        ${pipe ? `<g class="pipe"><path d="M16,58 C36,64 52,66 64,60" stroke="#5a3222" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M54,34 L86,34 C88,58 82,74 68,74 C56,72 52,56 54,34Z" fill="url(#gWood)"/><ellipse cx="70" cy="34" rx="16" ry="5" fill="#2b1512"/><ellipse cx="70" cy="34" rx="11" ry="3" fill="#ff8a3a" class="tw"/></g>` : ''}
      </g>
      ${fluffy('M-88,-40 C-56,-68 56,-68 88,-40', 38, '#fff', '#b9c8ec', .4)}
    </g>`;
  };
  A.mitten = (c = '#2f7a5c') => `<path d="M-18,-10 C-22,12 -14,28 2,28 C18,28 24,12 20,-8 C14,-18 -12,-20 -18,-10Z" fill="${c}"/><path d="M14,-4 C26,-14 34,-6 30,4 C26,14 18,14 14,10Z" fill="${c}"/>`;
  /* standing St. Nick, boots at y=0, about 430 tall */
  A.santa = (o = {}) => {
    const { armL = 'M-92,-226 Q-150,-190 -132,-128', armR = 'M92,-226 Q150,-196 138,-134', handL = [-132, -116], handR = [140, -120], pack = '', head = {}, over = '', gone = '' } = o;
    return `<g class="santa">
      <ellipse cy="2" rx="130" ry="16" fill="#0d0714" opacity=".35"/>${pack}
      <g class="slegs"><path d="M-66,-72 H-8 V-34 H-66Z M8,-72 H66 V-34 H8Z" fill="#a11f31"/><path d="M-70,-44 H-6 V-14 C-6,-4 -14,0 -24,0 H-84 C-96,0 -96,-16 -84,-20 C-74,-24 -70,-30 -70,-44Z M70,-44 H6 V-14 C6,-4 14,0 24,0 H84 C96,0 96,-16 84,-20 C74,-24 70,-30 70,-44Z" fill="#2a1a24"/><path d="M-80,-14 C-70,-18 -60,-18 -50,-15 M80,-14 C70,-18 60,-18 50,-15" stroke="#6b4a5c" stroke-width="3" fill="none" stroke-linecap="round"/>${fluffy('M-62,-46 H-14 M14,-46 H62', 24)}</g>
      <g class="sbody"><path d="M-74,-262 C-130,-218 -142,-130 -122,-66 C-60,-40 60,-40 122,-66 C142,-130 130,-218 74,-262 C40,-280 -40,-280 -74,-262Z" fill="url(#gRed)"/>
        <path d="M74,-262 C130,-218 142,-130 122,-66 C104,-58 84,-54 66,-51 C104,-110 104,-200 74,-262Z" fill="#7d1226" opacity=".4"/>
        ${fluffy('M0,-250 V-62', 26)}${fluffy('M-114,-66 Q0,-34 114,-66', 34)}
        <path d="M-134,-150 C-60,-120 60,-120 134,-150 L134,-120 C60,-90 -60,-90 -133,-120Z" fill="#2a1a24"/><rect x="-24" y="-136" width="48" height="40" rx="7" fill="none" stroke="url(#gGold)" stroke-width="9"/></g>
      <g class="sarmL"><path d="${armL}" stroke="#a11f31" stroke-width="54" fill="none" stroke-linecap="round"/><path d="${armL}" stroke="#c92f3b" stroke-width="46" fill="none" stroke-linecap="round"/>${at(handL[0], handL[1], A.mitten(), 1, 0)}${at(handL[0], handL[1] - 12, fluffy('M-20,0 H20', 24))}</g>
      <g class="sarmR"><path d="${armR}" stroke="#a11f31" stroke-width="54" fill="none" stroke-linecap="round"/><path d="${armR}" stroke="#c92f3b" stroke-width="46" fill="none" stroke-linecap="round"/>${at(handR[0], handR[1], A.mitten(), [-1, 1], 0)}${at(handR[0], handR[1] - 12, fluffy('M-20,0 H20', 24))}</g>
      ${at(0, -322, `<g data-part="head">${A.santaHead(head)}</g>`, .82)}${over}
    </g>`;
  };
  A.sack = (fill = 1, toys = true) => `${toys ? at(-26, -168, A.toy.teddy(), 1.1, -12) + at(30, -170, A.toy.candy(), 1.2, 14) + at(2, -176, A.toy.trumpet(), 1.1, -30) + at(52, -150, A.toy.gift('#3f7fc4', '#ffe08a'), .9, 16) : ''}<path d="M-60,-150 C-120,-110 -126,-30 -92,-6 C-50,8 54,8 90,-8 C122,-36 112,-112 60,-150 C20,-164 -24,-164 -60,-150Z" fill="url(#gSack)"/><path d="M-60,-150 C-24,-138 24,-138 60,-150 C52,-164 -50,-166 -60,-150Z" fill="#e0b784"/><path d="M-70,-100 C-84,-70 -82,-40 -66,-22 M64,-112 C82,-84 84,-50 72,-26" stroke="#5f3a22" stroke-width="4" fill="none" stroke-linecap="round" opacity=".5"/><g transform="translate(6,-64)"><path d="${A.star5(26)}" fill="#e9c27e" opacity=".9"/></g>`;

  /* sleigh faces right; runner bottom near y=36 */
  A.sleigh = (o = {}) => {
    const { santa = true, head = {}, sackToys = true, arm = true } = o;
    return `<g class="sleigh">
      <g data-tap="sack">${at(-78, -48, `<g class="sackin">${A.sack(1, sackToys)}</g>`, .78, -8)}</g>
      ${santa ? `<g data-tap="santa"><g class="srider"><path d="M-46,-40 C-60,-110 -36,-150 14,-152 C62,-150 84,-108 72,-40Z" fill="url(#gRed)"/>${fluffy('M16,-140 V-60', 18)}<path d="M-50,-84 C-10,-68 40,-68 76,-84 L75,-68 C40,-52 -10,-52 -50,-68Z" fill="#2a1a24"/>
        ${at(16, -186, `<g data-part="head">${A.santaHead(head)}</g>`, .55)}
        ${arm ? `<g class="sarmR"><path d="M46,-128 Q84,-118 104,-134" stroke="#a11f31" stroke-width="36" fill="none" stroke-linecap="round"/><path d="M46,-128 Q84,-118 104,-134" stroke="#d13a42" stroke-width="30" fill="none" stroke-linecap="round"/>${at(112, -136, A.mitten(), .72, -70)}${at(103, -134, fluffy('M0,-10 V10', 18))}</g>` : ''}</g></g>` : ''}
      <path d="M-120,34 H112 C158,34 172,4 154,-18 C146,-28 132,-22 138,-8" stroke="#8a5a14" stroke-width="13" fill="none" stroke-linecap="round" transform="translate(0,3)"/><path d="M-120,34 H112 C158,34 172,4 154,-18 C146,-28 132,-22 138,-8" stroke="url(#gGold)" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-88,2 L-94,32 M-20,4 L-22,32 M58,2 L64,32" stroke="#c98f2c" stroke-width="8" stroke-linecap="round"/>
      <g data-tap="sleighbody"><path d="M-138,-22 C-160,-74 -164,-122 -140,-146 C-120,-160 -100,-146 -98,-120 C-94,-80 -62,-70 -20,-70 H40 C74,-70 90,-88 98,-112 C106,-138 128,-148 144,-134 C160,-116 148,-98 134,-102 C130,-62 118,-20 88,0 H-100 C-118,-2 -130,-10 -138,-22Z" fill="url(#gRed)"/>
      <path d="M-138,-22 C-160,-74 -164,-122 -140,-146 C-120,-160 -100,-146 -98,-120 C-94,-80 -62,-70 -20,-70 H40 C74,-70 90,-88 98,-112 C106,-138 128,-148 144,-134" stroke="url(#gGold)" stroke-width="8" fill="none" stroke-linecap="round"/>
      <path d="M-112,-26 C-74,-14 -60,-44 -30,-36 C-10,-30 -16,-12 -28,-18 M88,-26 C56,-14 38,-46 8,-36 C-10,-28 -4,-10 8,-18" stroke="#ffd777" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-10" cy="-50" r="6" fill="#ffd777"/><circle cx="-122" cy="-70" r="5" fill="#ffd777"/></g></g>`;
  };
  /* the whole flying team. flat = one-colour silhouette */
  A.team = (o = {}) => {
    const { flat, n = 4, dx = 178, rise = 0, gait = 'gal' } = o; let far = '', near = '';
    for (let i = 0; i < n; i++) {
      const X = 330 + i * dx, Y = -56 - i * rise;
      far += at(X + 34, Y - 30, `<g class="dbob" style="animation-delay:-${f(i * .23 + .1)}s">${A.deer({ flat, blanket: '#2f7a5c', gait })}</g>`, .72);
      near += at(X, Y, `<g class="dbob" style="animation-delay:-${f(i * .23)}s">${A.deer({ flat, gait, nose: o.glow && i === n - 1 ? '#ff3b3b' : undefined, noseGlow: o.glow && i === n - 1 })}</g>`, .76);
    }
    const len = 330 + (n - 1) * dx;
    return `<g class="team">${far}<path d="M118,-142 Q230,-70 ${len + 40},${f(-86 - (n - 1) * rise)} M130,-40 L${len - 40},${f(-50 - (n - 1) * rise)}" stroke="${flat || '#6b3a22'}" stroke-width="5" fill="none"/>${near}${flat ? `<g class="flatsleigh">${A.sleighFlat(flat)}</g>` : A.sleigh(o.sleigh)}</g>`;
  };
  A.sleighFlat = c => `<g fill="${c}"><path d="M-138,-22 C-160,-74 -164,-122 -140,-146 C-120,-160 -100,-146 -98,-120 C-94,-80 -62,-70 -20,-70 H40 C74,-70 90,-88 98,-112 C106,-138 128,-148 144,-134 C160,-116 148,-98 134,-102 C130,-62 118,-20 88,0 H-100Z"/><path d="M-120,34 H112 C158,34 172,4 154,-18" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-88,2 L-94,32 M-20,4 L-22,32 M58,2 L64,32" stroke="${c}" stroke-width="8"/><circle cx="-84" cy="-120" r="54"/><path d="M-40,-60 C-50,-130 70,-140 70,-60Z"/><circle cx="16" cy="-170" r="38"/><path d="M-18,-186 C-10,-240 40,-236 66,-196 L48,-180Z"/><circle cx="68" cy="-190" r="11"/><path d="M40,-124 L112,-136" stroke="${c}" stroke-width="22" stroke-linecap="round"/></g>`;

  /* ---------- the family ---------- */
  A.papaHead = (o = {}) => {
    const { face = 'wow', turn = 0, back = false } = o;
    const cap = `<g class="pcap"><path d="M-46,-16 C-50,-66 -18,-92 18,-84 C58,-76 92,-48 104,-4 C96,2 88,2 84,-4 C74,-30 60,-42 44,-46 C48,-36 48,-26 46,-14Z" fill="#7fa6dc"/><path d="M-40,-42 C-14,-54 20,-54 44,-46 M-22,-74 C4,-78 34,-70 60,-52 L74,-38 M10,-85 C40,-80 72,-58 92,-24" stroke="#f2f6ff" stroke-width="7" fill="none"/><g class="ptas"><path d="${blob(96, 8, 13, 14, 8, 5)}" fill="#fff" stroke="#c3cfee"/></g></g>`;
    return `<g class="phead">
      <path d="M-44,-20 C-54,8 -50,28 -40,36 L-34,-14Z M44,-20 C54,8 50,28 40,36 L34,-14Z" fill="#5b3a2a"/>
      <circle cx="-45" cy="8" r="9" fill="#f0b58c"/><circle cx="45" cy="8" r="9" fill="#f0b58c"/>
      <path d="M-42,-18 C-48,34 -28,58 0,60 C28,58 48,34 42,-18 C24,-34 -24,-34 -42,-18Z" fill="${back ? '#5b3a2a' : 'url(#gSkin)'}"/>
      ${back ? '' : `<g transform="translate(${turn},0)"><path d="M-30,-14 C-24,-10 -14,-14 -8,-20 L-8,-26 H-40Z M30,-14 C24,-10 14,-14 8,-20 L8,-26 H40Z" fill="#5b3a2a"/>
      <circle cx="-26" cy="22" r="12" fill="url(#gCheek)"/><circle cx="26" cy="22" r="12" fill="url(#gCheek)"/>
      ${face === 'wow' ? `<ellipse cx="-15" cy="4" rx="10" ry="12" fill="#fff"/><ellipse cx="15" cy="4" rx="10" ry="12" fill="#fff"/><g class="ppup"><circle cx="-13" cy="5" r="4.600" fill="#2b1c30"/><circle cx="17" cy="5" r="4.600" fill="#2b1c30"/></g><path d="M-26,-13 Q-15,-22 -6,-14 M26,-13 Q15,-22 6,-14" stroke="#5b3a2a" stroke-width="4.500" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="42" rx="8" ry="10" fill="#7a2433"/>`
        : face === 'sleep' ? `<path d="M-24,4 Q-15,12 -6,4 M24,4 Q15,12 6,4" stroke="#2b1c30" stroke-width="3.600" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="40" rx="6" ry="5" fill="#7a2433" class="snoremouth"/>`
          : `<path d="M-24,4 Q-15,-7 -6,4 M24,4 Q15,-7 6,4" stroke="#2b1c30" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-20,30 Q0,34 20,30 Q17,54 0,55 Q-17,54 -20,30Z" fill="#7a2433"/><path d="M-10,49 Q0,42 10,49 Q5,55 0,55 Q-5,55 -10,49Z" fill="#f08a8a"/><path d="M-15,31.500 Q0,35 15,31.500 L14,36 Q0,39 -14,36Z" fill="#fff"/>`}
      <ellipse cx="0" cy="19" rx="9" ry="8" fill="#eda07e"/></g>`}
      ${cap}${fluffy('M-42,-20 C-20,-34 20,-34 44,-18', 15, '#f5f8ff', '#a9bbe6')}</g>`;
  };
  A.mouse = (o = {}) => {
    const { awake = true, cap = true, tail = true, scarf = false } = o;
    return `<g class="mouse">${tail ? '<path d="M22,8 C44,20 42,-8 60,-4" stroke="#e2a3a0" stroke-width="4" fill="none" stroke-linecap="round" class="mtail"/>' : ''}
      <path d="M-14,14 C-20,-10 0,-22 16,-14 C32,-6 34,16 22,18 L-8,18Z" fill="url(#gMouse)"/><path d="M-10,16 C-10,4 4,2 10,16Z" fill="#efe3e2"/>
      <circle cx="-26" cy="-24" r="10.500" fill="#a797a3"/><circle cx="-26" cy="-24" r="6.500" fill="#f2b8b8"/>
      <path d="M-40,-2 C-38,-20 -22,-26 -8,-20 C4,-14 4,2 -8,8 C-20,12 -34,8 -40,-2Z" fill="url(#gMouse)"/>
      <circle cx="-3" cy="-25" r="11.500" fill="#b6a6b1"/><circle cx="-3" cy="-25" r="7" fill="#f2b8b8"/>
      ${awake ? '<g class="meye"><circle cx="-27" cy="-8" r="3.200" fill="#241722"/><circle cx="-13" cy="-9" r="3.600" fill="#241722"/><circle cx="-28" cy="-9.500" r="1.100" fill="#fff"/><circle cx="-14" cy="-10.500" r="1.200" fill="#fff"/></g>' : '<path d="M-31,-8 Q-27,-4 -23,-8 M-17,-8 Q-13,-4 -9,-8" stroke="#241722" stroke-width="2.200" fill="none" stroke-linecap="round"/>'}
      <circle cx="-39" cy="-2" r="3.600" fill="#ec7f86"/><path d="M-32,2 L-46,6 M-32,4 L-43,11 M-22,3 L-14,9" stroke="#efe3e2" stroke-width="1.300" stroke-linecap="round"/><circle cx="-9" cy="-1" r="4.500" fill="url(#gCheek)"/>
      ${scarf ? '<path d="M-24,8 Q-10,16 4,6 L6,12 Q-8,22 -24,14Z" fill="#3f9a63"/>' : ''}
      ${cap ? '<path d="M-27,-20 C-26,-34 -14,-40 -4,-34 C6,-30 12,-20 14,-10 C10,-8 8,-10 7,-13 C4,-20 0,-23 -5,-24 L-8,-19Z" fill="#d5323e"/><path d="M-28,-18 Q-18,-26 -7,-19" stroke="#fff" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="12" cy="-8" r="4.500" fill="#fff"/>' : ''}</g>`;
  };
  A.mouseSpot = (x, y, s = 1, o = {}, r = 0) => at(x, y, `<g data-tap="mouse" class="mspot">${hit(Math.max(44, 34 / s), -8, -4)}${A.mouse(o)}</g>`, Array.isArray(s) ? s : s, r);

  A.cat = () => `<g class="cat"><path d="M52,-6 C92,-2 96,-40 72,-44" stroke="#c9803e" stroke-width="13" fill="none" stroke-linecap="round" class="ctail"/><path d="M-62,0 C-72,-40 -20,-58 20,-50 C58,-44 74,-16 58,0Z" fill="#dc9350"/><path d="M-6,-52 Q-4,-38 -10,-30 M16,-52 Q18,-38 12,-28 M36,-46 Q38,-34 32,-26" stroke="#b56d2f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-90,-20 L-88,-50 L-68,-38 L-50,-52 L-44,-22 C-42,4 -88,6 -90,-20Z" fill="#e6a05c"/><path d="M-84,-42 L-84,-34 L-76,-36Z M-52,-43 L-51,-34 L-59,-37Z" fill="#f4bfa6"/><g class="ceye"><path d="M-80,-20 Q-75,-15 -70,-20 M-62,-20 Q-57,-15 -52,-20" stroke="#4a2816" stroke-width="2.600" fill="none" stroke-linecap="round"/></g><g class="ceyeo"><ellipse cx="-75" cy="-20" rx="5" ry="6" fill="#bfe07a"/><ellipse cx="-57" cy="-20" rx="5" ry="6" fill="#bfe07a"/><ellipse cx="-75" cy="-20" rx="1.800" ry="5" fill="#241722"/><ellipse cx="-57" cy="-20" rx="1.800" ry="5" fill="#241722"/></g><path d="M-68,-13 L-64,-13 L-66,-10Z" fill="#e2747a"/><path d="M-66,-10 Q-70,-5 -73,-8 M-66,-10 Q-62,-5 -59,-8" stroke="#4a2816" stroke-width="1.800" fill="none"/><path d="M-82,-11 L-98,-14 M-82,-8 L-97,-6 M-50,-11 L-34,-14 M-50,-8 L-35,-6" stroke="#fff" stroke-width="1.300" opacity=".8"/></g>`;

  /* ---------- toys, each standing on y=0 ---------- */
  const T = A.toy = {
    teddy: () => `<circle cx="-13" cy="-50" r="8" fill="#b97a45"/><circle cx="13" cy="-50" r="8" fill="#b97a45"/><circle cx="-13" cy="-50" r="4" fill="#e9bd8d"/><circle cx="13" cy="-50" r="4" fill="#e9bd8d"/><ellipse cx="-17" cy="-20" rx="7" ry="11" transform="rotate(30 -17 -20)" fill="#a9693a"/><ellipse cx="17" cy="-20" rx="7" ry="11" transform="rotate(-30 17 -20)" fill="#a9693a"/><ellipse cy="-15" rx="17" ry="17" fill="#b97a45"/><ellipse cy="-13" rx="10" ry="11" fill="#e9bd8d"/><circle cy="-39" r="17" fill="#c4854e"/><ellipse cy="-34" rx="8" ry="6" fill="#f0d0a6"/><circle cx="-6" cy="-42" r="2.200" fill="#2b1c20"/><circle cx="6" cy="-42" r="2.200" fill="#2b1c20"/><ellipse cy="-36.500" rx="3" ry="2.200" fill="#2b1c20"/><ellipse cx="-11" cy="-3" rx="8" ry="6" fill="#a9693a"/><ellipse cx="11" cy="-3" rx="8" ry="6" fill="#a9693a"/><path d="M0,-24 l-9,-5 v10Z M0,-24 l9,-5 v10Z" fill="#d5323e"/>`,
    ball: () => `<circle cy="-20" r="20" fill="#f7e2ad"/><path d="M0,-40 A20,20 0 0 1 17,-10 L0,-20Z M-17,-10 A20,20 0 0 1 0,-40 L0,-20Z" fill="#e0444a"/><path d="M-17,-10 A20,20 0 0 0 17,-10 L0,-20Z" fill="#3f7fc4"/><circle cy="-20" r="5" fill="#fff"/><path d="M-10,-33 Q-15,-28 -15,-22" stroke="#fff" stroke-width="3" opacity=".7" fill="none" stroke-linecap="round"/>`,
    drum: () => `<path d="M-24,-30 V-4 Q0,8 24,-4 V-30Z" fill="#3f7fc4"/><path d="M-24,-30 L-12,0 L0,-26 L12,0 L24,-30" stroke="#fff" stroke-width="2.400" fill="none"/><path d="M-25,-6 Q0,8 25,-6 V-1 Q0,13 -25,-1Z" fill="#ffd05a"/><ellipse cy="-31" rx="25" ry="8" fill="#ffd05a"/><ellipse cy="-32" rx="21" ry="6" fill="#fff6e2"/><path d="M-20,-52 L4,-33 M22,-54 L-2,-34" stroke="#9c5f36" stroke-width="3.400" stroke-linecap="round"/><circle cx="4" cy="-33" r="3.400" fill="#d5323e"/><circle cx="-2" cy="-34" r="3.400" fill="#d5323e"/>`,
    train: () => `<rect x="-36" y="-26" width="46" height="18" rx="4" fill="#d5323e"/><rect x="8" y="-44" width="26" height="36" rx="3" fill="#2f7a5c"/><rect x="13" y="-38" width="16" height="13" rx="2" fill="#ffe9a8"/><path d="M4,-46 H38 V-41 H4Z" fill="#ffd05a"/><path d="M-30,-26 L-32,-42 H-18 L-20,-26Z" fill="#ffd05a"/><circle cx="-2" cy="-27" r="5" fill="#ffd05a"/><g fill="#2b1c30"><circle cx="-26" cy="-6" r="8"/><circle cx="-6" cy="-6" r="8"/><circle cx="22" cy="-7" r="10"/></g><g fill="#ffd05a"><circle cx="-26" cy="-6" r="3"/><circle cx="-6" cy="-6" r="3"/><circle cx="22" cy="-7" r="4"/></g><path d="M-36,-10 L-46,0 H-34Z" fill="#8a5a14"/>`,
    jack: () => `<path d="M-6,-30 q14,-6 0,-10 q-14,-4 0,-10 q14,-4 0,-10" stroke="#ffd05a" stroke-width="4" fill="none"/><g transform="translate(-4,-68)"><circle r="12" fill="#ffe0c2"/><path d="M-13,-4 C-18,-20 -30,-18 -32,-10 C-24,-12 -20,-6 -13,-2Z M13,-4 C18,-20 30,-18 32,-10 C24,-12 20,-6 13,-2Z" fill="#8a4fc0"/><path d="M-13,-4 Q0,-24 13,-4Z" fill="#d5323e"/><circle cx="-32" cy="-9" r="3" fill="#ffd05a"/><circle cx="32" cy="-9" r="3" fill="#ffd05a"/><circle cx="-4" cy="0" r="1.800"/><circle cx="5" cy="0" r="1.800"/><circle cy="4" r="2.600" fill="#d5323e"/><path d="M-5,7 Q0,11 5,7" stroke="#7a2433" stroke-width="1.800" fill="none"/></g><rect x="-22" y="-32" width="36" height="32" rx="3" fill="#3f9a63"/><path d="M-24,-34 L-30,-58 L-26,-59 L-20,-34Z" fill="#2f7a5c"/><g transform="translate(-4,-15)"><path d="${A.star5(10)}" fill="#ffd05a"/></g>`,
    doll: () => `<path d="M-10,-28 L-20,0 H20 L10,-28Z" fill="#8a4fc0"/><path d="M-20,-4 H20 V0 H-20Z" fill="#ffd9ec"/><path d="M-10,-26 L-20,-14 M10,-26 L20,-14" stroke="#f3c7a2" stroke-width="5" stroke-linecap="round"/><circle cy="-40" r="14" fill="#f8d3ae"/><path d="M-15,-38 C-18,-60 18,-60 15,-38 C12,-48 -6,-50 -15,-38Z" fill="#5a3222"/><circle cx="-17" cy="-36" r="6" fill="#5a3222"/><circle cx="17" cy="-36" r="6" fill="#5a3222"/><circle cx="-5" cy="-39" r="1.900"/><circle cx="5" cy="-39" r="1.900"/><path d="M-4,-33 Q0,-30 4,-33" stroke="#b8434e" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    trumpet: () => `<path d="M-30,-18 H10 M-18,-18 C-26,-34 6,-34 0,-18" stroke="#efb945" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M8,-22 L32,-34 V-2 L8,-14Z" fill="url(#gGold)"/><ellipse cx="32" cy="-18" rx="5" ry="16" fill="#b97a1e"/><path d="M-14,-26 V-34 M-6,-26 V-34" stroke="#efb945" stroke-width="4" stroke-linecap="round"/>`,
    candy: () => `<path d="M0,0 V-38 C0,-58 26,-58 26,-40" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M0,0 V-38 C0,-58 26,-58 26,-40" stroke="#e0444a" stroke-width="10" fill="none" stroke-dasharray="7 8"/>`,
    blocks: () => `<rect x="-26" y="-24" width="24" height="24" rx="3" fill="#e0444a"/><rect x="1" y="-24" width="24" height="24" rx="3" fill="#3f7fc4"/><rect x="-13" y="-48" width="24" height="24" rx="3" fill="#f0b83c"/><g fill="#fff" font-family="Alegreya,serif" font-weight="700" font-size="19" text-anchor="middle"><text x="-14" y="-6">A</text><text x="13" y="-6">B</text><text x="-1" y="-30">C</text></g>`,
    boat: () => `<path d="M-30,-14 H30 L20,0 H-20Z" fill="#9c5f36"/><path d="M0,-16 V-58" stroke="#5a3222" stroke-width="3.400"/><path d="M4,-56 L28,-20 H4Z" fill="#fff6e2"/><path d="M-4,-50 L-22,-20 H-4Z" fill="#e0444a"/><path d="M0,-58 l12,4 -12,5Z" fill="#3f7fc4"/>`,
    horse: () => `<path d="M-34,-4 Q0,12 34,-4" stroke="#d5323e" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-16,-22 L-20,0 M12,-22 L18,0" stroke="#e9c79a" stroke-width="7" stroke-linecap="round"/><path d="M-22,-22 C-22,-36 -4,-34 6,-34 L14,-56 L30,-46 L26,-38 L20,-40 C20,-28 16,-18 6,-18 H-14Z" fill="#f3dcb8"/><path d="M14,-58 C2,-52 4,-40 0,-34 L10,-36 C10,-46 14,-50 18,-54Z M-22,-28 C-34,-28 -34,-16 -30,-10 C-28,-18 -24,-20 -20,-20Z" fill="#9c5f36"/><circle cx="20" cy="-48" r="1.900"/><path d="M-10,-35 Q-2,-30 6,-35 L4,-24 H-8Z" fill="#3f7fc4"/>`,
    top: () => `<path d="M0,-52 V-38" stroke="#5a3222" stroke-width="4" stroke-linecap="round"/><path d="M-26,-26 C-22,-40 22,-40 26,-26 L0,0Z" fill="#8a4fc0"/><path d="M-26,-26 C-18,-20 18,-20 26,-26 L18,-18 C8,-13 -8,-13 -18,-18Z" fill="#ffd05a"/><path d="M-15,-33 Q0,-38 15,-33" stroke="#fff" stroke-width="2.500" opacity=".7" fill="none"/>`,
    gift: (c = '#d5323e', r = '#ffe08a') => `<rect x="-26" y="-40" width="52" height="40" rx="3" fill="${c}"/><rect x="-29" y="-46" width="58" height="13" rx="3" fill="${c}"/><path d="M-29,-33 H29" stroke="#000" stroke-opacity=".18" stroke-width="3"/><rect x="-5" y="-46" width="10" height="46" fill="${r}"/>${at(0, -48, `<path d="M0,0 C-8,-16 -22,-14 -20,-4 C-18,4 -6,3 0,0Z M0,0 C8,-16 22,-14 20,-4 C18,4 6,3 0,0Z" fill="${r}"/>`)}`,
    orange: () => `<circle cy="-15" r="15" fill="#f8963a"/><circle cx="-5" cy="-20" r="4" fill="#ffd0a0" opacity=".7"/><path d="M0,-29 q8,-7 13,-1 q-7,5 -13,1Z" fill="#3f9a63"/>`,
    duck: () => `<path d="M-24,-14 C-30,2 26,6 26,-14 C26,-24 12,-20 8,-22 C-4,-16 -18,-16 -24,-26Z" fill="#ffd24f"/><circle cx="12" cy="-30" r="12" fill="#ffd94f"/><path d="M22,-31 L36,-27 L22,-24Z" fill="#f58b34"/><circle cx="15" cy="-33" r="2" fill="#2b1c20"/><path d="M-10,-12 Q0,-4 10,-12" stroke="#e5a92c" stroke-width="3" fill="none" stroke-linecap="round"/>`
  };
  A.toyNames = Object.keys(T);

  /* ---------- indoors ---------- */
  A.flames = () => `<g class="fire"><circle cy="-46" r="230" fill="url(#gWarm)" class="fglow"/><g class="fl"><path d="M-54,0 C-72,-46 -34,-60 -36,-104 C-10,-84 -14,-60 0,-54 C-2,-96 22,-108 20,-138 C52,-104 38,-76 46,-58 C54,-66 56,-78 54,-88 C78,-54 72,-22 56,0Z" fill="url(#gFlame)"/></g><g class="fl f2"><path d="M-34,0 C-44,-30 -20,-40 -20,-66 C-4,-52 -4,-38 4,-32 C6,-54 18,-60 18,-76 C38,-50 40,-20 32,0Z" fill="url(#gFlame2)"/></g></g><g class="embers"><circle cy="-10" r="90" fill="url(#gWarm)" opacity=".7"/></g>
    <g><rect x="-64" y="-18" width="128" height="22" rx="11" fill="#4a2a20"/><rect x="-46" y="-32" width="100" height="20" rx="10" fill="#5f3626" transform="rotate(-7)"/><circle cx="-60" cy="-7" r="9" fill="#c08a5c"/><circle cx="-60" cy="-7" r="4.500" fill="none" stroke="#8a5a36" stroke-width="2"/></g>`;
  /* stocking hangs from (0,0) */
  const SK = [['#c92f3b', '#ffd777'], ['#2f7a5c', '#ffe9b8'], ['#3f6fb8', '#ffd777'], ['#8a4fa8', '#ffe0ef'], ['#d9793a', '#fff0c0'], ['#2f7f86', '#ffd777']];
  A.stocking = (i, label, o = {}) => {
    const [c, e] = SK[i % SK.length], n = [...(label || '')].length;
    const emblem = label ? `<text x="0" y="17" text-anchor="middle" font-family="'Berkshire Swash',serif" font-size="${n > 7 ? 13 : n > 5 ? 17 : 21}" fill="#7d2236">${label.replace(/[<>&]/g, '')}</text>` : at(-2, 58, i % 2 ? `<path d="M0,4 C-8,-12 -24,0 0,20 C24,0 8,-12 0,4Z" fill="${e}"/>` : `<path d="${A.star5(17)}" fill="${e}"/>`);
    return `<g class="stocking"><path d="M0,-6 q9,-10 4,-16 q-8,-4 -8,6 z" fill="none" stroke="#ffd777" stroke-width="3"/><g class="skfill">${o.full || ''}</g><path d="M-30,6 H30 V70 C30,84 36,90 52,96 C70,104 68,132 46,134 C26,136 4,132 -10,122 C-26,112 -30,98 -30,80Z" fill="${c}"/><path d="M14,132 C24,136 38,136 46,134 C68,132 70,104 52,96 C38,104 26,116 14,132Z M-30,82 C-29,100 -24,112 -10,122 C-4,110 -14,90 -30,82Z" fill="${e}" opacity=".85"/><path d="M-22,34 V84 M22,34 V72" stroke="#fff" stroke-opacity=".18" stroke-width="6" stroke-linecap="round"/>${label ? at(4, 62, i % 2 ? `<path d="M0,4 C-7,-10 -20,0 0,16 C20,0 7,-10 0,4Z" fill="${e}"/>` : `<path d="${A.star5(14)}" fill="${e}"/>`) : ''}${fluffy('M-30,10 H30', 30, '#fffaf0', '#d8c6b2', .4)}${emblem}</g>`;
  };
  A.tinyStocking = inner => `<g class="stocking"><path d="M0,-4 q6,-7 3,-11 q-6,-3 -6,4 z" fill="none" stroke="#ffd777" stroke-width="2"/>${inner}<path d="M-13,2 H13 V28 C13,36 20,38 26,42 C34,48 30,58 20,58 C6,58 -13,54 -13,36Z" fill="#e0883c"/>${fluffy('M-12,4 H12', 13, '#fffaf0', '#d8c6b2', .4)}</g>`;

  const bauble = (x, y, r, c, i) => at(x, y, `<g data-tap="bauble" data-i="${i}" class="bauble">${hit(26)}<path d="M0,${-r - 9} V${-r}" stroke="#ffe9a8" stroke-width="2"/><circle r="${r}" fill="${c}"/><circle cx="${-r * .3}" cy="${-r * .35}" r="${r * .28}" fill="#fff" opacity=".7"/><rect x="-4" y="${-r - 4}" width="8" height="6" rx="1.500" fill="#e9b949"/></g>`);
  A.xmasTree = (x, y, s = 1, o = {}) => {
    const cols = ['#ff6a5e', '#ffd84d', '#ffb347', '#7cc7ff', '#ff9ad5'], q = rnd(9); let l = '', body = '';
    const tiers = [[0, 150, 190], [-92, 126, 180], [-184, 98, 170], [-268, 68, 150]];
    tiers.forEach(([b, w, h], k) => {
      const pts = 7 - k; let d = `M0,${b - h} C${w * .2},${b - h * .5} ${w * .6},${b - h * .16} ${w},${b}`;
      for (let i = 0; i < pts; i++) { const xa = w - (i + 1) * 2 * w / pts, xm = w - (i + .5) * 2 * w / pts; d += ` Q${f(xm)},${f(b + 26 - Math.abs(xm) / w * 10)} ${f(xa)},${f(b + 4)}`; }
      d += ` C${-w * .6},${b - h * .16} ${-w * .2},${b - h * .5} 0,${b - h}Z`;
      body += `<path d="${d}" fill="#0a3329" transform="translate(0,7)" opacity=".7"/><path d="${d}" fill="url(#gPineIn)"/>`;
      const n = 8 - k; for (let i = 0; i < n; i++) { const t = i / (n - 1) * 2 - 1; l += `<circle cx="${f(t * w * .8)}" cy="${f(b - 22 + (1 - t * t) * 18)}" r="5" fill="${cols[Math.floor(q() * 5)]}" class="bl" style="animation-delay:-${f(q() * 3)}s"/>`; }
    });
    const B = [[-104, -10, '#e0444a'], [-36, 4, '#ffd05a'], [44, 0, '#5aa7e8'], [108, -12, '#c06ae0'], [-66, -96, '#5fc48a'], [10, -90, '#ff8a4a'], [74, -104, '#e0444a'], [-6, -186, '#ffd05a']];
    return at(x, y, `<rect x="-14" y="4" width="28" height="46" fill="#5a3222"/><path d="M-46,30 H46 L36,78 H-36Z" fill="#b8323f"/><path d="M-50,26 H50 V38 H-50Z" fill="#d9505a"/>
      <circle cy="-190" r="330" fill="url(#gWarmSoft)" opacity=".55" class="np"/><g data-tap="tree">${body}</g>
      <g fill="none" stroke="#ffe6a8" stroke-width="3" opacity=".55"><path d="M-126,-26 Q0,26 126,-26 M-102,-112 Q0,-66 102,-112 M-76,-200 Q0,-162 76,-200"/></g>${g('tlights', l)}
      ${B.map((b, i) => bauble(b[0], b[1] - 6, 14, b[2], i)).join('')}
      ${at(0, -424, `<g data-tap="treestar" class="tstar">${hit(40)}<circle r="60" fill="url(#gWarmSoft)"/><path d="${A.star5(30, .48)}" fill="#ffe27a" stroke="#e9a93a" stroke-width="3" stroke-linejoin="round"/></g>`)}`, s);
  };
  A.iwin = (x, y, w, h, o = {}) => { // window seen from inside the room
    const q = rnd(o.seed || 2); let sn = ''; const id = 'cw' + Math.round(x) + '_' + Math.round(w);
    for (let i = 0; i < 16; i++) sn += `<circle cx="${f(q() * w)}" cy="-6" r="${f(1.6 + q() * 2.4)}" fill="#fff" class="fall" style="--h:${h + 14}px;animation-duration:${f(5 + q() * 6)}s;animation-delay:-${f(q() * 10)}s"/>`;
    return at(x, y, `<clipPath id="${id}"><rect width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})"><rect width="${w}" height="${h}" fill="url(#gSky)"/>${at(w * .68, h * .26, `<circle r="70" fill="url(#gHalo)"/><circle r="22" fill="url(#gMoon)"/>`)}<path d="M0,${h * .82} Q${w * .3},${h * .7} ${w * .6},${h * .8} T${w},${h * .76} V${h} H0Z" fill="url(#gSnow2)"/>${A.pine(w * .24, h * .86, h * .3, { flat: '#1c2a5e' })}${sn}</g>
      <path d="M0,0 H${w} V${h} H0Z M${w / 2},0 V${h} M0,${h * .48} H${w}" fill="none" stroke="#eadbc6" stroke-width="9"/><rect x="-16" y="${h}" width="${w + 32}" height="14" rx="4" fill="#d9c3a6"/>
      ${o.curtain === false ? '' : `<path d="M-30,-24 H${w * .3} C${w * .22},${h * .4} ${-w * .02},${h * .55} -26,${h * .7} L-34,${h + 24} H-52 V-24Z" fill="${o.cc || '#8a3a56'}"/><path d="M${w + 30},-24 H${w * .7} C${w * .78},${h * .4} ${w * 1.02},${h * .55} ${w + 26},${h * .7} L${w + 34},${h + 24} H${w + 52} V-24Z" fill="${o.cc || '#8a3a56'}"/><path d="M-40,${h * .69} L-14,${h * .64} M${w + 40},${h * .69} L${w + 14},${h * .64}" stroke="#e9b949" stroke-width="8" stroke-linecap="round"/><path d="M-62,-26 H${w + 62}" stroke="#c98f2c" stroke-width="9" stroke-linecap="round"/><circle cx="-64" cy="-26" r="8" fill="#e9b949"/><circle cx="${w + 64}" cy="-26" r="8" fill="#e9b949"/>`}`);
  };
  A.clock = () => `<g data-tap="clock" class="mclock"><path d="M-44,0 C-44,-20 -36,-22 -34,-44 C-32,-84 32,-84 34,-44 C36,-22 44,-20 44,0Z" fill="url(#gWood)"/><path d="M-50,0 H50 V-8 H-50Z" fill="#6b3d28"/><circle cy="-44" r="26" fill="#fff6e2" stroke="#e9b949" stroke-width="4"/><g stroke="#4a2816" stroke-width="2.600"><path d="M0,-66 V-61 M0,-27 V-22 M-22,-44 H-17 M17,-44 H22"/></g><g transform="translate(0,-44)"><path class="hh" d="M0,2 V-12" stroke="#4a2816" stroke-width="4" stroke-linecap="round"/><path class="mm" d="M0,2 V-18" stroke="#4a2816" stroke-width="2.600" stroke-linecap="round"/><circle r="2.600" fill="#c92f3b"/></g></g>`;
  A.candle = () => `<g data-tap="candle" class="candle on"><path d="M-14,0 H14 L10,-7 H-10Z" fill="url(#gGold)"/><rect x="-6" y="-46" width="12" height="40" rx="2" fill="#fff3dc"/><g class="cfl"><circle cy="-60" r="34" fill="url(#gWarmSoft)"/><path d="M0,-74 C8,-62 7,-50 0,-48 C-7,-50 -8,-62 0,-74Z" fill="#ffd658"/></g></g>`;
  A.nutcracker = () => `<g data-tap="nut" class="nut"><rect x="-13" y="-26" width="10" height="24" fill="#fff"/><rect x="3" y="-26" width="10" height="24" fill="#fff"/><path d="M-16,0 H-2 V-8 H-14Z M16,0 H2 V-8 H14Z" fill="#241722"/><rect x="-16" y="-58" width="32" height="34" rx="4" fill="#c92f3b"/><path d="M-9,-52 H9 M-9,-44 H9 M-9,-36 H9" stroke="#ffd777" stroke-width="3"/><path d="M-20,-54 V-32 M20,-54 V-32" stroke="#a11f31" stroke-width="7" stroke-linecap="round"/><rect x="-13" y="-82" width="26" height="24" rx="5" fill="#f8d3ae"/><g class="jaw"><rect x="-8" y="-68" width="16" height="9" rx="2" fill="#fff" stroke="#7a2433" stroke-width="1.500"/></g><path d="M-10,-68 Q0,-74 10,-68" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-5" cy="-76" r="1.900"/><circle cx="5" cy="-76" r="1.900"/><path d="M-15,-80 V-100 H15 V-80Z" fill="#241722"/><path d="M-15,-86 H15" stroke="#ffd777" stroke-width="4"/><circle cy="-95" r="3.500" fill="#c92f3b"/></g>`;

  A.fireplace = (o = {}) => {
    const { fire = 'on', names = [], full = false, tinySock = '', mantel = true } = o;
    const labels = names.length ? names.slice(0, 5) : ['', ''];
    const pos = { 1: [360], 2: [360, 640], 3: [360, 640, 500], 4: [360, 640, 446, 554], 5: [360, 640, 430, 500, 570] }[labels.length];
    const swag = 'M318,340 Q380,378 440,340 Q500,378 560,340 Q620,378 682,340';
    return `<path d="M352,-900 H648 V322 H352Z" fill="#000" opacity=".12"/><path d="M352,-900 V322 M648,-900 V322" stroke="#ffd9b0" stroke-opacity=".12" stroke-width="4"/>
      ${at(500, 158, `<g data-tap="wreath" class="wr">${A.wreath(56)}</g>`)}
      <path d="M330,342 H670 V640 H330Z" fill="url(#gCreamS)"/><path d="M384,642 V446 Q500,384 616,446 V642Z" fill="url(#pBrick)"/><path d="M404,642 V462 Q500,410 596,462 V642Z" fill="url(#pSoot)"/><path d="M404,642 V462 Q500,410 596,462 V642Z" fill="url(#gSoot)" opacity=".55"/>
      <g fill="none" stroke="#b79877" stroke-width="3"><rect x="341" y="372" width="32" height="250" rx="3"/><rect x="627" y="372" width="32" height="250" rx="3"/></g>
      <g data-tap="fire" class="firebox ${fire}">${at(500, 636, A.flames())}<rect x="404" y="430" width="192" height="210" fill="transparent"/></g>${o.inFire || ''}
      <rect x="318" y="634" width="364" height="18" rx="4" fill="#8d7a84"/><rect x="318" y="634" width="364" height="6" rx="3" fill="#b9a6ab"/>
      <rect x="318" y="328" width="364" height="18" fill="#d9bf9f"/><rect x="304" y="310" width="392" height="22" rx="5" fill="url(#gCream)"/>
      ${fluffy(swag, 22, '#2f8a63', '#154c3c', .36)}<g>${[330, 356, 380, 404, 430, 452, 476, 500, 524, 548, 572, 596, 620, 644, 670].map((X, i) => { const u = ((X - 318) % 121.3) / 121.3; return `<circle cx="${X}" cy="${f(342 + Math.sin(u * Math.PI) * 19)}" r="4.500" fill="${['#ff6a5e', '#ffd84d', '#7cc7ff', '#ff9ad5'][i % 4]}" class="bl" style="animation-delay:-${i * .37}s"/>`; }).join('')}</g>
      ${mantel ? at(500, 310, A.clock()) + at(340, 310, A.candle()) + at(662, 310, A.candle()) + at(598, 310, A.nutcracker(), .92) + at(412, 310, `<g data-tap="globe" class="globe"><path d="M-24,0 H24 L18,-14 H-18Z" fill="#6b3d28"/><circle cy="-36" r="27" fill="#6f8bd0"/><path d="M-25,-26 Q0,-38 25,-26 A27,27 0 0 1 -25,-26Z" fill="#fff"/>${A.pine(-4, -26, 30)}<g fill="#fff" class="gsnow"><circle cx="-12" cy="-48" r="1.800"/><circle cx="8" cy="-52" r="1.800"/><circle cx="14" cy="-38" r="1.800"/><circle cx="-2" cy="-56" r="1.800"/></g><path d="M-16,-50 Q-10,-58 -2,-59" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>`) : ''}
      <g class="socks">${labels.map((n, i) => at(pos[i], 350, `<g data-tap="stocking" data-i="${i}" class="sock">${A.stocking(i, n, { full: full ? A.sockFill(i) : '' })}</g>`, labels.length > 3 ? .84 : .96)).join('')}${tinySock}</g>`;
  };
  A.sockFill = i => at(-14, 8, T.teddy(), .72, -8) + at(8, 6, T.candy(), .8, 6) + at(18, 10, i % 2 ? T.trumpet() : T.doll(), .6, 18);
  /* the living room: floor starts at y=640 */
  A.room = (o = {}) => `<rect x="-1000" y="-1000" width="3000" height="1650" fill="url(#gWall)"/><rect x="-1000" y="-1000" width="3000" height="1650" fill="url(#pWall)"/>
    <rect x="-1000" y="-1200" width="3000" height="1080" fill="#1a0e28"/><path d="M-1000,-122 H2000 V-96 H-1000Z" fill="#c9ab8c"/><path d="M-1000,-96 H2000 V-86 H-1000Z" fill="#8f7268"/>
    <path d="M-1000,508 H2000 V642 H-1000Z" fill="#74505c"/><path d="M-1000,500 H2000 V514 H-1000Z" fill="#c7a68c"/><path d="M-1000,604 H2000 V644 H-1000Z" fill="#a98a7c"/><g fill="none" stroke="#573a4a" stroke-width="3">${Array.from({ length: 24 }, (_, i) => `<rect x="${-980 + i * 124}" y="528" width="96" height="62" rx="3"/>`).join('')}</g>
    <rect x="-1000" y="642" width="3000" height="1200" fill="url(#gFloor)"/><rect x="-1000" y="642" width="3000" height="1200" fill="url(#pPlank)"/>
    ${o.left !== false ? A.bookcase(-330, 642) + A.portrait(-560, 330) : ''}${o.right !== false ? A.grandClock(1160, 642) + A.portrait(1370, 300, 1) : ''}
    ${o.window !== false ? A.iwin(46, 176, 176, 250) : ''}`;
  A.rug = (x = 500, y = 722, rx = 350, ry = 62) => at(x, y, `<ellipse rx="${rx}" ry="${ry}" fill="#1f4566"/><ellipse rx="${rx}" ry="${ry}" fill="none" stroke="#f0dcb4" stroke-width="7" stroke-dasharray="3 7"/><ellipse rx="${rx * .86}" ry="${ry * .8}" fill="none" stroke="#d9a441" stroke-width="5"/><ellipse rx="${rx * .7}" ry="${ry * .62}" fill="#a33446"/><ellipse rx="${rx * .5}" ry="${ry * .42}" fill="#1f4566"/><ellipse rx="${rx * .28}" ry="${ry * .22}" fill="#e6c98e"/>`);
  A.bookcase = (x, y) => { const q = rnd(12), c = ['#a33446', '#2f6e74', '#d9a441', '#465a95', '#7a4a86', '#3f8a5c', '#c9793a']; let s = `<rect x="0" y="-440" width="250" height="440" rx="6" fill="#4a2a24"/><rect x="12" y="-428" width="226" height="416" fill="#2b1620"/>`; for (let r = 0; r < 4; r++) { const yb = -16 - r * 104; let X = 18; while (X < 214) { const w = 12 + q() * 14, h = 58 + q() * 26; if (q() < .12) { X += 26; continue; } s += `<rect x="${f(X)}" y="${f(yb - h)}" width="${f(w)}" height="${f(h)}" rx="2" fill="${c[Math.floor(q() * 7)]}"/><rect x="${f(X)}" y="${f(yb - h * .8)}" width="${f(w)}" height="4" fill="#ffe0a0" opacity=".5"/>`; X += w + 2; } s += `<rect x="12" y="${yb}" width="226" height="10" fill="#5f3626"/>`; } return at(x, y, s); };
  A.portrait = (x, y, k = 0) => at(x, y, `<rect x="-62" y="-80" width="124" height="160" rx="6" fill="url(#gGold)"/><rect x="-48" y="-66" width="96" height="132" fill="${k ? '#2f4a5e' : '#3d4a3a'}"/>${k ? at(0, 56, A.house(0, 0, .19), 1) + `<path d="M-48,54 H48 V66 H-48Z" fill="#dfe8ff"/>` : `<path d="M-34,66 C-34,14 34,14 34,66Z" fill="#5a3f6e"/><circle cy="-6" r="24" fill="#f3c9a2"/><path d="M-27,-4 C-32,-44 32,-44 27,-4 C20,-22 -14,-26 -27,-4Z" fill="#8f8a90"/><path d="M-10,-6 h.1 M10,-6 h.1" stroke="#2b1c30" stroke-width="5" stroke-linecap="round"/><path d="M-8,6 Q0,12 8,6" stroke="#9a4a3a" stroke-width="2.500" fill="none"/>`}`);
  A.grandClock = (x, y) => at(x, y, `<path d="M-52,0 V-30 H-42 V-300 H-52 V-396 C-52,-440 52,-440 52,-396 V-300 H42 V-30 H52 V0Z" fill="#5a3222"/><circle cy="-352" r="38" fill="#fff6e2" stroke="#e9b949" stroke-width="5"/><g transform="translate(0,-352)"><path class="hh" d="M0,3 V-16" stroke="#4a2816" stroke-width="5" stroke-linecap="round"/><path class="mm" d="M0,3 V-28" stroke="#4a2816" stroke-width="3" stroke-linecap="round"/></g><rect x="-28" y="-282" width="56" height="230" rx="4" fill="#2b1620"/><g transform="translate(0,-280)"><g class="pend"><path d="M0,0 V150" stroke="#e9b949" stroke-width="4"/><circle cy="160" r="17" fill="url(#gGold)"/></g></g>`);
  A.cookies = (x, y, s = 1, o = {}) => at(x, y, `<path d="M-8,0 L-14,92 M8,0 L14,92 M0,0 V92" stroke="#4a2a24" stroke-width="9" stroke-linecap="round"/><ellipse cy="0" rx="78" ry="18" fill="#7a4a34"/><path d="M-78,0 C-70,30 -56,20 -48,34 C-36,24 -20,36 0,26 C20,38 38,24 48,34 C58,20 70,30 78,0 A78,18 0 0 1 -78,0Z" fill="#f6ead6"/><ellipse cy="-3" rx="78" ry="18" fill="#fff8ea"/><ellipse cx="-18" cy="-7" rx="38" ry="9" fill="#9fc2e8"/><ellipse cx="-18" cy="-9" rx="30" ry="6.500" fill="#d9eaff"/>
    <g data-tap="cookie" class="cookies" data-n="0">${hit(38, -18, -16)}<g class="ck c1"><ellipse cx="-34" cy="-14" rx="16" ry="7" fill="#c98a4b"/><circle cx="-38" cy="-16" r="2.200" fill="#4a2816"/><circle cx="-29" cy="-14" r="2.200" fill="#4a2816"/></g><g class="ck c2"><ellipse cx="-4" cy="-13" rx="16" ry="7" fill="#d2954f"/><circle cx="-8" cy="-15" r="2.200" fill="#4a2816"/><circle cx="2" cy="-13" r="2.200" fill="#4a2816"/></g><g class="ck c3"><ellipse cx="-19" cy="-21" rx="16" ry="7" fill="#dba35c"/><circle cx="-24" cy="-23" r="2.200" fill="#4a2816"/><circle cx="-14" cy="-21" r="2.200" fill="#4a2816"/><circle cx="-18" cy="-25" r="2" fill="#4a2816"/></g></g>
    <g data-tap="milk" class="milk">${hit(28, 40, -28)}<path d="M26,-52 H54 L51,-4 H29Z" fill="#fff" opacity=".3"/><path class="milkin" d="M27.500,-42 H52.500 L50,-6 H30Z" fill="#fff"/><path d="M26,-52 H54 L51,-4 H29Z" fill="none" stroke="#dbe8ff" stroke-width="2.500"/></g>`, s);
  A.matchbed = () => `<path d="M-46,14 H40 V-2 H-46Z" fill="#c98a4b"/><path d="M-46,14 H40 V5 H-46Z" fill="#a3422f"/><rect x="-48" y="-12" width="9" height="28" rx="2" fill="#b5763c"/><ellipse cx="-30" cy="-4" rx="13" ry="7" fill="#fff"/>`;
  A.mousehole = (x, y) => at(x, y, `<path d="M-26,0 V-22 A26,26 0 0 1 26,-22 V0Z" fill="#160b18"/><path d="M-26,0 V-22 A26,26 0 0 1 26,-22 V0" fill="none" stroke="#e8cfae" stroke-width="5"/><circle cx="6" cy="-20" r="22" fill="url(#gWarmSoft)"/>`);

  A.girl = (o = {}) => { // lying on a pillow, front view, face radius ~40
    const { style = 'long', hair = '#2c1b22', awake = false } = o;
    const back = style === 'long' ? `<path d="M-50,-8 C-60,-62 60,-62 50,-8 C62,30 58,56 44,62 L30,30 H-30 L-44,62 C-58,56 -62,30 -50,-8Z" fill="${hair}"/>` : `<path d="M-46,4 C-56,-58 56,-58 46,4 C48,22 40,30 32,30 H-32 C-40,30 -48,22 -46,4Z" fill="${hair}"/><path d="${blob(-46, -40, 15, 13, 7, 2)}" fill="${hair}"/><path d="${blob(46, -40, 15, 13, 7, 3)}" fill="${hair}"/><circle cx="-38" cy="-34" r="5" fill="#ff8ab0"/><circle cx="38" cy="-34" r="5" fill="#ff8ab0"/>`;
    return `<g class="girl">${back}<path d="M-38,-8 C-42,26 -22,42 0,42 C22,42 42,26 38,-8 C28,-34 -28,-34 -38,-8Z" fill="url(#gSkin)"/><circle cx="-23" cy="16" r="11" fill="url(#gCheek)"/><circle cx="23" cy="16" r="11" fill="url(#gCheek)"/>
      <g class="geyes">${awake ? '<circle cx="-14" cy="5" r="4.500" fill="#2b1c30"/><circle cx="14" cy="5" r="4.500" fill="#2b1c30"/><circle cx="-12.500" cy="3" r="1.600" fill="#fff"/><circle cx="15.500" cy="3" r="1.600" fill="#fff"/>' : '<path d="M-21,5 Q-14,12 -7,5 M21,5 Q14,12 7,5" stroke="#2b1c30" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-20,8 l-3,3 M-14,10 v4 M20,8 l3,3 M14,10 v4" stroke="#2b1c30" stroke-width="1.800" stroke-linecap="round"/>'}</g><g class="geyeso"><circle cx="-14" cy="5" r="5" fill="#2b1c30"/><circle cx="14" cy="5" r="5" fill="#2b1c30"/><circle cx="-12.500" cy="3" r="1.800" fill="#fff"/><circle cx="15.500" cy="3" r="1.800" fill="#fff"/></g>
      <ellipse cy="15" rx="4" ry="3" fill="#e8a07e"/><path d="M-8,24 Q0,32 8,24" stroke="#b8434e" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M-41,-2 C-42,-40 42,-40 41,-2 C36,-14 28,-16 22,-15 C14,-13 8,-16 0,-15 C-8,-16 -14,-13 -22,-15 C-28,-16 -36,-14 -41,-2Z" fill="${hair}"/></g>`;
  };
  A.mamma = () => `<g class="mamma"><path d="M-46,6 C-54,40 -50,54 -40,60 L40,60 C50,54 54,40 46,6Z" fill="#241820"/><path d="M-37,-10 C-42,28 -22,44 0,44 C22,44 42,28 37,-10 C26,-32 -26,-32 -37,-10Z" fill="url(#gSkin)"/><circle cx="-22" cy="18" r="11" fill="url(#gCheek)"/><circle cx="22" cy="18" r="11" fill="url(#gCheek)"/><path d="M-21,6 Q-14,13 -7,6 M21,6 Q14,13 7,6" stroke="#2b1c30" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-21,8 l-4,3 M-15,11 l-1,4 M21,8 l4,3 M15,11 l1,4" stroke="#2b1c30" stroke-width="1.800" stroke-linecap="round"/><path d="M-6,27 Q0,31 6,27" stroke="#b8434e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-38,-6 C-30,-24 -8,-24 0,-20 C8,-24 30,-24 38,-6 L42,-22 H-42Z" fill="#241820"/>
    <path d="M-50,8 C-60,-60 60,-60 50,8 C44,-14 28,-24 0,-24 C-28,-24 -44,-14 -50,8Z" fill="#f4ead8"/><g fill="#d5505e"><circle cx="-34" cy="-22" r="4"/><circle cx="-14" cy="-38" r="4"/><circle cx="10" cy="-36" r="4"/><circle cx="32" cy="-24" r="4"/><circle cx="0" cy="-28" r="3"/></g>${at(0, -46, `<path d="M0,0 C-10,-16 -26,-12 -24,0 C-22,10 -8,8 0,0Z M0,0 C10,-16 26,-12 24,0 C22,10 8,8 0,0Z" fill="#f4ead8" stroke="#d9c3a5" stroke-width="2"/><circle r="5" fill="#e6d5bb"/>`)}</g>`;
  /* bed seen from its foot. w = width; head goes at (0,-250) */
  A.bed = (x, y, w, quilt, o = {}) => at(x, y, `<path d="M${-w / 2 - 10},0 V-300 C${-w / 2 - 10},-350 ${w / 2 + 10},-350 ${w / 2 + 10},-300 V0Z" fill="${o.wood || 'url(#gWood)'}"/><path d="M${-w / 2 + 6},-60 V-292 C${-w / 2 + 6},-328 ${w / 2 - 6},-328 ${w / 2 - 6},-292 V-60Z" fill="#000" opacity=".15"/>${o.carve || `<path d="M0,-318 C-9,-332 -26,-320 0,-300 C26,-320 9,-332 0,-318Z" fill="#f7d9a0" opacity=".8"/>`}
    <path d="M${-w / 2 + 2},-20 V-262 H${w / 2 - 2} V-20Z" fill="#f2f0ff"/>${o.pillows || `<path d="M${-w * .36},-226 C${-w * .44},-296 ${w * .44},-296 ${w * .36},-226 C${w * .4},-204 ${-w * .4},-204 ${-w * .36},-226Z" fill="#fff" stroke="#cfd6f4" stroke-width="2"/>`}
    ${o.people || ''}
    <g class="breath"><path d="M${-w / 2 - 6},-10 V-172 C${-w * .3},-192 ${w * .3},-192 ${w / 2 + 6},-172 V-10Z" fill="url(#${quilt})"/><path d="M${-w / 2 - 6},-10 V-172 C${-w * .3},-192 ${w * .3},-192 ${w / 2 + 6},-172 V-10Z" fill="url(#gBeam)" opacity=".14"/><path d="M${-w / 2 - 8},-158 V-176 C${-w * .3},-198 ${w * .3},-198 ${w / 2 + 8},-176 V-158 C${w * .3},-178 ${-w * .3},-178 ${-w / 2 - 8},-158Z" fill="#fdfbff"/></g>${o.over || ''}
    <path d="M${-w / 2 - 14},8 V-64 C${-w / 2 - 14},-84 ${w / 2 + 14},-84 ${w / 2 + 14},-64 V8Z" fill="${o.wood || 'url(#gWood)'}"/><path d="M${-w / 2 + 6},-6 V-52 C${-w / 2 + 6},-64 ${w / 2 - 6},-64 ${w / 2 - 6},-52 V-6Z" fill="#000" opacity=".16"/>${o.label ? `<text y="-24" text-anchor="middle" font-family="'Berkshire Swash',serif" font-size="${[...o.label].length > 7 ? 26 : 34}" fill="#ffe3ad">${o.label.replace(/[<>&]/g, '')}</text>` : at(0, -34, `<path d="${A.star5(17)}" fill="#ffe3ad"/>`)}`);

  A.leafPath = 'M0,-14 C6,-10 5,-6 12,-6 C10,0 12,2 14,8 C6,6 4,8 0,14 C-4,8 -6,6 -14,8 C-12,2 -10,0 -12,-6 C-5,-6 -6,-10 0,-14Z';
})();
if (typeof module !== 'undefined') module.exports = A;
