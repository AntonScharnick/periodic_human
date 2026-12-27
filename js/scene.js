// The periodic table in Three.js, with a flat DOM grid if WebGL or the CDN is unavailable.
(async () => {
  const HE = window.HE;
  const { mix, lighten, rng } = HE.kit;
  const byId = (id) => document.getElementById(id);
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const damp = (from, to, rate, dt) => from + (to - from) * (1 - Math.exp(-rate * dt));
  const bySym = new Map(HE.elements.map((el) => [el.sym, el]));
  const isLit = (el) => HE.tierOf(el.sym) !== 'none';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Tile artwork, also used for the front of the flip card ----------

  const TEX_W = 256, TEX_H = 312;
  const DISPLAY = '"Space Grotesk", Inter, system-ui, sans-serif';
  const BODY = 'Inter, system-ui, sans-serif';

  HE.drawTile = (el, canvas = document.createElement('canvas')) => {
    canvas.width = TEX_W;
    canvas.height = TEX_H;
    const g = canvas.getContext('2d');
    const tier = HE.tierOf(el.sym);
    const lit = tier !== 'none';
    const color = HE.tiers[tier].color;
    const cx = TEX_W / 2;

    const bg = g.createLinearGradient(0, 0, 0, TEX_H);
    bg.addColorStop(0, lit ? mix('#141a3d', color, 0.36) : '#161c33');
    bg.addColorStop(1, lit ? mix('#0a0e24', color, 0.12) : '#0c1022');
    g.fillStyle = bg;
    g.fillRect(0, 0, TEX_W, TEX_H);
    if (lit) {
      const halo = g.createRadialGradient(cx, 150, 8, cx, 150, 150);
      halo.addColorStop(0, `${color}55`);
      halo.addColorStop(1, `${color}00`);
      g.fillStyle = halo;
      g.fillRect(0, 0, TEX_W, TEX_H);
    }

    g.lineWidth = lit ? 7 : 4;
    g.strokeStyle = lit ? color : '#2c3558';
    g.setLineDash(tier === 'debated' ? [20, 12] : []);
    g.beginPath();
    g.roundRect(6, 6, TEX_W - 12, TEX_H - 12, 26);
    g.stroke();
    g.setLineDash([]);

    g.textAlign = 'left';
    g.font = `600 36px ${BODY}`;
    g.fillStyle = lit ? lighten(color, 0.45) : '#56618a';
    g.fillText(el.z, 24, 54);

    g.textAlign = 'center';
    g.font = `700 132px ${DISPLAY}`;
    if (lit) {
      g.shadowColor = color;
      g.shadowBlur = 30;
    }
    g.fillStyle = lit ? lighten(color, 0.74) : '#6a7598';
    g.fillText(el.sym, cx, 198);
    g.shadowBlur = 0;

    let size = 34;
    do g.font = `600 ${size}px ${BODY}`;
    while (g.measureText(el.name).width > TEX_W - 32 && --size > 18);
    g.fillStyle = lit ? '#eef1ff' : '#58628a';
    g.fillText(el.name, cx, 246);

    g.font = `500 23px ${BODY}`;
    g.fillStyle = lit ? lighten(color, 0.3) : '#3f486d';
    g.fillText(el.mass, cx, 283);
    return canvas;
  };

  // ---------- Info panel, legend and keyboard (shared by both views) ----------

  // Replaced once a view has been built.
  let view = { focus() {}, filter() {} };

  const hud = byId('hud');
  const chip = (color, label) => `<span class="tier-chip" style="--tier:${color}">${label}</span>`;
  const COMPOSITION = [['O', 65, '#ffb454'], ['C', 18.5, '#ff8a5c'], ['H', 9.5, '#ffd66e'], ['N', 2.6, '#f2646f'],
    ['Ca', 1.4, '#35e0c4'], ['P', 1, '#1fa8c9']];

  const idlePanel = () => {
    const rest = +(100 - COMPOSITION.reduce((sum, [, v]) => sum + v, 0)).toFixed(1);
    const all = [...COMPOSITION.map(([sym, v, c]) => ({ sym, name: bySym.get(sym).name, v, c })),
      { name: 'Everything else', v: rest, c: '#6f7bb0' }];
    const bar = all.map(({ sym, name, v, c }) => sym
      ? `<button type="button" tabindex="-1" data-sym="${sym}" style="flex-grow:${v};--c:${c}" title="${name}: ${v}%">${v > 9 ? `${sym} ${v}%` : ''}</button>`
      : `<span style="flex-grow:${v};--c:${c}" title="${name}: ${v}%"></span>`).join('');
    const key = all.map(({ name, v, c }) => `<li style="--c:${c}"><i></i>${name} <b>${v}%</b></li>`).join('');
    // Shown only where the panel sits under a small table, whose tiles are fiddly to tap.
    const quick = HE.elements.filter(isLit).map((el) =>
      `<button type="button" tabindex="-1" data-sym="${el.sym}" style="--tier:${HE.tiers[HE.tierOf(el.sym)].color}" aria-label="${el.name}">${el.sym}</button>`).join('');
    return `<div class="hud-idle">
      <p class="hud-title">What you’re made of <span>by weight</span></p>
      <div class="bar">${bar}</div>
      <ul class="bar-key">${key}</ul>
      <p class="hud-hint"><span class="fine-hint">Hover an element to meet it · Click to flip it over</span><span class="touch-hint">Tap an element to flip it over</span></p>
      <div class="quick">${quick}</div>
    </div>`;
  };

  const elementPanel = (el) => {
    const tier = HE.tierOf(el.sym);
    const info = HE.content[el.sym];
    const color = HE.tiers[tier].color;
    const [tag, note] = HE.notes[el.sym] || [];
    const body = info
      ? `<h2>${el.name} ${chip(color, HE.tiers[tier].short)}</h2>
         <p class="hud-tagline">${info.tagline}</p>
         <p class="hud-meta"><b>${info.amount}</b> in you · <b>${info.share}</b> of your weight</p>`
      : `<h2>${el.name} ${chip(color, tag)}</h2>
         <p class="hud-tagline">${note}</p>
         <p class="hud-meta">Not used by your body</p>`;
    return `<div class="hud-el ${info ? '' : 'unused'}" style="--tier:${color}">
      <div class="hud-badge"><small>${el.z}</small><b>${el.sym}</b></div>
      <div>${body}<p class="hud-hint">Click to flip ↻</p></div>
    </div>`;
  };

  let panelSym;
  const showPanel = (sym) => {
    if (sym === panelSym) return;
    panelSym = sym;
    hud.innerHTML = sym ? elementPanel(bySym.get(sym)) : idlePanel();
  };
  showPanel(null);
  hud.addEventListener('click', (e) => {
    const target = e.target.closest('[data-sym]');
    if (target) HE.card.open(target.dataset.sym);
  });
  hud.addEventListener('pointerover', (e) => {
    const target = e.target.closest('[data-sym]');
    view.focus(target ? target.dataset.sym : null, { panel: false });
  });
  hud.addEventListener('pointerout', (e) => {
    if (e.target.closest('[data-sym]')) view.focus(null, { panel: false });
  });

  const legend = byId('legend');
  let locked = null;
  for (const [id, tier] of Object.entries(HE.tiers)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'chip';
    button.dataset.tier = id;
    button.title = tier.blurb;
    button.style.setProperty('--tier', tier.color);
    button.setAttribute('aria-pressed', 'false');
    button.innerHTML = `<i></i>${tier.label} <b>${HE.elements.filter((el) => HE.tierOf(el.sym) === id).length}</b>`;
    button.addEventListener('pointerenter', () => view.filter(id));
    button.addEventListener('pointerleave', () => view.filter(locked));
    button.addEventListener('focus', () => view.filter(id));
    button.addEventListener('blur', () => view.filter(locked));
    button.addEventListener('click', () => {
      locked = locked === id ? null : id;
      legend.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.tier === locked)));
      view.filter(locked);
    });
    legend.append(button);
  }

  const srList = byId('sr-list');
  for (const el of HE.elements.filter(isLit)) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = `${el.name}, ${HE.tiers[HE.tierOf(el.sym)].short}`;
    button.addEventListener('focus', () => view.focus(el.sym));
    button.addEventListener('blur', () => view.focus(null));
    button.addEventListener('click', () => HE.card.open(el.sym));
    item.append(button);
    srList.append(item);
  }

  const cells = new Map(HE.elements.map((el) => [`${el.col},${el.row}`, el.sym]));
  const neighbour = (sym, dx, dy) => {
    let { col, row } = bySym.get(sym);
    for (;;) {
      col += dx;
      row += dy;
      if (col < 1 || col > 18 || row < 1 || row > 9) return sym;
      const next = cells.get(`${col},${row}`);
      if (next) return next;
    }
  };

  const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  let cursor = null;
  window.addEventListener('keydown', (e) => {
    if (HE.card.current || e.altKey || e.ctrlKey || e.metaKey) return;
    if (ARROWS[e.key]) {
      e.preventDefault();
      cursor = cursor ? neighbour(cursor, ...ARROWS[e.key]) : 'H';
      view.focus(cursor);
    } else if ((e.key === 'Enter' || e.key === ' ') && cursor && e.target === document.body) {
      e.preventDefault();
      HE.card.open(cursor);
    } else if (e.key === 'Escape') {
      cursor = null;
      view.focus(null);
    }
  });

  // ---------- Flat fallback ----------

  const buildFallback = () => {
    document.body.classList.add('no-webgl');
    const grid = byId('fallback');
    grid.hidden = false;
    hud.remove();
    const buttons = new Map();
    for (const el of HE.elements) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `ftile${isLit(el) ? ' lit' : ''}`;
      button.style.gridColumn = el.col;
      button.style.gridRow = el.row >= 8 ? el.row + 1 : el.row;
      button.style.setProperty('--tier', HE.tiers[HE.tierOf(el.sym)].color);
      button.setAttribute('aria-label', el.name);
      button.append(HE.drawTile(el));
      button.addEventListener('click', () => HE.card.open(el.sym));
      grid.append(button);
      buttons.set(el.sym, button);
    }
    HE.scene = {
      rectOf: (sym) => {
        buttons.get(sym).scrollIntoView({ block: 'nearest', inline: 'nearest' });
        const r = buttons.get(sym).getBoundingClientRect();
        return { x: r.left, y: r.top, w: r.width, h: r.height };
      },
      setOpen: (sym) => buttons.forEach((b, s) => (b.style.visibility = s === sym ? 'hidden' : '')),
      pause() {}
    };
    view = {
      focus: (sym) => buttons.forEach((b, s) => b.classList.toggle('focus', s === sym)),
      filter: (tier) => buttons.forEach((b, s) => b.classList.toggle('dim', !!tier && HE.tierOf(s) !== tier))
    };
    HE.card.openFromHash();
  };

  // ---------- Three.js view ----------

  const fonts = Promise.all([`700 132px "Space Grotesk"`, '600 34px Inter', '500 23px Inter']
    .map((font) => document.fonts.load(font))).catch(() => {});

  const canvas = byId('scene');
  let THREE, renderer;
  try {
    [THREE] = await Promise.all([import('three'), Promise.race([fonts, new Promise((r) => setTimeout(r, 1500))])]);
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch (error) {
    console.warn('3D view unavailable, showing the flat table instead.', error);
    canvas.remove();
    buildFallback();
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 1, 200);

  const TILE_W = 1, TILE_H = 1.22, GAP_X = 1.12, GAP_Y = 1.34;
  const rawY = (row) => -(row - 1) * GAP_Y - (row >= 8 ? 0.4 : 0);
  const colX = (col) => (col - 9.5) * GAP_X;
  const rowY = (row) => rawY(row) - rawY(9) / 2;
  const TABLE_W = 17 * GAP_X + TILE_W;
  const TABLE_H = -rawY(9) + TILE_H;

  const anisotropy = renderer.capabilities.getMaxAnisotropy();
  const textureFrom = (source) => {
    const texture = new THREE.CanvasTexture(source);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = anisotropy;
    return texture;
  };

  // Rounded slab whose front cap maps exactly onto the tile artwork.
  const BEVEL = 0.02, DEPTH = 0.1, FRONT = DEPTH / 2 + BEVEL;
  const tileShape = (() => {
    const w = TILE_W - BEVEL * 2, h = TILE_H - BEVEL * 2, r = 0.085;
    const x = -w / 2, y = -h / 2;
    return new THREE.Shape()
      .moveTo(x + r, y)
      .lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r)
      .lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h)
      .lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r)
      .lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  })();
  const tileGeometry = new THREE.ExtrudeGeometry(tileShape,
    { depth: DEPTH, bevelThickness: BEVEL, bevelSize: BEVEL, bevelSegments: 2, curveSegments: 6 });
  tileGeometry.translate(0, 0, -DEPTH / 2);
  const { position, uv } = tileGeometry.attributes;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, position.getX(i) / TILE_W + 0.5, position.getY(i) / TILE_H + 0.5);

  const SDF = `
    float box(vec2 p, vec2 b, float r) {
      vec2 q = abs(p) - b + r;
      return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
    }`;
  const additive = (fragment, uniforms) => new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      varying vec2 vP;
      void main() {
        vP = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: fragment,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const glowFragment = `
    uniform vec3 uColor;
    uniform float uStrength;
    varying vec2 vP;
    ${SDF}
    void main() {
      float d = box(vP, vec2(0.5, 0.61), 0.1);
      float halo = exp(-max(d, 0.0) * 8.5) * smoothstep(0.45, 0.12, d);
      gl_FragColor = vec4(uColor, halo * uStrength);
      #include <colorspace_fragment>
    }`;
  const glowGeometry = new THREE.PlaneGeometry(TILE_W + 0.9, TILE_H + 0.9);

  const tiles = HE.elements.map((el, i) => {
    const tier = HE.tierOf(el.sym);
    const lit = tier !== 'none';
    const color = lit ? HE.tiers[tier].color : '#93a8ff';
    const art = HE.drawTile(el);
    const texture = textureFrom(art);
    const face = new THREE.MeshBasicMaterial({ map: texture });
    const side = new THREE.MeshBasicMaterial();
    const sideColor = new THREE.Color(lit ? mix(color, '#0a0e24', 0.45) : '#1e2647');
    const glow = new THREE.Mesh(glowGeometry,
      additive(glowFragment, { uColor: { value: new THREE.Color(color) }, uStrength: { value: 0 } }));
    glow.position.z = -0.09;
    const group = new THREE.Group();
    group.add(new THREE.Mesh(tileGeometry, [face, side]), glow);
    scene.add(group);

    const home = new THREE.Vector3(colX(el.col), rowY(el.row), 0);
    // Intro: every tile starts out on a wide swirl and settles into place.
    const angle = i * 0.42, radius = 7 + (i % 9);
    return {
      el, sym: el.sym, tier, lit, art, texture, face, side, sideColor, glow, group, home,
      from: new THREE.Vector3(Math.cos(angle) * radius * 1.5, Math.sin(angle) * radius, -8 + (i % 7) * 2.4),
      spin: [Math.sin(i * 1.7) * 1.6, Math.cos(i * 2.3) * 3, Math.sin(i * 0.9)],
      delay: 0.1 + i * 0.011,
      dist: Math.hypot(home.x, home.y),
      hover: 0, lift: 0, dim: 1, tiltX: 0, tiltY: 0, aimX: 0, aimY: 0
    };
  });
  const tileBySym = new Map(tiles.map((t) => [t.sym, t]));

  // Lanthanide / actinide placeholders and row names.
  const labels = [];
  const label = (w, h, x, y, draw) => {
    const art = document.createElement('canvas');
    const texture = textureFrom(art);
    const redraw = () => {
      art.width = Math.round(w * 200);
      art.height = Math.round(h * 200);
      draw(art.getContext('2d'), art.width, art.height);
      texture.needsUpdate = true;
    };
    redraw();
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false }));
    mesh.position.set(x, y, 0);
    scene.add(mesh);
    labels.push(redraw);
  };
  [[6, '57–71', 'La – Lu', 'Lanthanides'], [7, '89–103', 'Ac – Lr', 'Actinides']].forEach(([row, range, span, name]) => {
    label(TILE_W, TILE_H, colX(3), rowY(row), (g, w, h) => {
      g.strokeStyle = '#333d68';
      g.lineWidth = 3;
      g.setLineDash([13, 9]);
      g.beginPath();
      g.roundRect(5, 5, w - 10, h - 10, 20);
      g.stroke();
      g.textAlign = 'center';
      g.fillStyle = '#6f7aa8';
      g.font = `700 40px ${DISPLAY}`;
      g.fillText(range, w / 2, h / 2 + 4);
      g.fillStyle = '#525c86';
      g.font = `500 25px ${BODY}`;
      g.fillText(span, w / 2, h / 2 + 46);
    });
    label(2.1, 0.5, colX(3) - 1.7, rowY(row + 2), (g, w, h) => {
      g.textAlign = 'right';
      g.textBaseline = 'middle';
      g.fillStyle = '#7782b4';
      g.font = `600 42px ${DISPLAY}`;
      g.fillText(name, w - 6, h / 2);
    });
  });

  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(TILE_W, TILE_H), additive(`
    uniform vec2 uPointer;
    uniform float uTime;
    varying vec2 vP;
    ${SDF}
    void main() {
      float d = box(vP, vec2(0.5, 0.61), 0.1);
      if (d > 0.0) discard;
      float spot = exp(-dot(vP - uPointer, vP - uPointer) * 7.0) * 0.2;
      float band = vP.x + vP.y * 0.55 - (-1.2 + fract(uTime / 2.2) * 3.6);
      float rim = smoothstep(-0.045, 0.0, d) * 0.55;
      gl_FragColor = vec4(vec3(1.0), spot + exp(-band * band * 45.0) * 0.16 + rim);
      #include <colorspace_fragment>
    }`, { uPointer: { value: new THREE.Vector2() }, uTime: { value: 0 } }));
  sheen.position.z = FRONT + 0.003;
  sheen.visible = false;

  // ---------- Backdrop: nebula, stardust and a slowly turning DNA helix ----------

  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uAspect: { value: 1 } },
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `
      uniform float uTime;
      uniform float uAspect;
      varying vec2 vUv;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
        return v;
      }
      void main() {
        vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
        vec3 col = mix(vec3(0.022, 0.03, 0.072), vec3(0.052, 0.068, 0.155), smoothstep(1.0, 0.0, length(p)));
        col += vec3(0.075, 0.025, 0.12) * smoothstep(0.45, 0.85, fbm(p * 2.2 + vec2(uTime, -uTime) * 0.012));
        col += vec3(0.0, 0.055, 0.075) * smoothstep(0.5, 0.9, fbm(p * 3.1 + 7.3 - vec2(uTime * 0.01, uTime * 0.006)));
        col *= 1.0 - 0.3 * dot(p, p);
        col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;
        gl_FragColor = vec4(col, 1.0);
      }`,
    depthTest: false,
    depthWrite: false
  }));
  backdrop.frustumCulled = false;
  backdrop.renderOrder = -1;
  scene.add(backdrop);

  const pointMaterials = [];
  const points = (list, opacity) => {
    const geometry = new THREE.BufferGeometry();
    const color = new THREE.Color();
    const attribute = (name, size, values) => geometry.setAttribute(name, new THREE.Float32BufferAttribute(values, size));
    attribute('position', 3, list.flatMap((d) => d.p));
    attribute('aColor', 3, list.flatMap((d) => color.set(d.color).toArray()));
    attribute('aSize', 1, list.map((d) => d.size));
    attribute('aPhase', 1, list.map((d, i) => d.phase ?? i * 0.013));
    const material = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPixel: { value: 1 }, uOpacity: { value: opacity } },
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        attribute vec3 aColor;
        uniform float uTime;
        uniform float uPixel;
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          vColor = aColor;
          vTwinkle = 0.62 + 0.38 * sin(uTime * (0.5 + fract(aPhase * 7.31)) + aPhase * 6.283);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uPixel * 36.0 / -mv.z;
        }`,
      fragmentShader: `
        uniform float uOpacity;
        varying vec3 vColor;
        varying float vTwinkle;
        void main() {
          float d = length(gl_PointCoord - 0.5);
          gl_FragColor = vec4(vColor, smoothstep(0.5, 0.08, d) * vTwinkle * uOpacity);
          #include <colorspace_fragment>
        }`,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    pointMaterials.push(material);
    const object = new THREE.Points(geometry, material);
    object.frustumCulled = false;
    return object;
  };

  const random = rng(7);
  const starColors = ['#ffffff', '#9fb4ff', '#ffd9a6', '#9ff5e6', '#ffb3d2'];
  scene.add(points(Array.from({ length: 800 }, () => ({
    p: [(random() - 0.5) * 60, (random() - 0.5) * 36, -2 - random() * 18],
    size: 1.3 + random() ** 3 * 4.5,
    color: starColors[Math.floor(random() * starColors.length)],
    phase: random()
  })), 0.7));

  const helix = new THREE.Group();
  const strands = [], rungs = [];
  const strandPoint = (x, offset) => [x, Math.cos(x * 0.6 + offset) * 2.1, Math.sin(x * 0.6 + offset) * 2.1];
  for (let x = -22; x <= 22; x += 0.15) {
    strands.push({ p: strandPoint(x, 0), size: 4.2, color: '#5d7bff' }, { p: strandPoint(x, 2.5), size: 4.2, color: '#a86bff' });
  }
  for (let x = -22; x <= 22; x += 0.6) rungs.push(...strandPoint(x, 0), ...strandPoint(x, 2.5));
  const rungGeometry = new THREE.BufferGeometry();
  rungGeometry.setAttribute('position', new THREE.Float32BufferAttribute(rungs, 3));
  const spinner = new THREE.Group();
  spinner.add(points(strands, 0.34), new THREE.LineSegments(rungGeometry,
    new THREE.LineBasicMaterial({ color: '#6b79d6', transparent: true, opacity: 0.13, depthWrite: false })));
  helix.add(spinner);
  helix.position.set(1, -0.5, -10);
  helix.rotation.z = 0.32;
  scene.add(helix);

  // ---------- Camera: fit the table between header and footer, with pan and zoom ----------

  const pan = { x: 0, y: 0 };
  const drift = { x: 0, y: 0 };
  const margins = { top: 0, bottom: 0 };
  let vw = 1, vh = 1, base = 50, zoom = 1, maxZoom = 3;
  let below = false, footer = 0; // on tall screens the info panel moves under the table

  const unit = () => base * zoom; // CSS pixels per world unit at the table's depth

  const applyCamera = () => {
    camera.aspect = vw / vh;
    const distance = vh / (2 * Math.tan((camera.fov * Math.PI) / 360) * unit());
    camera.position.set(pan.x + drift.x, pan.y + drift.y, distance);
    camera.lookAt(pan.x, pan.y, 0);
    camera.setViewOffset(vw, vh, 0, (margins.bottom - margins.top) / 2, vw, vh);
    camera.updateMatrixWorld();
  };

  const toScreen = (x, y) => [
    vw / 2 + (x - pan.x) * unit(),
    vh / 2 + (margins.top - margins.bottom) / 2 - (y - pan.y) * unit()
  ];

  // The panel lives in the empty stretch between hydrogen and helium, or under the table if that is too small.
  const placePanel = () => {
    let [x0, y0] = toScreen(colX(3) - TILE_W / 2, rowY(1) + TILE_H / 2);
    let [x1, y1] = toScreen(colX(12) + TILE_W / 2, rowY(3) - TILE_H / 2 + 0.16);
    if (below) {
      [x0, x1] = [12, vw - 12];
      y0 = toScreen(0, rowY(9) - TILE_H / 2)[1] + 18;
      y1 = vh - footer;
    }
    hud.classList.toggle('below', below);
    hud.hidden = below ? zoom > 1.05 : x1 - x0 < 340 || y1 - y0 < 120;
    Object.assign(hud.style, { left: `${x0}px`, top: `${y0}px`, width: `${x1 - x0}px`, height: `${y1 - y0}px` });
  };

  const clampPan = () => {
    const maxX = Math.max(0, (TABLE_W - (vw - 16) / unit()) / 2);
    const maxY = Math.max(0, (TABLE_H - (vh - margins.top - margins.bottom) / unit()) / 2);
    pan.x = clamp(pan.x, -maxX, maxX);
    pan.y = clamp(pan.y, -maxY, maxY);
    placePanel();
  };

  const fit = () => {
    vw = window.innerWidth;
    vh = window.innerHeight;
    renderer.setSize(vw, vh, false);
    const header = byId('masthead').offsetHeight + 4;
    footer = byId('footnote').offsetHeight + 2;
    const side = vw < 600 ? 8 : 32;
    base = Math.max(4, Math.min((vw - side) / (TABLE_W + 0.2), (vh - header - footer) / (TABLE_H + 0.15)));
    const spare = vh - header - footer - (TABLE_H + 0.15) * base;
    below = vh > vw * 1.1 && spare > 220;
    const panel = below ? Math.min(spare, 380) : 0;
    const pad = below ? (spare - panel) / 2 : 0;
    margins.top = header + pad;
    margins.bottom = footer + panel + pad;
    // The whole table is in view to start with; pinch or scroll to zoom in.
    zoom = 1;
    maxZoom = Math.max(3, 60 / base);
    pan.x = pan.y = 0;
    backdrop.material.uniforms.uAspect.value = vw / vh;
    pointMaterials.forEach((m) => (m.uniforms.uPixel.value = renderer.getPixelRatio() * clamp(vh / 900, 0.7, 1.4)));
    applyCamera();
    clampPan();
  };

  // ---------- Pointer and hover ----------

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const facePlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -FRONT);
  const hit = new THREE.Vector3();
  const worldAt = (x, y) => {
    raycaster.setFromCamera(ndc.set((x / vw) * 2 - 1, 1 - (y / vh) * 2), camera);
    return raycaster.ray.intersectPlane(facePlane, hit);
  };
  const within = (t, p, grow = 0) =>
    Math.abs(p.x - t.home.x) <= TILE_W / 2 + grow && Math.abs(p.y - t.home.y) <= TILE_H / 2 + grow;

  let hovered = null, filter = null, mouse = null, press = null, pinch = null, paused = false;

  const pick = (x, y) => {
    const p = worldAt(x, y);
    if (!p) return null;
    // The lifted tile is a little bigger than its cell, so hold on to it slightly longer.
    if (hovered && within(hovered, p, 0.07)) return hovered;
    return tiles.find((t) => within(t, p)) || null;
  };

  const setHovered = (tile, { panel = true } = {}) => {
    if (tile === hovered) return;
    hovered = tile;
    sheen.visible = !!tile;
    if (tile) {
      tile.aimX = tile.aimY = 0;
      sheen.material.uniforms.uTime.value = 0;
      sheen.material.uniforms.uPointer.value.set(-0.2, 0.3);
      tile.group.add(sheen);
    }
    if (panel) showPanel(tile ? tile.sym : null);
    canvas.style.cursor = tile ? 'pointer' : '';
  };

  const pointers = new Map();
  const spread = () => {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1;
  };

  const zoomAt = (next, x, y) => {
    applyCamera();
    const before = worldAt(x, y)?.clone();
    zoom = clamp(next, 1, maxZoom);
    applyCamera();
    const after = worldAt(x, y);
    if (before && after) {
      pan.x += before.x - after.x;
      pan.y += before.y - after.y;
    }
    clampPan();
  };

  canvas.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    pointers.set(e.pointerId, e);
    canvas.setPointerCapture(e.pointerId);
    if (pointers.size === 2) {
      pinch = { spread: spread(), zoom };
      press = null;
      setHovered(null);
      return;
    }
    press = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y, moved: false };
    if (e.pointerType !== 'mouse') setHovered(pick(e.clientX, e.clientY));
  });

  canvas.addEventListener('pointermove', (e) => {
    if (pointers.has(e.pointerId)) pointers.set(e.pointerId, e);
    if (pinch && pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      zoomAt((pinch.zoom * spread()) / pinch.spread, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
      return;
    }
    if (e.pointerType === 'mouse') {
      mouse = { x: e.clientX, y: e.clientY };
      cursor = null;
    }
    if (!press) return;
    const dx = e.clientX - press.x, dy = e.clientY - press.y;
    if (Math.hypot(dx, dy) > 8) press.moved = true;
    if (press.moved) {
      pan.x = press.panX - dx / unit();
      pan.y = press.panY + dy / unit();
      clampPan();
      setHovered(null);
    }
  });

  const release = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (!press) return;
    const clicked = e.type === 'pointerup' && !press.moved;
    press = null;
    const tile = clicked ? pick(e.clientX, e.clientY) : null;
    if (e.pointerType !== 'mouse') setHovered(null);
    if (tile) HE.card.open(tile.sym);
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);
  canvas.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    mouse = null;
    setHovered(null);
  });
  canvas.addEventListener('wheel', (e) => {
    e.preventDefault();
    zoomAt(zoom * Math.exp(-e.deltaY * 0.0015), e.clientX, e.clientY);
  }, { passive: false });

  // ---------- Animation ----------

  // "Lub-dub": two quick thumps, then rest.
  const heartbeat = (t) => {
    const phase = (((t / 1.7) % 1) + 1) % 1;
    const thump = (at) => Math.exp(-(((phase - at) / 0.055) ** 2));
    return thump(0.1) + 0.6 * thump(0.29);
  };

  const start = performance.now();
  let last = start;

  const update = (now) => {
    const dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    const time = (now - start) / 1000;

    const sway = mouse && !reducedMotion && !press;
    drift.x = damp(drift.x, sway ? (mouse.x / vw - 0.5) * 1.6 : 0, 2.5, dt);
    drift.y = damp(drift.y, sway ? (0.5 - mouse.y / vh) * 1.1 : 0, 2.5, dt);
    applyCamera();

    if (mouse && !press?.moved) {
      setHovered(pick(mouse.x, mouse.y));
      if (hovered) {
        const x = hit.x - hovered.home.x, y = hit.y - hovered.home.y;
        hovered.aimX = clamp(-y / (TILE_H / 2), -1, 1) * 0.32;
        hovered.aimY = clamp(x / (TILE_W / 2), -1, 1) * 0.36;
        sheen.material.uniforms.uPointer.value.set(x, y);
      }
    }
    sheen.material.uniforms.uTime.value += dt;

    for (const t of tiles) {
      const active = t === hovered;
      const chosen = filter === t.tier;
      t.hover = damp(t.hover, active ? 1 : 0, 14, dt);
      t.lift = damp(t.lift, chosen ? 1 : 0, 8, dt);
      t.dim = damp(t.dim, filter && !chosen ? 0.22 : 1, 8, dt);
      t.tiltX = damp(t.tiltX, active ? t.aimX : 0, 10, dt);
      t.tiltY = damp(t.tiltY, active ? t.aimY : 0, 10, dt);
      const beat = t.lit && !reducedMotion ? heartbeat(time - t.dist * 0.06) : 0;

      const p = reducedMotion ? 1 : clamp((time - t.delay) / 1.3, 0, 1);
      const settle = 1 - (1 - p) ** 3;
      t.group.position.lerpVectors(t.from, t.home, settle);
      t.group.position.z += t.hover * 0.55 + t.lift * 0.16;
      t.group.rotation.set(t.spin[0] * (1 - settle) + t.tiltX, t.spin[1] * (1 - settle) + t.tiltY, t.spin[2] * (1 - settle));
      t.group.scale.setScalar((0.25 + 0.75 * settle) * (1 + t.hover * 0.13 + beat * 0.02));

      t.face.color.setScalar(t.dim * (1 + beat * 0.22 + t.hover * 0.12 + (t.lit ? 0 : t.lift * 0.5)));
      t.side.color.copy(t.sideColor).multiplyScalar(t.dim * (1 + t.hover * 0.8));
      const strength = t.lit
        ? (0.17 + beat * 0.4) * (t.tier === 'debated' ? 0.75 : 1) * t.dim + t.hover + t.lift * 0.3
        : t.hover * 0.6 + t.lift * 0.14;
      t.glow.material.uniforms.uStrength.value = strength * settle;
      t.glow.visible = strength > 0.005;
    }

    const calm = reducedMotion ? 0 : time;
    backdrop.material.uniforms.uTime.value = calm;
    pointMaterials.forEach((m) => (m.uniforms.uTime.value = calm));
    spinner.rotation.x = calm * 0.09;
    renderer.render(scene, camera);
  };

  renderer.setAnimationLoop(() => {
    if (!paused) update(performance.now());
  });

  // ---------- What the card needs from the table ----------

  const corner = new THREE.Vector3();
  HE.scene = {
    // Screen rectangle of a tile's resting face, panning to it first if it is out of sight.
    rectOf(sym) {
      const { home } = tileBySym.get(sym);
      const [sx, sy] = toScreen(home.x, home.y);
      if (sx < 20 || sx > vw - 20 || sy < 20 || sy > vh - 20) {
        pan.x = home.x;
        pan.y = home.y;
        clampPan();
      }
      applyCamera();
      const xs = [], ys = [];
      for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
        corner.set(home.x + (dx * TILE_W) / 2, home.y + (dy * TILE_H) / 2, FRONT).project(camera);
        xs.push(((corner.x + 1) / 2) * vw);
        ys.push(((1 - corner.y) / 2) * vh);
      }
      const x = Math.min(...xs), y = Math.min(...ys);
      return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
    },
    // Hides the tile that is currently standing in as a card.
    setOpen(sym) {
      if (sym) {
        setHovered(null);
        mouse = null;
      }
      for (const t of tiles) {
        t.group.visible = t.sym !== sym;
        t.hover = t.tiltX = t.tiltY = 0;
      }
      update(performance.now());
    },
    pause(value) {
      paused = value;
      last = performance.now();
    }
  };

  view = {
    focus(sym, options) {
      mouse = null;
      const tile = sym ? tileBySym.get(sym) : null;
      if (tile && zoom > 1) {
        const [sx, sy] = toScreen(tile.home.x, tile.home.y);
        if (sx < 40 || sx > vw - 40 || sy < margins.top || sy > vh - margins.bottom) {
          pan.x = tile.home.x;
          pan.y = tile.home.y;
          clampPan();
        }
      }
      setHovered(tile, options);
    },
    filter(tier) {
      filter = tier;
    }
  };

  const refit = () => {
    fit();
    update(performance.now());
  };
  fit();
  window.addEventListener('resize', refit);
  new ResizeObserver(refit).observe(byId('masthead'));
  view.filter(locked);
  fonts.then(() => {
    tiles.forEach((t) => {
      HE.drawTile(t.el, t.art);
      t.texture.needsUpdate = true;
    });
    labels.forEach((redraw) => redraw());
  });
  if (location.hash) setTimeout(() => HE.card.openFromHash(), reducedMotion ? 50 : 1900);
})();
