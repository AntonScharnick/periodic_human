// Illustrations: the four bulk elements.
(() => {
  const HE = window.HE;
  const { Art, lighten, darken, r1, regular } = HE.kit;

  // Protons driving ATP synthase, plus water's hydrogen bonds.
  HE.art.H = (color) => {
    const a = new Art(color);
    a.add(`<ellipse cx="300" cy="100" rx="330" ry="130" fill="${a.haloFill('#ffb454')}" opacity=".16"/>`);
    a.add(`<ellipse cx="320" cy="370" rx="330" ry="140" fill="${a.haloFill('#5b7bff')}" opacity=".18"/>`);
    a.add(a.membrane(14, 626, 222, { gaps: [[240, 392]], head: '#6f86e8' }));

    const proton = (r = 11) => a.atom(0, 0, r, '#ffc46b', 'H⁺', { size: r * 0.95, text: '#3a2200', halo: 0.45 });
    const spots = [[60, 90], [100, 160], [152, 72], [188, 148], [236, 88], [286, 140], [334, 66], [380, 156], [420, 96], [456, 168], [46, 170], [262, 40], [398, 40]];
    spots.forEach(([x, y], i) => a.add(a.float(`<g transform="translate(${x} ${y})">${proton(10)}</g>`, { dx: (i % 3) - 1, dy: 5 + (i % 4), dur: 3 + (i % 5) * 0.6, begin: i * 0.4 })));

    // Water cluster with hydrogen bonds
    const hb = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#9fd2ff" stroke-width="2.5" stroke-dasharray="3 5" stroke-linecap="round">${a.pulse('stroke-opacity', '1;.25;1', 2.4, x1 % 3)}</line>`;
    a.add(hb(539, 86, 572, 93), hb(528, 124, 522, 94), hb(566, 108, 541, 139));
    a.add(a.water(520, 80, 70), a.water(582, 95, 90), a.water(530, 145, -45));
    a.add(a.text(552, 184, 'water: held by H-bonds', { size: 13, fill: '#a9c9ff', weight: 600 }));

    // Peripheral stalk and the channel subunit
    a.add(`<path d="M266 206C222 232 226 344 290 376" stroke="${a.linear([[0, '#b79cff'], [1, '#6a4fc4']])}" stroke-width="10" fill="none" stroke-linecap="round"/>`);
    a.add(`<path d="M248 196Q272 186 286 200Q292 224 284 250Q270 262 250 252Q238 226 248 196Z" fill="${a.linear([[0, '#c3a8ff'], [1, '#6b4ec9']])}" stroke="#e2d6ff" stroke-opacity=".5"/>`);

    // Rotating c-ring and central stalk
    a.add(a.animated((t) => {
      const spin = t * 1.9;
      const parts = [];
      for (let i = 0; i < 10; i++) {
        const th = spin + (i * Math.PI) / 5;
        const depth = Math.cos(th);
        const w = 7 + 11 * Math.abs(depth);
        const x = 332 + Math.sin(th) * 46;
        const shade = depth > 0 ? (i % 2 ? '#ffa45c' : '#ffc27d') : '#8a4d33';
        parts.push({ depth, s: `<rect x="${r1(x - w / 2)}" y="${r1(196 + depth * 7)}" width="${r1(w)}" height="54" rx="${r1(Math.min(7, w / 2))}" fill="${shade}" stroke="#2a1408" stroke-opacity=".5"/>` });
      }
      parts.sort((p, q) => p.depth - q.depth);
      let stalk = '';
      for (let y = 250; y <= 336; y += 6) {
        const x = 332 + Math.sin(y * 0.09 - spin * 2) * 7;
        stalk += `<circle cx="${r1(x)}" cy="${y}" r="10.5" fill="${a.sphereFill('#ff8a65')}"/>`;
      }
      const dot = [0, 2.09, 4.19].map((o) => `<circle cx="${r1(332 + Math.sin(spin + o) * 38)}" cy="${r1(197 + Math.cos(spin + o) * 9)}" r="3.5" fill="#fff6dd"/>`).join('');
      return stalk + parts.map((p) => p.s).join('') + `<ellipse cx="332" cy="197" rx="52" ry="13" fill="none" stroke="#ffe2b0" stroke-opacity=".8" stroke-width="2"/>` + dot;
    }));

    // Catalytic head: alternating alpha / beta subunits seen from the side
    const lobes = Array.from({ length: 6 }, (_, i) => {
      const phi = (i * Math.PI) / 3 + 0.35;
      return { i, x: 332 + Math.cos(phi) * 40, y: 372 + Math.sin(phi) * 15, front: Math.sin(phi) };
    }).sort((p, q) => p.front - q.front);
    lobes.forEach(({ i, x, y }) => {
      const fill = a.sphereFill(i % 2 ? '#e0587a' : '#f29a6b');
      const breathe = i % 2 ? a.pulse('ry', '40;45;40', 3.3, i * 0.55) : '';
      a.add(`<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="28" ry="40" fill="${fill}">${breathe}</ellipse>`);
    });
    a.add(`<ellipse cx="332" cy="333" rx="26" ry="11" fill="${a.sphereFill('#ffb08a')}"/>`);

    a.add(a.flow('M196 112C232 152 264 180 268 214C272 240 300 232 332 232C300 240 270 250 262 272C250 296 224 300 196 318', { n: 5, dur: 4.5, make: () => proton(9) }));

    const atp = () => `<rect x="-24" y="-13" width="48" height="26" rx="13" fill="${a.linear([[0, '#ffe58a'], [1, '#ffab2e']])}"/>` + a.text(0, 5, 'ATP', { size: 14, fill: '#3d2200', weight: 800 });
    a.add(a.flow('M372 364C430 362 466 330 540 306', { n: 2, dur: 3.2, make: atp }));
    a.add(a.flow('M368 396C420 428 470 430 556 410', { n: 1, dur: 3.2, make: atp }));
    a.add(a.flow('M168 428C214 436 262 418 296 392', { n: 1, dur: 3.2, make: () => `<rect x="-31" y="-12" width="62" height="24" rx="12" fill="#2b356b" stroke="#8fa2ff"/>` + a.text(0, 5, 'ADP+P', { size: 12 }) }));

    a.add(a.text(20, 30, 'Outside the inner membrane: crowded with H⁺', { size: 14, anchor: 'start', fill: '#ffd59a', weight: 600 }));
    a.add(a.text(20, 448, 'Inside the mitochondrion', { size: 14, anchor: 'start', fill: '#9fb4ff', weight: 600 }));
    a.add(a.label('spinning rotor', 466, 280, 384, 244));
    a.add(a.label('ATP synthase', 150, 368, 290, 374, { anchor: 'middle', sub: 'makes your ATP' }));

    return a.build('Protons flow through ATP synthase, spinning a rotor that makes ATP');
  };

  // Carbon's four bonds at the hub of life's molecules.
  HE.art.C = (color) => {
    const a = new Art(color);
    a.add(a.glow(320, 230, 260, color, 0.16));
    const corners = [[112, 112], [528, 112], [112, 344], [528, 344]];
    corners.forEach(([x, y], i) => {
      const dx = x - 320, dy = y - 230, len = Math.hypot(dx, dy);
      const x1 = 320 + (dx / len) * 58, y1 = 230 + (dy / len) * 58, x2 = x - (dx / len) * 84, y2 = y - (dy / len) * 84;
      a.add(`<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${color}" stroke-opacity=".5" stroke-width="7" stroke-linecap="round"/>`);
      a.add(a.flow(`M${r1(x1)} ${r1(y1)}L${r1(x2)} ${r1(y2)}`, { n: 3, dur: 2.4, make: () => `<circle r="8" fill="${a.haloFill('#ffd79a')}"/><circle r="2.6" fill="#fff"/>` }));
      a.add(`<circle cx="${x}" cy="${y}" r="84" fill="#141b3f" fill-opacity=".75" stroke="${color}" stroke-opacity=".45"/>`);
      a.add(`<circle cx="${x}" cy="${y}" r="84" fill="none" stroke="${color}" stroke-width="2" stroke-dasharray="4 14" opacity=".8">${a.spin(x, y, 40, i % 2 === 1)}</circle>`);
    });

    const C = (x, y, r = 9) => a.atom(x, y, r, '#8b93ad');
    const O = (x, y, r = 9) => a.atom(x, y, r, '#f0525f', 'O', { size: r * 1.15 });
    const H = (x, y) => a.atom(x, y, 7, '#cfd8f0', 'H', { size: 8, text: '#1b2340' });

    // Glucose ring
    const ring = regular(108, 108, 36, 6, -Math.PI / 6);
    let sugar = '';
    ring.forEach((p, i) => { const q = ring[(i + 1) % 6]; sugar += a.bond(p[0], p[1], q[0], q[1], { w: 4.5 }); });
    ring.forEach(([x, y], i) => {
      if (i === 0) return;
      const ox = 108 + (x - 108) * 1.62, oy = 108 + (y - 108) * 1.62;
      sugar += a.bond(x, y, ox, oy, { w: 3 }) + a.atom(ox, oy, 6.5, '#ff7f8a');
    });
    ring.forEach(([x, y], i) => (sugar += i === 0 ? O(x, y, 10) : C(x, y)));
    a.add(a.float(sugar, { dy: 4, dur: 5 }));

    // Fatty acid tail
    const tail = Array.from({ length: 7 }, (_, i) => [470 + i * 16, i % 2 ? 102 : 120]);
    let fat = '';
    tail.forEach((p, i) => { if (i) fat += a.bond(tail[i - 1][0], tail[i - 1][1], p[0], p[1], { w: 4 }); });
    const [ex, ey] = tail[6];
    fat += a.bond(ex, ey, ex + 14, ey - 18, { w: 3.5 }) + a.bond(ex, ey, ex + 2, ey + 22, { w: 3.5, order: 2 });
    tail.forEach(([x, y]) => (fat += C(x, y, 8.5)));
    fat += O(ex + 14, ey - 18, 8) + O(ex + 2, ey + 22, 8);
    a.add(a.float(fat, { dy: -4, dur: 5.5 }));

    // Amino acid
    let amino = a.bond(108, 340, 72, 340) + a.bond(108, 340, 144, 340) + a.bond(108, 340, 108, 306) + a.bond(108, 340, 108, 376)
      + a.bond(144, 340, 160, 318, { order: 2, w: 3.5 }) + a.bond(144, 340, 162, 364, { w: 3.5 });
    amino += a.atom(72, 340, 13, '#4f8dff', 'N', { size: 14 }) + C(108, 340, 13) + C(144, 340, 11)
      + O(160, 318) + O(162, 364) + a.atom(108, 304, 13, '#a879ff', 'R', { size: 14 }) + H(108, 376) + H(58, 324) + H(58, 358);
    a.add(a.float(amino, { dy: 4, dur: 4.6 }));

    a.add(a.animated((t) => a.helix({ x: 464, y: 342, len: 128, amp: 30, period: 92, phase: t * 1.2, rung: 10, width: 5 })));

    a.add(a.text(112, 218, 'sugars', { size: 16, weight: 700 }), a.text(528, 218, 'fats', { size: 16, weight: 700 }));
    a.add(a.text(112, 450, 'proteins', { size: 16, weight: 700 }), a.text(528, 450, 'DNA', { size: 16, weight: 700 }));

    // Central carbon atom
    a.add(a.glow(320, 230, 100, color, 0.55, a.pulse('r', '92;108;92', 3)));
    const orbit = (r, n, dur, rev) => {
      let s = `<circle cx="320" cy="230" r="${r}" fill="none" stroke="#ffe0b0" stroke-opacity=".3"/>`;
      let dots = '';
      regular(320, 230, r, n).forEach(([x, y]) => (dots += `<circle cx="${r1(x)}" cy="${r1(y)}" r="11" fill="${a.haloFill('#9fd8ff')}"/><circle cx="${r1(x)}" cy="${r1(y)}" r="5" fill="${a.sphereFill('#8ccaff')}"/>`));
      return s + `<g>${dots}${a.spin(320, 230, dur, rev)}</g>`;
    };
    a.add(orbit(54, 2, 4), orbit(76, 4, 9, true));
    a.add(a.atom(320, 230, 38, '#6b738f'), a.text(320, 245, 'C', { size: 42, weight: 800 }));
    a.add(a.text(320, 338, '4 bonds', { size: 15, fill: '#ffd79a', weight: 700 }), a.text(320, 357, 'endless shapes', { size: 13, fill: '#aab4e0' }));

    return a.build('A carbon atom linked to sugars, fats, proteins and DNA');
  };

  // DNA with a zoom onto a G–C base pair.
  HE.art.N = (color) => {
    const a = new Art(color);
    const blue = '#4f8dff';
    a.add(a.glow(320, 100, 260, blue, 0.14));
    a.add(a.animated((t) => a.helix({ x: 22, y: 100, len: 596, amp: 54, period: 200, phase: t * 0.9, dots: '#8cc4ff', rung: 16, width: 8 })));
    a.add(`<circle cx="320" cy="100" r="30" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 4">${a.spin(320, 100, 20)}</circle>`);
    a.add(`<path d="M294 115L122 224M346 115L516 224" stroke="#fff" stroke-opacity=".35" stroke-dasharray="3 5" fill="none"/>`);
    a.add(`<rect x="122" y="224" width="394" height="198" rx="24" fill="#131a3d" fill-opacity=".85" stroke="#8fa2ff" stroke-opacity=".35"/>`);

    const G = { C6: [280, 292.8], N1: [298, 324], C2: [280, 355.2], N3: [244, 355.2], C4: [226, 324], C5: [244, 292.8], N7: [219.9, 266.1], C8: [187, 280.7], N9: [190.8, 316.5], O6: [296, 267], N2: [296, 381] };
    const Cy = { N3: [376, 324], C4: [394, 292.8], C5: [430, 292.8], C6: [448, 324], N1: [430, 355.2], C2: [394, 355.2], N4: [378, 267], O2: [378, 381] };
    const bonds = (m, list) => list.map(([p, q, o]) => a.bond(...m[p], ...m[q], { order: o || 1, w: 4 })).join('');
    a.add(bonds(G, [['C6', 'N1'], ['N1', 'C2'], ['C2', 'N3', 2], ['N3', 'C4'], ['C4', 'C5', 2], ['C5', 'C6'], ['C5', 'N7'], ['N7', 'C8', 2], ['C8', 'N9'], ['N9', 'C4'], ['C6', 'O6', 2], ['C2', 'N2']]));
    a.add(bonds(Cy, [['N3', 'C4', 2], ['C4', 'C5'], ['C5', 'C6', 2], ['C6', 'N1'], ['N1', 'C2'], ['C2', 'N3'], ['C4', 'N4'], ['C2', 'O2', 2]]));
    a.add(a.bond(...G.N9, 162, 340, { dash: '2 6' }), a.bond(...Cy.N1, 452, 386, { dash: '2 6' }));
    a.add(a.text(152, 356, 'backbone', { size: 10, fill: '#8f9ac6' }), a.text(484, 381, 'backbone', { size: 10, fill: '#8f9ac6' }));

    const h = (x1, y1, x2, y2, d) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ffe27a" stroke-width="3" stroke-dasharray="2 7" stroke-linecap="round">${a.pulse('stroke-opacity', '1;.3;1', 1.8, d)}</line>`;
    a.add(h(310, 267, 365, 267, 0), h(326, 324, 362, 324, 0.6), h(310, 381, 365, 381, 1.2));
    a.add(a.atom(320, 324, 6, '#cfd8f0'));

    const draw = (m) => Object.entries(m).map(([k, [x, y]]) =>
      k[0] === 'N' ? a.atom(x, y, 12.5, blue, 'N', { size: 13, halo: 0.55 }) : k[0] === 'O' ? a.atom(x, y, 11, '#f0525f', 'O', { size: 12 }) : a.atom(x, y, 8, '#8b93ad')).join('');
    a.add(draw(G), draw(Cy));

    a.add(a.text(222, 412, 'Guanine  (G)', { size: 15, weight: 700 }), a.text(412, 412, 'Cytosine  (C)', { size: 15, weight: 700 }));
    a.add(a.text(337, 248, '3 H-bonds', { size: 12, fill: '#ffe27a', weight: 700 }));
    a.add(a.atom(546, 290, 12.5, blue, 'N', { size: 13 }), a.text(546, 320, 'nitrogen', { size: 13, fill: '#a9c9ff', weight: 600 }));
    a.add(a.text(66, 300, '8 N in', { size: 17, weight: 800, fill: '#8cc4ff' }), a.text(66, 320, 'this one', { size: 13, fill: '#aab4e0' }), a.text(66, 337, 'rung', { size: 13, fill: '#aab4e0' }));
    a.add(a.text(320, 447, 'Every DNA “letter” is a ring built with nitrogen', { size: 14, fill: '#c3ccf5' }));

    return a.build('A DNA double helix with a close-up of a guanine–cytosine base pair rich in nitrogen');
  };

  // Lungs, red blood cells and a mitochondrion.
  HE.art.O = (color) => {
    const a = new Art(color);
    a.add(a.glow(115, 215, 150, '#ff7a8a', 0.18), a.glow(525, 215, 140, '#ffb454', 0.25));

    const vessel = 'M158 262C214 344 296 360 340 300C384 240 392 186 468 200';
    a.add(`<path d="${vessel}" stroke="#5a1023" stroke-width="50" fill="none" stroke-linecap="round"/>`);
    a.add(`<path d="${vessel}" stroke="${a.linear([[0, '#a22338'], [1, '#7c1730']], { x1: 0, x2: 1, y2: 0 })}" stroke-width="40" fill="none" stroke-linecap="round"/>`);

    const lobe = 'M106 138C76 122 36 180 36 248C36 284 50 302 72 298C90 288 104 284 110 272C112 232 112 170 106 138Z';
    const tree = 'M104 176Q86 190 78 212Q68 228 56 236M84 200Q92 224 86 250M70 224Q66 250 52 266M92 190Q70 186 62 196M86 232Q96 252 98 266';
    const half = `<path d="${lobe}" fill="${a.radial([[0, '#ffb1bb'], [0.7, '#e8677b'], [1, '#a4384f']], { cx: 0.55, cy: 0.4, r: 0.7 })}" stroke="#ffd0d6" stroke-opacity=".6"/><path d="${tree}" stroke="#7d2338" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".75"/>`;
    const lungs = `${half}<g transform="translate(230 0) scale(-1 1)">${half}</g>`;
    a.add(`<g transform="translate(115 215)"><g><animateTransform attributeName="transform" type="scale" values="1;1.07;1" dur="4s" repeatCount="indefinite" calcMode="spline" keySplines=".42 0 .58 1;.42 0 .58 1"/><g transform="translate(-115 -215)">${lungs}</g></g></g>`);
    a.add(`<path d="M115 62V150L98 184M115 150L132 184" stroke="#d9a3b0" stroke-width="15" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`);
    for (let y = 72; y < 148; y += 12) a.add(`<path d="M108 ${y}H122" stroke="#8a4a5a" stroke-width="2.5"/>`);

    const o2 = (k = 1) => a.atom(-6 * k, 0, 8 * k, '#ff6472', 'O', { size: 8.5 * k }) + a.atom(6 * k, 0, 8 * k, '#ff6472', 'O', { size: 8.5 * k });
    a.add(a.flow('M115 28L115 150C114 168 92 186 76 224', { n: 3, dur: 3.6, make: () => o2(1) }));
    a.add(a.flow('M115 28L115 150C118 172 140 196 156 240', { n: 2, dur: 3.6, make: () => o2(1) }));
    a.add(a.flow(vessel, { n: 7, dur: 6, rotate: true, make: () => a.rbc(0, 0, 16, 0, '<circle cx="3" cy="1" r="4.5" fill="#ffd9dc"/><circle cx="-5" cy="3" r="4.5" fill="#ffd9dc"/>') }));

    // Mitochondrion
    a.add(`<ellipse cx="532" cy="215" rx="94" ry="66" fill="${a.radial([[0, '#ffcf7a'], [0.75, '#e07b33'], [1, '#8c3f16']])}" stroke="#ffe0b3" stroke-width="3"/>`);
    a.add(`<path d="M462 200C470 178 488 168 492 178C494 190 484 214 494 214C504 214 502 170 514 168C526 168 514 232 526 232C538 232 532 166 546 168C560 170 544 236 558 234C572 232 562 182 576 186C590 190 572 218 588 222C600 224 604 214 602 222C592 254 560 264 530 264C488 262 456 236 462 200Z" fill="none" stroke="#7a2f0c" stroke-width="4" stroke-linejoin="round"/>`);
    const spark = () => `<circle r="14" fill="${a.haloFill('#fff1a8')}"/><path d="M0 -8L2.2 -2.2L8 0L2.2 2.2L0 8L-2.2 2.2L-8 0L-2.2 -2.2Z" fill="#fff6c2"/>`;
    ['M540 190Q560 140 590 118', 'M560 215Q600 200 628 170', 'M520 180Q505 135 470 112', 'M555 250Q590 280 622 286'].forEach((p, i) =>
      a.add(`<g transform="translate(0 0)">${a.flow(p, { n: 1, dur: 1.8 + i * 0.35, make: spark })}</g>`));
    a.add(a.text(582, 100, 'ATP!', { size: 18, weight: 800, fill: '#ffe58a' }));

    const step = (x, y, n, l1, l2) => `<circle cx="${x}" cy="${y - 5}" r="13" fill="#fff" fill-opacity=".92"/>` + a.text(x, y, n, { size: 15, fill: '#141a3a', weight: 800 })
      + a.text(x, y + 31, l1, { size: 15, weight: 700 }) + (l2 ? a.text(x, y + 49, l2, { size: 12, fill: '#aab4e0' }) : '');
    a.add(step(112, 338, '1', 'Breathe in O₂', 'lungs load the blood'));
    a.add(step(318, 368, '2', 'Haemoglobin', 'carries it everywhere'));
    a.add(step(532, 318, '3', 'Mitochondria', 'release energy with it'));
    a.add(a.text(320, 40, 'fuel + O₂  →  CO₂ + water + energy', { size: 17, weight: 700, fill: '#ffd9a0' }));

    return a.build('Oxygen travels from the lungs on red blood cells to mitochondria');
  };
})();
