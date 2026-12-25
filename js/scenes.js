'use strict';
const COMMON = {}, PAGES = [];
(() => {
  const { at, g, hit, f, fluffy, blob, toy, star4, star5 } = A;
  const NOTES = ['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6'];
  const COLORS = ['#ff5d5d', '#ffd84d', '#5fd38a', '#6fb7ff', '#ff8ad0'];
  const rot = (S, k, list) => { S.st[k] = (S.st[k] || 0); return list[S.st[k]++ % list.length]; };

  /* how full tonight's real moon is: 0 new, .5 full */
  const moonAge = (d = new Date()) => { const x = (d.getTime() / 864e5 - 10962.7597) / 29.530588853; return x - Math.floor(x); };
  const moonWords = () => {
    const p = moonAge(); if (Math.abs(p - .5) < .06) return 'Tonight’s real moon is full and bright, too. Go look out the window!';
    return 'Tonight’s real moon is ' + (p < .03 || p > .97 ? 'hiding. It’s a new moon.' : p < .22 ? 'a thin crescent, getting bigger.' : p < .28 ? 'a half moon.' : p < .5 ? 'almost full.' : p < .72 ? 'just past full.' : p < .78 ? 'a half moon.' : 'a thin crescent, getting smaller.');
  };
  const setClock = S => { const d = new Date(), h = d.getHours() % 12 + d.getMinutes() / 60; S.$$('.hh').forEach(e => { e.style.transform = `rotate(${h * 30}deg)`; }); S.$$('.mm').forEach(e => { e.style.transform = `rotate(${d.getMinutes() * 6}deg)`; }); };

  Object.assign(COMMON, {
    moon(el, S) { const n = S.st.moon = (S.st.moon || 0) + 1; S.anim(el.querySelector('.moonb'), 'go', 800); Snd.chime(); S.burst('star', el, 12); if (n % 2) { el.classList.add('jaded'); S.say('There’s a rabbit in the moon! He’s pounding rice for cakes.', el, 3600); } else { el.classList.remove('jaded'); S.say(moonWords(), el, 4200); } },
    win(el, S) { el.classList.toggle('lit'); Snd.pop(); },
    pine(el, S) { S.anim(el, 'go', 600); if (el.querySelector('.plights')) { el.classList.toggle('lit'); Snd.sparkle(); } else { Snd.poof(); } S.burst('snow', S.pt(el, .5, .35), 18, { w: 60 }); },
    snowman(el, S) { S.anim(el.querySelector('.smhat'), 'go', 1300); S.anim(el.querySelector('.smarm'), 'go', 1000); Snd.boop(); S.say(rot(S, 'sm', ['Good evening!', 'I’m not cold at all.', 'Has anyone seen my other mitten?']), el); },
    chimney(el, S) { Snd.poof(); S.burst('heart', S.pt(el, .5, .1), 9); },
    door(el, S) { [0, .16, .32].forEach(t => Snd.tone(150, t, .09, { to: 90, vol: .5 })); S.say('Shhh! Everyone’s asleep.', el); },
    wreath(el, S) { S.anim(el, 'go', 800); Snd.jingle(5); S.burst('star', el, 8); },
    stocking(el, S) { S.anim(el, 'go', 800); Snd.jingle(3); S.say(rot(S, 'st', ['Empty… for now!', 'Hung with care.', 'Just the right size for a teddy bear.']), el); },
    bauble(el, S) { S.anim(el, 'go', 800); Snd.bell(NOTES[+el.dataset.i], 0, .2); S.burst('note', el, 2); },
    tree(el, S) { const l = S.$('.tlights'); S.anim(l, 'fast', 2200); Snd.sparkle(); S.burst('star', el, 14, { w: 140, h: 200 }); },
    treestar(el, S) { S.anim(el, 'go', 900); Snd.magic(); S.burst('star', el, 22, { v: 240 }); },
    clock(el, S) { S.anim(el, 'go', 800); const d = new Date(), h = d.getHours(), m = String(d.getMinutes()).padStart(2, '0'); Snd.cuckoo(1); S.say(`It’s ${h % 12 || 12}:${m}. ` + (h >= 20 || h < 5 ? 'Way past bedtime!' : h >= 18 ? 'Almost bedtime!' : 'Not bedtime yet!'), el, 3200); },
    candle(el, S) { el.classList.toggle('on'); el.classList.contains('on') ? Snd.ignite() : Snd.fizzle(); if (!el.classList.contains('on')) S.burst('smoke', S.pt(el, .5, .1), 5); },
    nut(el, S) { S.anim(el, 'go', 800); Snd.clack(); S.say('Crack! Crack! Crack!', el, 1500); },
    globe(el, S) { S.anim(el, 'go', 2000); Snd.sparkle(); S.burst('flake', el, 7); },
    fire(el, S) { const on = el.classList.toggle('on'); el.classList.toggle('off', !on); if (on) { Snd.ignite(); S.burst('spark', S.pt(el, .5, .8), 24); S.say('Toasty!', el, 1500); } else { Snd.fizzle(); S.burst('smoke', S.pt(el, .5, .8), 14); S.say('Good thinking. Now the chimney is safe for Santa’s boots!', el, 3600); } S.$$('.roomglow').forEach(r => { r.style.opacity = on ? 1 : .35; }); },
    cookie(el, S) { const n = +el.dataset.n; if (n < 3) { el.dataset.n = n + 1; Snd.munch(); S.burst('crumb', el, 12); S.say(['Munch! Hey, those are for Santa!', 'Another one?!', 'Uh-oh. Only crumbs left.'][n], el); } else { el.dataset.n = 0; Snd.chime(); S.say('Phew! A fresh batch.', el); } },
    milk(el, S) { const e = el.classList.toggle('empty'); e ? Snd.gulp() : Snd.pop(); S.say(e ? 'Glug, glug, glug!' : 'All filled up again.', el, 1600); },
    cat(el, S) { const c = el.querySelector('.cat') || el; c.classList.add('up'); S.anim(el, 'go', 700); (S.st.cat = (S.st.cat || 0) + 1) % 2 ? Snd.purr() : Snd.meow(); S.say(S.st.cat % 2 ? 'Purrrrrr…' : 'Mrow?', el, 1700); S.clear(S.st.cT); S.st.cT = S.after(2400, () => c.classList.remove('up')); },
    toyx(el, S) { S.anim(el, 'go', 700); const k = el.dataset.k; ({ train: Snd.toot, drum: Snd.drumroll, trumpet: Snd.fanfare, jack: Snd.boing, ball: Snd.boing, top: Snd.whoosh, horse: Snd.hooves, duck: Snd.honk }[k] || Snd.pop)(); S.burst('star', el, 6); },
    papa(el, S) { Snd.gasp(); S.anim(el, 'go', 700); }
  });
  const T = (k, x, y, s = 1, r = 0) => at(x, y, `<g data-tap="toyx" data-k="${k}" class="hop">${hit(26, 0, -24)}${toy[k]()}</g>`, s, r);
  const glow = (x, y, r, o = .5) => `<g class="np roomglow" style="transition:opacity .6s"><g class="fglow"><circle cx="${x}" cy="${y}" r="${r}" fill="url(#gWarm)" opacity="${o}"/></g></g>`;
  const beam = d => `<path d="${d}" fill="url(#gBeam)" class="np" opacity=".5"/>`;
  const vig = '<rect x="-1000" y="-1000" width="3000" height="2800" fill="url(#gVig)" class="np"/>';

  /* ===== cover ===== */
  PAGES.push({
    id: 'cover', music: 'silent', weather: { n: 90, wind: 6 },
    html: ({ names }) => `<div class="by">by Clement Clarke Moore, 1823${names.length ? ` &nbsp;·&nbsp; a bedtime book for ${names.length > 1 ? names.slice(0, -1).join(', ') + ' &amp; ' + names[names.length - 1] : names[0]}` : ''}</div><button class="big" data-do="open">Open the book</button><button class="link" data-do="names">${names.length ? 'Change the names on the stockings' : 'Put names on the stockings'}</button>`,
    art: () => A.sky() + A.stars(11, 130) + A.split + A.moon(912, 292, 74) + A.cloud(200, 260, 320, 60, 3) + A.cloud(1250, 180, 420, 80, 5) + A.cloud(-250, 120, 380, 70, 8) +
      `<g class="np"><g class="fly">${A.team({ flat: '#0a1236' })}</g></g>` +
      A.hill('M-1000,560 C-600,440 -300,560 0,520 C300,470 560,560 800,500 C1100,430 1500,560 2000,480', 'url(#gSnow4)') +
      [[-420, 560, 120], [-340, 555, 150], [40, 530, 100], [640, 540, 90], [1000, 510, 130], [1090, 505, 100], [1400, 540, 150]].map(([x, y, h]) => A.pine(x, y, h, { flat: '#22336f' })).join('') +
      A.hill('M-1000,640 C-500,560 -100,640 250,610 C600,580 900,640 1200,600 C1500,570 1800,620 2000,600', 'url(#gSnow3)') +
      A.pine(-420, 690, 330) + A.pine(-240, 700, 250) + A.pine(1220, 690, 260) + A.pine(1400, 700, 360) + A.pine(196, 676, 210, { tap: 'pine', lights: true }) + A.pine(818, 670, 200, { tap: 'pine', lights: true }) +
      A.smoke(597, 300, 5) + A.house(500, 692, 1.02) +
      A.hill('M-1000,720 C-600,680 -200,730 200,706 C500,690 700,716 1000,700 C1300,690 1700,730 2000,700', 'url(#gSnow2)') +
      `<path d="M494,704 C500,740 450,770 470,860 L640,860 C600,780 560,740 528,704Z" fill="#c9d7fa" opacity=".8"/>` +
      A.pine(88, 752, 330, { tap: 'pine', lights: true }) + A.pine(925, 748, 300, { tap: 'pine', lights: true }) + A.snowman(752, 768, .82) + A.sparkSnow(4, 26, -400, 1400, 715, 800) +
      `<g class="title np"><text x="500" y="108" text-anchor="middle" font-family="'Berkshire Swash',serif" font-size="104" fill="#070c26" opacity=".55" transform="translate(4,6)">’Twas the Night</text><text x="500" y="108" text-anchor="middle" font-family="'Berkshire Swash',serif" font-size="104" fill="#fff3da">’Twas the Night</text><text x="500" y="206" text-anchor="middle" font-family="'Berkshire Swash',serif" font-size="92" fill="#070c26" opacity=".55" transform="translate(4,6)">Before Christmas</text><text x="500" y="206" text-anchor="middle" font-family="'Berkshire Swash',serif" font-size="92" fill="#f0c05a">Before Christmas</text></g>`
  });

  /* ===== 1. the house ===== */
  PAGES.push({
    id: 'house', music: 'silent', mouse: 'Shhh! Not even a mouse!',
    lines: ['[’Twas|*’Twas* means “it was.”] the night before Christmas, when all through the house', 'Not a [creature|A *creature* is any animal at all. Nobody in the house was moving!] was [stirring|*Stirring* means moving around, even a tiny bit.], not even a {mouse|mouse};', 'The stockings were hung by the chimney [with care|*With care* means they hung them up very nicely, on purpose.],', 'In hopes that [St. Nicholas|*St. Nicholas* is an old name for Santa Claus.] soon would be there;'],
    art: ({ names }) => A.room() + A.rug() + A.fireplace({ names }) + A.mousehole(262, 642) + glow(500, 580, 460, .55) + A.xmasTree(850, 690, .9) + beam('M46,176 H222 L470,800 H170Z') +
      A.cookies(118, 648, .95) + at(262, 684, `<g data-tap="mouse" class="mspot">${hit(56, -6, -6)}<path d="M-46,14 H40 V-2 H-46Z" fill="#c98a4b"/><ellipse cx="-26" cy="-2" rx="17" ry="9" fill="#fff"/>${at(-4, -4, A.mouse({ awake: false, tail: false }), .78)}<path d="M-22,14 C-20,-10 34,-14 42,14Z" fill="#6f7fc9"/><path d="M-22,14 C-20,-10 34,-14 42,14" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="4 4" opacity=".7"/><path d="M-48,16 H44 V6 H-48Z" fill="#a3422f"/><path d="M-40,11 H36" stroke="#ffe0a0" stroke-width="2" stroke-dasharray="6 5"/></g>`, 1.05) +
      at(640, 742, `<g data-tap="cat" class="hop">${hit(80, 0, -24)}${A.cat()}</g>`) + vig,
    enter(S) { setClock(S); S.every(20000, () => setClock(S)); S.every(9000, () => { if (S.$('.firebox.on')) Snd.crackle(); }); }
  });

  /* ===== 2. snug in their beds ===== */
  const plum = (x, y, c, c2, i) => at(x, y, `<g data-tap="plum" data-i="${i}" class="plum"><g class="pdance" style="animation-delay:-${i * .37}s">${hit(48)}
    <path d="M-9,24 L-14,52 M9,24 L18,48" stroke="#f3c7a2" stroke-width="5" stroke-linecap="round"/><path d="M-14,50 l-6,8 M18,46 l9,4" stroke="#ff8ab0" stroke-width="7" stroke-linecap="round"/>
    <path d="M-25,2 Q-44,-10 -40,-30 M25,2 Q44,-10 42,-30" stroke="#f3c7a2" stroke-width="5" stroke-linecap="round" fill="none"/>
    <path d="${A.scallop([[-40, 16], [-20, 6], [0, 4], [20, 6], [40, 16], [24, 28], [0, 32], [-24, 28]], .55)}" fill="#ffe3f1" opacity=".95"/><circle r="26" fill="${c}"/><path d="M-18,-10 A21,21 0 0 1 2,-21" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/><g fill="#fff" opacity=".85"><circle cx="-14" cy="12" r="1.800"/><circle cx="15" cy="-12" r="1.800"/><circle cx="8" cy="18" r="1.800"/><circle cx="-20" cy="2" r="1.500"/><circle cx="19" cy="6" r="1.500"/></g>
    <circle cx="-8" cy="-3" r="2.800" fill="#3a1830"/><circle cx="8" cy="-3" r="2.800" fill="#3a1830"/><path d="M-6,5 Q0,12 6,5" stroke="#3a1830" stroke-width="2.600" fill="none" stroke-linecap="round"/><circle cx="-14" cy="4" r="4" fill="${c2}"/><circle cx="14" cy="4" r="4" fill="${c2}"/><path d="M0,-25 C-3,-36 -14,-38 -18,-33 C-14,-26 -6,-24 0,-25 C2,-36 12,-40 18,-34 C14,-26 6,-24 0,-25Z" fill="#4aab78"/></g></g>`);
  PAGES.push({
    id: 'beds', music: 'sugar', mouse: 'Zzz… squeak… zzz…',
    lines: ['The children were [nestled|*Nestled* means cuddled up, warm and cozy.] all snug in their beds,', 'While [visions|*Visions* are pictures in your head, like in a dream.] of {sugar-plums|plum:2} danced in their heads;', 'And {mamma|mamma} in her [’kerchief|A *kerchief* is a cloth tied over your hair to keep your head warm at night.], and {I|snorer} in my cap,', 'Had just [settled our brains|*Settled our brains* is a funny way to say they had calmed down and gotten sleepy.] for a long winter’s nap,'],
    art: ({ names }) => `<rect x="-1000" y="-1000" width="1612" height="1700" fill="url(#gWallB)"/><rect x="-1000" y="-1000" width="1612" height="1700" fill="url(#pWallB)"/>
      <rect x="612" y="-1000" width="1400" height="1700" fill="#4b2745"/><rect x="612" y="-1000" width="1400" height="1700" fill="url(#pWall)"/>
      <path d="M-1000,640 H606 V694 H-1000Z" fill="#8c9ad0"/><path d="M-1000,632 H606 V644 H-1000Z" fill="#c4cff2"/><path d="M632,640 H2000 V694 H632Z" fill="#86606c"/><path d="M632,632 H2000 V644 H632Z" fill="#c7a68c"/>
      ${A.iwin(-330, 210, 170, 230, { cc: '#5b6fb8' })}${at(-60, 690, `<rect x="-60" y="-150" width="120" height="150" rx="5" fill="url(#gWoodD)"/><rect x="-50" y="-140" width="100" height="60" fill="#241320"/><rect x="-50" y="-70" width="100" height="60" fill="#241320"/>${at(-26, -80, toy.teddy(), .8) + at(20, -80, toy.blocks(), .8) + at(-24, -10, toy.ball(), .9) + at(24, -10, toy.boat(), .75)}`)}
      ${A.iwin(1080, 190, 170, 230)}${at(1420, 694, '<rect x="-90" y="-420" width="180" height="420" rx="8" fill="url(#gWoodD)"/><path d="M0,-400 V-20 M-78,-400 H-10 V-20 H-78Z M10,-400 H78 V-20 H10Z" fill="none" stroke="#8a5a40" stroke-width="4"/><circle cx="-18" cy="-210" r="6" fill="#e9b949"/><circle cx="18" cy="-210" r="6" fill="#e9b949"/>')}
      <rect x="-1000" y="692" width="3000" height="34" fill="url(#gFloor)"/><rect x="-1000" y="722" width="3000" height="12" fill="#3a201c"/><rect x="-1000" y="734" width="3000" height="900" fill="#2c1738"/><rect x="-1000" y="734" width="3000" height="900" fill="url(#pWall)"/>
      ${fluffy('M-1000,740 Q-850,800 -700,740 Q-550,800 -400,740 Q-250,800 -100,740 Q50,800 200,740 Q350,800 500,740 Q650,800 800,740 Q950,800 1100,740 Q1250,800 1400,740 Q1550,800 1700,740', 24, '#2f8a63', '#154c3c', .36)}
      <path d="M604,-1000 H634 V694 H604Z" fill="url(#gCreamS)"/>
      <g class="np"><path d="M165,410 m-9,0 a9,9 0 1 0 18,0 a9,9 0 1 0 -18,0 M190,372 m-14,0 a14,12 0 1 0 28,0 a14,12 0 1 0 -28,0 M418,412 m-9,0 a9,9 0 1 0 18,0 a9,9 0 1 0 -18,0 M398,374 m-14,0 a14,12 0 1 0 28,0 a14,12 0 1 0 -28,0" fill="#efe9ff" opacity=".9"/></g>
      <g data-tap="dream"><g class="dcloud"><path d="${blob(298, 194, 282, 146, 15, 7, .57, .05)}" fill="#cfc6f4" transform="translate(0,9)"/><path d="${blob(298, 194, 282, 146, 15, 7, .57, .05)}" fill="#f6f1ff"/><path d="${blob(298, 206, 232, 104, 13, 5, .57, .05)}" fill="#ffe9f6" opacity=".9"/></g></g>
      ${plum(98, 212, '#9b5fd0', '#e08ae0', 0)}${plum(196, 150, '#e8569a', '#ff9ac4', 1)}${plum(298, 214, '#e0444a', '#ff9a90', 2)}${plum(400, 150, '#f0923c', '#ffc890', 3)}${plum(498, 212, '#4fae6c', '#a6e8b0', 4)}
      ${A.bed(160, 700, 206, 'pQuiltA', { label: names[0] || '', people: at(0, -236, `<g data-tap="girl" data-i="0">${hit(56)}${A.girl({ style: 'long' })}</g>`, 1.06) + at(62, -196, toy.teddy(), .95, 12) })}
      ${at(420, 700, A.bed(0, 0, 196, 'pQuiltB', { label: names[1] || '', wood: '#e9dcc8', people: at(0, -236, `<g data-tap="girl" data-i="1">${hit(56)}${A.girl({ style: 'buns' })}</g>`, 1.04) }), .92)}
      ${A.bed(816, 700, 330, 'pQuiltC', { pillows: '<path d="M-148,-222 C-160,-292 -8,-292 -14,-222 C-8,-204 -152,-204 -148,-222Z M14,-222 C8,-292 160,-292 148,-222 C152,-204 8,-204 14,-222Z" fill="#fff" stroke="#cfd6f4" stroke-width="2"/>', people: at(-80, -236, `<g data-tap="mamma">${hit(56)}${A.mamma()}</g>`, 1.04) + at(76, -238, `<g data-tap="snorer">${hit(60)}${A.papaHead({ face: 'sleep' })}</g>`, .98) })}
      ${at(706, 330, A.portrait(0, 0, 1), .001)}${at(816, 250, `<rect x="-86" y="-110" width="172" height="124" rx="6" fill="url(#gGold)"/><rect x="-74" y="-98" width="148" height="100" fill="#1d2c6e"/>${at(34, -66, '<circle r="16" fill="#fff4cf"/>')}<path d="M-74,-20 Q-30,-46 10,-22 T74,-26 V2 H-74Z" fill="#dfe8ff"/>${A.pine(-40, -14, 50)}${A.pine(-14, -8, 34)}`)}
      <g class="zzz np" font-family="'Berkshire Swash',serif" fill="#fff3da"><text x="918" y="392" font-size="34" class="z z1">z</text><text x="918" y="392" font-size="42" class="z z2">z</text><text x="918" y="392" font-size="50" class="z z3">Z</text></g>
      ${at(566, 716, `<g data-tap="mouse" class="mspot">${hit(50, 0, -8)}<path d="M-44,0 C-52,-30 -20,-38 -6,-26 L40,-10 C54,-4 52,10 40,10 H-34 C-42,10 -44,6 -44,0Z" fill="#8a2f4a"/><path d="M-40,-10 C-36,-26 -14,-28 -4,-20" stroke="#f7d9a0" stroke-width="5" fill="none" stroke-linecap="round"/>${at(-8, -24, A.mouse({ awake: false, tail: false }), .62)}<path d="M-20,-14 L40,-10 C54,-4 52,10 40,10 H-34 C-44,10 -46,-2 -43,-9 C-36,-6 -28,-8 -20,-14Z" fill="#b23a5a"/>${at(24, 0, `<path d="${star5(7)}" fill="#f7d9a0"/>`)}</g>`, .92)}
      <rect x="-1000" y="-1000" width="3000" height="2800" fill="#0c1240" opacity=".16" class="np"/>${vig}`,
    on: {
      plum(el, S) { S.anim(el, 'go', 900); const n = S.st.n = (S.st.n || 0), L = Snd.sugarNotes; Snd.box(Snd.hz(L[n % L.length]), 0, .24); S.st.n++; S.burst('star', el, 7); if (S.st.n === 1) S.say('Keep tapping the sugar-plums. They know a tune!', el, 3400); if (S.st.n % L.length === 0) { Snd.magic(); S.$$('.plum').forEach((p, i) => S.after(i * 110, () => S.anim(p, 'go', 900))); S.say('That’s “Dance of the Sugar Plum Fairy”!', el, 3600); } },
      dream(el, S) { S.anim(el.firstElementChild, 'jelly', 900); Snd.sparkle(); S.burst('star', el, 16, { w: 300, h: 120 }); },
      girl(el, S) { const h = el.querySelector('.girl'); h.classList.add('awake'); Snd.giggle(); S.say(rot(S, 'g' + el.dataset.i, el.dataset.i === '0' ? ['Is it Christmas yet?', 'I’m asleep. See?', 'I heard a bell!'] : ['Hee hee! Not sleepy.', 'Cookie?', 'Night-night!']), el, 1900); S.after(2000, () => h.classList.remove('awake')); },
      mamma(el, S) { Snd.tone(420, 0, .9, { to: 300, vol: .06, a: .3 }); S.burst('heart', el, 6); S.say('Mmm… Merry Christmas…', el, 2200); },
      snorer(el, S) { Snd.snore(); S.anim(el, 'snoring', 2200); S.say('HONK… shoooo…', el, 2200); }
    }
  });

  /* ===== 3. the clatter ===== */
  PAGES.push({
    id: 'clatter', music: 'wish', mouse: 'Eek! What was that?!',
    lines: ['When out on the lawn there arose such a {clatter|shutters},', 'I sprang from the bed to see what was the matter.', 'Away to the window {I|runner} flew like a flash,', 'Tore open the {shutters|shutters} and threw up the {sash|sash}.'],
    art: () => {
      const sx = 446, sy = 70, w = 380, h = 440, louv = Array.from({ length: 11 }, (_, i) => `<path d="M22,${(i < 4 ? 26 : 92) + i * 30} H168" stroke="#1d4d58" stroke-width="5" stroke-linecap="round"/>`).join('');
      const sh = k => at(k ? w : 0, 0, `<g class="shut ${k ? 'r' : 'l'}">${at(0, 0, `<rect width="190" height="${h}" rx="4" fill="#34778a"/><rect x="8" y="8" width="174" height="${h - 16}" rx="4" fill="none" stroke="#205462" stroke-width="5"/>${louv}${at(95, 152, '<path d="M0,16 C-26,-6 -14,-26 0,-10 C14,-26 26,-6 0,16Z" fill="#ffe9a8"/>')}<circle cx="174" cy="${h / 2 + 20}" r="7" fill="#e9b949"/>`, k ? [-1, 1] : 1)}</g>`);
      return `<rect x="-1000" y="-1000" width="3000" height="1660" fill="#3f2140"/><rect x="-1000" y="-1000" width="3000" height="1660" fill="url(#pWall)"/><path d="M-1000,596 H2000 V652 H-1000Z" fill="#7c5a68"/><path d="M-1000,588 H2000 V600 H-1000Z" fill="#b99a88"/><rect x="-1000" y="650" width="3000" height="1200" fill="url(#gFloor)"/><rect x="-1000" y="650" width="3000" height="1200" fill="url(#pPlank)"/>
      ${at(-250, 664, `<rect x="-210" y="-330" width="34" height="340" rx="10" fill="url(#gWood)"/><rect x="210" y="-150" width="30" height="160" rx="8" fill="url(#gWood)"/><path d="M-190,-120 H224 V-40 H-190Z" fill="#f2f0ff"/><path d="${blob(-120, -150, 62, 34, 8, 2)}" fill="#fff"/><path d="M-60,-130 C-10,-210 60,-120 120,-170 C190,-190 240,-120 232,-40 C220,30 120,10 60,24 C0,30 -60,10 -70,-40Z" fill="url(#pQuiltC)"/>`)}
      ${at(sx, sy, `<clipPath id="cwin"><rect width="${w}" height="${h}"/></clipPath><g clip-path="url(#cwin)"><rect width="${w}" height="${h}" fill="url(#gSkyB)"/>${at(-sx, -sy, A.stars(5, 60, sx, sx + w, sy, sy + 260))}${A.moon(286, 92, 40)}<path d="M0,350 Q120,300 240,340 T400,320 V460 H0Z" fill="url(#gSnow3)"/>${A.pine(60, 372, 120)}${A.pine(320, 366, 150)}${A.pine(258, 372, 90)}<path d="M0,384 Q160,350 400,378 V460 H0Z" fill="url(#gSnow)"/>
        <g data-tap="glint" class="glint"><circle r="60" fill="transparent"/><path d="${star4(17)}" fill="#fff6d8"/><path d="M-10,4 Q-70,26 -140,30" stroke="#ffe9a8" stroke-width="5" stroke-dasharray=".1 13" stroke-linecap="round" fill="none"/></g>${Array.from({ length: 14 }, (_, i) => `<circle cx="${20 + i * 27}" cy="-8" r="${2 + i % 3}" fill="#fff" class="fall" style="--h:470px;animation-duration:${6 + i % 5}s;animation-delay:-${i * 1.3}s"/>`).join('')}</g>
        <path d="M0,0 H${w} V${h / 2} H0Z M${w / 2},0 V${h / 2}" fill="none" stroke="#efe0cb" stroke-width="12"/><g data-tap="sash"><g class="sash"><rect y="${h / 2}" width="${w}" height="${h / 2}" fill="#bcd2ff" opacity=".16"/><path d="M6,${h / 2} H${w - 6} V${h - 6} H6Z M${w / 2},${h / 2} V${h}" fill="none" stroke="#fbeeda" stroke-width="14"/></g></g>
        <g data-tap="shutters" class="shutters">${sh(0)}${sh(1)}<g class="crash np" font-family="'Berkshire Swash',serif" fill="#ffe27a" stroke="#4a1a2a" stroke-width="7" paint-order="stroke" stroke-linejoin="round" text-anchor="middle"><text x="190" y="92" font-size="54" transform="rotate(-8 190 92)">Clatter!</text><text x="226" y="262" font-size="48" transform="rotate(8 226 262)">Bump!</text><text x="166" y="392" font-size="46" transform="rotate(-6 166 392)">Jingle!</text></g></g>
        <path d="M-10,-10 H${w + 10} V${h + 10} H-10Z" fill="none" stroke="#efe0cb" stroke-width="22"/><rect x="-34" y="${h + 8}" width="${w + 68}" height="20" rx="6" fill="#fbeeda"/>`)}
      <g class="curt cl"><path d="M356,28 H520 C500,190 452,300 372,372 L352,560 H318 C330,420 356,200 356,28Z" fill="#a33446"/><path d="M400,40 C396,170 380,270 356,360 M456,40 C446,160 420,260 380,340" stroke="#6d1c33" stroke-width="6" fill="none" opacity=".7"/></g><g class="curt cr"><path d="M916,28 H752 C772,190 820,300 900,372 L920,560 H954 C942,420 916,200 916,28Z" fill="#a33446"/><path d="M872,40 C876,170 892,270 916,360 M816,40 C826,160 852,260 892,340" stroke="#6d1c33" stroke-width="6" fill="none" opacity=".7"/></g><path d="M330,26 H942" stroke="#c98f2c" stroke-width="14" stroke-linecap="round"/><circle cx="326" cy="26" r="13" fill="#e9b949"/><circle cx="946" cy="26" r="13" fill="#e9b949"/>
      ${at(908, 330, `<g data-tap="mouse" class="mspot">${hit(50)}${A.mouse()}<path d="M-14,14 L-20,26 M14,16 L16,28" stroke="#8b7a88" stroke-width="5" stroke-linecap="round"/></g>`, .95, 62)}
      <path d="M446,510 H826 L640,1100 H-120Z" fill="url(#gBeam)" class="np mbeam"/>
      ${A.rug(300, 742, 260, 44)}
      ${at(246, 716, `<g data-tap="runner"><g class="runner">${hit(120, 0, -230)}<path d="M-30,-108 C-70,-92 -110,-70 -140,-82" stroke="#f0b58c" stroke-width="24" fill="none" stroke-linecap="round"/><path d="M-150,-104 C-160,-90 -158,-66 -148,-56 C-138,-52 -132,-62 -136,-74 L-134,-96Z" fill="#f0b58c"/><path d="M34,-110 C74,-96 84,-60 66,-22" stroke="#f8cda6" stroke-width="25" fill="none" stroke-linecap="round"/><path d="M50,-22 C40,-8 44,2 60,2 H112 C122,0 118,-14 104,-18 L78,-26Z" fill="#8a2f4a"/>
        <path d="M-34,-318 C-86,-262 -128,-180 -134,-108 C-90,-84 -30,-96 18,-84 C52,-78 80,-86 96,-98 C98,-180 78,-270 42,-318Z" fill="#c5d8f7"/><path d="M-60,-280 C-90,-210 -104,-150 -108,-98 M-24,-300 C-44,-220 -54,-150 -54,-94 M12,-306 C8,-230 4,-160 2,-88 M38,-300 C54,-230 62,-160 62,-86" stroke="#7fa6dc" stroke-width="6" fill="none"/><path d="M-134,-108 C-90,-84 -30,-96 18,-84 C52,-78 80,-86 96,-98" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"/>
        <path d="M-20,-296 Q-80,-262 -86,-206" stroke="#a9c2ec" stroke-width="42" fill="none" stroke-linecap="round"/><circle cx="-84" cy="-186" r="17" fill="#f8cda6"/><path d="M26,-292 Q92,-292 146,-338" stroke="#b7cdf3" stroke-width="44" fill="none" stroke-linecap="round"/><path d="M150,-344 l24,-24 M156,-338 l32,-14 M156,-330 l32,2 M146,-350 l10,-30" stroke="#f8cda6" stroke-width="12" stroke-linecap="round"/><circle cx="154" cy="-342" r="17" fill="#f8cda6"/>
        ${at(14, -362, A.papaHead({ face: 'wow', turn: 9 }), 1.12, 6)}</g></g>`)}
      ${at(78, 560, `<g data-tap="slipper"><g class="slip">${hit(46)}<path d="M-34,-2 C-38,-20 -14,-22 -6,-12 L28,0 C38,4 36,14 26,14 H-26 C-32,12 -34,6 -34,-2Z" fill="#8a2f4a"/><path d="M-30,-6 C-24,-18 -12,-18 -4,-10" stroke="#f7d9a0" stroke-width="5" fill="none"/></g></g>`, 1, -28)}<path d="M20,500 q-26,8 -44,28 M34,470 q-30,2 -52,18" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".5" fill="none" class="np"/>${vig}`;
    },
    enter(S) { S.after(500, Snd.clatter); S.st.r = S.every(2600, () => S.anim('.shutters', 'rattle', 700)); S.after(300, () => S.anim('.shutters', 'rattle', 700)); },
    on: {
      shutters(el, S) { if (S.st.open) return; S.st.open = 1; S.clear(S.st.r); el.classList.add('open'); Snd.bang(); S.after(140, Snd.bang); S.svg.classList.add('lit'); S.burst('star', el, 24, { v: 260 }); S.after(900, () => S.say('Now throw up the sash! (Tap the window.)', S.$('.sash'), 3400)); },
      sash(el, S) { if (!S.st.open) return; S.st.up = !S.st.up; el.classList.toggle('up', S.st.up); Snd.slide(); if (S.st.up) { S.svg.classList.add('windy'); Snd.wind(); const p = S.pt(el, .5, .8); for (let i = 0; i < 7; i++) S.after(i * 220, () => S.burst('snow', p, 16, { dir: Math.PI * .95, spread: .9, v: 520, life: 1.7, g: .5, w: 120, h: 90 })); S.say('Brrrr! What’s that sparkle out there?', S.$('.runner'), 3200); } else S.svg.classList.remove('windy'); },
      glint(el, S) { Snd.jingle(9); S.burst('star', el, 18); S.say('Jingle, jingle… Is that a SLEIGH?', el, 2800); },
      runner(el, S) { Snd.gasp(); S.anim(el.firstElementChild, 'leap', 900); S.say(rot(S, 'r', ['What was THAT?!', 'My slipper! Where’s my slipper?', 'Something’s on the lawn!']), S.$('.runner .phead'), 2200); },
      slipper(el, S) { S.anim(el.firstElementChild, 'spin', 900); Snd.boing(); }
    }
  });

  /* ===== 4. eight tiny reindeer ===== */
  PAGES.push({
    id: 'moon', music: 'silent', mouse: 'I have the best view on the block.', weather: { n: 26, wind: 4, fall: .7 },
    lines: ['The {moon|moon} on the [breast|The *breast* of the snow is its smooth, round top.] of the new-fallen snow', 'Gave the [lustre|*Lustre* is a soft shine. The moon made the yard as bright as lunchtime!] of mid-day to objects below,', 'When, what to my wondering eyes should appear,', 'But a [miniature|*Miniature* means very, very small.] sleigh, and {eight tiny reindeer|team},'],
    art: () => A.sky('gSkyB') + A.stars(21, 90) + A.split + A.moon(640, 262, 176) + A.cloud(200, 130, 300, 52, 2, '#fff', .2) + A.cloud(1220, 240, 380, 70, 6, '#fff', .2) + A.cloud(-300, 220, 380, 70, 4, '#fff', .2) +
      A.hill('M-1000,560 C-500,450 -200,540 100,520 C400,490 700,560 1000,500 C1300,450 1700,540 2000,500', '#8fa6de') + [[430, 528, 90], [480, 532, 70], [760, 540, 100], [1100, 500, 130], [1180, 495, 110], [-200, 530, 130]].map(([x, y, h]) => A.pine(x, y, h, { flat: '#3d5196' })).join('') +
      [[560, 548, .22], [620, 552, .18], [690, 546, .2]].map(([x, y, s]) => A.house(x, y, s)).join('') +
      A.hill('M-1000,600 C-500,540 0,620 400,580 C700,556 1000,610 1300,570 C1600,540 1800,590 2000,560', 'url(#gSnow)') + `<path d="M900,640 L700,760 L760,770 L930,660Z M792,612 L650,690 L690,696 L806,624Z" fill="#8fa6de" opacity=".5"/>` +
      A.pine(796, 622, 200, { tap: 'pine' }) + A.pine(1140, 640, 330) + A.pine(1330, 660, 280) + A.pine(-330, 660, 320) +
      `<g class="np"><g transform="translate(470,330) rotate(-9)"><g class="tinyteam"><g data-count="1">${at(0, 0, A.team({ flat: '#141d4d' }), .3)}</g></g></g></g><g data-tap="team"><path d="M410,232 L812,176 L824,300 L420,372Z" fill="transparent"/></g>` +
      A.house(66, 742, 1.34, { papaWin: at(78, -130, `<g data-tap="papaw"><rect x="-28" y="-66" width="56" height="70" fill="#ffd06a"/><circle cy="-30" r="70" fill="url(#gWarmSoft)"/>${at(2, -24, A.papaHead({ face: 'wow', turn: 8 }), .56)}<path d="M-30,-66 V4 H30 V-66Z" fill="none" stroke="#eef2ff" stroke-width="5"/><path d="M-34,6 H34" stroke="#eef2ff" stroke-width="9" stroke-linecap="round"/><path d="M-32,-64 L-52,-58 V-2 L-32,2Z M32,-64 L52,-58 V-2 L32,2Z" fill="#2f7a5c" stroke="#1d5c45" stroke-width="2"/>${hit(46, 0, -30)}</g>`) }) +
      A.hill('M-1000,745 C-600,700 -100,770 300,742 C600,720 800,770 1100,738 C1500,700 1800,760 2000,740', 'url(#gSnow)') +
      A.pine(940, 742, 330, { tap: 'pine' }) + at(878, 560, `<g data-tap="owl"><g class="owl">${hit(44, 0, -20)}<path d="M-60,14 H40" stroke="#4a2a24" stroke-width="9" stroke-linecap="round"/><path d="M-24,8 C-32,-40 32,-40 24,8 C16,18 -16,18 -24,8Z" fill="#8a6a56"/><g class="owlh"><path d="M-23,-26 L-20,-46 L-8,-38 H8 L20,-46 L23,-26 C24,-6 -24,-6 -23,-26Z" fill="#a07e66"/><circle cx="-9" cy="-26" r="8.500" fill="#fff3cf"/><circle cx="9" cy="-26" r="8.500" fill="#fff3cf"/><circle cx="-9" cy="-26" r="4" fill="#241722"/><circle cx="9" cy="-26" r="4" fill="#241722"/><path d="M-3,-22 H3 L0,-15Z" fill="#f0a33c"/></g><path d="M-10,-4 q4,5 8,0 q4,5 8,0 M-8,3 q4,5 8,0 q3,4 6,0" stroke="#e9d3b4" stroke-width="2.500" fill="none"/></g></g>`, 1) +
      at(560, 700, `<path d="M0,60 V-60" stroke="#5a3222" stroke-width="13" stroke-linecap="round"/><path d="M-34,-60 V-116 L0,-146 L34,-116 V-60Z" fill="#d5505e"/><circle cy="-94" r="19" fill="#2a1420"/>${fluffy('M-42,-112 L0,-150 L42,-112', 18)}${fluffy('M-34,-60 H34', 10)}${at(3, -88, `<g data-tap="mouse" class="mspot">${hit(56, -3, -6)}${A.mouse({ tail: false, scarf: true })}</g>`, .72)}`) +
      at(690, 748, `<g data-tap="bunny" class="hop">${hit(40, 0, -20)}<g class="bun"><ellipse cx="6" cy="-16" rx="26" ry="18" fill="#fff"/><circle cx="32" cy="-12" r="8" fill="#e6edff"/><circle cx="-18" cy="-30" r="14" fill="#fff"/><path d="M-24,-40 C-32,-66 -20,-70 -17,-42Z M-14,-42 C-14,-70 -2,-66 -8,-40Z" fill="#fff" stroke="#cfdcf8" stroke-width="1.500"/><circle cx="-23" cy="-32" r="2.400" fill="#2a2342"/><circle cx="-32" cy="-27" r="2.400" fill="#ef8a94"/></g></g>`) + at(772, 772, `<g data-tap="bunny" class="hop">${hit(40, 0, -20)}<ellipse cx="6" cy="-14" rx="22" ry="15" fill="#f3ead8"/><circle cx="28" cy="-10" r="7" fill="#fff"/><circle cx="-15" cy="-26" r="12" fill="#f3ead8"/><path d="M-20,-34 C-26,-56 -16,-60 -14,-36Z M-12,-36 C-10,-60 0,-56 -6,-33Z" fill="#f3ead8" stroke="#d9c6a4" stroke-width="1.500"/><circle cx="-19" cy="-28" r="2.200" fill="#2a2342"/><circle cx="-27" cy="-23" r="2.200" fill="#ef8a94"/></g>`) + A.sparkSnow(9, 34, -500, 1500, 620, 800),
    on: {
      team(el, S) {
        const d = S.$$('.tinyteam .deer'), n = S.st.n = (S.st.n || 0); if (S.st.loop) return;
        if (n < 8) { const order = [7, 3, 6, 2, 5, 1, 4, 0], e = d[order[n]]; S.anim(e.parentNode.parentNode.firstElementChild, 'jump1', 700); Snd.bell(NOTES[n], 0, .22); S.burst('star', e, 8); S.say(n === 7 ? '8! Eight tiny reindeer!' : String(n + 1), e, n === 7 ? 2600 : 700); S.st.n++; } else { S.st.n = 0; S.st.loop = 1; Snd.jingle(16); Snd.whoosh(1.4); S.anim('.tinyteam', 'looped', 2600); for (let i = 0; i < 12; i++) S.after(i * 190, () => S.burst('star', S.$('.tinyteam'), 5, { w: 80, h: 40 })); S.after(2600, () => { S.st.loop = 0; }); }
      },
      papaw(el, S) { Snd.gasp(); S.say(rot(S, 'pw', ['Is that… a SLEIGH?!', 'One, two, three, four… EIGHT reindeer!', 'I must be dreaming!']), el, 2400); },
      owl(el, S) { Snd.hoot(); S.anim('.owlh', 'turn', 1500); S.say('Hoo! Hoo’s up there?', el, 2000); },
      bunny(el, S) { S.anim(el, 'go', 700); Snd.pop(); S.burst('snow', el, 8); }
    }
  });

  /* ===== 5. the driver ===== */
  const eagle = () => `<g class="eagle"><path d="M-70,10 L-120,-4 L-112,12 L-126,20 L-106,26 L-112,40 L-66,30Z" fill="#fff" stroke="#c8d3ee" stroke-width="2"/><g class="wingb"><path d="M-10,-6 C-40,-70 -90,-110 -130,-112 C-112,-96 -108,-88 -110,-78 C-96,-74 -92,-64 -94,-56 C-78,-54 -74,-46 -74,-38 C-56,-34 -44,-20 -34,8Z" fill="#5b3a2a"/></g><path d="M-76,20 C-60,-14 20,-26 54,-10 C62,16 30,44 -20,42 C-50,42 -70,34 -76,20Z" fill="#7a4e36"/><path d="M36,-20 C44,-48 86,-48 90,-20 C92,4 62,16 44,10 C30,4 32,-10 36,-20Z" fill="#fff"/><path d="M84,-28 C104,-30 116,-18 112,-2 C104,-10 96,-10 86,-10Z" fill="#f5b133"/><path d="M88,-8 Q98,4 90,16 Q82,8 84,-6Z" fill="#f07a86"/><circle cx="72" cy="-24" r="7" fill="#fff" stroke="#2b1c20" stroke-width="2"/><circle cx="74" cy="-24" r="3" fill="#2b1c20"/><path d="M60,-36 L78,-34" stroke="#2b1c20" stroke-width="4" stroke-linecap="round"/><g class="wingf"><path d="M20,0 C10,-70 -30,-124 -76,-140 C-62,-120 -60,-110 -64,-100 C-48,-94 -46,-84 -50,-74 C-34,-70 -32,-58 -34,-48 C-18,-42 -16,-20 -14,10Z" fill="#8f5f42"/></g><path d="M-6,42 L-14,58 M10,40 L6,56" stroke="#f5b133" stroke-width="6" stroke-linecap="round"/><g class="sweat" fill="#8fd0ff"><circle cx="46" cy="-52" r="4"/><circle cx="32" cy="-44" r="3"/></g></g>`;
  const speed = (x, y, w, o = .3) => `<path d="M${x},${y} H${x + w}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${o}" class="spd" style="animation-delay:-${f(Math.abs(x * 7 + y * 3) % 23 / 10)}s"/>`;
  PAGES.push({
    id: 'driver', music: 'jingle', mouse: 'Wheeeee!', weather: { n: 40, wind: -420, fall: .6 },
    lines: ['With a little old {driver|santa}, so lively and quick,', 'I knew in a moment it must be St. Nick.', 'More [rapid|*Rapid* means fast.] than {eagles|eagle} his [coursers|*Coursers* are fast runners. He means the reindeer!] they came,', 'And he {whistled|santa}, and shouted, and called them by name;'],
    art: () => A.sky() + A.stars(31, 110) + A.split + A.moon(130, 170, 62) + [[-600, 200, 500], [1300, 130, 460], [560, 60, 380], [-200, 640, 520], [900, 730, 620], [300, 800, 700], [1500, 640, 500]].map(([x, y, w], i) => at(x, y, `<g data-tap="cloud"><path d="${blob(0, 0, w / 2, w * .11, 13, i + 2, .57, .1)}" fill="#8ea4e4" opacity=".34"/></g>`)).join('') + [[40, 380, 130], [-60, 460, 190], [10, 560, 120], [650, 180, 150], [760, 120, 90], [980, 330, 120], [560, 730, 200], [940, 640, 130], [-500, 300, 220], [-700, 520, 260], [1300, 420, 240], [1500, 250, 180]].map(a => speed(...a)).join('') +
      at(900, 474, `<g class="dbob" data-tap="deerx">${A.deer({ blanket: '#2f7a5c' })}</g>`, 1.02) + at(812, 524, `<g class="dbob" style="animation-delay:-.3s" data-tap="deerx">${A.deer()}</g>`, 1.1) +
      at(408, 566, `<path d="M118,-142 Q210,-60 330,-34 M130,-40 L322,-16" stroke="#5a2f1c" stroke-width="6" fill="none"/><g data-tap="mouse" class="mspot">${at(-150, -196, hit(40) + A.mouse({ scarf: true }), [-.72, .72], 0)}</g>${A.sleigh({ head: { turn: 10, look: 3, mouth: 'o' } })}${at(150, -120, `<g data-tap="lantern" class="lantern on"><path d="M-2,-20 Q10,-34 16,-18" stroke="#8a5a14" stroke-width="4" fill="none"/><g class="lg2"><circle cy="0" r="70" fill="url(#gWarmSoft)"/></g><path d="M-13,-16 H13 L16,16 H-16Z" fill="#ffd87a" stroke="#8a5a14" stroke-width="4"/><path d="M-10,-16 L0,-27 L10,-16Z" fill="#8a5a14"/>${hit(30)}</g>`, .9)}`, 1.5) +
      at(170, 700, `<g data-tap="eagle"><g class="eaglefly">${hit(100, 0, -20)}${eagle()}</g></g>`, 1.05),
    on: {
      santa(el, S) { Snd.whistle(); S.burst('note', S.pt('[data-part="head"]', .75, .72), 9); S.anim('[data-part="head"]', 'nod', 900); S.say(rot(S, 'w', ['Tweeeeet!', 'Ho ho! Faster!', 'Yippee!']), S.$('[data-part="head"]'), 1500); },
      eagle(el, S) { Snd.screech(); S.anim(el.firstElementChild, 'dash', 2600); S.burst('drop', S.pt(el, .7, .3), 12); S.say(rot(S, 'e', ['Wait… for… me!', 'How do they DO that?', 'I’m flapping as fast as I can!']), el, 2200); },
      deerx(el, S) { Snd.jingle(5); S.burst('star', el, 8); S.anim(el.firstElementChild, 'jump1', 700); },
      cloud(el, S) { S.anim(el.firstElementChild, 'jelly', 900); Snd.poof(); S.burst('smoke', el, 8); },
      lantern(el, S) { el.classList.toggle('on'); Snd.pop(); },
      sack(el, S) { const k = rot(S, 'tk', ['teddy', 'duck', 'ball', 'drum', 'top', 'boat']); Snd.pop(); const [x, y] = [290, 330]; const e = S.add(S.svg, `<g class="np"><g class="chute"><path d="M-52,-90 C-52,-150 52,-150 52,-90 Q34,-102 17,-90 Q0,-102 -17,-90 Q-34,-102 -52,-90Z" fill="${COLORS[S.st.tk % 5]}"/><path d="M-52,-90 L0,-44 L52,-90 M-17,-90 L0,-44 L17,-90" stroke="#fff" stroke-width="2" fill="none"/>${toy[k]()}</g></g>`); S.tween(e, 5200, u => `translate(${f(x - u * 420 - Math.sin(u * 3) * 60)},${f(y - Math.sin(Math.min(1, u * 5) * Math.PI / 2) * 140 + u * 640)}) rotate(${f(Math.sin(u * 14) * 10)})`, () => e.remove()); },
      sleighbody(el, S) { Snd.jingle(8); S.burst('star', el, 16, { w: 200 }); }
    }
  });

  /* ===== 6. call them by name ===== */
  const NM = ['Dasher', 'Dancer', 'Prancer', 'Vixen', 'Comet', 'Cupid', 'Donder', 'Blitzen'];
  const SAY = ['Zoom! First one there!', 'Watch me twirl!', 'High knees! High knees!', 'A vixen is a girl fox. Like my tail?', 'I’m named for a shooting snowball in space!', 'I love, love, LOVE Christmas!', 'BOOM! My name means thunder!', 'ZAP! My name means lightning!'];
  const LOOK = [
    { scarf: '#e0444a', blanket: '#e0444a' },
    { blanket: '#ff8ab0', eye: 'lash', back: `<path d="${A.scallop([[-46, -20], [-20, -36], [10, -36], [38, -26], [48, 6], [30, 26], [0, 32], [-30, 28], [-52, 10]], .56)}" fill="#ffb8d4" opacity=".9"/><path d="M-34,-42 C-12,-39 10,-37 26,-44 L28,-30 C8,-24 -14,-26 -34,-30Z" fill="#ff7aa8"/>` },
    { blanket: '#8a4fc0', headX: '<g transform="translate(84,-134) rotate(-8)"><path d="M0,0 C-20,-30 -14,-62 10,-74 C4,-56 18,-52 14,-34 C22,-30 14,-10 8,0Z" fill="#b78af0"/><path d="M4,0 C-4,-24 -2,-48 9,-66" stroke="#8a4fc0" stroke-width="3" fill="none"/><circle cy="0" cx="3" r="7" fill="#ffd05a"/></g>' },
    { fur: '#cf7a3e', dark: '#96502a', eye: 'lash', blanket: '#2f7a5c', tail: '<g class="vtail"><path d="M-60,-24 C-90,-70 -140,-60 -134,-20 C-130,8 -88,4 -60,-10Z" fill="#cf7a3e"/><path d="M-116,-52 C-142,-44 -142,-6 -118,-2 C-112,-14 -122,-20 -112,-28 C-122,-34 -112,-42 -116,-52Z" fill="#fff"/></g>' },
    { fur: '#7d6fae', dark: '#52478a', cream: '#e6e0ff', blanket: '#24326e', back: `<g fill="#ffe27a">${at(-14, -20, `<path d="${star5(8)}"/>`)}${at(12, -26, `<path d="${star5(6)}"/>`)}</g>`, tail: `<g class="ctl"><path d="M-58,-26 C-110,-56 -150,-40 -190,-62 C-160,-30 -170,-20 -196,-10 C-150,-6 -100,0 -58,-10Z" fill="#ffe27a" opacity=".55"/><path d="M-58,-24 C-100,-40 -130,-30 -160,-40 C-140,-20 -150,-16 -160,-6 C-120,-8 -90,-6 -58,-12Z" fill="#fff6d8" opacity=".9"/></g>` },
    { fur: '#d99a78', dark: '#a8674e', cream: '#ffe6dc', blanket: '#e8569a', back: '<g class="cwing"><path d="M0,-38 C-20,-90 -70,-96 -84,-72 C-70,-74 -70,-64 -78,-58 C-60,-58 -62,-48 -66,-42 C-46,-44 -20,-34 0,-30Z" fill="#fff" stroke="#e3d3ee" stroke-width="2"/></g><path d="M0,-6 C-14,-20 -8,-30 0,-22 C8,-30 14,-20 0,-6Z" fill="#fff" transform="translate(-4,2)"/>' },
    { fur: '#6f6478', dark: '#4a4256', cream: '#d8d0e4', blanket: '#3f4a78', antX: `<g class="dcl"><path d="${blob(76, -196, 54, 22, 9, 3)}" fill="#5a6494"/><path d="${blob(84, -202, 36, 14, 8, 6)}" fill="#7f8bc0"/></g>` },
    { fur: '#c99a4a', dark: '#8f6828', cream: '#fff0c8', blanket: '#2c2550', back: '<path d="M-8,-38 L-20,-20 H-8 L-16,-4 L10,-26 H-2 L6,-38Z" fill="#ffe04d"/>', headX: '<path d="M66,-122 L58,-146 L72,-134 L76,-156 L86,-134 L100,-150 L96,-130Z" fill="#ffe04d"/>' }
  ];
  PAGES.push({
    id: 'names', music: 'jingle', mouse: 'Giddyup, Cupid!', weather: { n: 36, wind: -120, fall: .7 },
    lines: ['“Now, {Dasher|deer:0}! now, {Dancer|deer:1}! now, {Prancer|deer:2} and {Vixen|deer:3}!', 'On, {Comet|deer:4}! on, {Cupid|deer:5}! on, {Donder|deer:6} and {Blitzen|deer:7}!', 'To the top of the porch! to the top of the wall!', 'Now {dash away! dash away! dash away all!|dash}”'],
    art: () => A.sky() + A.stars(41, 120) + A.split + A.cloud(-300, 200, 420, 80, 3) + A.cloud(1350, 300, 420, 80, 6) + A.cloud(480, 390, 700, 70, 9, '#fff', .1) +
      NM.map((n, i) => { const X = 98 + (i % 4) * 244, Y = i < 4 ? 226 : 560, r = i % 2 ? 18 : 0; return at(X, Y + r - (i < 4 ? 0 : 6), `<g data-tap="deer" data-i="${i}" class="nd"><rect x="-110" y="-190" width="260" height="310" fill="transparent"/><g class="ndj"><g class="dbob" style="animation-delay:-${f(i * .19)}s">${A.deer(LOOK[i])}</g></g>${at(24, 116, `<g class="tag"><path d="M-84,-24 H84 L72,0 L84,24 H-84 L-72,0Z" fill="#b32636"/><path d="M-66,-24 H66 V24 H-66Z" fill="#d5404a"/><text y="13" text-anchor="middle" font-family="'Berkshire Swash',serif" font-size="38" fill="#fff3da">${n}</text></g>`)}${i === 5 ? at(68, -190, `<g data-tap="mouse" class="mspot">${hit(44)}${A.mouse()}</g>`, .8) : ''}</g>`, .84); }).join('') +
      at(500, 752, `<g data-tap="dash" class="dashb"><rect x="-1" y="-1" width="2" height="2" fill="transparent"/></g>`) + '<rect class="flash np" x="-1000" y="-1000" width="3000" height="2800" fill="#fff" opacity="0"/>',
    enter(S) { S.st.song = []; S.after(5200, () => { if (!S.st.song.length) S.say('Every reindeer is a bell. Try Prancer, Prancer, Prancer…', S.$('[data-tap="deer"][data-i="2"]'), 4800); }); },
    on: {
      deer(el, S) {
        const i = +el.dataset.i, j = el.querySelector('.ndj'); S.anim(j, 'do' + i, 1100); Snd.bell(NOTES[i], 0, .26); Snd.jingle(2, .05, .06);
        const p = S.pt(j, .55, .5);
        if (i === 6) S.after(120, Snd.thunder); if (i === 7) { Snd.zap(); S.anim('.flash', 'zapf', 420); } if (i === 5) S.burst('heart', p, 14); else if (i === 4) S.burst('star', S.pt(j, .1, .5), 22, { dir: Math.PI, spread: .7, v: 300 }); else S.burst(i === 1 ? 'petal' : 'star', p, 10);
        const L = S.st.song; L.push(i); const J = [2, 2, 2, 2, 2, 2, 2, 4, 0, 1, 2], n = L.length;
        if (n >= J.length && J.every((v, k) => L[n - J.length + k] === v)) { L.length = 0; S.say('You played “Jingle Bells”!', el, 4200); S.after(500, Snd.fanfare); S.$$('.ndj').forEach((d, k) => S.after(500 + k * 90, () => { S.anim(d, 'do1', 1100); S.burst('star', d, 14); })); }
        else if (n >= 6 && J.slice(0, 6).every((v, k) => L[n - 6 + k] === v) && !S.st.tip) { S.st.tip = 1; S.say('Yes! Now Prancer, Comet, Dasher, Dancer, Prancer!', el, 4600); }
        else if (!(S.st['s' + i])) { S.st['s' + i] = 1; S.say(SAY[i], j, 2400); }
      },
      dash(el, S) { if (S.st.d) return; S.st.d = 1; Snd.whoosh(1.5); Snd.hooves(); Snd.jingle(16); S.$$('.ndj').forEach((d, k) => S.after(k * 70, () => { S.anim(d, 'dashoff', 2600); S.burst('star', d, 8, { dir: Math.PI, spread: .5, v: 340 }); })); S.after(3300, () => { S.st.d = 0; }); }
    }
  });

  /* ===== 7. up to the house-top ===== */
  const chuteToy = (k, x, y, c, d) => at(x, y, `<g data-tap="toyx" data-k="${k}" class="hop"><g class="floaty" style="animation-delay:-${d}s">${hit(60, 0, -60)}<path d="M-46,-84 C-46,-138 46,-138 46,-84 Q30,-94 15,-84 Q0,-94 -15,-84 Q-30,-94 -46,-84Z" fill="${c}"/><path d="M-46,-84 L0,-44 L46,-84 M-15,-84 L0,-44 L15,-84" stroke="#fff" stroke-width="2" fill="none"/>${toy[k]()}</g></g>`, .86);
  PAGES.push({
    id: 'up', music: 'jingle', mouse: 'Surf’s up!', weather: { n: 60, wind: 150, fall: .8 },
    lines: ['As {dry leaves|wind} that before the wild [hurricane|A *hurricane* is a giant windstorm.] fly,', 'When they meet with an [obstacle|An *obstacle* is something in the way, like a wall.], [mount to the sky|*Mount to the sky* means climb way up high.];', 'So up to the [house-top|The *house-top* is the roof.] the coursers they flew,', 'With the {sleigh|santa} full of {Toys|sack}, and St. Nicholas too.'],
    art: () => {
      const q = A.rnd(17), cols = ['#d9793a', '#c94f3a', '#e0a83c', '#a8623a', '#b8863a']; let lv = '';
      for (let i = 0; i < 34; i++) { const t = i / 34, X = 60 + t * 760 + (q() - .5) * 190, Y = 690 - t * 560 + (q() - .5) * 210; lv += at(X, Y, `<g class="leafy" style="animation-delay:-${f(q() * 4)}s;animation-duration:${f(3 + q() * 3)}s"><path d="${A.leafPath}" fill="${cols[i % 5]}" transform="scale(${f(1.1 + q() * 1.1)}) rotate(${f(q() * 360)})"/></g>`); }
      const curl = (d, k) => `<path d="${d}" stroke="#cfe0ff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".5" class="curl" pathLength="100" style="animation-delay:-${k}s"/>`;
      return A.sky() + A.stars(51, 100) + A.split + A.moon(860, 150, 66) + A.cloud(300, 90, 340, 60, 3) + A.cloud(-320, 260, 420, 80, 4) + A.cloud(1330, 220, 420, 80, 5) +
        A.hill('M-1000,700 C-500,600 0,740 400,690 C800,650 1200,720 2000,640', 'url(#gSnow4)') + [[-420, 690, 170], [-300, 690, 210], [1250, 690, 220], [1370, 690, 180]].map(([x, y, h]) => A.pine(x, y, h, { flat: '#22336f' })).join('') +
        at(0, 0, A.smoke(916, 312, 4)) + A.house(740, 930, 1.68) +
        A.hill('M-1000,790 C-500,740 0,810 420,780 C500,775 560,790 620,800', 'url(#gSnow2)') +
        curl('M-60,640 C160,600 300,520 420,420 C500,350 600,340 600,400 C600,440 548,440 552,404', 0) + curl('M-120,560 C100,540 240,420 340,300 C420,210 520,200 516,256 C512,292 468,288 472,260', 1.1) + curl('M-40,720 C200,700 420,640 520,560', 2) +
        `<g data-tap="wind"><path d="M0,760 L160,430 L760,60 L900,220 L560,560 L200,790Z" fill="transparent"/><g class="leaves">${lv}</g></g>` +
        at(168, 520, `<g class="climb">${A.team({ sleigh: { head: { turn: 8, look: 2 } }, n: 4 })}</g>`, .5, -21) +
        chuteToy('teddy', 330, 250, '#ff8ad0', 0) + chuteToy('ball', 128, 330, '#6fb7ff', 1.2) + chuteToy('drum', 505, 172, '#ffd84d', 2.1) +
        at(388, 566, `<g data-tap="mouse" class="mspot"><g class="surf">${hit(52)}<path d="M-58,16 C-30,30 30,30 62,10 C40,40 -30,46 -58,16Z" fill="#d9793a"/><path d="M-50,20 C-10,30 30,28 56,14" stroke="#8a4a22" stroke-width="3" fill="none"/>${at(0, -4, A.mouse({ scarf: true }), .9)}</g></g>`, .95, -12) +
        at(86, 690, `<g data-tap="puffer"><g class="puffer">${hit(90)}<path d="${blob(0, 0, 100, 66, 13, 6, .58, .06)}" fill="#7f97dd" transform="translate(0,7)"/><path d="${blob(0, 0, 100, 66, 13, 6, .58, .06)}" fill="#dbe6ff"/><circle cx="34" cy="16" r="26" fill="#f4b8c4" opacity=".75"/><circle cx="-24" cy="16" r="22" fill="#f4b8c4" opacity=".55"/><path d="M-22,-12 Q-14,-20 -6,-12 M26,-14 Q34,-22 42,-14" stroke="#33447f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-26,-28 L-6,-24 M24,-28 L44,-32" stroke="#33447f" stroke-width="6" stroke-linecap="round"/><ellipse cx="76" cy="12" rx="11" ry="13" fill="#33447f"/><path d="M96,2 Q130,-8 156,-28 M98,14 Q136,12 168,0" stroke="#dbe6ff" stroke-width="7" stroke-linecap="round" fill="none" class="tw"/></g></g>`);
    },
    on: {
      wind(el, S) { Snd.wind(); S.fx.gust = 700; S.anim('.leaves', 'swirl', 1900); S.burst('leaf', S.pt(el), 26, { w: 260, h: 200, dir: -.7, spread: 1.4, v: 520 }); },
      puffer(el, S) { S.anim(el.firstElementChild, 'huff', 1500); S.say('Whoooosh!', el, 1500); S.page.on.wind(S.$('[data-tap="wind"]'), S); S.after(300, () => S.anim('.climb', 'boost', 2200)); },
      santa(el, S) { Snd.ho(); S.anim('.climb', 'boost', 2200); S.say('Up, up, UP!', el, 1700); }, sleighbody(el, S) { S.page.on.santa(el, S); },
      sack(el, S) { Snd.pop(); S.burst('star', el, 18); S.say('Hold on tight, toys!', el, 1600); }
    }
  });

  /* ===== 8. down the chimney ===== */
  PAGES.push({
    id: 'chimney', music: 'jolly', mouse: 'Who’s dancing on my ceiling?', weather: null,
    lines: ['And then, [in a twinkling|*In a twinkling* means as fast as you can blink.], I heard on the roof', 'The prancing and [pawing|*Pawing* means scraping the ground with a foot.] of each little {hoof|hooves}.', 'As I drew in my head, and was {turning around|turner},', 'Down the chimney {St. Nicholas|drop} came with a [bound|A *bound* is a great big jump.].'],
    art: ({ names }) => {
      const cx = 236;
      return A.sky('gSkyD', -900, 300) + A.stars(61, 100, -800, 1800, -600, 200) + A.split + A.moon(560, 60, 40) +
        /* cutaway house: attic, floor, room */
        `<path d="M-1000,262 H2000 V470 H-1000Z" fill="#5a3a30"/><g stroke="#3b2420" stroke-width="9">${Array.from({ length: 26 }, (_, i) => `<path d="M${-960 + i * 118},262 V452"/>`).join('')}</g><path d="M-1000,262 H2000 V470 H-1000Z" fill="#1a0e1c" opacity=".42"/>
        <rect x="-1000" y="446" width="3000" height="26" fill="url(#gWood)"/><rect x="-1000" y="470" width="3000" height="230" fill="#643050"/><rect x="-1000" y="470" width="3000" height="230" fill="url(#pWall)"/><path d="M-1000,472 H2000 V488 H-1000Z" fill="#d9bf9f"/><path d="M-1000,676 H2000 V702 H-1000Z" fill="#a98a7c"/>
        <rect x="-1000" y="700" width="3000" height="1100" fill="url(#gFloor)"/><rect x="-1000" y="700" width="3000" height="1100" fill="url(#pPlank)"/>
        ${A.iwin(1130, 510, 120, 130)}${at(-160, 700, A.bookcase(0, 0), .5)}
        <g>${at(400, 446, `<rect x="-50" y="-60" width="100" height="60" rx="5" fill="#7a4a34"/><path d="M-50,-60 C-50,-88 50,-88 50,-60Z" fill="#8f5a3e"/><path d="M-30,-82 V0 M30,-82 V0" stroke="#e9b949" stroke-width="6"/><rect x="-9" y="-66" width="18" height="18" rx="3" fill="#e9b949"/>`)}${at(700, 446, toy.horse(), 1.5)}${at(842, 446, '<rect x="-44" y="-54" width="88" height="54" fill="#c79a66"/><path d="M-44,-54 L-20,-66 H64 L44,-54Z" fill="#dcb380"/><text y="-18" text-anchor="middle" font-family="Alegreya,serif" font-weight="700" font-size="21" fill="#6b3d28">old hats</text>')}
        <path d="M990,274 L940,310 M990,274 L960,336 M990,274 L994,346 M972,290 Q984,300 992,302 M956,304 Q976,322 993,326" stroke="#e8e0f0" stroke-width="2" fill="none" opacity=".6"/></g>
        ${at(556, 430, `<circle cx="-44" cy="-26" r="80" fill="url(#gWarmSoft)"/>${at(-46, 16, '<rect x="-4" y="-24" width="8" height="22" fill="#fff3dc"/><path d="M0,-40 C5,-32 4,-26 0,-25 C-4,-26 -5,-32 0,-40Z" fill="#ffd658"/><ellipse cy="0" rx="13" ry="4" fill="#e9b949"/>')}<g data-tap="mouse" class="mspot">${hit(48)}${A.mouse()}</g>`, 1)}
        ${at(884, 742, `<g class="xt">${A.xmasTree(0, 0, 1)}</g>`, .5)}
        ${A.rug(560, 756, 240, 34)}
        <path d="M${cx - 62},-900 M${cx - 70},112 H${cx + 70} V704 H${cx - 70}Z" fill="url(#pBrick)"/><path d="M${cx - 44},100 H${cx + 44} V704 H${cx - 44}Z" fill="url(#pSoot)"/><path d="M${cx - 44},100 H${cx + 44} V704 H${cx - 44}Z" fill="#0c060a" opacity=".45"/>
        <path d="M${cx - 112},556 H${cx - 44} V704 H${cx - 112}Z M${cx + 44},556 H${cx + 112} V704 H${cx + 44}Z" fill="url(#gCreamS)"/>
        <g class="flue"><g class="dropper" transform="translate(${cx},128)"><g data-tap="drop"><g class="dsanta">${hit(80, 0, -30)}<path d="M-40,40 C-52,-10 -30,-34 0,-34 C30,-34 52,-10 40,40Z" fill="url(#gRed)"/>${fluffy('M0,-26 V34', 12)}<path d="M-34,-14 Q-62,-30 -58,-62 M34,-14 Q62,-30 58,-62" stroke="#c92f3b" stroke-width="22" fill="none" stroke-linecap="round"/>${at(-58, -72, A.mitten(), .5, 180)}${at(58, -72, A.mitten(), .5, 180)}<path d="M-36,16 Q0,28 36,16 V26 Q0,38 -36,26Z" fill="#2a1a24"/><g data-part="head">${at(0, -72, A.santaHead(), .42)}</g></g></g></g></g>
        <path d="M${cx - 78},130 H${cx - 44} V262 H${cx - 78}Z M${cx + 44},130 H${cx + 78} V262 H${cx + 44}Z" fill="url(#pBrick)"/><path class="chfront" d="M${cx - 86},150 H${cx + 86} V178 H${cx - 86}Z" fill="#6d3636"/><g class="chfront">${fluffy(`M${cx - 82},150 H${cx + 82}`, 24)}</g>
        <path d="M${cx - 132},540 H${cx + 132} V560 H${cx - 132}Z" fill="url(#gCream)"/>${fluffy(`M${cx - 122},562 Q${cx - 62},596 ${cx},562 Q${cx + 62},596 ${cx + 122},562`, 17, '#2f8a63', '#154c3c', .36)}
        ${at(cx - 96, 566, `<g data-tap="stocking" data-i="0" class="sock">${A.stocking(0, names[0] || '')}</g>`, .56)}${at(cx + 90, 566, `<g data-tap="stocking" data-i="1" class="sock">${A.stocking(1, names[1] || '')}</g>`, .56)}
        <rect x="${cx - 130}" y="700" width="260" height="12" rx="4" fill="#b9a6ab"/>
        <path d="M-1000,236 H${cx - 80} V268 H-1000Z M${cx + 80},236 H2000 V268 H${cx + 80}Z" fill="#3a4a8c"/>${fluffy(`M-1000,236 H${cx - 84}`, 34)}${fluffy(`M${cx + 86},236 H2000`, 34)}
        <g data-tap="hooves"><rect x="340" y="80" width="660" height="150" fill="transparent"/>${at(452, 208, A.team({ sleigh: { santa: false }, gait: 'pra', glow: true }), .5)}</g>
        <g class="dfront"></g>${at(620, 752, `<g data-tap="turner"><g class="turner">${hit(110, 0, -130)}<path d="M-28,-34 V-4 M28,-34 V-4" stroke="#f8cda6" stroke-width="19" stroke-linecap="round"/><path d="M-44,-10 C-56,-4 -56,8 -44,8 H-14 V-8Z M44,-10 C56,-4 56,8 44,8 H14 V-8Z" fill="#8a2f4a"/><path d="M-34,-196 C-68,-150 -78,-90 -74,-32 C-30,-18 30,-18 74,-32 C78,-90 68,-150 34,-196Z" fill="#c5d8f7"/><path d="M-52,-160 C-60,-110 -60,-70 -56,-28 M-18,-192 V-23 M18,-192 V-23 M52,-160 C60,-110 60,-70 56,-28" stroke="#7fa6dc" stroke-width="5" fill="none"/><path d="M-30,-178 Q-84,-190 -98,-228 M30,-178 Q80,-168 96,-124" stroke="#a9c2ec" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="-100" cy="-238" r="13" fill="#f8cda6"/><circle cx="98" cy="-112" r="13" fill="#f8cda6"/>${at(0, -236, A.papaHead({ face: 'wow', turn: -12 }), 1)}</g></g>`, .86)}
        ${vig}`;
    },
    enter(S) { S.after(700, Snd.hooves); },
    on: {
      hooves(el, S) { Snd.hooves(); Snd.jingle(4, .2, .06); S.$$('[data-tap="hooves"] .dbob').forEach((d, i) => S.after(i * 60, () => S.anim(d.firstElementChild, 'jump1', 700))); S.burst('snow', S.pt(el, .5, .9), 22, { w: 300, h: 10 }); if (!S.st.h) { S.st.h = 1; S.say('Click, click, click!', el, 1700); } },
      drop(el, S) {
        if (S.st.busy) return; S.st.busy = 1; const d = S.$('.dropper');
        if (!S.st.dn) { Snd.whoosh(.9);[250, 480, 700].forEach(t => S.after(t, () => { Snd.thud(); S.burst('soot', d, 6); })); S.tween(d, 950, u => `translate(${236 + Math.sin(u * 22) * 9 * (1 - u)},${f(128 + 512 * u * u)}) rotate(${f(Math.sin(u * 20) * 9)})`, () => { Snd.thud(); Snd.poof(); S.burst('soot', d, 34, { v: 260, w: 60 }); S.anim('.turner', 'leap', 800); S.say('Down with a bound!', d, 2400); S.$('.dfront').appendChild(d); S.tween(d, 620, u => `translate(${f(236 + 118 * u)},${f(640 - Math.sin(u * Math.PI) * 90 + 34 * u)}) scale(${f(1 + .25 * u)})`, () => { S.st.busy = 0; S.st.dn = 1; Snd.ho(); }); }); }
        else { Snd.magic(); S.burst('star', d, 26); S.after(280, () => S.$('.flue').appendChild(d)); S.tween(d, 700, u => `translate(${f(354 - 118 * Math.min(1, u * 2.5))},${f(674 - 546 * Math.max(0, u - .3) / .7)}) scale(${f(1.25 - .25 * u)})`, () => { S.st.busy = 0; S.st.dn = 0; Snd.jingle(5); }); }
      },
      turner(el, S) { S.anim(el.firstElementChild, 'spinme', 900); Snd.gasp(); S.say(rot(S, 't', ['What’s that noise on the roof?', 'Somebody’s in my chimney!', 'Oh my nightcap!']), S.$('.turner .phead'), 2100); }
    }
  });

  /* ===== 9. dressed all in fur ===== */
  const smudge = (x, y, rx, ry, k) => at(x, y, `<path d="${blob(0, 0, rx, ry, 8, k, .58, .16)}" fill="#1f1418" opacity=".5"/>`, 1, k * 23 % 60, 'class="smudge"');
  PAGES.push({
    id: 'fur', music: 'jolly', mouse: 'All aboard!',
    lines: ['He was dressed all in {fur|santa}, from his head to his foot,', 'And his clothes were all [tarnished|*Tarnished* means dirty and not shiny anymore.] with [ashes and soot|*Ashes and soot* are the gray and black dust a fire leaves behind.];', 'A bundle of {Toys|sack} he had flung on his back,', 'And he looked like a [peddler|A *peddler* walked from town to town, selling things out of a big bag.] just opening his pack.'],
    art: ({ names }) => `<g transform="translate(560,650) scale(1.18) translate(-500,-645)">${A.room({ window: false })}${A.fireplace({ names, fire: 'off' })}${A.xmasTree(884, 700, .86)}</g>${A.rug(480, 770, 400, 52)}${glow(560, 640, 380, .22)}
      <g fill="#1f1418" opacity=".45" class="np"><ellipse cx="520" cy="712" rx="20" ry="8" transform="rotate(-20 520 712)"/><ellipse cx="470" cy="726" rx="20" ry="8" transform="rotate(-20 470 726)"/></g>
      ${at(392, 772, `<g data-tap="santa">${A.santa({ pack: at(-150, -70, `<g data-tap="sack"><g class="sackin">${A.sack()}</g></g>`, 1.22, -8), armL: 'M-90,-226 Q-140,-246 -150,-214', handL: [-150, -196], armR: 'M92,-226 Q158,-206 178,-262', handR: [182, -280], head: { look: 1 }, over: [[-60, -190, 26, 18, 1], [64, -160, 22, 28, 2], [-30, -86, 30, 16, 3], [72, -92, 24, 18, 4], [30, -230, 20, 14, 5], [-44, -330, 14, 10, 6], [40, -372, 20, 12, 7], [-10, -400, 18, 12, 8]].map(a => smudge(...a)).join('') })}</g>`, 1.02)}
      <g class="floor">${T('drum', 640, 764, 1.35)}${T('jack', 734, 748, 1.35)}</g>
      ${at(856, 764, `<g data-tap="mouse" class="mspot">${hit(62, 0, -30)}<g>${toy.train()}</g>${at(24, -48, A.mouse({ tail: false }), .62)}<path d="M4,-46 H38 V-41 H4Z" fill="#ffd05a"/><rect x="8" y="-24" width="26" height="16" fill="#2f7a5c"/></g>`, 1.6)}${vig}`,
    on: {
      santa(el, S) { const sm = S.$$('.smudge:not(.gone)'); if (sm.length) { const s = sm[Math.floor(Math.random() * sm.length)]; S.burst('soot', s, 12); s.classList.add('gone'); Snd.poof(); if (sm.length === 1) { S.after(300, () => { Snd.magic(); S.burst('star', el, 34, { w: 200, h: 300 }); S.say('Squeaky clean!', S.$('[data-part="head"]'), 2200); }); } else S.say(rot(S, 'c', ['Puff! Dust him off!', 'Achoo!', 'That chimney needs a broom.', 'Keep going!']), S.$('[data-part="head"]'), 1500); } else { S.$$('.smudge').forEach(s => s.classList.remove('gone')); Snd.poof(); S.burst('soot', el, 40, { w: 160, h: 260 }); S.say('Oops! More soot.', S.$('[data-part="head"]'), 1800); } },
      sack(el, S) {
        const L = ['teddy', 'ball', 'train', 'doll', 'trumpet', 'boat', 'top', 'horse', 'blocks', 'duck', 'gift', 'candy'], n = S.st.n = (S.st.n || 0) + 1, k = L[(n - 1) % L.length], P = [[560, 786], [690, 792], [90, 776], [780, 796], [610, 800], [40, 790], [930, 790], [150, 794], [500, 796], [840, 798], [220, 798], [720, 770]], [X, Y] = P[(n - 1) % 12];
        Snd.pop(); S.anim(el.firstElementChild, 'jelly', 900); const old = S.$(`.t${(n - 1) % 12}`); if (old) old.remove(); const e = S.add('.floor', `<g class="t${(n - 1) % 12}">${T(k, 0, 0, 1.3)}</g>`), [x0, y0] = [250, 470];
        S.tween(e, 850, u => `translate(${f(x0 + (X - x0) * u)},${f(y0 + (Y - y0) * u - Math.sin(u * Math.PI) * 260)}) rotate(${f((1 - u) * 300)})`, () => { Snd.thud(); S.burst('star', e, 8); if (k === 'horse') Snd.hooves(); if (k === 'trumpet') Snd.toot(); });
      }
    }
  });

  /* ===== 10. his eyes, how they twinkled ===== */
  const rose = (c, d) => `<g><path d="M-26,10 C-46,8 -50,26 -36,30 C-28,30 -24,20 -20,14Z M26,10 C46,8 50,26 36,30 C28,30 24,20 20,14Z" fill="#3f9a63"/><circle r="27" fill="${d}"/><path d="${blob(0, 0, 26, 26, 7, 3, .6, .05)}" fill="${c}"/><path d="M-14,-6 C-10,-20 12,-20 15,-4 C16,12 -4,18 -9,6 C-12,-4 4,-10 7,0" stroke="${d}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-20,8 C-14,22 14,24 21,6" stroke="${d}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`;
  PAGES.push({
    id: 'face', music: 'jolly', mouse: 'It’s so warm up here!',
    lines: ['His {eyes|eyes}—how they twinkled! his [dimples|*Dimples* are the little dents in your cheeks when you smile.] how merry!', 'His {cheeks|cheek:0} were like roses, his {nose|nose} like a cherry!', 'His [droll|*Droll* means funny, in a sweet way.] little {mouth|mouth} was drawn up like a bow,', 'And the {beard|beard} of his chin was as white as the snow;'],
    art: () => `<rect x="-1000" y="-1000" width="3000" height="2800" fill="#3a1b40"/><rect x="-1000" y="-1000" width="3000" height="2800" fill="url(#pWall)"/><circle cx="500" cy="400" r="820" fill="url(#gWarm)" opacity=".55"/>
      ${(() => { const q = A.rnd(77); let s = ''; for (let i = 0; i < 46; i++) s += `<circle cx="${f(-700 + q() * 2400)}" cy="${f(-500 + q() * 1500)}" r="${f(12 + q() * 34)}" fill="${['#ffd05a', '#ff8a5a', '#ff9ad5', '#8fd0ff', '#a6f0b8'][i % 5]}" opacity="${f(.12 + q() * .2)}" class="tw" style="animation-delay:-${f(q() * 5)}s"/>`; return s; })()}
      <path d="M160,1200 C170,860 330,760 500,760 C670,760 830,860 840,1200Z" fill="url(#gRed)"/>${fluffy('M190,840 Q500,700 810,840', 90)}
      ${at(500, 418, `<g class="bigface" data-tap="hat"><g class="tilt">${A.santaHead()}
        <g data-tap="beard"><path d="M-104,34 C-110,110 -60,160 0,166 C60,160 110,110 104,34 C80,60 40,70 0,70 C-40,70 -80,60 -104,34Z" fill="transparent"/></g>
        <g fill="none" stroke="#d8e0f6" stroke-width="3.500" stroke-linecap="round" class="np"><path d="M-62,84 q14,10 6,26 M-26,98 q12,12 2,28 M16,100 q12,12 2,28 M56,86 q12,10 4,24 M-4,76 q8,8 0,18"/></g>
        <g data-tap="cheek" data-i="0">${at(-49, 16, hit(24) + g('bloom', rose('#ff6a7e', '#c92f4b')), 1)}</g><g data-tap="cheek" data-i="1">${at(49, 16, hit(24) + g('bloom', rose('#ff8a9a', '#d0405c')), 1)}</g>
        <g class="np"><path d="M-66,2 q-6,8 -1,17 M66,2 q6,8 1,17" stroke="#d98f68" stroke-width="3" fill="none" stroke-linecap="round" class="dimple"/></g>
        <g data-tap="mouth">${at(0, 56, `<ellipse rx="26" ry="15" fill="transparent"/>${g('mbow', at(0, -4, A.bow(), .74))}`)}</g>
        <g data-tap="eyes">${at(-28, -18, hit(20) + g('twk', `<path d="${star4(26)}" fill="#fff6c8"/>`))}${at(28, -18, hit(20) + g('twk', `<path d="${star4(26)}" fill="#fff6c8"/>`))}</g>
        <g data-tap="nose">${at(0, 10, `${hit(20)}<g class="cherry"><path d="M2,-14 C8,-34 22,-42 34,-44" stroke="#4a7a36" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M20,-40 C30,-58 52,-54 56,-44 C44,-34 30,-34 20,-40Z" fill="#5fb35a"/><circle r="20" fill="url(#gCherry)"/><ellipse cx="-6" cy="-7" rx="6" ry="4" fill="#fff" opacity=".8"/></g>`)}</g>
        ${at(-58, -84, `<g data-tap="mouse" class="mspot">${hit(26)}<g class="peek">${A.mouse({ tail: false, cap: false })}</g></g>`, .56, -14)}<g class="np">${fluffy('M-88,-40 C-56,-68 56,-68 88,-40', 38, '#fff', '#b9c8ec', .4)}</g>
        ${at(-60, 74, `<g class="skier np"><g class="skirun"><path d="M-16,10 H18 q6,0 7,-5 M-14,14 H20" stroke="#3a55a8" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M-4,8 L0,-6 L6,8" stroke="#2b1c30" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M-5,-4 C-8,-18 8,-20 8,-6Z" fill="#e0444a"/><circle cx="3" cy="-20" r="6" fill="#f8d3ae"/><path d="M-4,-22 C-4,-32 10,-32 10,-22Z" fill="#2f7a5c"/><path d="M6,-10 L18,-6 L10,10" stroke="#e9b949" stroke-width="2" fill="none"/></g></g>`)}
      </g></g>`, 2.18)}`,
    on: {
      eyes(el, S) { S.anim(el, 'twinkle', 1500); Snd.sparkle(); S.$$('.twk').forEach(t => S.burst('star', t, 12)); },
      cheek(el, S) { S.$$('[data-tap="cheek"]').forEach(c => { c.classList.add('on'); S.burst('petal', c, 12); }); Snd.magic(); S.clear(S.st.ck); S.st.ck = S.after(4200, () => S.$$('[data-tap="cheek"]').forEach(c => c.classList.remove('on'))); },
      nose(el, S) { el.classList.add('on'); Snd.honk(); S.burst('star', el, 6); S.clear(S.st.ns); S.st.ns = S.after(4200, () => el.classList.remove('on')); if (!S.st.nn) { S.st.nn = 1; S.say('Honk! A cherry!', el, 1900); } },
      mouth(el, S) { el.classList.add('on'); Snd.pop(); S.after(120, Snd.boop); S.clear(S.st.mo); S.st.mo = S.after(4200, () => el.classList.remove('on')); if (!S.st.mm) { S.st.mm = 1; S.say('Tied up in a bow!', el, 1900); } },
      beard(el, S) { Snd.whoosh(1.2); S.burst('flake', el, 26, { w: 240, h: 100 }); S.anim('.skirun', 'ski', 2600); },
      hat(el, S) { S.anim('.tilt', 'nodbig', 1000); Snd.jingle(4); S.burst('snow', S.pt(el, .5, .3), 14, { w: 200 }); }
    }
  });

  /* ===== 11. a bowlful of jelly ===== */
  PAGES.push({
    id: 'jelly', music: 'jolly', mouse: 'Mmm. Strawberry!',
    lines: ['The stump of a {pipe|pipe} he held tight in his teeth,', 'And the {smoke|smoke}, it [encircled|*Encircled* means it went all the way around.] his head like a {wreath|smoke};', 'He had a broad face and a little round {belly|belly},', 'That shook when he laughed, like a bowlful of {jelly|bowl}.'].map((l, i) => i === 1 ? l.replace('{smoke|smoke}, it', '{smoke|smoke} it') : l),
    art: ({ names }) => {
      const n = 17, ring = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return `<path d="${blob(Math.cos(a) * 258, Math.sin(a) * 236, 62, 48, 9, i + 2, .58, .1)}" fill="${i % 2 ? '#e6ecff' : '#cfd9f7'}" opacity=".62"/>`; }).join('');
      return `<g transform="translate(500,560) scale(1.45) translate(-640,-520)">${A.room({ window: false, left: false })}${A.fireplace({ names, fire: 'on' })}${A.xmasTree(960, 690, .9)}</g><rect x="-1000" y="-1000" width="3000" height="2800" fill="#1a0e2c" opacity=".42" class="np"/>${glow(300, 560, 520, .3)}
      ${at(500, 958, `<g class="bsanta">${A.santa({ armL: 'M-92,-226 Q-176,-176 -120,-116', handL: [-112, -104], armR: 'M92,-226 Q176,-176 120,-116', handR: [112, -104], head: { pipe: true, mouth: 'smile' } }).replace('class="sbody"', 'class="sbody" data-tap="belly"').replace('data-part="head"', 'data-part="head" data-tap="laugh"')}</g>`, 1.75)}
      <g data-tap="smoke" class="smokering">${at(500, 340, `<g class="ring">${ring}</g><g class="holly">${A.wreath(246, { seed: 8 })}</g><circle r="250" fill="none" stroke="transparent" stroke-width="90"/>`)}</g><g data-tap="pipe"><rect x="582" y="430" width="100" height="104" rx="30" fill="transparent"/></g>
      ${at(872, 768, `<path d="M-100,0 H100 V14 H-100Z" fill="#8a5a40"/><path d="M-84,14 V400 M84,14 V400" stroke="#6b3d28" stroke-width="16"/><g data-tap="bowl">${hit(90, 0, -60)}<g class="bowlj"><path d="M-64,-54 C-70,-118 -34,-134 0,-134 C34,-134 70,-118 64,-54Z" fill="url(#gJelly)"/><path d="M-44,-70 C-46,-100 -30,-116 -12,-120" stroke="#ffd9e4" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="6" cy="-140" r="11" fill="url(#gCherry)"/></g><path d="M-82,-58 H82 C80,-20 44,0 0,0 C-44,0 -80,-20 -82,-58Z" fill="#dfeaff" stroke="#9fb6e6" stroke-width="3"/><path d="M-60,-40 q12,12 24,0 q12,12 24,0 q12,12 24,0 q12,12 24,0 q12,10 20,0" stroke="#6f8bd0" stroke-width="4" fill="none"/></g>`, .95)}
      ${at(800, 710, `<g data-tap="mouse" class="mspot">${hit(50)}${A.mouse()}<path d="M-34,6 L-52,-34" stroke="#cfd9f0" stroke-width="4" stroke-linecap="round"/><ellipse cx="-54" cy="-42" rx="8" ry="11" fill="#cfd9f0"/><ellipse cx="-54" cy="-45" rx="6" ry="6" fill="#ee4f7b"/></g>`, [-1, 1])}`;
    },
    on: {
      belly(el, S) { const n = S.st.n = (S.st.n || 0) + 1; S.anim(el, 'jelly', 950); S.anim('[data-part="head"]', 'nod', 900); Snd.boing(); S.after(200, Snd.ho); S.burst(n % 4 === 0 ? 'jelly' : 'star', el, n % 4 === 0 ? 26 : 8, { w: 200 }); S.anim('.bowlj', 'jelly', 950); S.say(n % 4 === 0 ? 'HO HO HO HO HO!' : 'Ho ho ho!', S.$('[data-part="head"]'), 1500); },
      laugh(el, S) { S.anim(el, 'nod', 900); Snd.ho(); S.say('Ho ho ho!', el, 1500); },
      bowl(el, S) { S.anim('.bowlj', 'jelly', 950); Snd.boing(); S.burst('jelly', S.pt(el, .5, .3), 14); S.after(250, () => S.anim('[data-tap="belly"]', 'jelly', 950)); },
      pipe(el, S) { Snd.poof(); S.burst('smoke', S.pt(el, .6, .2), 16); S.say('That was long ago. Now he just blows bubbles!', el, 3000); for (let i = 0; i < 5; i++) S.after(i * 160, () => { const b = S.add(S.svg, '<g class="np"><circle r="22" fill="#cfe9ff" opacity=".28"/><circle r="22" fill="none" stroke="#e6f3ff" stroke-width="2.500" opacity=".8"/><path d="M-13,-8 Q-8,-17 2,-17" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/></g>'), r = Math.random(); S.tween(b, 3600, u => `translate(${f(632 + Math.sin(u * 7 + r * 6) * 40 + r * 120 * u)},${f(440 - u * 520)}) scale(${f(.6 + r * .8)})`, () => { Snd.pop(); b.remove(); }); }); },
      smoke(el, S) { const o = el.classList.toggle('hol'); if (o) { Snd.magic(); S.burst('star', S.px(500, 340), 30, { w: 340, h: 320 }); S.say('Like a wreath!', S.px(500, 120), 1900); } else { Snd.poof(); S.burst('smoke', S.px(500, 340), 24, { w: 420, h: 360 }); } }
    }
  });

  /* ===== 12. a wink of his eye ===== */
  PAGES.push({
    id: 'wink', music: 'wish', mouse: 'Tee-hee! He can’t see me.',
    lines: ['He was chubby and plump, a right jolly old [elf|An *elf* is a small, magical person. Look at the points on his ears!],', 'And I {laughed|laugher} when I saw him, [in spite of myself|*In spite of myself* means “even though I was trying not to.”];', 'A {wink|winker} of his eye and a {twist of his head|winker},', 'Soon gave me to know I had nothing to [dread|To *dread* something is to be scared of it.];'],
    art: ({ names }) => `<g transform="translate(610,650) scale(1.12) translate(-500,-645)">${A.room({ right: true })}${A.fireplace({ names, fire: 'off' })}</g>${A.xmasTree(925, 716, .98)}${A.rug(520, 772, 380, 50)}${glow(620, 600, 420, .3)}
      ${at(612, 772, `<g data-tap="winker">${A.santa({ pack: at(120, -50, A.sack(), .95, 10), armL: 'M-90,-226 Q-160,-206 -168,-268', handL: [-170, -286], armR: 'M92,-226 Q146,-190 120,-128', handR: [114, -116], head: { turn: -9, look: -3 } })}</g>`, 1.02)}
      ${at(212, 780, `<g class="np"><path d="M-128,0 V-250 C-128,-318 128,-318 128,-250 V0Z" fill="#285a63"/></g>
        <g data-tap="laugher"><g class="lgh">${hit(90, 0, -330)}<path d="M-60,-236 C-70,-280 70,-280 60,-236Z" fill="#c5d8f7"/>${at(0, -326, A.papaHead({ face: 'laugh', turn: 9 }), 1.2)}${at(6, -400, `<g data-tap="mouse" class="mspot">${hit(40)}${A.mouse({ cap: false })}</g>`, .8)}</g></g>
        <g><path d="M-134,4 V-226 C-134,-286 134,-286 134,-226 V4Z" fill="#2f6e74"/><path d="M-108,-20 V-218 C-104,-262 104,-262 108,-218 V-20Z" fill="none" stroke="#1f4f56" stroke-width="5"/><g fill="#e9c674"><circle cx="-60" cy="-190" r="6"/><circle cx="0" cy="-202" r="6"/><circle cx="60" cy="-190" r="6"/><circle cx="-32" cy="-140" r="6"/><circle cx="32" cy="-140" r="6"/><circle cx="-60" cy="-90" r="6"/><circle cx="60" cy="-90" r="6"/><circle cx="0" cy="-90" r="6"/></g><path d="M-160,4 V-120 C-160,-150 -112,-150 -112,-120 V4Z M160,4 V-120 C160,-150 112,-150 112,-120 V4Z" fill="#3a828a"/><path d="M-150,4 V24 M150,4 V24" stroke="#5a3222" stroke-width="18" stroke-linecap="round"/></g>
        <g class="np"><path d="M-46,-256 q-10,20 0,30 M-32,-260 q-8,22 0,34 M-18,-262 q-6,22 2,32 M46,-256 q10,20 0,30 M32,-260 q8,22 0,34 M18,-262 q6,22 -2,32" stroke="#f8cda6" stroke-width="12" stroke-linecap="round" fill="none"/></g>`, .98)}
      ${at(420, 786, `<g data-tap="cat" class="hop">${hit(80, 0, -24)}${A.cat()}</g>`, .82)}${vig}`,
    enter(S) { S.after(1700, () => S.anim('[data-part="head"]', 'wink', 700)); },
    on: {
      winker(el, S) { const h = S.$('[data-part="head"]'); S.anim(h, 'wink', 900); S.anim(h, 'twist', 1100); Snd.chime(); S.burst('star', S.pt(h, .62, .5), 9); S.st.k = (S.st.k || 0) + 1; if (S.st.k % 3 === 1) S.say('Wink!', h, 1200); },
      laugher(el, S) { Snd.giggle(); S.anim(el.firstElementChild, 'shakeit', 1100); S.say(rot(S, 'l', ['Ha! Ha ha ha!', 'He looks so JOLLY!', 'Hee hee! I can’t stop!']), S.$('.lgh .phead'), 1800); S.after(500, () => S.anim('[data-part="head"]', 'wink', 700)); }
    }
  });

  /* ===== 13. filled all the stockings ===== */
  PAGES.push({
    id: 'fill', music: 'deck', mouse: 'For me? Thank you, Santa!',
    lines: ['He {spoke|nosego} not a word, but went straight to his work,', 'And filled all the {stockings|stocking}; then turned with a [jerk|A *jerk* here means a quick turn.],', 'And laying his finger [aside of|*Aside of* means next to.] his {nose|nosego},', 'And giving a nod, up the chimney he rose;'],
    art: ({ names }) => `<g transform="translate(392,410) scale(1.42) translate(-500,-430)">${A.room({ window: false, right: false })}${A.fireplace({ names, fire: 'off', tinySock: at(names.length > 4 ? 696 : 568, 352, `<g data-tap="mouse" class="mspot">${hit(30, 0, 14)}${A.tinyStocking(at(0, -2, A.mouse({ tail: false }), .5))}</g>`, 1.05) })}<g class="lift np" transform="translate(500,600)"><circle r="70" fill="url(#gWarmSoft)"/><path d="${star4(26)}" fill="#fff6c8"/></g></g>
      ${A.rug(520, 782, 460, 44)}${glow(392, 640, 400, .25)}
      <g class="stnick" transform="translate(842,784) scale(.96)"><g data-tap="nosego"><g class="jerk">${A.santa({ pack: at(140, -44, `<g class="sackin">${A.sack()}</g>`, 1, 10), armL: 'M-90,-226 Q-150,-216 -176,-262', handL: [-180, -276], armR: 'M92,-226 Q146,-190 120,-128', handR: [114, -116], head: { turn: -12, look: -3 }, over: `<g class="finger"><path d="M-84,-222 Q-168,-214 -84,-280" stroke="#a11f31" stroke-width="52" fill="none" stroke-linecap="round"/><path d="M-84,-222 Q-168,-214 -84,-280" stroke="#d13a42" stroke-width="44" fill="none" stroke-linecap="round"/>${at(-78, -284, fluffy('M-12,-8 L10,12', 22))}<circle cx="-60" cy="-296" r="18" fill="#2f7a5c"/><path d="M-54,-302 L-31,-319" stroke="#2f7a5c" stroke-width="13" stroke-linecap="round"/></g>` })}</g></g></g>${vig}`,
    enter(S) { S.st.full = new Set(); S.after(3800, () => { if (!S.st.any) S.say('Tap the stockings to help Santa fill them!', S.$('.sock'), 4200); }); },
    on: {
      stocking(el, S) {
        if (S.st.gone) { S.anim(el, 'go', 800); Snd.jingle(4); return S.say('Full to the top!', el, 1500); }
        S.st.any = 1; const i = el.dataset.i, c = +(el.dataset.c || 0); if (c > 2) { S.anim(el, 'go', 800); Snd.jingle(4); return S.say('Full to the top!', el, 1500); } el.dataset.c = c + 1;
        const L = [['teddy', 'candy', 'orange'], ['doll', 'trumpet', 'duck'], ['ball', 'candy', 'train'], ['top', 'boat', 'teddy'], ['drum', 'candy', 'doll']][i % 5], k = L[c], from = [700, 520], [tx, ty] = S.pt(el, .32, .06), m = S.svg.getScreenCTM(), X = (tx - m.e) / m.a, Y = (ty - m.f) / m.d;
        Snd.whoosh(.5); S.anim('.sackin', 'jelly', 900); const e = S.add(S.svg, `<g class="np">${toy[k]()}</g>`);
        S.tween(e, 720, u => `translate(${f(from[0] + (X - from[0]) * u)},${f(from[1] + (Y - from[1]) * u - Math.sin(u * Math.PI) * 190)}) rotate(${f(u * 360)}) scale(${f(1.5 - .3 * u)})`, () => {
          e.remove(); Snd.pop(); S.burst('star', el, 12); S.anim(el, 'go', 800); S.add(el.querySelector('.skfill'), at([-15, 13, 0][c], [6, 8, 0][c], g('go pop', toy[k]()), .8, [-10, 14, 2][c]));
          if (c === 2) { S.st.full.add(i); Snd.chime(); if (S.st.full.size === S.$$('.sock').length) S.after(700, () => { S.st.ready = 1; Snd.sparkle(); S.anim('.jerk', 'jerky', 900); S.after(350, () => S.$('.stnick').classList.add('nosed')); S.after(900, () => S.say('All full! Now tap Santa’s nose…', S.$('.stnick [data-part="head"]'), 5000)); }); }
        });
      },
      nosego(el, S) {
        if (S.st.gone) return; const h = S.$('.stnick [data-part="head"]');
        if (!S.st.ready) { S.anim(h, 'nope', 900); Snd.boop(); return S.say(rot(S, 'np', ['(He points at the stockings.)', '(Not a word. He’s busy!)', '(Shhh! Fill them all first.)']), h, 2000); }
        S.st.gone = 1; const s = S.$('.stnick'); S.anim(h, 'nod', 700); Snd.magic(); S.burst('star', h, 30);
        S.after(650, () => { Snd.whoosh(1); S.tween(s, 800, u => { const e = u * u * (3 - 2 * u); return `translate(${f(842 - 450 * e)},${f(784 - 90 * e - Math.sin(u * Math.PI) * 60)}) scale(${f(.96 - .72 * e)}) rotate(${f(-20 * e)})`; }, () => {
          s.style.display = 'none'; Snd.poof(); const lf = S.$('.lift'); lf.style.opacity = 1; S.burst('soot', lf, 14); Snd.magic();
          S.tween(lf, 1500, u => { if (Math.random() < .6) S.burst('star', lf, 3); return `translate(500,${f(600 - u * u * 760)}) scale(${f(1 + u * .3)})`; }, () => { lf.style.opacity = 0; Snd.jingle(12); Snd.hooves(); S.say('Up the chimney he rose!', S.px(392, 120), 3200); $next(); });
        }); });
      }
    }
  });
  const $next = () => { const n = document.querySelector('#next'); if (n) n.classList.add('ready'); };

  /* ===== 14. to all a good night ===== */
  const CONST = {
    orion: { n: 'Orion the hunter' + ([11, 0, 1, 2].includes(new Date().getMonth()) ? '. He’s in the real sky tonight, too!' : ''), p: [[-26, -58], [24, -50], [-2, -78], [-12, 4], [0, -1], [12, -7], [-18, 56], [32, 50]], l: [[0, 2], [2, 1], [0, 3], [1, 5], [3, 4], [4, 5], [3, 6], [5, 7], [6, 7]], b: [0, 7] },
    dipper: { n: 'The Big Dipper', p: [[-92, -6], [-60, -20], [-38, -14], [-12, -8], [-4, 18], [36, 22], [40, -12]], l: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]], b: [6] },
    cass: { n: 'Cassiopeia the queen', p: [[-46, -14], [-24, 16], [0, -6], [24, 20], [46, -12]], l: [[0, 1], [1, 2], [2, 3], [3, 4]], b: [2] }
  };
  const constel = (k, x, y, s = 1) => { const c = CONST[k]; return at(x, y, `<g data-tap="constel" data-k="${k}" class="constel">${hit(k === 'dipper' ? 80 : 78, k === 'dipper' ? -26 : 0)}<path d="${c.l.map(([a, b]) => `M${c.p[a]} L${c.p[b]}`).join(' ')}" pathLength="1" class="cline"/>${c.p.map((p, i) => `<path transform="translate(${p})" d="${star4(c.b.includes(i) ? 9 : 6.500)}" fill="${k === 'orion' && i === 0 ? '#ffc9a0' : k === 'orion' && i === 7 ? '#cfe0ff' : '#fff8e0'}" class="tw" style="animation-delay:-${i * .7}s"/>`).join('')}</g>`, s); };
  const thistle = (x, y, h, k, s = 1) => at(x, y, `<path d="M0,0 C${k * 12},${-h * .4} ${-k * 8},${-h * .7} 0,${-h}" stroke="#4f7a62" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M${k * 3},${-h * .35} C${k * 34},${-h * .42} ${k * 48},${-h * .34} ${k * 62},${-h * .44} C${k * 46},${-h * .24} ${k * 24},${-h * .24} ${k * 3},${-h * .3}Z M${-k * 1},${-h * .58} C${-k * 30},${-h * .66} ${-k * 40},${-h * .58} ${-k * 52},${-h * .68} C${-k * 40},${-h * .48} ${-k * 18},${-h * .5} 0,${-h * .54}Z" fill="#4f7a62"/>${at(0, -h, `<g data-tap="thistle">${hit(46, 0, -22)}<g class="thf"><path d="${blob(0, -30, 36, 30, 12, 4, .6, .1)}" fill="#fff" opacity=".92"/><g stroke="#d5dcf4" stroke-width="2" stroke-linecap="round">${Array.from({ length: 11 }, (_, i) => { const a = -Math.PI + i * Math.PI / 10; return `<path d="M0,-12 L${f(Math.cos(a) * 34)},${f(-24 + Math.sin(a) * 30)}"/>`; }).join('')}</g></g><path d="M-15,-14 C-20,6 -10,14 0,14 C10,14 20,6 15,-14 C6,-8 -6,-8 -15,-14Z" fill="#5f8f72"/><path d="M-12,-8 L-4,8 M12,-8 L4,8 M0,-10 V10" stroke="#3f6a54" stroke-width="2.500"/></g>`)}`, s);
  PAGES.push({
    id: 'away', music: 'silent', mouse: 'Good night, big moon!', weather: { n: 30, wind: 14, fall: .5 },
    lines: ['He sprang to his sleigh, to his team gave a {whistle|flyer},', 'And away they all flew like the {down of a thistle|thistle}.', 'But I heard him [exclaim|To *exclaim* is to call out loudly.], [ere|*Ere* is an old word for “before.”] he drove out of sight,', '“{Happy Christmas to all, and to all a good-night|flyer}.”'],
    art: () => A.sky('gSkyD', -900, 700) + A.stars(71, 190) + A.split + A.moon(150, 150, 62) + constel('orion', 330, 210, 1.05) + constel('cass', 500, 72, 1) + constel('dipper', 880, 452, .95) +
      A.hill('M-1000,600 C-500,500 -100,600 300,560 C700,520 1000,600 1400,540 C1700,500 1900,560 2000,530', 'url(#gSnow4)') + [[-500, 590, 150], [-380, 580, 120], [560, 560, 90], [1050, 580, 120], [1300, 560, 160], [1420, 556, 130]].map(([x, y, h]) => A.pine(x, y, h, { flat: '#1c2a62' })).join('') +
      A.hill('M-1000,660 C-400,580 100,680 500,630 C900,590 1300,680 2000,620', 'url(#gSnow3)') + [[215, 662, .34], [330, 672, .3], [640, 648, .32], [760, 650, .36], [905, 662, .3], [-160, 650, .4], [1180, 664, .4], [1340, 668, .34]].map(([x, y, s]) => A.house(x, y, s)).join('') + at(480, 652, '<path d="M-44,0 V-70 H44 V0Z M-14,-70 V-120 L0,-170 L14,-120 V-70Z" fill="#46568f"/><path d="M-52,-68 L0,-100 L52,-68Z" fill="#fff"/><path d="M-9,0 V-24 a9,9 0 0 1 18,0 V0Z M-32,-22 V-40 a6,6 0 0 1 12,0 V-22Z M20,-22 V-40 a6,6 0 0 1 12,0 V-22Z" fill="#ffd06a"/><path d="M0,-170 V-188 M-7,-181 H7" stroke="#ffe9a8" stroke-width="4"/>') + [[270, 690, 90], [570, 674, 80], [840, 680, 100], [980, 690, 130]].map(([x, y, h]) => A.pine(x, y, h, {})).join('') +
      `<path d="M-60,740 C150,640 330,520 520,430 C560,410 600,396 640,372" stroke="#ffe9a8" stroke-width="9" stroke-dasharray=".1 17" stroke-linecap="round" fill="none" opacity=".75" class="tw"/>` +
      `<g data-tap="flyer"><g class="flyer">${at(664, 336, `${A.team({ glow: true })}<rect x="-180" y="-260" width="1200" height="340" fill="transparent"/>`, .285, -19)}</g></g>` +
      A.hill('M-1000,740 C-500,690 0,760 400,730 C800,706 1200,760 2000,720', 'url(#gSnow2)') + thistle(78, 800, 250, 1, 1.05) + thistle(170, 812, 180, -1, .95) + thistle(930, 806, 230, -1, 1.05) + thistle(-90, 800, 220, 1) + thistle(1080, 800, 200, 1) + thistle(1220, 800, 250, -1) +
      at(430, 520, `<g data-tap="mouse" class="mspot"><g class="floaty">${hit(60, 0, -20)}<path d="M0,-6 V-60" stroke="#f1ecff" stroke-width="3"/><g stroke="#fff" stroke-width="2.600" stroke-linecap="round">${Array.from({ length: 13 }, (_, i) => { const a = -Math.PI + i * Math.PI / 12; return `<path d="M0,-60 L${f(Math.cos(a) * 42)},${f(-66 + Math.sin(a) * 34)}"/>`; }).join('')}</g>${at(8, 12, A.mouse(), .9)}</g></g>`, .9) + A.sparkSnow(8, 24, -400, 1400, 750, 820),
    enter(S) { S.after(900, () => Snd.whistle()); S.after(1700, () => Snd.jingle(9, 0, .08)); },
    on: {
      flyer(el, S) { S.anim('.flyer', 'zip', 2400); Snd.jingle(14); Snd.whoosh(1.3); S.after(500, Snd.ho); S.burst('star', el, 26, { dir: Math.PI * .85, spread: .9, v: 320 }); S.say('Happy Christmas to all, and to all a good night!', el, 4000); },
      thistle(el, S) { S.anim(el.querySelector('.thf'), 'blown', 3200); Snd.whoosh(1); for (let i = 0; i < 3; i++) S.after(i * 150, () => S.burst('seed', S.pt(el, .5, .3), 12, { dir: -.9, spread: 1.5, v: 200 })); },
      constel(el, S) { el.classList.add('on'); Snd.sparkle(); S.burst('star', el, 12, { w: 120, h: 100 }); S.say(CONST[el.dataset.k].n, el, 3200); S.st.c = (S.st.c || new Set()).add(el.dataset.k); if (S.st.c.size === 3 && !S.st.sh) { S.st.sh = 1; S.after(1500, () => { Snd.magic(); const e = S.add(S.svg, '<g class="np"><path d="M0,0 L-170,-62" stroke="#fff6c8" stroke-width="5" stroke-linecap="round" opacity=".7"/><path d="' + star4(17) + '" fill="#fff"/></g>'); S.tween(e, 1300, u => `translate(${f(-100 + u * 1300)},${f(20 + u * 430)})`, () => e.remove()); S.say('A shooting star! Make a wish.', S.px(500, 260), 3000); }); } }
    }
  });

  /* ===== the end ===== */
  PAGES.push({
    id: 'end', music: 'wish', weather: { n: 50, wind: 5, fall: .6 },
    html: ({ names, mice }) => `<h1>The End</h1><div class="by">${mice.size >= 14 ? 'You found all 14 mice! Tap one and the whole choir sings.' : mice.size ? `You found ${mice.size} of the 14 mice. The rest are still hiding!` : 'Did you know there’s a mouse hiding on every page?'}</div><button class="big alt" data-do="night">Good night…</button><button class="big" data-do="again">Read it again</button>`,
    art: ({ mice }) => {
      const spots = []; for (let r = 0; r < 3; r++) { const n = [6, 5, 3][r]; for (let i = 0; i < n; i++) spots.push([500 + (i - (n - 1) / 2) * 112, 760 - r * 62, r]); }
      const cols = ['#d5323e', '#2f7a5c', '#3f7fc4', '#8a4fc0', '#d9793a'];
      return A.sky() + A.stars(81, 150) + A.split + A.moon(812, 176, 88) + A.cloud(180, 120, 300, 54, 3) + A.cloud(1250, 220, 420, 80, 5) + A.cloud(-280, 180, 380, 70, 6) +
        A.hill('M-1000,560 C-600,450 -200,560 100,520 C500,480 800,560 1100,510 C1500,450 1800,540 2000,500', 'url(#gSnow4)') + A.hill('M-1000,640 C-400,570 100,650 500,610 C900,580 1400,650 2000,600', 'url(#gSnow3)') +
        A.smoke(586, 262, 5) + A.house(500, 640, .98, {}) + A.pine(116, 690, 300, { tap: 'pine', lights: true }) + A.pine(-240, 690, 320) + A.pine(-420, 690, 250) + A.pine(1190, 700, 340) + A.pine(1370, 700, 260) + A.pine(830, 676, 250, { tap: 'pine', lights: true }) + A.pine(955, 700, 310, { tap: 'pine', lights: true }) +
        A.hill('M-1000,690 C-500,640 0,700 400,672 C800,650 1200,700 2000,670', 'url(#gSnow2)') + A.snowman(236, 742, .8) +
        `<g class="stand">${[[3, 196], [5, 300], [6, 356]].map(([n, w], r) => `<path d="M${500 - w},${656 + r * 62} H${500 + w} V${664 + r * 62 + 40} H${500 - w}Z" fill="${['#8fa6de', '#a9bcec', '#c3d1f6'][r]}"/>${fluffy(`M${500 - w + 8},${658 + r * 62} H${500 + w - 8}`, 24)}`).join('')}</g>` +
        spots.map(([x, y, r], i) => { const id = i + 1, ok = mice.has(id); return at(x, y - 24, `<g data-tap="singer" data-i="${i}" class="singer ${ok ? 'ok' : ''}">${hit(48)}${ok ? `<g class="hopm">${A.mouse()}<path d="M-26,18 L-8,12 L10,18 V34 L-8,28 L-26,34Z" fill="${cols[i % 5]}"/><path d="M-8,12 V28" stroke="#fff" stroke-width="2"/></g>` : '<g class="ghost" fill="#8ba1da" stroke="#dfe8ff" stroke-width="2" stroke-linejoin="round" opacity=".8"><path d="M-14,14 C-20,-10 0,-22 16,-14 C32,-6 34,16 22,18 L-8,18Z"/><circle cx="-26" cy="-24" r="10.500"/><circle cx="-3" cy="-25" r="11.500"/><path d="M-40,-2 C-38,-20 -22,-26 -8,-20 C4,-14 4,2 -8,8 C-20,12 -34,8 -40,-2Z"/><text x="-20" y="4" font-family="Alegreya,serif" font-weight="700" font-size="22" fill="#fff" stroke="none" text-anchor="middle">?</text></g>'}</g>`, .98); }).join('') + A.sparkSnow(3, 26, -500, 1500, 700, 800);
    },
    enter(S) { S.st.ps = [8, 9, 10, 11, 12, 13].length; if (S.mice.size >= 14) S.after(900, () => S.page.on.choir(S)); },
    on: {
      singer(el, S) { const i = +el.dataset.i; if (!el.classList.contains('ok')) { Snd.boop(); return S.say(`Still hiding on page ${i + 1}!`, el, 1700); } S.anim(el.querySelector('.hopm'), 'go', 700); S.burst('note', el, 3); if (S.mice.size >= 14 && !S.st.sing) return S.page.on.choir(S); if (!S.st.sing) Snd.box(['C5', 'D5', 'E5', 'F5', 'G5', 'A5', 'B5', 'C6', 'D6', 'E6', 'F6', 'G6', 'A6', 'C7'][i], 0, .26); },
      choir(S) {
        if (S.st.sing) return; S.st.sing = 1; const M = [['G4', 1], ['C5', 1], ['C5', .5], ['D5', .5], ['C5', .5], ['B4', .5], ['A4', 1], ['A4', 1], ['A4', 1], ['D5', 1], ['D5', .5], ['E5', .5], ['D5', .5], ['C5', .5], ['B4', 1], ['G4', 1], ['G4', 1], ['E5', 1], ['E5', .5], ['F5', .5], ['E5', .5], ['D5', .5], ['C5', 1], ['A4', 1], ['G4', .5], ['G4', .5], ['A4', 1], ['D5', 1], ['B4', 1], ['C5', 2]];
        const m = S.$$('.singer.ok .hopm'); let t = 0; M.forEach(([n, d], k) => { S.after(t * 380, () => { const h = Snd.hz(n); Snd.tone(h * 2, 0, d * .36, { vol: .14, a: .03, type: 'triangle', vib: 8, vibHz: 6 }); Snd.box(h, 0, .13); Snd.tone(h * 1.5, 0, d * .34, { vol: .04, a: .03 }); const e = m[k % m.length], e2 = m[(k + 7) % m.length]; S.anim(e, 'go', 600); S.anim(e2, 'go', 600); S.burst('note', e, 1); }); t += d; });
        S.after(t * 380 + 300, () => { S.st.sing = 0; Snd.fanfare(); m.forEach(e => S.burst('star', e, 6)); });
      }
    },
    night(S, dim) { const w = S.$$('.hwin.lit'); Snd.init(); w.forEach((e, i) => S.after(500 + i * 650, () => { e.classList.remove('lit'); Snd.tone(300, 0, .06, { vol: .12 }); })); S.$$('.pine.lit').forEach(p => p.classList.remove('lit')); const b = document.querySelector('#bMusic'); if (!b.classList.contains('on')) b.click(); S.after(300, () => Snd.music.start('silent')); S.page.music = 'silent'; S.after(900, () => S.say(S.names.length ? S.names.map(n => `Good night, ${n}.`).join(' ') : 'Good night, sleep tight.', S.$('[data-tap="moon"]'), 6500)); S.after(6200, dim); }
  });
  PAGES.forEach(p => { const e = p.enter; p.enter = S => { setClock(S); if (e) e(S); }; });
})();
