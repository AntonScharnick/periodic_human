// Illustrations: elements whose role is possible but not firmly established.
(() => {
  const HE = window.HE;
  const { Art, r1, rng, regular, smoothClosed } = HE.kit;
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const ease = (v) => v * v * (3 - 2 * v);
  const phase = (u, from, to) => ease(clamp((u - from) / (to - from)));
  const lerp = (a, b, k) => a + (b - a) * k;
  const fix = (v) => Math.round(v * 100) / 100;
  const flowArrow = (d, color, width = 2.5) =>
    `<path d="${d}" stroke="${color}" stroke-width="${width}" stroke-dasharray="6 7" fill="none" stroke-linecap="round"><animate attributeName="stroke-dashoffset" from="26" to="0" dur="1.2s" repeatCount="indefinite"/></path>`;
  const spark = (a, color) => () => `${a.glow(0, 0, 13, color, 0.9)}<circle r="3.5" fill="${color}"/>`;

  // Lithium: a medicine that steadies mood.
  HE.art.Li = (color) => {
    const a = new Art(color);
    a.add(a.glow(258, 196, 240, color, 0.18));
    [0, 1.33, 2.66].forEach((b) => a.add(`<ellipse cx="258" cy="196" rx="140" ry="104" fill="none" stroke="${color}" stroke-width="2" opacity="0">${a.pulse('rx', '138;222', 4, b)}${a.pulse('ry', '102;166', 4, b)}${a.pulse('opacity', '.7;0', 4, b)}</ellipse>`));
    a.add(`<path d="M276 278C282 300 290 318 284 346L312 344C316 316 316 296 308 276Z" fill="${a.linear([[0, '#e8a3bd'], [1, '#a9607f']])}"/>`);
    const brain = 'M118 226C106 200 112 170 136 160C132 132 160 112 190 118C200 92 240 82 266 96C290 78 332 86 344 108C374 106 398 130 392 156C416 172 416 208 396 222C404 246 384 266 360 264C350 288 318 294 298 280C280 298 244 296 232 278C208 290 170 284 162 264C132 266 114 250 118 226Z';
    a.add(`<path d="${brain}" fill="${a.radial([[0, '#ffd3e2'], [0.6, '#f09ab9'], [1, '#b8567f']], { cx: 0.4, cy: 0.3, r: 0.75 })}" stroke="#ffe0ec" stroke-width="2"/>`);
    const folds = ['M138 208c4 -24 32 -18 32 -40s22 -28 44 -22', 'M146 244c22 -6 14 -34 40 -36s30 18 58 8', 'M190 124c-4 22 22 22 20 44s-22 20 -10 42',
      'M258 102c18 12 2 30 22 40s38 -8 46 14', 'M232 236c12 -20 38 -8 46 -28s28 -16 44 -4', 'M342 128c-14 14 -2 30 -20 42s-8 30 10 36', 'M280 260c16 -14 40 6 62 -14',
      'M352 188c14 4 18 18 38 16', 'M168 150c18 -4 22 12 40 8', 'M128 232c14 2 16 14 30 12'];
    folds.forEach((d) => a.add(`<path d="${d}" stroke="#a84e76" stroke-width="4" fill="none" stroke-linecap="round" opacity=".75"/>`));
    a.add('<path d="M142 236C204 224 250 238 334 196" stroke="#8d3a63" stroke-width="5" fill="none" stroke-linecap="round"/>');
    a.add(`<path d="M300 278C320 264 378 262 388 284C396 306 366 322 336 318C308 314 290 296 300 278Z" fill="${a.radial([[0, '#f4b3c9'], [1, '#a9567c']], { cx: 0.4, cy: 0.3, r: 0.7 })}" stroke="#ffd1e1" stroke-width="1.5"/>`);
    a.add('<path d="M306 284q36 -8 74 2M308 295q34 -6 70 4M316 306q26 -2 52 2" stroke="#8d3a63" stroke-width="2" fill="none" opacity=".8"/>');
    for (const [x, y, i] of [[176, 188, 0], [258, 140, 1], [318, 216, 2], [236, 254, 3], [356, 162, 4]])
      a.add(a.glow(x, y, 22, '#ffffff', 0.85, a.pulse('opacity', '0;.85;0', 3.2, i * 0.64)), `<circle cx="${x}" cy="${y}" r="3" fill="#fff" opacity=".9"/>`);

    // A glass of water carrying a trace of lithium
    a.add('<path d="M503 86Q524 78 544 86T585 86L576 184Q574 196 562 196H526Q514 196 512 184Z" fill="#4fb4ff" fill-opacity=".32"><animate attributeName="d" dur="3s" repeatCount="indefinite" values="M503 86Q524 78 544 86T585 86L576 184Q574 196 562 196H526Q514 196 512 184Z;M503 86Q524 94 544 86T585 86L576 184Q574 196 562 196H526Q514 196 512 184Z;M503 86Q524 78 544 86T585 86L576 184Q574 196 562 196H526Q514 196 512 184Z"/></path>');
    a.add('<path d="M500 52L512 184Q514 196 526 196H562Q574 196 576 184L588 52" fill="none" stroke="#cfe6ff" stroke-width="3" stroke-linecap="round"/><path d="M510 66L519 170" stroke="#fff" stroke-width="4" opacity=".35" stroke-linecap="round"/>');
    [[528, 118], [562, 140], [538, 168], [566, 102]].forEach(([x, y], i) => a.add(a.float(a.atom(x, y, 9, '#b9a6ff', 'Li', { size: 9 }), { dy: i % 2 ? 7 : -7, dur: 2.6 + i * 0.3 })));
    a.add(a.text(544, 222, 'a trace in drinking water', { size: 13, weight: 600 }));
    a.add(flowArrow('M498 130C456 112 428 118 394 144', color));
    a.add(a.flow('M498 130C456 112 428 118 394 144', { n: 3, dur: 2.4, make: () => a.atom(0, 0, 9, '#b9a6ff', 'Li', { size: 9 }) }));

    // Mood trace: jagged swings settling into gentle waves
    a.add('<rect x="48" y="366" width="544" height="70" rx="16" fill="#0c1130" opacity=".65" stroke="#8fa2ff" stroke-opacity=".25"/>');
    const trace = a.linear([[0, '#ff7a6b'], [0.45, '#ffc15a'], [1, '#63e6c4']], { x1: 60, x2: 580, y1: 0, y2: 0, units: 'userSpaceOnUse' });
    a.add(a.animated((t) => {
      let d = '';
      for (let x = 62; x <= 578; x += 3) {
        const calm = ease(clamp((x - 150) / 300));
        const amp = lerp(20, 5, calm), jitter = lerp(8, 0, calm);
        const y = 401 + Math.sin(x * 0.058 - t * 2) * amp + (Math.sin(x * 0.23 - t * 3.3) + Math.sin(x * 0.41 - t * 2.1) * 0.6) * jitter * 0.8;
        d += `${x > 62 ? 'L' : 'M'}${x} ${r1(y)}`;
      }
      return `<path d="${d}" stroke="${trace}" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    }));
    a.add(a.text(104, 356, 'mood swings', { size: 13, weight: 700, fill: '#ff9d90' }), a.text(540, 356, 'steadier', { size: 13, weight: 700, fill: '#7ff0d0' }));
    a.add(a.text(320, 455, 'as a medicine, lithium steadies mood', { size: 15, weight: 700 }));
    return a.build('A brain with calming waves; lithium as medicine smooths mood swings');
  };

  // Boron: a helper for bone, vitamin D, hormones and minerals.
  HE.art.B = (color) => {
    const a = new Art(color);
    const boron = '#f08a7a';
    const cx = 320, cy = 222;
    a.add(a.glow(cx, cy, 190, boron, 0.18));
    const paths = ['M292 252C262 282 238 292 208 310', 'M290 196C248 166 214 138 160 116', 'M350 196C372 172 388 152 408 130', 'M350 250C386 278 416 304 452 322'];
    paths.forEach((d, i) => a.add(flowArrow(d, '#ffc4b8', 2), a.flow(d, { n: 2, dur: 2.2 + i * 0.2, make: spark(a, '#ffc4b8') })));

    // Bone end with spongy interior
    a.add(`<path d="M104 426V376C104 348 72 336 78 310C84 282 118 276 136 290C146 270 188 268 206 290C228 316 200 342 186 358V426Z" fill="${a.linear([[0, '#fff5dc'], [1, '#d9c497']], { x1: 0, y1: 0, x2: 1, y2: 1 })}" stroke="#fff8e8" stroke-width="2"/>`);
    const rand = rng(17);
    for (let i = 0; i < 60; i++) {
      const x = 90 + rand() * 112, y = 290 + rand() * 62;
      if (((x - 142) / 56) ** 2 + ((y - 318) / 34) ** 2 > 1) continue;
      a.add(`<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(2.5 + rand() * 4)}" ry="${r1(2 + rand() * 3)}" fill="#a88b5c" opacity=".7" transform="rotate(${r1(rand() * 180)} ${r1(x)} ${r1(y)})"/>`);
    }
    a.add('<path d="M128 362V426M162 364V426" stroke="#c9ab76" stroke-width="3" opacity=".8"/>');
    a.add(a.text(145, 450, 'bone strength', { size: 15, weight: 700, fill: '#fff1d0' }));

    // Vitamin D sun
    a.add(a.glow(118, 96, 70, '#ffd34d', 0.7, a.pulse('r', '60;78;60', 2.6)));
    let rays = '';
    for (let i = 0; i < 12; i++) {
      const th = (i / 12) * Math.PI * 2;
      rays += `<line x1="${r1(118 + Math.cos(th) * 40)}" y1="${r1(96 + Math.sin(th) * 40)}" x2="${r1(118 + Math.cos(th) * 54)}" y2="${r1(96 + Math.sin(th) * 54)}" stroke="#ffd34d" stroke-width="4" stroke-linecap="round"/>`;
    }
    a.add(`<g>${rays}${a.spin(118, 96, 30)}</g>`, `<circle cx="118" cy="96" r="32" fill="${a.sphereFill('#ffc12e')}"/>`, a.text(118, 104, 'D', { size: 24, weight: 800, fill: '#5a3500' }));
    a.add(a.text(118, 174, 'vitamin D balance', { size: 15, weight: 700, fill: '#ffe39a' }));

    // Steroid hormone: three six-rings and one five-ring
    const s = 22, w = Math.sqrt(3) * s;
    const hex = (x, y) => regular(x, y, s, 6, Math.PI / 6);
    const A = [424, 118], Bc = [A[0] + w, A[1]], C = [Bc[0] + w / 2, A[1] - 1.5 * s];
    const R5 = s * 0.8507, D = [C[0] + w / 2 + s * 0.688, C[1]];
    const five = [144, 72, 0, -72, -144].map((deg) => [D[0] + Math.cos((deg * Math.PI) / 180) * R5, D[1] + Math.sin((deg * Math.PI) / 180) * R5]);
    const rings = [hex(...A), hex(...Bc), hex(...C), five];
    rings.forEach((pts) => a.add(`<path d="M${pts.map((p) => p.map(r1).join(' ')).join('L')}Z" fill="${boron}" fill-opacity=".16"/>`));
    rings.forEach((pts) => pts.forEach((p, i) => a.add(a.bond(...p, ...pts[(i + 1) % pts.length], { w: 3.5 }))));
    rings.flat().forEach(([x, y]) => a.add(a.atom(x, y, 4.5, '#aab2d0')));
    const oh = rings[0][2], o = five[2];
    a.add(a.bond(...oh, oh[0] - 17, oh[1] + 10, { w: 3 }), a.atom(oh[0] - 20, oh[1] + 12, 9, '#f0525f', 'O', { size: 10 }));
    a.add(a.bond(...o, o[0] + 20, o[1], { w: 3, order: 2 }), a.atom(o[0] + 24, o[1], 9, '#f0525f', 'O', { size: 10 }));
    a.add(a.text(480, 174, 'sex-hormone levels', { size: 15, weight: 700, fill: '#ffc4d8' }));

    // Calcium and magnesium
    [[470, 336, 'Ca²⁺', '#6fd68f', 19], [520, 318, 'Mg²⁺', '#5ab8ff', 17], [548, 362, 'Ca²⁺', '#6fd68f', 16], [496, 374, 'Mg²⁺', '#5ab8ff', 18]].forEach(([x, y, l, c, r], i) =>
      a.add(a.float(a.atom(x, y, r, c, l, { size: r * 0.72, halo: 0.45 }), { dy: i % 2 ? 6 : -6, dur: 3 + i * 0.4 })));
    a.add(a.text(506, 422, 'keeping calcium & magnesium', { size: 15, weight: 700, fill: '#c3f0d3' }));

    // The boron atom itself
    a.add(`<circle cx="${cx}" cy="${cy}" r="48" fill="none" stroke="#fff" stroke-opacity=".25"/><circle cx="${cx}" cy="${cy}" r="66" fill="none" stroke="#fff" stroke-opacity=".18"/>`);
    a.add(a.glow(cx, cy, 64, boron, 0.95, a.pulse('r', '54;72;54', 2)), a.atom(cx, cy, 30, boron, 'B', { size: 28 }));
    const orbit = (r, n, dur, reverse) => `<g>${Array.from({ length: n }, (_, i) => a.atom(cx + Math.cos((i / n) * Math.PI * 2) * r, cy + Math.sin((i / n) * Math.PI * 2) * r, 5, '#8fe3ff', '', { halo: 0.8 })).join('')}${a.spin(cx, cy, dur, reverse)}</g>`;
    a.add(orbit(48, 2, 4), orbit(66, 3, 7, true));
    a.add(a.text(320, 306, 'boron', { size: 18, weight: 800, fill: '#ffd0c6', extra: 'class="art-label"' }));
    return a.build('Boron helping bone, vitamin D, sex hormones, calcium and magnesium');
  };

  // Fluoride hardening tooth enamel.
  HE.art.F = (color) => {
    const a = new Art(color);
    const fl = '#c8f25a';
    a.add(a.glow(220, 250, 220, '#bfe9ff', 0.14));
    // Jaw bone and gum behind/around the roots
    a.add('<rect x="46" y="332" width="348" height="96" rx="20" fill="#d8c39a"/>');
    const rand = rng(23);
    for (let i = 0; i < 90; i++) a.add(`<ellipse cx="${r1(56 + rand() * 328)}" cy="${r1(342 + rand() * 76)}" rx="${r1(2 + rand() * 5)}" ry="${r1(2 + rand() * 3)}" fill="#9d8560" opacity=".65"/>`);

    const tooth = 'M130 200C124 150 142 118 168 122C186 125 196 142 220 140C244 138 256 120 278 122C304 126 318 156 310 204C304 240 296 258 292 280C288 312 290 360 270 398C262 414 250 404 246 382C240 348 238 318 220 316C202 318 200 348 194 382C190 404 178 414 170 398C150 360 152 312 148 280C144 258 134 240 130 200Z';
    a.add(`<path d="${tooth}" fill="#e9d6a4" stroke="#fff4d6" stroke-width="2.5"/>`);
    a.add(`<path d="M130 200C124 150 142 118 168 122C186 125 196 142 220 140C244 138 256 120 278 122C304 126 318 156 310 204C306 232 298 248 294 258C270 246 250 262 220 258C190 262 170 246 146 258C140 244 133 228 130 200Z" fill="${a.linear([[0, '#ffffff'], [0.7, '#eef6ff'], [1, '#c9d8ee']])}"/>`);
    a.add('<path d="M152 200C148 168 160 148 174 148C190 150 200 166 220 164C240 166 250 150 266 148C282 148 294 172 288 204C284 232 278 246 278 262C276 300 276 350 264 380C254 360 252 312 240 292C232 280 208 280 200 292C188 312 186 360 176 380C164 350 164 300 162 262C162 246 156 232 152 200Z" fill="#f2d68f"/>');
    a.add(`<path d="M186 220C184 200 196 196 206 204C214 210 226 210 234 204C244 196 256 200 254 220C252 238 246 246 246 266C248 300 256 340 262 372C250 352 244 318 234 296C228 282 212 282 206 296C196 318 190 352 178 372C184 340 192 300 194 266C194 246 188 238 186 220Z" fill="${a.linear([[0, '#ff8d9d'], [1, '#c33b5c']])}"/>`);
    a.add('<path d="M206 222C204 250 206 270 198 310M234 222C238 250 234 272 244 310M220 232V268" stroke="#7b1634" stroke-width="2" fill="none" opacity=".7"/>');
    const gum = a.linear([[0, '#ff9bb0'], [1, '#c2546f']]);
    a.add(`<path d="M46 270C86 250 122 248 146 260C152 290 148 320 158 344C118 354 78 340 46 348Z" fill="${gum}"/>`);
    a.add(`<path d="M394 270C354 250 318 248 294 260C288 290 292 320 282 344C322 354 362 340 394 348Z" fill="${gum}"/>`);
    a.add(a.label('enamel', 92, 176, 138, 186, { size: 14 }), a.label('pulp', 372, 236, 248, 232, { size: 14 }), a.label('gum', 372, 292, 340, 286, { size: 14 }));

    // Acid droplets bouncing off the hardened surface
    const bact = (x, y, rot) => `<g transform="rotate(${rot} ${x} ${y})"><rect x="${x - 18}" y="${y - 8}" width="36" height="16" rx="8" fill="${a.sphereFill('#8fbf4a')}"/><path d="M${x + 18} ${y}q9 -7 16 0t14 0" stroke="#b7e07a" stroke-width="1.8" fill="none"/></g>`;
    a.add(a.float(bact(56, 72, -20), { dy: 6, dur: 3 }), a.float(bact(96, 52, 25), { dy: -5, dur: 2.6 }), a.float(bact(86, 100, 8), { dy: 4, dur: 3.4 }));
    a.add(a.text(100, 24, 'acid from mouth bacteria', { size: 13, weight: 700, fill: '#d6f59a' }));
    a.add(a.animated((t) => {
      const drops = [[132, 40, 170, 120, -1], [216, 26, 222, 138, 1], [316, 40, 276, 120, 1]];
      return drops.map(([sx, sy, ex, ey, dir], i) => {
        const u = (t / 2.4 + i / 3) % 1;
        let x, y, o = 1, splash = '';
        if (u < 0.55) { const k = (u / 0.55) ** 2; x = lerp(sx, ex, k); y = lerp(sy, ey - 9, k); o = clamp(u / 0.08); }
        else {
          const k = (u - 0.55) / 0.45;
          x = ex + dir * 58 * k; y = ey - 9 - 60 * k + 66 * k * k; o = 1 - k;
          if (k < 0.3) splash = `<ellipse cx="${ex}" cy="${ey}" rx="${r1(8 + k * 90)}" ry="${r1(3 + k * 20)}" fill="none" stroke="#fff" stroke-width="2" opacity="${fix(1 - k / 0.3)}"/>`;
        }
        return `${splash}<path transform="translate(${r1(x)} ${r1(y)})" d="M0 -12C6 -3 8 1 8 5a8 8 0 1 1 -16 0c0 -4 2 -8 8 -17Z" fill="#c6e84a" opacity="${fix(o)}"/>`;
      }).join('');
    }));

    // Fluoride ions settling into the enamel
    const ion = () => a.atom(0, 0, 11, fl, 'F⁻', { size: 11, text: '#1f3300', halo: 0.55 });
    [['M630 330C500 330 420 230 312 196', 2.8], ['M560 340C420 320 430 140 288 128', 3.3], ['M520 436C420 380 380 280 306 236', 3]].forEach(([p, dur]) => a.add(a.flow(p, { n: 2, dur, make: ion })));
    [[299, 144], [309, 176], [288, 128], [250, 132], [165, 124], [136, 168], [134, 206], [305, 224], [196, 135]].forEach(([x, y], i) =>
      a.add(a.glow(x, y, 12, fl, 1, a.pulse('opacity', '.25;1;.25', 2, i * 0.23)), `<circle cx="${x}" cy="${y}" r="3.2" fill="${fl}"/>`));
    a.add(a.text(532, 394, 'fluoride from water', { size: 14, weight: 700, fill: '#e2ff9a' }), a.text(532, 412, '& toothpaste', { size: 14, weight: 700, fill: '#e2ff9a' }));

    // Crystal lattice inset
    const ix = 516, iy = 132, d = 46, R = d / Math.sqrt(3);
    a.add(`<circle cx="${ix}" cy="${iy}" r="86" fill="#141b40" stroke="#c8f25a" stroke-opacity=".45"/>`);
    const centers = [[0, 0], [d, 0], [-d, 0], [d / 2, d * 0.866], [-d / 2, d * 0.866], [d / 2, -d * 0.866], [-d / 2, -d * 0.866]];
    const seen = new Set();
    centers.forEach(([x, y]) => {
      const pts = regular(ix + x, iy + y, R, 6);
      a.add(`<path d="M${pts.map((p) => p.map(r1).join(' ')).join('L')}Z" fill="none" stroke="#8fa2ff" stroke-opacity=".45" stroke-width="1.5"/>`);
      pts.forEach(([px, py]) => seen.add(`${Math.round(px)},${Math.round(py)}`));
    });
    [...seen].forEach((key, i) => {
      const [x, y] = key.split(',').map(Number);
      a.add(a.atom(x, y, i % 3 ? 7 : 8, i % 3 ? '#63d6b0' : '#ffa04d'));
    });
    centers.forEach(([x, y], i) => a.add(a.glow(ix + x, iy + y, 17, fl, 0.9, a.pulse('r', '12;20;12', 2.2, i * 0.3)), a.atom(ix + x, iy + y, 8, fl, '', {})));
    a.add(a.text(ix, 244, 'fluorapatite crystal', { size: 15, weight: 700 }), a.text(ix, 262, 'F⁻ replaces weaker OH⁻', { size: 12, fill: '#aab4e0' }));
    a.add(`<path d="M304 150L438 108" stroke="#c8f25a" stroke-opacity=".55" stroke-dasharray="4 5" fill="none"/>`);
    a.add(a.text(220, 452, 'harder enamel, fewer cavities', { size: 16, weight: 800, fill: '#eaf6ff' }));
    return a.build('A tooth cross-section where fluoride strengthens enamel against bacterial acid');
  };

  // Silicon in the elastic wall of the aorta.
  HE.art.Si = (color) => {
    const a = new Art(color);
    const sand = '#dcb27a';
    a.add(a.glow(210, 230, 230, '#ff5a72', 0.14));
    const arch = 'M118 446V226C118 96 302 96 302 226V446';
    const layer = (stroke, width, extra = '') => `<path d="${arch}" stroke="${stroke}" stroke-width="${width}" fill="none">${extra}</path>`;
    const beat = (w) => a.pulse('stroke-width', `${w};${w + 9};${w};${w + 5};${w};${w};${w}`, 1.15);
    const branches = [[162, 140, 148, 66], [210, 128, 210, 56], [256, 138, 276, 66]];
    branches.forEach(([x1, y1, x2, y2]) => a.add(`<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#c23b52" stroke-width="24" stroke-linecap="round"/><path d="M${x1} ${y1}L${x2} ${y2}" stroke="#6d1426" stroke-width="10" stroke-linecap="round"/>`));
    a.add(layer('#8d2238', 78, beat(78)), layer('#d4485f', 68, beat(68)));
    [[56, '#ffb3bd'], [52, '#c23b52'], [44, '#ffb3bd'], [40, '#a92f46']].forEach(([w, c]) => a.add(layer(c, w, beat(w))));
    a.add(layer('#5c0e1e', 32, beat(32)));
    a.add(a.flow('M118 446V226C118 96 302 96 302 226V446', { n: 9, dur: 4.2, rotate: true, make: (i) => a.rbc((i % 3) - 1, (i % 2) * 8 - 4, 9) }));
    a.add(a.text(210, 32, 'your aorta', { size: 18, weight: 800, fill: '#ffc0c9' }));

    // Zoomed view of the collagen mesh
    const zx = 478, zy = 196, zr = 128;
    a.add('<circle cx="300" cy="218" r="15" fill="none" stroke="#fff" stroke-width="2"/>');
    a.add(`<path d="M304 204L${zx - 62} ${zy - 112}M306 232L${zx - 82} ${zy + 98}" stroke="#fff" stroke-opacity=".45" stroke-dasharray="4 5"/>`);
    const clip = a.id('clip');
    a.def(`<clipPath id="${clip}"><circle cx="${zx}" cy="${zy}" r="${zr}"/></clipPath>`);
    let mesh = `<circle cx="${zx}" cy="${zy}" r="${zr}" fill="#2a1430"/>`;
    for (const [slope, hue] of [[0.6, '#f2a27b'], [-0.6, '#e58ab0']]) {
      for (let off = -140; off <= 140; off += 70) {
        let d = '';
        for (let x = zx - zr; x <= zx + zr; x += 8) d += `${d ? 'L' : 'M'}${x} ${r1(zy + off + slope * (x - zx) + Math.sin(x / 13 + off) * 3)}`;
        mesh += `<path d="${d}" stroke="${hue}" stroke-width="11" fill="none" opacity=".9"/><path d="${d}" stroke="#fff" stroke-width="2" stroke-dasharray="3 9" fill="none" opacity=".55"/>`;
      }
    }
    const step = 70 / 1.2;
    const knots = [[zx, zy], [zx - step, zy - 35], [zx + step, zy - 35], [zx - step, zy + 35], [zx + step, zy + 35], [zx, zy - 70], [zx, zy + 70]];
    knots.forEach(([x, y], i) => (mesh += a.glow(x, y, 28, sand, 0.9, a.pulse('r', '22;34;22', 2.4, i * 0.3)) + a.tetra(x, y, sand, 'Si', { r: 10, o: 5.5, spread: 16, angles: [-90, 30, 150, 90] })));
    a.add(`<g clip-path="url(#${clip})">${mesh}</g><circle cx="${zx}" cy="${zy}" r="${zr}" fill="none" stroke="#ffd7b0" stroke-width="3"/>`);
    a.add(a.text(zx, 356, 'collagen & elastin in the wall', { size: 15, weight: 700 }), a.text(zx, 376, 'silicon may help knot the mesh', { size: 13, fill: '#e8c99a' }));

    a.add('<g transform="translate(520 426) rotate(-12)"><rect x="-44" y="-7" width="88" height="14" rx="7" fill="#f1e2bf"/><g fill="#f1e2bf"><circle cx="-46" cy="-8" r="10"/><circle cx="-46" cy="8" r="10"/><circle cx="46" cy="-8" r="10"/><circle cx="46" cy="8" r="10"/></g></g>');
    a.add(a.text(420, 431, 'also in bone', { size: 13, fill: '#aab4e0' }));
    return a.build('Silicon in the collagen mesh of the aorta wall');
  };

  // Vanadate, the phosphate impostor.
  HE.art.V = (color) => {
    const a = new Art(color);
    const phos = '#ff9c3a', van = '#9b7bff';
    a.add(a.glow(200, 90, 100, phos, 0.3), a.glow(440, 90, 100, van, 0.35));
    const angles = [-90, 24, 156, 90];
    a.add(a.tetra(200, 86, phos, 'P', { r: 19, o: 11, spread: 36, angles }), a.tetra(440, 86, van, 'V', { r: 19, o: 11, spread: 36, angles }));
    a.add(a.text(200, 158, 'phosphate, PO₄³⁻', { size: 15, weight: 700, fill: '#ffc690' }), a.text(440, 158, 'vanadate, VO₄³⁻', { size: 15, weight: 700, fill: '#cdbcff' }));
    a.add(a.text(320, 90, '≈', { size: 46, weight: 700 }), a.text(320, 118, 'look-alikes', { size: 13, fill: '#aab4e0' }));

    const notch = a.id('notch');
    a.def(`<mask id="${notch}" maskUnits="userSpaceOnUse" x="0" y="0" width="640" height="460"><rect width="640" height="460" fill="#fff"/><circle cx="320" cy="256" r="41" fill="#000"/></mask>`);
    a.add(a.animated((t) => {
      const u = (t % 9) / 9;
      const ex = 320, ey = 320, px = 320, py = 262;
      const jammed = phase(u, 0.66, 0.72) - phase(u, 0.95, 0.99);
      const working = phase(u, 0.2, 0.25) - phase(u, 0.36, 0.42);
      const body = jammed > 0.5 ? '#7d5566' : '#2fa596';
      const shake = working * Math.sin(t * 30) * 3;
      let s = a.glow(ex, ey, 150, working > 0.1 ? '#6dffb0' : jammed > 0.1 ? '#ff5a6e' : '#3fd1c0', 0.25 + 0.45 * Math.max(working, jammed));
      s += `<g transform="translate(${r1(shake)} 0)"><g mask="url(#${notch})">${a.blob(ex, ey, 88, { seed: 19, wobble: 0.09, n: 12, sx: 1.2, sy: 0.86, fill: a.sphereFill(body) })}</g></g>`;
      const opts = { r: 13, o: 8, spread: 23, angles };
      if (u < 0.5) {
        const inK = phase(u, 0.02, 0.2), outK = phase(u, 0.36, 0.5);
        const x = lerp(lerp(200, px, inK), 540, outK), y = lerp(lerp(86, py, inK), 250, outK) - Math.sin(inK * Math.PI) * 14;
        s += `<g opacity="${fix(clamp(u / 0.03) * (1 - phase(u, 0.44, 0.5)))}">${a.tetra(r1(x), r1(y), phos, 'P', opts)}</g>`;
      } else {
        const inK = phase(u, 0.52, 0.68);
        const x = lerp(440, px, inK), y = lerp(86, py, inK) - Math.sin(inK * Math.PI) * 14;
        s += `<g opacity="${fix(clamp((u - 0.5) / 0.03) * (1 - phase(u, 0.94, 0.99)))}">${a.tetra(r1(x), r1(y), van, 'V', opts)}</g>`;
      }
      if (working > 0.05) s += `<g opacity="${fix(working)}">${a.text(ex, 342, '✓', { size: 40, weight: 800, fill: '#a9ffcf' })}</g>`;
      if (jammed > 0.05) s += `<g opacity="${fix(jammed)}">${a.text(ex, 342, '✕', { size: 40, weight: 800, fill: '#ffd0d6' })}</g>`;
      const status = u < 0.5 ? ['phosphate fits: the enzyme works', '#a9ffcf'] : u < 0.66 ? ['vanadate slips into the same pocket…', '#cdbcff'] : ['…and jams the enzyme', '#ff9aa8'];
      s += a.text(320, 438, status[0], { size: 18, weight: 800, fill: status[1] });
      return s;
    }));
    a.add(a.label('enzyme', 108, 372, 232, 344, { size: 14 }));
    return a.build('Vanadate mimicking phosphate and blocking an enzyme');
  };

  // Chromium's proposed nudge to insulin signalling.
  HE.art.Cr = (color) => {
    const a = new Art(color);
    const glucose = (x, y, o = 1) => {
      const p = regular(x, y, 13, 6, 0);
      return `<g opacity="${fix(o)}"><path d="M${p.map((q) => q.map(r1).join(' ')).join('L')}Z" fill="#ffcf4d" stroke="#fff0b8" stroke-width="2"/><circle cx="${r1(x + 5)}" cy="${r1(y - 8)}" r="3.4" fill="#f0525f"/></g>`;
    };
    a.add('<rect x="10" y="224" width="620" height="226" rx="24" fill="#3b2563" opacity=".45"/>');
    a.add(a.membrane(14, 630, 200, { gaps: [[150, 218], [408, 472]] }));
    const receptor = a.linear([[0, '#ff8ab5'], [1, '#c3447c']]);
    a.add(`<path d="M172 142C152 140 144 160 160 172C172 182 176 190 176 204V252" stroke="${receptor}" stroke-width="15" fill="none" stroke-linecap="round"/><path d="M196 142C216 140 224 160 208 172C196 182 192 190 192 204V252" stroke="${receptor}" stroke-width="15" fill="none" stroke-linecap="round"/>`);
    const insulin = (x, y) => `<g transform="translate(${r1(x)} ${r1(y)})">${a.glow(0, 0, 30, '#7ff3ff', 0.8)}<path d="M-16 -4c6 -12 12 8 18 -4s10 -2 12 4" stroke="#7ff3ff" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M-14 8c8 -10 14 6 22 -2" stroke="#3fb8ff" stroke-width="6" fill="none" stroke-linecap="round"/></g>`;
    a.add(a.animated((t) => {
      const u = (t % 8) / 8;
      let s = '';
      const arrive = phase(u, 0.02, 0.22);
      const gone = phase(u, 0.93, 0.99);
      s += `<g opacity="${fix(clamp(u / 0.04) * (1 - gone))}">${insulin(lerp(44, 184, arrive), lerp(66, 146, arrive) - Math.sin(arrive * Math.PI) * 30)}</g>`;
      // Signal cascade inside the cell
      const path = [[184, 258], [214, 320], [300, 352], [396, 344]];
      if (u > 0.22 && u < 0.62) {
        for (let i = 0; i < 4; i++) {
          const k = clamp((u - 0.22 - i * 0.04) / 0.22);
          if (k <= 0 || k >= 1) continue;
          const seg = Math.min(2, Math.floor(k * 3)), f = k * 3 - seg;
          const x = lerp(path[seg][0], path[seg + 1][0], f), y = lerp(path[seg][1], path[seg + 1][1], f);
          s += a.glow(x, y, 17, '#7ff3ff', 0.95) + `<circle cx="${r1(x)}" cy="${r1(y)}" r="4" fill="#dffcff"/>`;
        }
      }
      const rise = phase(u, 0.42, 0.6), fused = phase(u, 0.6, 0.66) - phase(u, 0.93, 0.98);
      // Plug the gap until the vesicle fuses
      if (fused < 0.99) s += `<g opacity="${fix(1 - fused)}">${a.membrane(419, 464, 200)}</g>`;
      const channel = (x) => `<rect x="${x}" y="172" width="13" height="58" rx="6" fill="${a.sphereFill('#a77bff')}"/>`;
      if (fused > 0.01) s += `<g opacity="${fix(fused)}">${channel(421)}${channel(446)}</g>`;
      if (fused < 0.99) {
        const vy = lerp(352, 226, rise);
        s += `<g opacity="${fix((1 - fused) * (1 - gone * 0))}"><circle cx="440" cy="${r1(vy)}" r="34" fill="#7aa2ff" fill-opacity=".16" stroke="#9db8ff" stroke-width="7"/><rect x="401" y="${r1(vy - 14)}" width="11" height="28" rx="5" fill="#a77bff"/><rect x="468" y="${r1(vy - 14)}" width="11" height="28" rx="5" fill="#a77bff"/></g>`;
      }
      for (let i = 0; i < 5; i++) {
        const k = clamp((u - 0.64 - i * 0.045) / 0.17);
        if (k <= 0) { s += glucose(384 + i * 46, 80 + (i % 2) * 34, clamp(u / 0.06)); continue; }
        const tx = [330, 400, 462, 526, 584][i], ty = [286, 318, 290, 326, 282][i];
        const inK = clamp(k / 0.45), outK = clamp((k - 0.45) / 0.55);
        const x = lerp(lerp(384 + i * 46, 440, ease(inK)), tx, ease(outK));
        const y = lerp(lerp(80 + (i % 2) * 34, 208, ease(inK)), ty, ease(outK));
        s += glucose(x, y, 1 - gone);
      }
      // Chromium: unproven
      const blink = 0.55 + 0.45 * Math.sin(t * 2.6);
      s += `<g opacity="${fix(0.55 + 0.45 * blink)}">${a.glow(96, 300, 48, color, 0.8)}<circle cx="96" cy="300" r="27" fill="#1a2150" stroke="#fff" stroke-width="2" stroke-dasharray="5 6"/>${a.text(96, 306, 'Cr³⁺ ?', { size: 17, weight: 800 })}</g>`;
      return s;
    }));
    a.add(`<path d="M120 286Q146 262 168 250" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="4 6" fill="none"/>`);
    a.add(a.text(96, 348, 'proposed helper,', { size: 13, fill: '#c3ccf5' }), a.text(96, 366, 'not proven', { size: 13, fill: '#c3ccf5' }));
    a.add(a.text(58, 34, 'insulin', { size: 16, weight: 700, fill: '#a8f6ff' }), a.text(520, 34, 'glucose (sugar)', { size: 16, weight: 700, fill: '#ffdf7d' }));
    a.add(a.label('insulin receptor', 258, 142, 210, 156, { size: 13, anchor: 'start' }));
    a.add(a.text(480, 404, 'sugar “doors” (GLUT4)', { size: 14, weight: 700, fill: '#cdbcff' }), a.text(480, 422, 'move to the surface', { size: 12, fill: '#aab4e0' }));
    a.add(a.text(206, 438, 'inside a muscle or fat cell', { size: 14, weight: 700 }));
    return a.build('Insulin signalling moving glucose transporters to the cell surface, with chromium as a debated helper');
  };

  // Nickel urease in Helicobacter pylori.
  HE.art.Ni = (color) => {
    const a = new Art(color);
    const ni = '#4fd08a';
    a.add(`<rect x="10" y="10" width="620" height="440" rx="26" fill="${a.linear([[0, '#5a5a12'], [0.6, '#2b2f3f'], [1, '#2b1f3f']])}" opacity=".55"/>`);
    const rand = rng(31);
    for (let i = 0; i < 28; i++) a.add(a.float(`<circle cx="${r1(30 + rand() * 580)}" cy="${r1(30 + rand() * 180)}" r="${r1(2 + rand() * 6)}" fill="none" stroke="#e7f08a" stroke-opacity=".45" stroke-width="1.5"/>`, { dy: -14, dur: 3 + rand() * 3, begin: rand() * 4 }));
    // Mucus layer and stomach lining
    a.add('<path d="M10 254Q70 232 132 250T260 250T388 248T516 252T630 244V360H10Z" fill="#6fd8c8" fill-opacity=".22" stroke="#a8f0e4" stroke-opacity=".55" stroke-width="2"/>');
    for (let i = 0; i < 10; i++) {
      const x = 10 + i * 62;
      a.add(`<path d="M${x} 450V364Q${x + 31} 334 ${x + 62} 364V450Z" fill="${a.linear([[0, '#f7a9b8'], [1, '#a64b68']])}" stroke="#ffd4dc" stroke-width="1.5"/><ellipse cx="${x + 31}" cy="412" rx="12" ry="18" fill="#7a3d86"/>`);
    }
    a.add(a.text(60, 40, 'stomach acid', { size: 14, weight: 700, fill: '#eff7a0', anchor: 'start' }), a.text(30, 330, 'protective mucus', { size: 13, weight: 700, fill: '#b6fff0', anchor: 'start' }));

    // The bacterium with its ammonia shield
    const bx = 300, by = 236;
    a.add(a.glow(bx, by, 150, '#8dffbf', 0.55, a.pulse('r', '130;164;130', 2.6)));
    a.add(`<ellipse cx="${bx}" cy="${by}" rx="122" ry="70" fill="none" stroke="#a6ffcf" stroke-width="2" stroke-dasharray="3 9">${a.pulse('stroke-dashoffset', '0;48', 3)}</ellipse>`);
    a.add(a.animated((t) => {
      const body = [], flag = [];
      for (let i = 0; i <= 40; i++) {
        const k = i / 40, x = bx - 62 + k * 132, y = by + 12 - k * 24 + Math.sin(k * Math.PI * 3 - t * 3) * 10;
        body.push(`${i ? 'L' : 'M'}${r1(x)} ${r1(y)}`);
      }
      const hx = bx - 62, hy = by + 12 + Math.sin(-t * 3) * 10;
      for (const [dy, ph] of [[-22, 0], [-6, 1.6], [10, 3.1], [26, 4.4]]) {
        let d = `M${hx} ${r1(hy)}`;
        for (let i = 1; i <= 14; i++) d += `L${r1(hx - i * 6)} ${r1(hy + (dy * i) / 14 + Math.sin(i * 0.7 - t * 9 + ph) * (2 + i * 0.35))}`;
        flag.push(`<path d="${d}" stroke="#d9b8ff" stroke-width="2.2" fill="none" stroke-linecap="round"/>`);
      }
      const d = body.join('');
      return `${flag.join('')}<path d="${d}" stroke="#8a4bd0" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#b77cf5" stroke-width="22" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#e8ccff" stroke-width="5" stroke-dasharray="2 14" fill="none" stroke-linecap="round"/>`;
    }));
    [[284, 226], [334, 214]].forEach(([x, y], i) => a.add(a.glow(x, y, 20, ni, 0.95, a.pulse('r', '14;24;14', 1.4, i * 0.5)), a.atom(x, y, 9, ni, 'Ni', { size: 9, text: '#053018' })));
    a.add(a.text(206, 172, '<tspan font-style="italic">Helicobacter pylori</tspan>', { size: 16, weight: 700, fill: '#e2c8ff', extra: 'class="art-label"' }));

    const urea = () => a.bond(0, 0, 0, -16, { order: 2, w: 3 }) + a.bond(0, 0, -14, 9, { w: 3 }) + a.bond(0, 0, 14, 9, { w: 3 }) + a.atom(0, -17, 7, '#f0525f', 'O', { size: 8 }) + a.atom(-14, 9, 7, '#4f8dff', 'N', { size: 8 }) + a.atom(14, 9, 7, '#4f8dff', 'N', { size: 8 }) + a.atom(0, 0, 7, '#8b93ad', 'C', { size: 8 });
    a.add(a.flow('M640 120C540 130 440 200 352 224', { n: 3, dur: 3.6, make: urea }));
    const ammonia = () => a.atom(0, 0, 9, '#4f8dff', 'N', { size: 10 }) + a.atom(-9, 7, 4.5, '#e3e9ff') + a.atom(9, 7, 4.5, '#e3e9ff') + a.atom(0, -11, 4.5, '#e3e9ff');
    ['M300 236Q262 160 196 100', 'M314 240Q392 300 500 310', 'M290 244Q226 310 120 296', 'M318 224Q356 140 344 66'].forEach((p, i) => a.add(a.flow(p, { n: 2, dur: 2.8 + i * 0.3, make: ammonia })));
    a.add(a.text(546, 92, 'urea', { size: 15, weight: 700 }), a.text(186, 72, 'ammonia (NH₃)', { size: 15, weight: 700, fill: '#a9c9ff' }));
    a.add(a.label('urease: a nickel enzyme', 505, 278, 344, 216, { size: 14, sub: 'ammonia blunts the acid' }));
    return a.build('Helicobacter pylori using its nickel enzyme urease to make a protective ammonia cloud');
  };

  // Bromide and the collagen IV basement membrane.
  HE.art.Br = (color) => {
    const a = new Art(color);
    const br = '#c8553f';
    a.add(a.glow(320, 290, 280, '#ffb27a', 0.13));
    for (let i = 0; i < 5; i++) {
      const x = 46 + i * 112;
      a.add(`<rect x="${x}" y="62" width="104" height="132" rx="26" fill="${a.linear([[0, '#f8c0c9'], [1, '#c46d8c']])}" stroke="#ffe0e6" stroke-width="2"/>`);
      a.add(a.blob(x + 52, 134 + (i % 2) * 10, 24, { seed: 70 + i, wobble: 0.08, fill: a.sphereFill('#8a55b5') }));
      for (let h = 0; h < 4; h++) a.add(`<circle cx="${x + 24 + h * 19}" cy="194" r="4" fill="#ffd27a"/>`);
    }
    a.add(a.text(320, 40, 'your epithelial cells', { size: 17, weight: 800, fill: '#ffd0da' }));

    const top = [70, 170, 270, 370, 470, 570].map((x) => [x, 226]);
    const low = [120, 220, 320, 420, 520].map((x) => [x, 300]);
    const bottom = [70, 170, 270, 370, 470, 570].map((x) => [x, 372]);
    const links = [];
    low.forEach((p, i) => links.push([top[i], p], [top[i + 1], p], [p, bottom[i]], [p, bottom[i + 1]]));
    for (let i = 0; i < 5; i++) links.push([top[i], top[i + 1]], [bottom[i], bottom[i + 1]]);
    const strand = ([x1, y1], [x2, y2], off, hue) => {
      const len = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / len, ny = (x2 - x1) / len;
      let d = '';
      for (let i = 0; i <= 24; i++) {
        const k = i / 24, w = Math.sin(k * Math.PI * 5 + off) * 3.5 * Math.sin(k * Math.PI) ** 0.3;
        d += `${i ? 'L' : 'M'}${r1(lerp(x1, x2, k) + nx * w)} ${r1(lerp(y1, y2, k) + ny * w)}`;
      }
      return `<path d="${d}" stroke="${hue}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
    };
    links.forEach(([p, q]) => a.add(strand(p, q, 0, '#f2a27b'), strand(p, q, 2.1, '#ffd4b0'), strand(p, q, 4.2, '#d9806a')));
    const nodes = [...top, ...low, ...bottom].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    a.add(a.animated((t) => {
      const head = (t * 2.6) % (nodes.length + 5);
      return nodes.map(([x, y], i) => {
        const lit = clamp(head - i);
        const flash = lit > 0 && lit < 1 ? a.glow(x, y, 30, '#fff3a6', 1) : '';
        return `${flash}<circle cx="${x}" cy="${y}" r="${r1(8 + lit * 2)}" fill="${a.sphereFill(lit >= 1 ? '#ffc640' : '#8a6aa8')}"/>` +
          (lit >= 1 ? a.text(x, y + 3, 'S=N', { size: 7.5, weight: 800, fill: '#3a2400' }) : '');
      }).join('');
    }));
    // Peroxidasin working along the net with bromide
    a.add(a.animated((t) => {
      const k = 0.5 - 0.5 * Math.cos(t * 0.45);
      const x = lerp(96, 544, k), y = 263 + Math.sin(t * 1.3) * 10;
      return `<g transform="translate(${r1(x)} ${r1(y)})">${a.blob(0, 0, 32, { seed: 44, wobble: 0.12, fill: a.sphereFill('#3f9fb5') })}${a.glow(0, 0, 24, br, 0.9)}${a.atom(0, 0, 12, br, 'Br⁻', { size: 10 })}</g>`;
    }));
    const bromide = () => a.atom(0, 0, 11, br, 'Br⁻', { size: 9.5, halo: 0.5 });
    a.add(a.flow('M6 250C60 244 90 268 130 262', { n: 2, dur: 2.6, make: bromide }), a.flow('M634 340C580 332 552 296 512 268', { n: 2, dur: 3, make: bromide }));
    a.add(a.text(320, 414, 'basement membrane: a net of collagen IV', { size: 16, weight: 800, fill: '#ffd4b0' }));
    a.add(a.text(320, 438, 'Br⁻ lets the enzyme peroxidasin “stitch” it with S=N bonds', { size: 13, fill: '#c3ccf5' }));
    return a.build('Bromide helping the enzyme peroxidasin crosslink the collagen IV basement membrane');
  };
})();
