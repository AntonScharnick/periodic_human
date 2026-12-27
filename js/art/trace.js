// Illustrations: the trace essentials.
(() => {
  const HE = window.HE;
  const { Art, r1, rng, regular } = HE.kit;
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const ease = (v) => v * v * (3 - 2 * v);
  const phase = (u, from, to) => ease(clamp((u - from) / (to - from)));
  const fix = (v) => Math.round(v * 100) / 100;
  const arrow = (d, color, extra = '') =>
    `<path d="${d}" stroke="${color}" stroke-width="2.5" stroke-dasharray="6 7" fill="none" stroke-linecap="round" ${extra}><animate attributeName="stroke-dashoffset" from="26" to="0" dur="1.2s" repeatCount="indefinite"/></path>`;

  // Porphyrin (haem) or corrin macrocycle: four pyrroles around a metal.
  const macrocycle = (a, cx, cy, { skip = null, ring = '#d7ddf5' } = {}) => {
    const P = (deg, r, ox = cx, oy = cy) => [ox + Math.cos((deg * Math.PI) / 180) * r, oy + Math.sin((deg * Math.PI) / 180) * r];
    const rings = [45, 135, 225, 315].map((th) => {
      const [px, py] = P(th, 74);
      return { th, n: P(th + 180, 28, px, py), a1: P(th + 108, 28, px, py), a2: P(th + 252, 28, px, py), b1: P(th + 36, 28, px, py), b2: P(th + 324, 28, px, py) };
    });
    let s = '';
    const nitro = [], carbon = [];
    for (const g of rings) {
      const pts = [g.n, g.a1, g.b1, g.b2, g.a2];
      s += `<path d="M${pts.map((p) => p.map(r1).join(' ')).join('L')}Z" fill="${ring}" fill-opacity=".12"/>`;
      pts.forEach((p, i) => (s += a.bond(...p, ...pts[(i + 1) % 5], { w: 4, order: i === 2 ? 2 : 1 })));
      for (const b of [g.b1, g.b2]) {
        const end = [b[0] + (b[0] - cx) * 0.24, b[1] + (b[1] - cy) * 0.24];
        s += a.bond(...b, ...end, { w: 3 });
        carbon.push([...end, 5]);
      }
      s += `<line x1="${r1(g.n[0])}" y1="${r1(g.n[1])}" x2="${cx}" y2="${cy}" stroke="#ffd59a" stroke-width="2.5" stroke-dasharray="3 5" stroke-linecap="round"/>`;
      nitro.push(g.n);
      carbon.push([...g.a1, 8], [...g.a2, 8], [...g.b1, 8], [...g.b2, 8]);
    }
    for (const phi of [0, 90, 180, 270]) {
      const from = rings.find((g) => g.th === (phi + 315) % 360), to = rings.find((g) => g.th === (phi + 45) % 360);
      // With the alpha vertex facing this bridge on each neighbour
      const p1 = from.a2, p2 = to.a1;
      if (phi === skip) { s += a.bond(...p1, ...p2, { w: 4 }); continue; }
      const m = P(phi, 90);
      s += a.bond(...p1, ...m, { w: 4, order: 2 }) + a.bond(...m, ...p2, { w: 4 });
      carbon.push([...m, 8]);
    }
    s += carbon.map(([x, y, r]) => a.atom(x, y, r, '#8b93ad')).join('');
    s += nitro.map(([x, y]) => a.atom(x, y, 12, '#4f8dff', 'N', { size: 12 })).join('');
    return s;
  };

  // Manganese superoxide dismutase inside a mitochondrion.
  HE.art.Mn = (color) => {
    const a = new Art(color);
    a.add(a.glow(320, 244, 300, '#ff9d45', 0.14));
    const outer = 'M80 240C80 148 196 108 322 114C456 122 570 150 564 248C560 342 448 376 330 372C206 368 80 332 80 240Z';
    a.add(`<path d="${outer}" fill="${a.radial([[0, '#9c4517'], [0.75, '#7a320f'], [1, '#541f08']])}" stroke="#ffb067" stroke-width="10"/>`);
    a.add('<path d="M106 240C106 196 126 168 158 154L166 210Q178 236 190 210L196 142Q218 134 240 134L246 182Q258 208 270 182L274 132L314 134L320 170Q332 192 344 170L350 134Q370 136 392 140L396 190Q408 216 420 190L428 150Q470 158 504 176L490 222Q490 250 516 232L532 200C542 216 544 232 540 252C534 290 518 310 492 326L480 278Q468 254 456 278L456 338Q432 348 410 350L404 306Q392 280 380 306L374 354L332 354L326 318Q314 296 302 318L296 352Q270 350 248 344L246 300Q234 274 222 300L214 336Q176 326 152 306L166 268Q170 242 146 252L114 280C108 266 106 254 106 240Z" fill="#c0601f" fill-opacity=".35" stroke="#ffc58a" stroke-width="3.5" stroke-linejoin="round"/>');

    const parts = [[292, 228, '#39b8a6'], [348, 228, '#2a9488'], [292, 268, '#2a9488'], [348, 268, '#39b8a6']];
    parts.forEach(([x, y, c], i) => a.add(a.blob(x, y, 34, { seed: 40 + i, wobble: 0.1, fill: a.sphereFill(c) })));
    [[302, 236], [338, 236], [302, 262], [338, 262]].forEach(([x, y], i) => {
      a.add(a.glow(x, y, 20, color, 0.9, a.pulse('r', '14;24;14', 1.6, i * 0.4)));
      a.add(a.atom(x, y, 11, color, 'Mn', { size: 10 }));
    });

    const radical = () => `${a.glow(0, 0, 24, '#ff3d5a', 0.9)}<path d="M-20 0L-13 -4L-14 -13L-5 -11L0 -19L5 -11L14 -13L13 -4L20 0L13 4L14 13L5 11L0 19L-5 11L-14 13L-13 4Z" fill="#ff5a6e" opacity=".35"/>` +
      a.atom(-6, 0, 8, '#ff4d5f', 'O', { size: 9 }) + a.atom(6, 0, 8, '#ff4d5f', 'O', { size: 9 }) + '<circle cx="12" cy="-10" r="3" fill="#fff"/>';
    a.add(a.flow('M20 110C110 150 200 214 282 240', { n: 3, dur: 3.6, make: radical }));
    a.add(a.flow('M28 372C110 340 200 290 282 262', { n: 2, dur: 3.6, make: radical }));
    const badge = (txt, fill, w) => () => `<rect x="${-w / 2}" y="-13" width="${w}" height="26" rx="13" fill="${fill}"/>` + a.text(0, 5, txt, { size: 13, fill: '#071c2c', weight: 800 });
    a.add(a.flow('M402 232C468 214 530 176 610 130', { n: 2, dur: 3.6, make: badge('H₂O₂', '#8fd6ff', 50) }));
    a.add(a.flow('M402 268C468 290 530 336 610 386', { n: 2, dur: 3.6, make: badge('O₂', '#b9ffd9', 34) }));

    a.add(a.text(116, 70, 'superoxide radicals', { size: 16, weight: 700, fill: '#ff9aa8' }), a.text(116, 90, 'leak from energy production', { size: 12, fill: '#aab4e0' }));
    a.add(a.text(526, 70, 'disarmed', { size: 16, weight: 700, fill: '#b9ffd9' }), a.text(526, 90, 'oxygen + peroxide', { size: 12, fill: '#aab4e0' }));
    a.add(a.label('manganese superoxide dismutase', 322, 422, 310, 298));
    a.add(a.text(322, 444, 'working inside a mitochondrion', { size: 13, fill: '#aab4e0' }));
    return a.build('A manganese enzyme neutralising superoxide radicals inside a mitochondrion');
  };

  // Haem binding oxygen.
  HE.art.Fe = (color) => {
    const a = new Art(color);
    const cx = 320, cy = 272;
    a.add(a.glow(cx, cy, 210, '#ff4d5f', 0.2));
    a.add(macrocycle(a, cx, cy));
    a.add(a.animated((t) => {
      const u = (t % 6) / 6;
      const bound = phase(u, 0.06, 0.3) - phase(u, 0.6, 0.84);
      const y = 92 + bound * (cy - 33 - 92);
      let s = a.glow(cx, cy, 56, '#ff5a3c', 0.35 + bound * 0.6);
      s += a.atom(cx, cy, 25, bound > 0.95 ? '#ff5236' : '#e07b39', 'Fe', { size: 19 });
      s += `<g transform="translate(${cx} ${r1(y)}) rotate(${r1(-24 + Math.sin(t * 2) * (1 - bound) * 20)})">${a.glow(0, 0, 34, '#ff6478', 0.7)}${a.atom(-9, 0, 13, '#ff4d5f', 'O', { size: 13 })}${a.atom(9, 0, 13, '#ff4d5f', 'O', { size: 13 })}</g>`;
      const inLungs = u < 0.6;
      s += a.text(320, 40, inLungs ? 'In the lungs: O₂ clicks on' : 'In your tissues: O₂ is released', { size: 19, weight: 800, fill: inLungs ? '#ffc2c9' : '#b9ffd9' });
      return s;
    }));

    a.add(a.rbc(86, 108, 58, -14), a.text(86, 178, 'red blood cell', { size: 14, weight: 700 }));
    const lobes = [[532, 84, '#e8586a'], [578, 86, '#f28a5b'], [534, 130, '#f28a5b'], [580, 130, '#e8586a']];
    lobes.forEach(([x, y, c], i) => a.add(a.blob(x, y, 30, { seed: 60 + i, wobble: 0.13, fill: a.sphereFill(c) })));
    lobes.forEach(([x, y], i) => a.add(`<rect x="${x - 8}" y="${y - 8}" width="16" height="16" rx="3" transform="rotate(${[30, 60, 58, 34][i]} ${x} ${y})" fill="#6d0f22" stroke="#ffd9c8" stroke-width="2"/><circle cx="${x}" cy="${y}" r="3.5" fill="#ffb13d"/>`));
    a.add(a.text(556, 178, 'haemoglobin', { size: 14, weight: 700 }), a.text(556, 196, '4 haems each', { size: 12, fill: '#aab4e0' }));
    a.add(arrow('M112 196C130 236 160 256 196 264', '#ff9aa8'), arrow('M524 206C506 238 476 256 444 264', '#ffc19a'));

    a.add(a.label('haem: one iron held by 4 nitrogens', 320, 420, 341, 293));
    a.add(a.text(320, 446, '≈270 million haemoglobins in every red cell', { size: 13, fill: '#aab4e0' }));
    return a.build('An oxygen molecule binding to the iron at the centre of a haem ring');
  };

  // Cobalt at the heart of vitamin B12.
  HE.art.Co = (color) => {
    const a = new Art(color);
    const cx = 196, cy = 226;
    a.add(a.glow(cx, cy, 200, color, 0.18));
    a.add(macrocycle(a, cx, cy, { skip: 0, ring: '#ffb3cf' }));
    // Lower ligand: dimethylbenzimidazole on its nucleotide tail
    const hex = regular(cx - 8, 362, 19, 6, 0), pent = [hex[0], [cx + 30, 350], [cx + 42, 368], [cx + 28, 384], hex[1]];
    a.add(`<path d="M${cx} ${cy}L${cx - 4} 343" stroke="#ffd59a" stroke-width="2.5" stroke-dasharray="3 5"/>`);
    a.add(`<path d="M${cx + 36} 366C${cx + 84} 366 ${cx + 118} 340 ${cx + 100} 300" stroke="#8b93ad" stroke-width="4" fill="none" stroke-dasharray="1 10" stroke-linecap="round"/>`);
    a.add(`<path d="M${hex.map((p) => p.map(r1).join(' ')).join('L')}ZM${pent.map((p) => p.map(r1).join(' ')).join('L')}" fill="#8a63d9" fill-opacity=".3" stroke="#c9a8ff" stroke-width="3" stroke-linejoin="round"/>`);
    [hex[0], hex[2], hex[4], pent[2]].forEach(([x, y]) => a.add(a.atom(x, y, 5.5, '#8b93ad')));
    a.add(a.atom(pent[1][0], pent[1][1], 7, '#4f8dff'), a.atom(cx - 4, 343, 7, '#4f8dff'));
    a.add(a.glow(cx, cy, 60, '#5f9bff', 0.85, a.pulse('r', '52;68;52', 2.4)), a.atom(cx, cy, 24, '#3d6dff', 'Co', { size: 18 }));
    a.add(a.text(cx, 428, 'vitamin B₁₂', { size: 22, weight: 800, fill: '#ffd1e3' }), a.text(cx, 448, 'one cobalt atom at its heart', { size: 13, fill: '#aab4e0' }));

    a.add(arrow('M300 160C332 130 364 116 400 112', color), arrow('M306 292C340 318 366 326 400 326', color));

    // Myelinated nerve in cross-section
    a.add('<circle cx="494" cy="110" r="72" fill="#141b40" stroke="#8fa2ff" stroke-opacity=".4"/>');
    let spiral = '';
    for (let i = 0; i <= 200; i++) {
      const th = (i / 200) * Math.PI * 9, r = 21 + (i / 200) * 40;
      spiral += `${i ? 'L' : 'M'}${r1(494 + Math.cos(th) * r)} ${r1(110 + Math.sin(th) * r)}`;
    }
    a.add(`<path d="${spiral}" stroke="#ffe3a8" stroke-width="5" fill="none" stroke-linecap="round"/>`);
    a.add(a.atom(494, 110, 17, '#7b6ef0'), a.glow(494, 110, 30, '#fff3b0', 0.7, a.pulse('opacity', '0;1;0', 1.6)));
    a.add(a.text(494, 204, 'keeps nerve insulation healthy', { size: 14, weight: 700 }));

    // Bone marrow producing red cells
    a.add(`<circle cx="494" cy="318" r="72" fill="${a.radial([[0.7, '#e9d3a4'], [1, '#a98a5a']])}"/>`);
    a.add(`<circle cx="494" cy="318" r="56" fill="${a.radial([[0, '#f4b860'], [0.6, '#d6625a'], [1, '#97303f']])}"/>`);
    const rand = rng(5);
    for (let i = 0; i < 26; i++) {
      const ang = rand() * 6.28, r = Math.sqrt(rand()) * 46;
      a.add(`<circle cx="${r1(494 + Math.cos(ang) * r)}" cy="${r1(318 + Math.sin(ang) * r)}" r="${r1(3 + rand() * 6)}" fill="${rand() > 0.5 ? '#ffd9a0' : '#b83249'}" opacity=".85"/>`);
    }
    [['M494 318C540 300 576 290 618 250', 0], ['M494 318C546 330 584 350 620 392', 1], ['M494 318C520 280 548 236 600 210', 2]].forEach(([p, i]) =>
      a.add(a.flow(p, { n: 1, dur: 2.6 + i * 0.5, rotate: true, make: () => a.rbc(0, 0, 13) })));
    a.add(a.text(494, 414, 'lets marrow build red cells', { size: 14, weight: 700 }));
    return a.build('Vitamin B12 with its cobalt atom, supporting nerves and red blood cell production');
  };

  // Collagen cross-linking and melanin.
  HE.art.Cu = (color) => {
    const a = new Art(color);
    const copper = '#e8894a';
    a.add(a.glow(180, 200, 220, copper, 0.14));
    const rope = (y) => ['#c9684a', '#f2a27b', '#ffd4b0'].map((c, k) => {
      let d = '';
      for (let x = 20; x <= 332; x += 4) d += `${x > 20 ? 'L' : 'M'}${x} ${r1(y + Math.sin(x / 21 + k * 2.094) * 15)}`;
      return `<path d="${d}" stroke="${c}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    }).join('');
    a.add(rope(118), rope(268));
    a.add(a.animated((t) => {
      const x = 20 + ((t * 56) % 360);
      const fade = x > 350 ? 1 - (x - 350) / 30 : 1;
      let s = '';
      [62, 130, 198, 266].forEach((k) => {
        const on = clamp((x - k) / 26) * fade;
        s += `<g opacity="${fix(0.12 + on * 0.88)}"><path d="M${k} 134C${k - 12} 168 ${k + 12} 218 ${k} 252" stroke="#7ff3ff" stroke-width="6" fill="none" stroke-linecap="round" stroke-dasharray="${on > 0.5 ? 'none' : '3 8'}"/>${on > 0.02 && on < 0.98 ? a.glow(k, 193, 34, '#7ff3ff', 0.9) : ''}</g>`;
      });
      const ex = Math.min(x, 320);
      s += `<g transform="translate(${r1(ex)} 193)" opacity="${fix(fade)}">${a.blob(0, 0, 32, { seed: 8, wobble: 0.1, fill: a.sphereFill('#8a6cf0') })}${a.glow(0, 0, 26, copper, 0.9)}${a.atom(0, 0, 13, copper, 'Cu', { size: 12 })}</g>`;
      return s;
    }));
    a.add(a.text(176, 62, 'collagen & elastin fibres', { size: 16, weight: 700, fill: '#ffd4b0' }));
    a.add(a.text(176, 326, 'lysyl oxidase welds cross-links', { size: 15, weight: 700 }), a.text(176, 346, 'for tough skin, bones & blood vessels', { size: 12, fill: '#aab4e0' }));

    // Skin with a melanocyte
    a.add('<rect x="366" y="78" width="258" height="340" rx="18" fill="#3a1f2e"/>');
    a.add(`<path d="M366 300Q398 282 430 300T494 300T558 300T624 300V400Q624 418 606 418H384Q366 418 366 400Z" fill="#6b2f43"/>`);
    a.add('<path d="M380 340q40 -18 80 4t80 -6t70 8M384 376q50 16 90 -6t90 6t52 -4" stroke="#d98a9a" stroke-width="4" fill="none" opacity=".5"/>');
    const cells = [];
    [112, 162, 212, 262].forEach((y, row) => {
      for (let i = 0; i < 4; i++) {
        const x = 398 + i * 63 + (row % 2 ? 14 : -4);
        if (row === 3 && i === 1) continue;
        cells.push([x, y]);
      }
    });
    cells.forEach(([x, y]) => a.add(`<rect x="${x - 29}" y="${y - 23}" width="58" height="46" rx="17" fill="#f0b9a0" stroke="#b9705e" stroke-width="1.5"/><ellipse cx="${x}" cy="${y + 2}" rx="11" ry="9" fill="#9d5a8a"/><path d="M${x - 12} ${y - 4}Q${x} ${y - 18} ${x + 12} ${y - 4}" stroke="#5a3320" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>`));
    const dendrites = ['M470 276C452 250 440 224 412 214', 'M474 272C478 240 466 200 478 162', 'M478 274C500 246 520 236 548 214', 'M480 280C520 276 540 262 590 262'];
    dendrites.forEach((d) => a.add(`<path d="${d}" stroke="#7a4020" stroke-width="10" fill="none" stroke-linecap="round"/>`));
    a.add(a.blob(472, 284, 28, { seed: 14, wobble: 0.22, fill: a.sphereFill('#a5602f') }), a.atom(472, 284, 11, copper, 'Cu', { size: 10, halo: 0.8 }));
    dendrites.forEach((d, i) => a.add(a.flow(d, { n: 3, dur: 3 + i * 0.3, make: () => '<circle r="4" fill="#2e1608" stroke="#d99a5b" stroke-width="1"/>' })));
    a.add(`<circle cx="592" cy="40" r="18" fill="${a.sphereFill('#ffd34d')}"/>`, a.glow(592, 40, 44, '#ffd34d', 0.8, a.pulse('r', '36;50;36', 2.6)));
    a.add(arrow('M570 52L528 92', '#ffd34d'), arrow('M592 66L586 96', '#ffd34d'));
    a.add(a.text(495, 440, 'melanocytes make pigment (melanin)', { size: 14, weight: 700 }));
    a.add(a.text(450, 62, 'your skin', { size: 16, weight: 700, fill: '#f6c7b2' }));
    return a.build('A copper enzyme cross-linking collagen, and a melanocyte releasing pigment in skin');
  };

  // Zinc fingers reading DNA.
  HE.art.Zn = (color) => {
    const a = new Art(color);
    a.add(a.glow(320, 250, 280, color, 0.14));
    a.add(a.animated((t) => a.helix({ x: 22, y: 328, len: 596, amp: 42, period: 156, phase: t * 0.5, rung: 14, width: 9, a: '#7aa2ff', b: '#5ad1c8' })));
    const hues = ['#ff6fae', '#b07cff', '#ff8f6b'];
    [184, 320, 456].forEach((x, i) => {
      const d = `M${x - 46} 314C${x - 66} 246 ${x - 46} 170 ${x} 170C${x + 48} 170 ${x + 62} 246 ${x + 34} 310`;
      let g = '';
      if (i < 2) g += `<path d="M${x + 34} 310C${x + 46} 344 ${x + 78} 346 ${x + 90} 314" stroke="${hues[i]}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>`;
      g += `<path d="${d}" stroke="${hues[i]}" stroke-width="19" fill="none" stroke-linecap="round"/>`;
      g += `<path d="${d}" stroke="#fff" stroke-width="4" stroke-opacity=".4" fill="none" stroke-dasharray="3 12" stroke-linecap="round"/>`;
      const ligands = [[x - 49, 218, '#ffd83d', 'C'], [x - 24, 178, '#ffd83d', 'C'], [x + 48, 222, '#4f8dff', 'H'], [x + 45, 268, '#4f8dff', 'H']];
      ligands.forEach(([px, py]) => (g += a.bond(x, 232, px, py, { w: 3, color: '#dfe8ff', dash: '2 6' })));
      ligands.forEach(([px, py, c, l]) => (g += a.atom(px, py, 9.5, c, l, { size: 11, text: c === '#ffd83d' ? '#3d2c00' : '#fff' })));
      g += a.glow(x, 232, 36, '#cfe6ff', 0.9, a.pulse('r', '30;42;30', 2.2, i * 0.6)) + a.atom(x, 232, 17, '#a9c4e8', 'Zn²⁺', { size: 11, text: '#10234a' });
      a.add(a.float(g, { dy: 4, dur: 3.4, begin: i * 0.7 }));
    });

    a.add(a.text(320, 118, 'zinc-finger proteins switch genes on & off', { size: 18, weight: 800, fill: '#ffc6df' }));
    a.add(a.label('each finger is pinned by a zinc ion', 320, 142, 320, 213));
    a.add(a.text(46, 404, 'DNA', { size: 15, weight: 700, fill: '#a9c9ff' }));

    // Immune cell and healing badges
    a.add('<circle cx="566" cy="56" r="34" fill="#141b40" stroke="#8fa2ff" stroke-opacity=".4"/>', `<circle cx="566" cy="56" r="20" fill="${a.sphereFill('#7b8cff')}"/>`, a.atom(569, 54, 10, '#5a3fb5'));
    regular(566, 56, 24, 9).forEach(([x, y]) => a.add(`<circle cx="${r1(x)}" cy="${r1(y)}" r="3" fill="#b9c4ff"/>`));
    a.add(a.text(566, 108, 'immunity', { size: 13, weight: 700 }));
    a.add('<circle cx="74" cy="56" r="34" fill="#141b40" stroke="#8fa2ff" stroke-opacity=".4"/><g transform="rotate(-35 74 56)"><rect x="46" y="47" width="56" height="18" rx="9" fill="#f2c3a0"/><rect x="66" y="47" width="16" height="18" fill="#ffe2cc"/><g fill="#b98464"><circle cx="54" cy="53" r="1.5"/><circle cx="58" cy="59" r="1.5"/><circle cx="90" cy="53" r="1.5"/><circle cx="94" cy="59" r="1.5"/></g></g>');
    a.add(a.text(74, 108, 'healing', { size: 13, weight: 700 }));
    a.add(a.text(320, 446, 'about 1 in 10 of your proteins binds zinc', { size: 14, fill: '#c3ccf5' }));
    return a.build('Three zinc-finger protein loops, each holding a zinc ion, gripping DNA');
  };

  // Selenium enzyme as an antioxidant shield.
  HE.art.Se = (color) => {
    const a = new Art(color);
    const se = '#ffae3d';
    const cx = 226, cy = 232;
    a.add(a.glow(cx, cy, 230, '#6fe0ff', 0.16));
    a.add(a.blob(cx, cy, 120, { seed: 9, wobble: 0.07, n: 14, fill: a.radial([[0, '#ffc9dc'], [0.75, '#e8749c'], [1, '#a43d68']], { cx: 0.4, cy: 0.35, r: 0.7 }), stroke: '#ffd7e4', sw: 3 }));
    a.add(a.blob(cx - 8, cy + 6, 46, { seed: 2, wobble: 0.08, fill: a.sphereFill('#8a4fc0') }));
    a.add('<path d="M196 226q14 -18 26 -2t24 -6M198 252q18 12 28 -4t22 6" stroke="#d9b6ff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".7"/>');
    const hexes = 22;
    for (let i = 0; i < hexes; i++) {
      const th = (i / hexes) * Math.PI * 2;
      const pts = regular(cx + Math.cos(th) * 146, cy + Math.sin(th) * 146, 22, 6, th);
      a.add(`<path d="M${pts.map((p) => p.map(r1).join(' ')).join('L')}Z" fill="#6fe0ff" fill-opacity=".12" stroke="#9feaff" stroke-width="1.8">${a.pulse('fill-opacity', '.06;.45;.06', 2.4, i * 0.22)}</path>`);
    }
    const peroxide = () => a.glow(0, 0, 22, '#ff5a6e', 0.8) + a.bond(-7, 0, 7, 0) + a.atom(-7, 0, 8, '#ff4d5f', 'O', { size: 9 }) + a.atom(7, 0, 8, '#ff4d5f', 'O', { size: 9 }) + a.atom(-13, -9, 4.5, '#e3e9ff') + a.atom(13, 9, 4.5, '#e3e9ff');
    const water = () => `<path d="M0 -12C6 -3 9 1 9 6a9 9 0 1 1 -18 0c0 -5 3 -9 9 -18Z" fill="${a.sphereFill('#4fb4ff')}"/>`;
    [['M24 58L92 118', 'M96 112L18 166', 3], ['M24 410L92 346', 'M96 352L20 298', 3.4], ['M398 24L316 96', 'M312 90L386 130', 3.8]].forEach(([inPath, outPath, dur]) => {
      a.add(a.flow(inPath, { n: 2, dur, make: peroxide }), a.flow(outPath, { n: 2, dur, make: water }));
    });
    a.add(a.text(66, 22, 'H₂O₂ peroxide', { size: 14, weight: 700, fill: '#ff9aa8' }), a.text(32, 240, 'water', { size: 14, weight: 700, fill: '#8fd0ff' }));
    a.add(a.text(cx, 446, 'selenium enzymes shield your cells', { size: 16, weight: 700, fill: '#c8f3ff' }));

    a.add('<circle cx="514" cy="208" r="88" fill="#141b40" stroke="#9feaff" stroke-opacity=".45"/>');
    a.add(a.blob(514, 204, 54, { seed: 31, wobble: 0.13, fill: a.sphereFill('#2fa596') }));
    a.add(a.blob(516, 206, 20, { seed: 4, fill: '#0c3a3a' }));
    a.add(a.glow(518, 206, 44, se, 0.95, a.pulse('r', '34;52;34', 1.8)), a.atom(518, 206, 15, se, 'Se', { size: 13, text: '#3d2200' }));
    a.add(a.text(514, 320, 'glutathione peroxidase', { size: 15, weight: 700 }), a.text(514, 340, 'selenium sits in its active site', { size: 12, fill: '#aab4e0' }));
    a.add(arrow('M430 200C400 200 394 214 378 222', '#9feaff'));
    a.add(a.text(514, 392, 'also: turns thyroid T4', { size: 13, fill: '#ffd59a' }), a.text(514, 410, 'into active T3', { size: 13, fill: '#ffd59a' }));
    return a.build('A selenium enzyme turning hydrogen peroxide into water to protect a cell');
  };

  // Molybdenum enzymes in the liver.
  HE.art.Mo = (color) => {
    const a = new Art(color);
    const mo = '#57d6c4';
    a.add(a.glow(170, 224, 200, '#ff7a5c', 0.14));
    const liver = 'M24 214C40 138 184 112 300 146C306 190 248 232 204 248C162 262 138 316 92 320C46 316 14 268 24 214Z';
    a.add(`<path d="${liver}" fill="${a.radial([[0, '#d0604a'], [0.7, '#a0382c'], [1, '#6a1f1c']], { cx: 0.35, cy: 0.3, r: 0.75 })}" stroke="#ffb3a0" stroke-width="2.5"/>`);
    a.add('<path d="M152 132C146 170 152 220 180 254" stroke="#ffc9b8" stroke-opacity=".35" stroke-width="3" fill="none"/>');
    [[72, 208], [118, 170], [196, 174], [110, 260], [240, 164], [68, 268], [170, 218]].forEach(([x, y], i) => {
      a.add(a.glow(x, y, 16, mo, 0.9, a.pulse('opacity', '.2;1;.2', 2.2, i * 0.3)), a.atom(x, y, 5.5, mo));
    });
    a.add(a.text(116, 352, 'your liver', { size: 18, weight: 800, fill: '#ffc4b5' }), a.text(116, 372, 'the main molybdenum workshop', { size: 12, fill: '#aab4e0' }));
    a.add('<path d="M290 150L332 92M286 196L332 330" stroke="#fff" stroke-opacity=".3" stroke-dasharray="4 5" fill="none"/>');

    const enzyme = (x, y, seed) => a.blob(x, y, 44, { seed, wobble: 0.14, fill: a.sphereFill('#6f5bd6') }) + a.glow(x, y, 30, mo, 0.9, a.pulse('r', '22;34;22', 1.5)) + a.atom(x, y, 15, mo, 'Mo', { size: 13, text: '#063a32' });
    const sulfur = (x, y, n) => {
      const angles = n === 3 ? [90, 210, 330] : [0, 90, 180, 270];
      return a.tetra(x, y, '#e8c532', 'S', { r: 13, o: 8, spread: 24, angles });
    };
    const purine = (x, y, oxygens) => {
      const hex = regular(x - 6, y, 19, 6, Math.PI / 6 * 3);
      const pent = [hex[5], [x + 28, y - 16], [x + 36, y + 2], [x + 24, y + 16], hex[4]];
      let s = `<path d="M${hex.map((p) => p.map(r1).join(' ')).join('L')}ZM${pent.map((p) => p.map(r1).join(' ')).join('L')}" fill="#8a63d9" fill-opacity=".3" stroke="#c9a8ff" stroke-width="3" stroke-linejoin="round"/>`;
      const tips = [hex[0], hex[2], pent[2]].slice(0, oxygens);
      tips.forEach(([px, py]) => {
        const k = px === pent[2][0] ? [px + 18, py] : [x - 6 + (px - x + 6) * 1.85, y + (py - y) * 1.85];
        s += a.bond(px, py, k[0], k[1], { w: 3, order: 2 }) + a.atom(k[0], k[1], 7, '#f0525f', 'O', { size: 8 });
      });
      [hex[1], hex[3], pent[1], pent[3]].forEach(([px, py]) => (s += a.atom(px, py, 5.5, '#4f8dff')));
      return s;
    };
    a.add(a.float(sulfur(366, 108, 3), { dy: 4, dur: 3 }), enzyme(468, 108, 51), a.float(sulfur(580, 108, 4), { dy: -4, dur: 3.4 }));
    a.add(a.float(purine(366, 312, 2), { dy: -4, dur: 3.2 }), enzyme(472, 312, 52), a.float(purine(578, 312, 3), { dy: 4, dur: 3.6 }));
    const dot = (c) => () => `${a.glow(0, 0, 14, c, 0.9)}<circle r="4" fill="${c}"/>`;
    a.add(arrow('M398 108L420 108', '#ffe27a'), arrow('M516 108L540 108', '#8dffb8'), arrow('M398 312L422 312', '#d9c2ff'), arrow('M520 312L534 312', '#d9c2ff'));
    a.add(a.flow('M392 108L468 108', { n: 2, dur: 1.8, make: dot('#ffe27a') }), a.flow('M468 108L560 108', { n: 2, dur: 1.8, make: dot('#8dffb8') }));
    a.add(a.flow('M396 312L472 312', { n: 2, dur: 2, make: dot('#d9c2ff') }), a.flow('M472 312L556 312', { n: 2, dur: 2, make: dot('#ffc19a') }));

    a.add(a.text(366, 176, 'sulfite', { size: 14, weight: 700 }), a.text(366, 193, 'irritant', { size: 12, fill: '#ff9aa8' }));
    a.add(a.text(580, 176, 'sulfate', { size: 14, weight: 700 }), a.text(580, 193, 'harmless', { size: 12, fill: '#8dffb8' }));
    a.add(a.text(468, 176, 'sulfite oxidase', { size: 13, fill: '#c9bfff', weight: 600 }));
    a.add(a.text(366, 376, 'xanthine', { size: 14, weight: 700 }), a.text(366, 393, 'from DNA', { size: 12, fill: '#aab4e0' }));
    a.add(a.text(578, 376, 'uric acid', { size: 14, weight: 700 }), a.text(578, 393, 'excreted', { size: 12, fill: '#aab4e0' }));
    a.add(a.text(472, 376, 'xanthine oxidase', { size: 13, fill: '#c9bfff', weight: 600 }));
    a.add(a.text(320, 442, 'Each enzyme carries molybdenum in a special cofactor', { size: 13, fill: '#c3ccf5' }));
    return a.build('Molybdenum enzymes in the liver converting sulfite to sulfate and xanthine to uric acid');
  };

  // Thyroid gland and thyroid hormone.
  HE.art.I = (color) => {
    const a = new Art(color);
    const iodine = '#b96bff';
    a.add(a.glow(150, 236, 190, iodine, 0.24, a.pulse('r', '170;205;170', 3)));
    for (let y = 34; y <= 418; y += 26) a.add(`<rect x="117" y="${y}" width="66" height="19" rx="9" fill="${a.linear([[0, '#f1dbe6'], [1, '#b893a8']])}"/>`);
    a.add('<rect x="132" y="28" width="36" height="412" fill="#6b4a63" opacity=".25"/>');
    const gland = 'M150 232C138 212 118 166 92 170C62 176 62 264 94 298C116 318 136 288 150 272C164 288 184 318 206 298C238 264 238 176 208 170C182 166 162 212 150 232Z';
    a.add(`<path d="${gland}" fill="${a.radial([[0, '#ff9ac4'], [0.6, '#d0559a'], [1, '#7a2a78']], { cx: 0.5, cy: 0.42, r: 0.62 })}" stroke="#ffc9e2" stroke-width="2.5"/>`);
    [[98, 208], [92, 250], [112, 278], [116, 230], [202, 208], [208, 250], [188, 278], [184, 230], [150, 254]].forEach(([x, y], i) => {
      a.add(`<circle cx="${x}" cy="${y}" r="11" fill="#ffd6ea" fill-opacity=".35" stroke="#fff" stroke-opacity=".5"/>`, a.atom(x, y, 5, iodine, '', { halo: 0.6 }));
      if (i % 3 === 0) a.add(a.glow(x, y, 20, '#fff', 0.7, a.pulse('opacity', '0;1;0', 2, i * 0.3)));
    });
    a.add(a.text(150, 340, 'thyroid', { size: 20, weight: 800, fill: '#ffd1ec', extra: 'class="art-label"' }));
    const hormone = () => `<path d="M-9 0L-4.5 -8H4.5L9 0L4.5 8H-4.5Z" fill="#2a1650" stroke="#e8c9ff" stroke-width="1.5"/><circle cx="-10" cy="-7" r="4" fill="${iodine}"/><circle cx="10" cy="7" r="4" fill="${iodine}"/>`;
    ['M208 222C250 206 262 150 250 70', 'M214 256C262 276 280 330 270 420', 'M92 256C50 290 42 340 56 420'].forEach((p, i) => a.add(a.flow(p, { n: 3, dur: 3.4 + i * 0.4, make: hormone })));

    const ring = (x, y) => {
      const p = regular(x, y, 32, 6, 0);
      let s = `<path d="M${p.map((q) => q.map(r1).join(' ')).join('L')}Z" fill="#8fa2ff" fill-opacity=".12"/>`;
      p.forEach((q, i) => (s += a.bond(...q, ...p[(i + 1) % 6], { w: 4 })));
      const inner = regular(x, y, 23, 6, 0);
      [0, 2, 4].forEach((i) => (s += a.bond(...inner[i], ...inner[(i + 1) % 6], { w: 2.5 })));
      return s + p.map(([px, py]) => a.atom(px, py, 7, '#8b93ad')).join('');
    };
    const I = (x, y, o = 1) => `<g opacity="${fix(o)}">${a.atom(x, y, 17, iodine, 'I', { size: 17, halo: 0.6 })}</g>`;
    let mol = a.bond(416, 150, 472, 150) + a.bond(352, 150, 330, 150) + a.bond(536, 150, 558, 134) + a.bond(558, 134, 580, 150) + a.bond(580, 150, 580, 180)
      + a.bond(580, 150, 602, 134) + a.bond(602, 134, 602, 110, { order: 2 }) + a.bond(602, 134, 622, 148);
    mol += a.bond(368, 177.7, 352, 205) + a.bond(488, 177.7, 473, 205) + a.bond(488, 122.3, 473, 95);
    mol += ring(384, 150) + ring(504, 150);
    mol += a.atom(444, 150, 11, '#f0525f', 'O', { size: 12 }) + a.atom(328, 150, 11, '#f0525f', 'HO', { size: 10 });
    mol += a.atom(558, 134, 7, '#8b93ad') + a.atom(580, 150, 7, '#8b93ad') + a.atom(580, 182, 9, '#4f8dff', 'N', { size: 10 }) + a.atom(602, 134, 7, '#8b93ad') + a.atom(602, 108, 8, '#f0525f', 'O', { size: 9 }) + a.atom(624, 149, 8, '#f0525f', 'O', { size: 9 });
    mol += I(352, 206) + I(471, 207) + I(471, 93);
    a.add(mol);
    a.add(a.animated((t) => {
      const u = (t % 6) / 6;
      const off = phase(u, 0.4, 0.62) - phase(u, 0.9, 0.99);
      let s = off < 0.1 ? a.bond(368, 122.3, 352, 95) : '';
      s += I(352 - off * 46, 94 - off * 46, u > 0.62 && u < 0.9 ? 1 - phase(u, 0.62, 0.76) : 1);
      const active = u > 0.45 && u < 0.93;
      s += a.text(470, 258, active ? 'T₃: the active hormone' : 'T₄: thyroxine, four iodines', { size: 18, weight: 800, fill: active ? '#ffe58a' : '#e6ccff' });
      s += a.text(470, 280, active ? 'a selenium enzyme snipped one off' : 'the thyroid’s storage form', { size: 12.5, fill: '#aab4e0' });
      const needle = -Math.PI + 0.5 + (0.5 + 0.5 * Math.sin(t * 1.4)) * 2.1;
      s += `<path d="M470 390L${r1(470 + Math.cos(needle) * 58)} ${r1(390 + Math.sin(needle) * 58)}" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="470" cy="390" r="7" fill="#fff"/>`;
      return s;
    }));
    a.add(`<path d="M398 390A72 72 0 0 1 542 390" stroke="${a.linear([[0, '#5aa8ff'], [0.5, '#b96bff'], [1, '#ff6a5c']], { x1: 398, x2: 542, y1: 0, y2: 0, units: 'userSpaceOnUse' })}" stroke-width="13" fill="none" stroke-linecap="round"/>`);
    a.add(a.text(398, 414, 'slow', { size: 12, fill: '#9fc8ff' }), a.text(542, 414, 'fast', { size: 12, fill: '#ffb0a8' }));
    a.add(a.text(470, 442, 'sets the pace of your metabolism', { size: 15, weight: 700 }));
    return a.build('The thyroid gland making iodine-rich hormones that set metabolic rate');
  };
})();
