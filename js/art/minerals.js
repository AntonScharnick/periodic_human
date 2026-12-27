// Illustrations: the major minerals.
(() => {
  const HE = window.HE;
  const { Art, lighten, darken, r1, rng, regular } = HE.kit;
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const ease = (v) => v * v * (3 - 2 * v);
  const phase = (u, from, to) => ease(clamp((u - from) / (to - from)));
  const lerp = (p, q, k) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  const heartPath = 'M0 18C-22 2 -28 -12 -18 -20C-9 -27 -2 -21 0 -14C2 -21 9 -27 18 -20C28 -12 22 2 0 18Z';

  const adenine = (a, x, y, r = 22) => {
    const hex = regular(x, y, r, 6, -Math.PI / 2);
    const pent = [hex[1], [x + r * 1.78, y - r * 0.62], [x + r * 2.08, y], [x + r * 1.78, y + r * 0.62], hex[2]];
    let s = `<path d="M${hex.map((p) => p.map(r1).join(' ')).join('L')}ZM${pent.map((p) => p.map(r1).join(' ')).join('L')}" fill="#8a63d9" fill-opacity=".35" stroke="#c9a8ff" stroke-width="3" stroke-linejoin="round"/>`;
    [hex[0], hex[2], hex[4], pent[1], pent[3]].forEach(([px, py]) => (s += a.atom(px, py, r * 0.27, '#4f8dff')));
    [hex[1], hex[3], hex[5], pent[2]].forEach(([px, py]) => (s += a.atom(px, py, r * 0.22, '#8b93ad')));
    return s;
  };
  const ribose = (a, x, y, r = 22) => {
    const p = regular(x, y, r, 5, -Math.PI / 2);
    return `<path d="M${p.map((q) => q.map(r1).join(' ')).join('L')}Z" fill="#e9b04a" fill-opacity=".35" stroke="#ffd27a" stroke-width="3" stroke-linejoin="round"/>` +
      a.atom(p[0][0], p[0][1], r * 0.34, '#f0525f', 'O', { size: r * 0.38 }) + p.slice(1).map(([px, py]) => a.atom(px, py, r * 0.22, '#8b93ad')).join('');
  };

  // Saltatory conduction with an action potential trace.
  HE.art.Na = (color) => {
    const a = new Art(color);
    const nodes = [218, 294, 370, 446];
    a.add(a.glow(320, 150, 320, color, 0.12));
    a.add('<path d="M96 150C70 132 56 112 22 106M60 124C46 108 46 92 52 74M96 150C74 168 52 178 18 178M62 170C54 188 40 200 28 212M96 150C90 122 92 100 108 72M94 116C80 104 76 88 82 68" stroke="#6f7ee0" stroke-width="6" fill="none" stroke-linecap="round"/>');
    a.add('<path d="M120 150H546" stroke="#4f5cb4" stroke-width="16" stroke-linecap="round"/>');
    a.add('<path d="M540 150C566 146 578 126 592 108M540 150C568 150 588 151 604 150M540 150C566 156 578 174 590 192" stroke="#6f7ee0" stroke-width="6" fill="none" stroke-linecap="round"/>');
    [[596, 103], [612, 150], [594, 197]].forEach(([x, y]) => a.add(a.atom(x, y, 11, '#8fa2ff')));
    a.add(a.blob(104, 150, 42, { seed: 3, wobble: 0.14, fill: a.sphereFill('#7b6ef0') }));
    a.add(a.atom(98, 146, 15, '#c4a9ff'));
    const myelin = a.linear([[0, '#fff2d1'], [1, '#b8975c']]);
    [180, 256, 332, 408, 484].forEach((x) => a.add(`<ellipse cx="${x}" cy="150" rx="31" ry="19" fill="${myelin}"/><path d="M${x - 16} 134Q${x - 8} 150 ${x - 16} 166M${x + 4} 132Q${x + 12} 150 ${x + 4} 168" stroke="#8c6f3a" stroke-opacity=".55" fill="none"/>`));

    const na = (x, y, o = 1) => `<g opacity="${r1(o * 100) / 100}">${a.atom(x, y, 11, '#ffc46b', 'Na⁺', { size: 10, text: '#3a2200' })}</g>`;
    const curve = [[80, -70], [250, -70], [272, -66], [290, -52], [312, 40], [340, -15], [360, -80], [400, -74], [450, -70], [560, -70]];
    const yOf = (v) => 420 - ((v + 85) / 130) * 135;
    a.add('<path d="M80 280V420H566" stroke="#5a659c" stroke-width="1.5" fill="none"/>');
    a.add(`<path d="M80 ${yOf(-55)}H560" stroke="#5a659c" stroke-dasharray="3 6"/>`);
    a.add(`<path d="${curve.map(([x, v], i) => `${i ? 'L' : 'M'}${x} ${r1(yOf(v))}`).join('')}" stroke="${color}" stroke-width="3.5" fill="none" stroke-linejoin="round"/>`);
    a.add(a.text(72, yOf(40) + 4, '+40 mV', { size: 12, anchor: 'end', fill: '#aab4e0' }), a.text(72, yOf(-70) + 4, '−70 mV', { size: 12, anchor: 'end', fill: '#aab4e0' }));
    a.add(a.text(280, 310, 'Na⁺ floods in', { size: 13, anchor: 'end', fill: '#ffd59a', weight: 700 }), a.text(352, 330, 'K⁺ flows out', { size: 13, anchor: 'start', fill: '#c6b2ff', weight: 700 }));

    a.add(a.animated((t) => {
      const u = (t % 3.6) / 3.6;
      const x = 120 + u * 500;
      let s = '';
      nodes.forEach((n) => {
        const k = clamp((x - (n - 34)) / 70);
        const active = k > 0 && k < 1;
        const d = active ? ease(k) * 36 : 0;
        const o = active ? 1 : 0.35;
        s += na(n - 6, 104 + d, o) + na(n + 6, 196 - d, o);
        if (active) s += a.glow(n, 150, 34, '#ffc46b', Math.sin(Math.PI * k));
      });
      if (x < 560) s += a.glow(x, 150, 30, '#fff1c2', 0.95);
      else [[596, 103], [612, 150], [594, 197]].forEach(([bx, by]) => {
        const k = clamp((x - 560) / 60);
        for (let i = -1; i <= 1; i++) s += `<circle cx="${r1(bx + 8 + k * 16)}" cy="${r1(by + i * (4 + k * 9))}" r="3" fill="#ffd6ff" opacity="${1 - k}"/>`;
      });
      const gx = 80 + u * 480;
      let v = -70;
      for (let i = 1; i < curve.length; i++) {
        const [x0, v0] = curve[i - 1], [x1, v1] = curve[i];
        if (gx >= x0 && gx <= x1) v = v0 + ((gx - x0) / (x1 - x0)) * (v1 - v0);
      }
      s += a.glow(gx, yOf(v), 16, '#fff', 0.9) + `<circle cx="${r1(gx)}" cy="${r1(yOf(v))}" r="4.5" fill="#fff"/>`;
      return s;
    }));

    a.add(a.label('cell body', 104, 232, 112, 186));
    a.add(a.label('myelin insulation', 256, 60, 256, 130));
    a.add(a.label('gaps with Na⁺ channels', 444, 56, 446, 92));
    a.add(a.text(322, 448, 'voltage at one spot on the axon as the signal passes', { size: 13, fill: '#aab4e0' }));
    return a.build('A nerve impulse jumping between gaps in the myelin, with its voltage trace');
  };

  // Mg²⁺ clasping ATP inside an enzyme.
  HE.art.Mg = (color) => {
    const a = new Art(color);
    a.add(a.glow(320, 226, 280, color, 0.18));
    a.add(a.blob(320, 228, 138, { seed: 21, wobble: 0.1, n: 12, sx: 1.22, sy: 0.94, fill: a.radial([[0, '#2f9a8e'], [0.65, '#1d6470'], [1, '#133650']], { cx: 0.42, cy: 0.35, r: 0.7 }), stroke: '#7ef0de', sw: 2, extra: 'stroke-opacity=".55"' }));
    const coil = (x0, y0, x1, y1, turns) => {
      let d = '';
      const len = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
      for (let i = 0; i <= turns * 12; i++) {
        const k = i / (turns * 12), w = Math.sin(k * turns * Math.PI * 2) * 11;
        const along = Math.cos(k * turns * Math.PI * 2) * 6;
        const x = x0 + (x1 - x0) * k + nx * w + ((x1 - x0) / len) * along, y = y0 + (y1 - y0) * k + ny * w + ((y1 - y0) / len) * along;
        d += `${i ? 'L' : 'M'}${r1(x)} ${r1(y)}`;
      }
      return `<path d="${d}" stroke="#8ff5e3" stroke-width="6" stroke-opacity=".28" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    };
    a.add(coil(196, 168, 300, 122, 4), coil(348, 124, 452, 176, 4), coil(200, 300, 300, 344, 4), coil(352, 340, 448, 286, 4));
    a.add(a.blob(322, 228, 70, { seed: 5, wobble: 0.08, sx: 1.7, sy: 0.84, fill: '#0b1d33', stroke: '#7ef0de', extra: 'stroke-opacity=".35"' }));

    let mol = a.bond(262, 232, 282, 234) + a.bond(300, 228, 322, 222) + a.bond(322, 222, 358, 228) + a.bond(358, 228, 394, 218);
    mol += adenine(a, 228, 228, 19) + ribose(a, 281, 236, 20);
    const P = (x, y) => a.tetra(x, y, '#ff9d45', 'P', { r: 12, o: 6.5, spread: 19, angles: [-90, 90] });
    mol += a.atom(340, 225, 6.5, '#f0525f') + a.atom(376, 223, 6.5, '#f0525f') + P(322, 222) + P(358, 228) + P(394, 218) + a.atom(416, 214, 6.5, '#f0525f');
    a.add(a.float(mol, { dy: 3, dur: 3.2 }));

    const coord = [[358, 247], [394, 237], [416, 214]];
    coord.forEach(([x, y]) => a.add(`<line x1="380" y1="258" x2="${x}" y2="${y}" stroke="#8dffb8" stroke-width="2.5" stroke-dasharray="2 5" stroke-linecap="round">${a.pulse('stroke-opacity', '1;.35;1', 1.6)}</line>`));
    a.add(a.glow(380, 260, 46, '#5dff9e', 0.8, a.pulse('r', '40;52;40', 1.6)));
    a.add(a.atom(380, 260, 19, '#2fd47a', 'Mg²⁺', { size: 12, text: '#06301a' }));
    a.add(a.label('ATP', 286, 294, 282, 254), a.label('Mg²⁺ grips the phosphates', 410, 320, 384, 278));

    const badge = (x, y, name, icon) => `<line x1="${x}" y1="${y}" x2="${x + (320 - x) * 0.3}" y2="${y + (228 - y) * 0.3}" stroke="${color}" stroke-width="2" stroke-dasharray="2 7" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="42" fill="#121a3c" stroke="${color}" stroke-opacity=".7" stroke-width="1.5"/>${icon}` + a.text(x, y + 60, name, { size: 14, weight: 700 });
    const muscle = '<path d="M34 72Q64 46 94 72Q64 98 34 72Z" fill="#e8647a"/><path d="M48 62Q52 72 48 82M58 58Q63 72 58 86M70 58Q75 72 70 86M81 63Q84 72 81 81" stroke="#8f2a3e" stroke-width="2" fill="none"/>';
    const neuron = `<path d="M560 72L594 82M560 72L540 50M560 72L544 98M560 72L580 52" stroke="#a9b4ff" stroke-width="3.5" stroke-linecap="round"/>${a.atom(560, 72, 14, '#8f7bff')}${a.flow('M560 72L594 82', { n: 2, dur: 1.4, make: () => '<circle r="3.5" fill="#fff6b0"/>' })}`;
    const heart = `<g transform="translate(64 336)"><g><animateTransform attributeName="transform" type="scale" values="1;1.2;1;1.12;1;1" keyTimes="0;.1;.2;.3;.45;1" dur="1.2s" repeatCount="indefinite"/><path d="${heartPath}" fill="${a.sphereFill('#ff5d73')}" transform="scale(1.3)"/></g></g>`;
    a.add(badge(64, 72, 'muscles', muscle), badge(576, 72, 'nerves', neuron), badge(64, 338, 'heartbeat', heart));
    a.add(badge(576, 338, 'DNA', a.animated((t) => a.helix({ x: 546, y: 338, len: 60, amp: 16, period: 48, phase: t * 1.6, rung: 8, width: 4.5 }))));

    a.add(a.text(320, 420, '300+ enzyme reactions need magnesium', { size: 19, weight: 700, fill: '#b9fff1' }));
    a.add(a.text(320, 444, 'including every one that spends ATP', { size: 13, fill: '#aab4e0' }));
    return a.build('A magnesium ion holding ATP inside an enzyme pocket');
  };

  // ATP shedding its third phosphate, plus a phospholipid membrane.
  HE.art.P = (color) => {
    const a = new Art(color);
    a.add(a.glow(330, 130, 260, '#ff9d45', 0.16), a.glow(320, 340, 300, color, 0.12));
    const orange = '#ff9d45';
    const O = (x, y, r = 10) => a.atom(x, y, r, '#f0525f', 'O', { size: r * 1.1 });
    const P = (x, y) => a.atom(x, y, 21, orange, 'P', { size: 21, halo: 0.45 });
    a.add(a.bond(146, 132, 164, 132, { w: 5 }), a.bond(204, 132, 256, 132, { w: 5 }), a.bond(256, 132, 370, 132, { w: 5 }));
    a.add(adenine(a, 88, 132, 27), ribose(a, 184, 134, 29));
    [256, 332].forEach((x) => a.add(a.bond(x, 132, x, 96, { order: 2 }), a.bond(x, 132, x, 168), O(x, 92), O(x, 172), P(x, 132)));
    a.add(O(226, 132), O(294, 132), O(370, 132));

    a.add(a.animated((t) => {
      const u = (t % 4.2) / 4.2;
      const away = phase(u, 0.38, 0.6) - phase(u, 0.82, 0.98);
      const dx = away * 96, dy = -away * 34;
      let s = '';
      if (away < 0.08) s += a.bond(370, 132, 408, 132, { w: 5 });
      s += `<g transform="translate(${r1(dx)} ${r1(dy)})">${a.bond(408, 132, 408, 96, { order: 2 })}${a.bond(408, 132, 408, 168)}${a.bond(408, 132, 444, 132)}${O(408, 92)}${O(408, 172)}${O(444, 132)}${P(408, 132)}</g>`;
      const burst = u > 0.38 && u < 0.74 ? (u - 0.38) / 0.36 : -1;
      if (burst >= 0) {
        const o = r1((1 - burst) * 100) / 100;
        let rays = '';
        for (let i = 0; i < 14; i++) {
          const ang = (i / 14) * Math.PI * 2;
          const r0 = 16 + burst * 46, len = 14 + (i % 3) * 8;
          rays += `M${r1(392 + Math.cos(ang) * r0)} ${r1(132 + Math.sin(ang) * r0)}l${r1(Math.cos(ang) * len)} ${r1(Math.sin(ang) * len)}`;
        }
        s += a.glow(392, 132, 40 + burst * 60, '#fff2a8', 1 - burst) + `<path d="${rays}" stroke="#fff0a0" stroke-width="3.5" stroke-linecap="round" opacity="${o}"/>`;
      }
      const flash = clamp(1 - Math.abs(u - 0.56) * 4.5);
      s += `<g opacity="${r1(flash * 100) / 100}">${a.text(548, 190, 'ENERGY!', { size: 26, weight: 800, fill: '#ffe58a' })}${a.text(548, 212, 'for muscles & nerves', { size: 13, fill: '#ffe9b8' })}</g>`;
      return s;
    }));

    a.add(a.text(100, 200, 'adenine', { size: 14, weight: 700 }), a.text(184, 200, 'ribose', { size: 14, weight: 700 }));
    a.add('<path d="M236 190v8h190v-8" stroke="#ff9d45" stroke-width="2" fill="none"/>', a.text(331, 218, 'three phosphates', { size: 14, weight: 700, fill: '#ffc58a' }));
    a.add(a.text(20, 32, 'ATP: your rechargeable energy coin', { size: 17, anchor: 'start', weight: 700, fill: '#ffd4a8' }));

    a.add(a.membrane(18, 622, 320, { gaps: [[452, 540]], head: orange, half: 30, step: 17 }));
    a.add(`<path d="M462 282C486 268 512 270 530 284C540 308 540 332 530 356C512 372 486 372 462 358C452 334 452 306 462 282Z" fill="${a.sphereFill('#7b8cff')}"/><path d="M496 276V364" stroke="#1c2350" stroke-width="12" stroke-linecap="round" opacity=".6"/>`);
    a.add(a.label('phosphate heads', 150, 410, 171, 356, { sub: 'love water' }));
    a.add(a.label('oily tails hide inside', 330, 410, 323, 322, { sub: 'every cell membrane' }));
    return a.build('ATP releasing energy as a phosphate breaks away, above a phospholipid membrane');
  };

  // Hair magnified to show disulfide bridges in keratin.
  HE.art.S = (color) => {
    const a = new Art(color);
    const yellow = '#ffd83d';
    a.add(a.glow(436, 228, 240, '#ffcf55', 0.16));
    const hair = 'M62 424C78 330 130 262 140 200C150 132 176 82 232 28';
    a.add(`<ellipse cx="62" cy="426" rx="34" ry="28" fill="${a.sphereFill('#d9808c')}"/>`);
    a.add(`<path d="${hair}" stroke="${a.linear([[0, '#6b3a1a'], [0.5, '#a5672d'], [1, '#6b3a1a']], { x1: 0, y1: 0, x2: 1, y2: 0.3 })}" stroke-width="44" fill="none" stroke-linecap="round"/>`);
    a.add(`<path d="${hair}" stroke="#e8b06a" stroke-width="7" stroke-opacity=".6" fill="none" transform="translate(-9 -3)"/>`);
    // Cuticle scales along the shaft
    const bez = (t) => {
      const seg = t < 0.5 ? [[62, 424], [78, 330], [130, 262], [140, 200]] : [[140, 200], [150, 132], [176, 82], [232, 28]];
      const k = t < 0.5 ? t * 2 : (t - 0.5) * 2, m = 1 - k;
      const at = (i) => m * m * m * seg[0][i] + 3 * m * m * k * seg[1][i] + 3 * m * k * k * seg[2][i] + k * k * k * seg[3][i];
      return [at(0), at(1)];
    };
    for (let i = 2; i < 40; i++) {
      const [x, y] = bez(i / 40), [x2, y2] = bez(Math.min(1, i / 40 + 0.01));
      const len = Math.hypot(x2 - x, y2 - y) || 1, tx = (x2 - x) / len, ty = (y2 - y) / len;
      a.add(`<path d="M${r1(x - ty * 21)} ${r1(y + tx * 21)}Q${r1(x + tx * 11)} ${r1(y + ty * 11)} ${r1(x + ty * 21)} ${r1(y - tx * 21)}" stroke="#3d1f0c" stroke-width="1.5" fill="none" opacity=".65"/>`);
    }
    a.add('<circle cx="142" cy="196" r="32" fill="#fff" fill-opacity=".07" stroke="#fff" stroke-width="2"/>');
    a.add('<path d="M152 165L380 66M152 227L380 390" stroke="#fff" stroke-opacity=".45" stroke-dasharray="4 5"/>');

    const clip = a.id('clip');
    a.def(`<clipPath id="${clip}"><circle cx="436" cy="228" r="172"/></clipPath>`);
    let inner = '<rect x="260" y="50" width="360" height="360" fill="#221638"/>';
    const strand = (x0, offset, c, w) => {
      let d = '';
      for (let y = 40; y <= 420; y += 5) d += `${y > 40 ? 'L' : 'M'}${r1(x0 + Math.sin(y / 17 + offset) * 15)} ${y}`;
      return `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
    };
    [350, 436, 522].forEach((x, i) => {
      inner += strand(x, i, '#8d5524', 15) + strand(x, i + Math.PI, '#e8ac5c', 13) + strand(x, i + Math.PI, '#ffd9a0', 3);
    });
    [[393, 122], [479, 176], [393, 232], [479, 292], [393, 342]].forEach(([x, y], i) => {
      inner += a.glow(x, y, 40, yellow, 0.7, a.pulse('opacity', '.35;.95;.35', 2.2, i * 0.45));
      inner += a.bond(x - 30, y, x + 30, y, { w: 5, color: '#ffe680' });
      inner += a.atom(x - 11, y, 12, yellow, 'S', { size: 13, text: '#4a3500' }) + a.atom(x + 11, y, 12, yellow, 'S', { size: 13, text: '#4a3500' });
    });
    a.add(`<g clip-path="url(#${clip})">${inner}</g>`);
    a.add('<circle cx="436" cy="228" r="172" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="2.5"/>');

    a.add(a.label('one hair', 66, 112, 150, 130));
    a.add(a.label('S–S “disulfide” bridges', 436, 30, 393, 112));
    a.add(a.text(436, 434, 'keratin chains, stapled by sulfur', { size: 15, weight: 700, fill: '#ffe39a' }));
    return a.build('Sulfur bridges linking keratin chains inside a hair');
  };

  // Stomach acid and a neutrophil making bleach.
  HE.art.Cl = (color) => {
    const a = new Art(color);
    a.add(a.glow(170, 230, 200, '#c8ff6a', 0.12), a.glow(490, 150, 170, '#c58bff', 0.18));
    const stomach = 'M148 40L182 40C182 80 180 96 188 112C242 94 296 136 292 224C288 318 216 374 138 368C96 364 70 340 66 308L96 294C104 314 120 326 142 324C180 322 206 294 206 250C206 210 150 200 146 130C146 100 148 70 148 40Z';
    a.add(`<path d="${stomach}" fill="${a.radial([[0, '#f59aa8'], [0.75, '#d4607a'], [1, '#8f2f4c']], { cx: 0.55, cy: 0.45, r: 0.65 })}" stroke="#ffc2cc" stroke-width="3"/>`);
    a.add('<path d="M192 130C234 136 262 170 262 226M222 120C262 136 280 180 276 232M128 342C168 352 214 336 238 304M110 332C150 364 222 356 260 300M164 60C164 96 162 112 172 134" stroke="#a8385a" stroke-width="3.5" fill="none" stroke-linecap="round" opacity=".7"/>');
    const clip = a.id('clip');
    a.def(`<clipPath id="${clip}"><path d="${stomach}"/></clipPath>`);
    let wave = 'M-90 232';
    for (let i = 0; i < 9; i++) wave += 'q15 -9 30 0q15 9 30 0';
    wave += 'V400H-90Z';
    let acid = `<g><path d="${wave}" fill="${a.linear([[0, '#e8ff7a', 0.85], [1, '#7cbf2a', 0.92]])}"/><animateTransform attributeName="transform" type="translate" from="0 0" to="60 0" dur="2.4s" repeatCount="indefinite"/></g>`;
    [120, 160, 200, 236, 256].forEach((x, i) => {
      acid += a.flow(`M${x} 350C${x - 10} 320 ${x + 12} 280 ${x} 238`, { n: 2, dur: 2.6 + i * 0.3, make: () => `<circle r="${3 + (i % 3)}" fill="none" stroke="#f6ffd0" stroke-width="1.6"/>` });
    });
    a.add(`<g clip-path="url(#${clip})">${acid}</g>`);
    const ion = (x, y, s, c, i) => a.float(a.atom(x, y, 14, c, s, { size: 11, text: '#14210a' }), { dy: 6, dur: 2.6 + i * 0.4, begin: i });
    a.add(ion(240, 262, 'H⁺', '#fff1a0', 0), ion(218, 322, 'Cl⁻', '#7dffd8', 1), ion(160, 346, 'H⁺', '#fff1a0', 2), ion(266, 292, 'Cl⁻', '#7dffd8', 3));
    a.add(a.label('stomach acid: HCl', 168, 410, 170, 350, { sub: 'pH 1.5–3, digests & disinfects' }));

    // Neutrophil
    a.add(a.blob(490, 150, 86, { seed: 12, wobble: 0.1, n: 13, fill: a.radial([[0, '#f1e6ff', 0.55], [0.8, '#b99cf0', 0.45], [1, '#8d6bd6', 0.8]]), stroke: '#dcc8ff', sw: 2 }));
    const rand = rng(33);
    for (let i = 0; i < 46; i++) {
      const ang = rand() * 6.28, r = 26 + rand() * 50;
      a.add(`<circle cx="${r1(490 + Math.cos(ang) * r)}" cy="${r1(150 + Math.sin(ang) * r)}" r="${r1(1.5 + rand() * 2)}" fill="#ffd6f2" opacity=".8"/>`);
    }
    a.add('<path d="M464 128C482 112 500 118 512 134C524 160 504 178 488 178" stroke="#6a3fb5" stroke-width="7" fill="none"/>');
    a.add(a.atom(462, 130, 24, '#7a4fd0'), a.atom(514, 134, 22, '#7a4fd0'), a.atom(488, 178, 21, '#7a4fd0'));

    // Bacterium being attacked
    a.add('<g transform="translate(498 344) rotate(-12)">' +
      `<path d="M-52 -6q-12 -14 -24 0t-24 0M-52 8q-10 14 -22 2t-24 6" stroke="#9be8a4" stroke-width="2.5" fill="none" stroke-linecap="round">${a.pulse('stroke-opacity', '1;.5;1', 0.5)}</path>` +
      `<rect x="-54" y="-25" width="108" height="50" rx="25" fill="${a.sphereFill('#4dbb6a')}" stroke="#c9ffd2" stroke-width="2"/>` +
      '<path d="M-28 0q10 -12 20 0t20 0t18 -2" stroke="#1f6b38" stroke-width="3" fill="none"/>' +
      `<rect x="-54" y="-25" width="108" height="50" rx="25" fill="#fff" opacity="0">${a.pulse('opacity', '0;0;.85;0;0', 2.4)}</rect></g>`);
    const hocl = () => `<rect x="-23" y="-11" width="46" height="22" rx="11" fill="${a.linear([[0, '#e5fdff'], [1, '#6fd9e8']])}"/>` + a.text(0, 4.5, 'HOCl', { size: 11.5, fill: '#05343c', weight: 800 });
    a.add(a.flow('M470 212C452 250 462 286 484 318', { n: 2, dur: 2.4, make: hocl }), a.flow('M520 212C548 250 540 290 516 318', { n: 2, dur: 2.9, make: hocl }));
    a.add(a.text(490, 40, 'white blood cell (neutrophil)', { size: 15, weight: 700 }));
    a.add(a.text(496, 410, 'it makes bleach to kill germs', { size: 15, weight: 700, fill: '#b9f6ff' }), a.text(496, 430, 'hypochlorous acid, from chloride', { size: 13, fill: '#aab4e0' }));
    return a.build('Chloride forming stomach acid, and a neutrophil attacking a bacterium with bleach');
  };

  // Sodium–potassium pump and a heartbeat trace.
  HE.art.K = (color) => {
    const a = new Art(color);
    a.add(a.glow(320, 165, 220, color, 0.16));
    a.add(a.membrane(14, 626, 170, { gaps: [[234, 406]], head: '#6f86e8' }));

    const naC = '#ffc46b', kC = '#b88cff';
    const ion = (p, c, label, o = 1) => `<g opacity="${r1(o * 100) / 100}">${a.atom(p[0], p[1], 14, c, label, { size: 11, text: '#2a1650', halo: 0.5 })}</g>`;
    const lobe = a.sphereFill('#2bbfae');
    a.add(a.animated((t) => {
      const u = (t % 6) / 6;
      const out = phase(u, 0.18, 0.26) - phase(u, 0.6, 0.68);
      const tilt = 7 - out * 14;
      let s = '';
      s += `<g transform="rotate(${r1(tilt)} 278 170)"><path d="M250 116C266 96 302 102 308 130L310 212C300 238 266 244 250 224C234 200 234 140 250 116Z" fill="${lobe}" stroke="#c2fff4" stroke-opacity=".5" stroke-width="1.5"/></g>`;
      s += `<g transform="rotate(${r1(-tilt)} 362 170)"><path d="M390 116C374 96 338 102 332 130L330 212C340 238 374 244 390 224C406 200 406 140 390 116Z" fill="${lobe}" stroke="#c2fff4" stroke-opacity=".5" stroke-width="1.5"/></g>`;

      const starts = [[250, 296], [320, 306], [390, 296]], seats = [[320, 148], [320, 178], [320, 208]], ends = [[228, 58], [320, 42], [412, 58]];
      for (let i = 0; i < 3; i++) {
        if (u < 0.2) s += ion(lerp(starts[i], seats[i], phase(u, 0.02, 0.18)), naC, 'Na⁺');
        else if (u < 0.48) s += ion(lerp(seats[i], ends[i], phase(u, 0.24, 0.44)), naC, 'Na⁺', 1 - phase(u, 0.4, 0.48));
        else if (u > 0.86) s += ion(starts[i], naC, 'Na⁺', phase(u, 0.86, 0.98));
      }
      const kStart = [[268, 56], [372, 56]], kSeat = [[320, 156], [320, 190]], kEnd = [[252, 298], [388, 298]];
      for (let i = 0; i < 2; i++) {
        if (u < 0.45) s += ion(kStart[i], kC, 'K⁺', u < 0.3 ? 1 - phase(u, 0, 0.02) * 0.35 : 1);
        else if (u < 0.66) s += ion(lerp(kStart[i], kSeat[i], phase(u, 0.45, 0.6)), kC, 'K⁺');
        else s += ion(lerp(kSeat[i], kEnd[i], phase(u, 0.66, 0.84)), kC, 'K⁺', 1 - phase(u, 0.86, 0.96));
      }
      const badge = (p, w, txt, fill, o) => `<g opacity="${r1(o * 100) / 100}" transform="translate(${r1(p[0])} ${r1(p[1])})"><rect x="${-w / 2}" y="-12" width="${w}" height="24" rx="12" fill="${fill}"/>${a.text(0, 5, txt, { size: 13, fill: '#2b1a00', weight: 800 })}</g>`;
      if (u < 0.2) s += badge(lerp([490, 290], [368, 236], phase(u, 0.02, 0.17)), 48, 'ATP', '#ffc94d', 1);
      else if (u < 0.42) s += badge(lerp([368, 236], [500, 262], phase(u, 0.2, 0.38)), 48, 'ADP', '#9aa4d0', 1 - phase(u, 0.32, 0.42));
      if (u > 0.2 && u < 0.64) s += a.atom(352, 222, 9, '#ff9d45', 'P', { size: 10, halo: 0.6 });
      const naPhase = u < 0.45;
      s += a.text(528, 96, naPhase ? '3 Na⁺ pushed out' : '2 K⁺ pulled in', { size: 18, weight: 800, fill: naPhase ? '#ffd28c' : '#cdb4ff' });
      return s;
    }));
    a.add(a.text(20, 100, 'outside the cell', { size: 13, anchor: 'start', fill: '#aab4e0' }), a.text(20, 252, 'inside the cell', { size: 13, anchor: 'start', fill: '#aab4e0' }));
    a.add(a.text(20, 270, 'lots of K⁺ here', { size: 12, anchor: 'start', fill: '#cdb4ff' }));
    a.add(a.text(168, 36, 'Na⁺/K⁺ pump', { size: 17, weight: 700, fill: '#b9fff1' }));

    // Scrolling ECG
    const bump = (s, c, w, h) => (Math.abs(s - c) < w ? h * Math.cos(((s - c) / w) * (Math.PI / 2)) ** 2 : 0);
    const ecg = (s) => bump(s, 30, 16, -9) + bump(s, 60, 6, 8) + bump(s, 69, 6, -56) + bump(s, 78, 6, 16) + bump(s, 128, 28, -17);
    a.add(`<rect x="14" y="318" width="612" height="104" rx="18" fill="#0c1233" stroke="${color}" stroke-opacity=".35"/>`);
    a.add(a.animated((t) => {
      let d = '';
      for (let x = 30; x <= 530; x += 2) d += `${x > 30 ? 'L' : 'M'}${x} ${r1(384 + ecg((x + t * 90) % 180))}`;
      const beat = 1 + 0.25 * bump((530 + t * 90) % 180, 69, 16, 1);
      return `<path d="${d}" stroke="#6dffdc" stroke-width="2.6" fill="none" stroke-linejoin="round"/>` +
        `<g transform="translate(576 368) scale(${r1(beat * 10) / 10})"><path d="${heartPath}" fill="${a.sphereFill('#ff5d73')}"/></g>`;
    }));
    a.add(a.text(320, 448, 'K⁺ flowing out resets heart muscle for the next beat', { size: 14, fill: '#c3ccf5' }));
    return a.build('The sodium–potassium pump moving ions across a membrane, with a heartbeat trace');
  };

  // Femur, osteon and a contracting sarcomere.
  HE.art.Ca = (color) => {
    const a = new Art(color);
    a.add(a.glow(100, 230, 200, '#fff1cf', 0.16), a.glow(430, 330, 220, '#ff7a9a', 0.14));
    const femur = 'M94 48C112 30 148 34 156 60C164 88 140 106 122 100C116 110 112 130 111 156L109 316C110 340 122 354 136 370C150 392 142 420 118 420C106 420 100 410 93 410C86 410 80 420 68 420C46 420 36 394 50 374C62 358 74 344 75 318L73 160C71 138 54 128 50 112C46 92 58 78 74 80C78 66 82 58 94 48Z';
    a.add(`<path d="${femur}" fill="${a.linear([[0, '#bfa272'], [0.35, '#fff6df'], [0.75, '#e9d3a4'], [1, '#a98a5a']], { x1: 0, y1: 0, x2: 1, y2: 0 })}" stroke="#fff3d6" stroke-width="1.5"/>`);
    const clip = a.id('clip');
    a.def(`<clipPath id="${clip}"><path d="${femur}"/></clipPath>`);
    const rand = rng(17);
    let spongy = '';
    for (const [cx, cy, rx, ry, n] of [[118, 68, 34, 28, 60], [92, 112, 30, 30, 46], [92, 386, 46, 30, 66]]) {
      for (let i = 0; i < n; i++) {
        const ang = rand() * 6.28, k = Math.sqrt(rand());
        spongy += `<ellipse cx="${r1(cx + Math.cos(ang) * rx * k)}" cy="${r1(cy + Math.sin(ang) * ry * k)}" rx="${r1(2 + rand() * 3)}" ry="${r1(1.5 + rand() * 2.5)}" fill="#8a6134" opacity=".65"/>`;
      }
    }
    a.add(`<g clip-path="url(#${clip})">${spongy}</g>`);
    a.add(`<rect x="83" y="142" width="19" height="196" rx="9.5" fill="${a.linear([[0, '#c0562f'], [0.5, '#f0a45c'], [1, '#c0562f']], { x1: 0, y1: 0, x2: 1, y2: 0 })}" stroke="#7a3a1a" stroke-width="1.5"/>`);
    a.add('<rect x="100" y="204" width="16" height="16" fill="none" stroke="#fff" stroke-width="1.8"/><path d="M116 204L238 62M116 220L250 192" stroke="#fff" stroke-opacity=".4" stroke-dasharray="4 5"/>');

    // Osteon cross-section
    a.add(`<circle cx="286" cy="120" r="84" fill="${a.radial([[0, '#f8e8c4'], [0.8, '#d8ba85'], [1, '#a8854f']])}" stroke="#fff3d6" stroke-width="2"/>`);
    [66, 49, 32].forEach((r) => a.add(`<circle cx="286" cy="120" r="${r}" fill="none" stroke="#8f6d3c" stroke-width="1.8"/>`));
    [[40.5, 9, 0.3], [57.5, 13, 0.1], [75, 17, 0.5]].forEach(([r, n, o]) => {
      for (let i = 0; i < n; i++) {
        const ang = o + (i / n) * Math.PI * 2, x = 286 + Math.cos(ang) * r, y = 120 + Math.sin(ang) * r;
        a.add(`<path d="M${r1(x - Math.cos(ang) * 9)} ${r1(y - Math.sin(ang) * 9)}L${r1(x + Math.cos(ang) * 9)} ${r1(y + Math.sin(ang) * 9)}" stroke="#7a5628" stroke-width=".8"/><ellipse cx="${r1(x)}" cy="${r1(y)}" rx="5.5" ry="2.6" fill="#5a3a15" transform="rotate(${r1((ang * 180) / Math.PI + 90)} ${r1(x)} ${r1(y)})"/>`);
      }
    });
    a.add('<circle cx="286" cy="120" r="17" fill="#4a2a18"/>', a.atom(280, 116, 7, '#e8455a'), a.atom(293, 125, 6, '#4f7dff'));
    a.add(a.text(286, 228, 'an osteon: rings of bone mineral', { size: 13, fill: '#f3e3bd', weight: 600 }));
    a.add(a.text(500, 108, '99%', { size: 52, weight: 800, fill: '#fff1cf' }), a.text(500, 134, 'of your calcium is locked', { size: 14 }), a.text(500, 153, 'in bones and teeth', { size: 14 }));

    // Sarcomere
    a.add(`<rect x="196" y="244" width="430" height="166" rx="18" fill="#1b1030" stroke="#ff8fae" stroke-opacity=".35"/>`);
    a.add(a.animated((t) => {
      const c = ease((1 - Math.cos(t * 2.4)) / 2);
      const zl = 216 + c * 44, zr = 606 - c * 44;
      let s = '';
      for (const z of [zl, zr]) {
        let d = `M${r1(z)} 258`;
        for (let y = 258; y < 396; y += 17) d += `l7 8.5l-7 8.5`;
        s += `<path d="${d}" stroke="#ffd1dc" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
      }
      for (const y of [270, 310, 350, 390]) {
        s += `<path d="M${r1(zl)} ${y}h140M${r1(zr)} ${y}h-140" stroke="#ff8fae" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 9"/><path d="M${r1(zl)} ${y}h140M${r1(zr)} ${y}h-140" stroke="#ff8fae" stroke-opacity=".55" stroke-width="3"/>`;
      }
      for (const y of [290, 330, 370]) {
        s += `<rect x="316" y="${y - 6}" width="190" height="12" rx="6" fill="${a.linear([[0, '#d3b3ff'], [1, '#7a4fd0']])}"/>`;
        let heads = '';
        for (let x = 326; x < 402; x += 15) heads += `M${x} ${y - 5}l${r1(-7 + c * 9)} -9M${x} ${y + 5}l${r1(-7 + c * 9)} 9`;
        for (let x = 496; x > 420; x -= 15) heads += `M${x} ${y - 5}l${r1(7 - c * 9)} -9M${x} ${y + 5}l${r1(7 - c * 9)} 9`;
        s += `<path d="${heads}" stroke="#c9a2ff" stroke-width="3" stroke-linecap="round"/>`;
      }
      if (c > 0.06) {
        [[290, 290], [346, 310], [480, 350], [534, 330], [410, 270], [412, 390], [266, 350], [560, 370]].forEach(([x, y], i) => {
          s += `<g opacity="${r1(clamp(c * 1.6) * 10) / 10}">${a.atom(x + Math.sin(t * 3 + i) * 4, y, 9.5, '#bff7ff', 'Ca', { size: 9, text: '#063642', halo: 0.7 })}</g>`;
        });
      }
      return s + a.text(411, 434, c > 0.5 ? 'Ca²⁺ arrives → muscle contracts' : 'Ca²⁺ pumped away → muscle relaxes', { size: 15, weight: 700, fill: '#ffc2d2' });
    }));
    a.add(a.text(92, 446, 'thigh bone', { size: 13, fill: '#f3e3bd' }));
    return a.build('A thigh bone, the rings of an osteon, and muscle filaments contracting when calcium arrives');
  };
})();
