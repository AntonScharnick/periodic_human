// Small SVG toolkit shared by all card illustrations (640 x 460 canvas).
(() => {
  const HE = (window.HE = window.HE || {});
  let seq = 0;
  const r1 = (n) => Math.round(n * 10) / 10;

  const toRgb = (hex) => {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  };
  const mix = (a, b, t) => {
    const x = toRgb(a), y = toRgb(b);
    return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
  };
  const lighten = (c, t) => mix(c, '#ffffff', t);
  const darken = (c, t) => mix(c, '#05070f', t);

  const rng = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // Closed Catmull-Rom spline through the points, as cubic Beziers.
  const smoothClosed = (pts) => {
    const n = pts.length;
    let d = `M${r1(pts[0][0])} ${r1(pts[0][1])}`;
    for (let i = 0; i < n; i++) {
      const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c2[0])} ${r1(c2[1])} ${r1(p2[0])} ${r1(p2[1])}`;
    }
    return d + 'Z';
  };

  const polyline = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${r1(p[0])} ${r1(p[1])}`).join('');

  const regular = (cx, cy, r, n, rot = -Math.PI / 2) =>
    Array.from({ length: n }, (_, i) => {
      const a = rot + (i * 2 * Math.PI) / n;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    });

  class Art {
    constructor(color = '#8fa2ff') {
      this.color = color;
      this.uid = `art${++seq}`;
      this.n = 0;
      this.defs = [];
      this.body = [];
      this.ticks = [];
      this.cache = new Map();
    }

    id(tag = 'x') { return `${this.uid}-${tag}${++this.n}`; }
    add(...markup) { this.body.push(...markup); return this; }
    def(markup) { this.defs.push(markup); }

    radial(stops, { cx = 0.5, cy = 0.5, r = 0.5, fx = cx, fy = cy, units = 'objectBoundingBox' } = {}) {
      return this.gradient('radialGradient', `cx="${cx}" cy="${cy}" r="${r}" fx="${fx}" fy="${fy}" gradientUnits="${units}"`, stops);
    }

    linear(stops, { x1 = 0, y1 = 0, x2 = 0, y2 = 1, units = 'objectBoundingBox' } = {}) {
      return this.gradient('linearGradient', `x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" gradientUnits="${units}"`, stops);
    }

    // Identical gradients share one definition, so animation frames can request them freely.
    gradient(tag, attrs, stops) {
      const body = this.stops(stops);
      const key = tag + attrs + body;
      if (!this.cache.has(key)) {
        const id = this.id('g');
        this.def(`<${tag} id="${id}" ${attrs}>${body}</${tag}>`);
        this.cache.set(key, `url(#${id})`);
      }
      return this.cache.get(key);
    }

    stops(list) {
      return list.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('');
    }

    sphereFill(color) {
      return this.radial(
        [[0, lighten(color, 0.75)], [0.35, lighten(color, 0.15)], [0.75, color], [1, darken(color, 0.5)]],
        { r: 0.55, fx: 0.33, fy: 0.3 }
      );
    }

    haloFill(color) {
      return this.radial([[0, color, 0.85], [0.35, color, 0.35], [1, color, 0]]);
    }

    glow(x, y, r, color = this.color, opacity = 0.6, extra = '') {
      return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${this.haloFill(color)}" opacity="${opacity}">${extra}</circle>`;
    }

    atom(x, y, r, color, label = '', { size, text = '#fff', halo = 0 } = {}) {
      let s = halo ? this.glow(x, y, r * 2.6, color, halo) : '';
      s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${this.sphereFill(color)}"/>`;
      if (label) s += this.text(x, y + (size || r) * 0.36, label, { size: size || r, fill: text, weight: 700 });
      return s;
    }

    bond(x1, y1, x2, y2, { w = 4, color = '#7c86a8', order = 1, dash = '' } = {}) {
      const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1;
      const ox = (-dy / len) * w * 0.9, oy = (dx / len) * w * 0.9;
      const offsets = order === 2 ? [0.6, -0.6] : order === 3 ? [1.1, 0, -1.1] : [0];
      return offsets.map((k) =>
        `<line x1="${r1(x1 + ox * k)}" y1="${r1(y1 + oy * k)}" x2="${r1(x2 + ox * k)}" y2="${r1(y2 + oy * k)}" stroke="${color}" stroke-width="${order > 1 ? w * 0.6 : w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
      ).join('');
    }

    text(x, y, str, { size = 15, fill = '#e8ecff', anchor = 'middle', weight = 500, extra = '' } = {}) {
      return `<text x="${r1(x)}" y="${r1(y)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}" ${extra}>${str}</text>`;
    }

    // Caption with an optional leader line ending in a dot on the target.
    label(str, x, y, tx, ty, { anchor = 'middle', size = 15, fill = '#e3e8ff', sub = '' } = {}) {
      let s = '';
      if (tx !== undefined) {
        const lines = sub ? 2 : 1;
        const sy = ty > y ? y + 7 + (lines - 1) * 17 : y - size - 2;
        const sx = anchor === 'start' ? x + 14 : anchor === 'end' ? x - 14 : x;
        s += `<path d="M${r1(sx)} ${r1(sy)}L${r1(tx)} ${r1(ty)}" stroke="#aab4e0" stroke-opacity=".55" stroke-width="1" fill="none"/>`;
        s += `<circle cx="${r1(tx)}" cy="${r1(ty)}" r="2.6" fill="#fff"/>`;
      }
      s += this.text(x, y, str, { size, fill, anchor, weight: 600, extra: 'class="art-label"' });
      if (sub) s += this.text(x, y + 17, sub, { size: size - 2, fill: '#9ea9d3', anchor, extra: 'class="art-label"' });
      return s;
    }

    blob(cx, cy, r, { seed = 7, wobble = 0.14, n = 10, sx = 1, sy = 1, fill = 'none', stroke = 'none', sw = 1.5, extra = '' } = {}) {
      const rand = rng(seed);
      const pts = regular(0, 0, r, n).map(([x, y]) => {
        const k = 1 + (rand() - 0.5) * 2 * wobble;
        return [cx + x * k * sx, cy + y * k * sy];
      });
      return `<path d="${smoothClosed(pts)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${extra}/>`;
    }

    rbc(x, y, r, angle = 0, extra = '') {
      const fill = this.radial([[0, '#b3243b'], [0.55, '#e0455a'], [0.82, '#ff7a80'], [1, '#8f1a2d']]);
      return `<g transform="translate(${r1(x)} ${r1(y)}) rotate(${angle})"><ellipse rx="${r}" ry="${r * 0.68}" fill="${fill}"/><ellipse rx="${r * 0.45}" ry="${r * 0.26}" fill="#8c1c30" opacity=".55"/><ellipse cx="${-r * 0.3}" cy="${-r * 0.36}" rx="${r * 0.32}" ry="${r * 0.1}" fill="#ffd0d4" opacity=".55"/>${extra}</g>`;
    }

    // Particles travelling along a path, evenly staggered.
    flow(path, { n = 4, dur = 4, make, rotate = false, fade = true } = {}) {
      let s = '';
      for (let i = 0; i < n; i++) {
        const begin = -((i * dur) / n).toFixed(2);
        const fading = fade ? `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"/>` : '';
        s += `<g>${make(i)}<animateMotion path="${path}" dur="${dur}s" begin="${begin}s" repeatCount="indefinite"${rotate ? ' rotate="auto"' : ''}/>${fading}</g>`;
      }
      return s;
    }

    float(inner, { dx = 0, dy = 6, dur = 4, begin = 0 } = {}) {
      return `<g>${inner}<animateTransform attributeName="transform" type="translate" values="0 0;${dx} ${dy};0 0" dur="${dur}s" begin="${-begin}s" repeatCount="indefinite" calcMode="spline" keySplines=".42 0 .58 1;.42 0 .58 1"/></g>`;
    }

    pulse(attr, values, dur, begin = 0) {
      return `<animate attributeName="${attr}" values="${values}" dur="${dur}s" begin="${-begin}s" repeatCount="indefinite"/>`;
    }

    spin(cx, cy, dur, reverse = false) {
      return `<animateTransform attributeName="transform" type="rotate" from="${reverse ? 360 : 0} ${cx} ${cy}" to="${reverse ? 0 : 360} ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>`;
    }

    // Phosphate-style group: central atom with surrounding oxygens.
    tetra(x, y, color, label, { r = 17, o = 9, spread = 27, angles = [-90, 0, 90, 180] } = {}) {
      let s = '';
      const pts = angles.map((a) => [x + Math.cos((a * Math.PI) / 180) * spread, y + Math.sin((a * Math.PI) / 180) * spread]);
      pts.forEach(([px, py]) => (s += this.bond(x, y, px, py, { w: 4 })));
      pts.forEach(([px, py]) => (s += this.atom(px, py, o, '#f0525f', 'O', { size: o * 1.1 })));
      return s + this.atom(x, y, r, color, label, { size: r });
    }

    water(x, y, angle = 0, k = 1) {
      const a = ((angle - 52) * Math.PI) / 180, b = ((angle + 52) * Math.PI) / 180;
      const h1 = [x + Math.cos(a) * 20 * k, y + Math.sin(a) * 20 * k];
      const h2 = [x + Math.cos(b) * 20 * k, y + Math.sin(b) * 20 * k];
      return this.atom(h1[0], h1[1], 8 * k, '#cfd8f0', 'H', { size: 9 * k, text: '#1b2340' }) +
        this.atom(h2[0], h2[1], 8 * k, '#cfd8f0', 'H', { size: 9 * k, text: '#1b2340' }) +
        this.atom(x, y, 14 * k, '#f0525f', 'O', { size: 13 * k });
    }

    // Horizontal lipid bilayer centred on y; gaps are [from, to] x-ranges.
    membrane(x1, x2, y, { gaps = [], step = 15, head = '#7aa2ff', tail = '#56639b', half = 22 } = {}) {
      let s = '';
      const headFill = this.sphereFill(head);
      for (let x = x1; x <= x2; x += step) {
        if (gaps.some(([a, b]) => x > a && x < b)) continue;
        const wig = Math.sin(x * 0.7) * 2;
        for (const dir of [-1, 1]) {
          const hy = y + dir * half;
          s += `<path d="M${x - 3} ${hy}q${r1(-3 + wig)} ${-dir * 9} 0 ${-dir * 19}M${x + 3} ${hy}q${r1(3 + wig)} ${-dir * 9} 0 ${-dir * 19}" stroke="${tail}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
          s += `<circle cx="${x}" cy="${hy}" r="${r1(step * 0.43)}" fill="${headFill}"/>`;
        }
      }
      return s;
    }

    // Double helix running along x. `dots` marks the middle of each base pair.
    helix({ x = 0, y = 0, len = 500, amp = 50, period = 180, phase = 0, a = '#7aa2ff', b = '#c58bff', rung = 15, width = 7, dots = null }) {
      const k = (2 * Math.PI) / period;
      const offset = Math.PI * 0.82;
      const strand = (off) => {
        let front = '', back = '', pf = false, pb = false;
        for (let px = 0; px <= len; px += 5) {
          const t = px * k + phase + off;
          const pt = `${r1(x + px)} ${r1(y + Math.sin(t) * amp)}`;
          if (Math.cos(t) >= 0) { front += `${pf ? 'L' : 'M'}${pt}`; pf = true; pb = false; }
          else { back += `${pb ? 'L' : 'M'}${pt}`; pb = true; pf = false; }
        }
        return { front, back };
      };
      const s1 = strand(0), s2 = strand(offset);
      const line = (d, c, w, o) => `<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none" opacity="${o}"/>`;
      let s = line(s1.back, darken(a, 0.4), width * 0.85, 0.95) + line(s2.back, darken(b, 0.4), width * 0.85, 0.95);
      const letters = [['#5ad1a8', '#ffb35c'], ['#b48cff', '#ffe16b'], ['#ffb35c', '#5ad1a8'], ['#ffe16b', '#b48cff']];
      let i = 0;
      for (let px = rung / 2; px <= len; px += rung, i++) {
        const t = px * k + phase;
        const y1 = y + Math.sin(t) * amp, y2 = y + Math.sin(t + offset) * amp;
        const [c1, c2] = letters[(i * 7 + (i >> 2)) % letters.length];
        const mid = (y1 + y2) / 2;
        const depth = r1(0.55 + 0.45 * (Math.abs(y1 - y2) / (amp * 2)));
        s += `<path d="M${r1(x + px)} ${r1(y1)}V${r1(mid)}" stroke="${c1}" stroke-width="4" opacity="${depth}"/>`;
        s += `<path d="M${r1(x + px)} ${r1(mid)}V${r1(y2)}" stroke="${c2}" stroke-width="4" opacity="${depth}"/>`;
        if (dots && Math.abs(y1 - y2) > amp * 0.55) s += `<circle cx="${r1(x + px)}" cy="${r1(mid)}" r="3.8" fill="${dots}"/>`;
      }
      return s + line(s1.front, a, width, 1) + line(s2.front, b, width, 1);
    }

    // A <g> whose contents are re-rendered every frame.
    animated(render) {
      const id = this.id('dyn');
      this.ticks.push((root, t) => {
        const g = root.querySelector('#' + id);
        if (g) g.innerHTML = render(t);
      });
      return `<g id="${id}">${render(0)}</g>`;
    }

    build(label = '') {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 460" preserveAspectRatio="xMidYMid meet" role="img" aria-label="${label.replace(/"/g, '&quot;')}"><defs>${this.defs.join('')}</defs>${this.body.join('')}</svg>`;
      const ticks = this.ticks;
      let synced = this.defs.length;
      const tick = (root, t) => {
        ticks.forEach((fn) => fn(root, t));
        if (this.defs.length !== synced) {
          root.querySelector('defs').innerHTML = this.defs.join('');
          synced = this.defs.length;
        }
      };
      return { svg, tick: ticks.length ? tick : null };
    }
  }

  HE.kit = { Art, rng, mix, lighten, darken, smoothClosed, polyline, regular, r1 };
  HE.art = {};
})();
