// A DOM card that grows out of a table tile, turns over and explains the element.
(() => {
  const HE = window.HE;
  const bySym = new Map(HE.elements.map((el) => [el.sym, el]));
  const IN_BODY = HE.elements.filter((el) => HE.content[el.sym]);
  const REGIONS = {
    blood: 'Blood', bones: 'Bones', brain: 'Brain', cells: 'Every cell', eyes: 'Eyes', gut: 'Gut', hair: 'Hair',
    heart: 'Heart', immune: 'Immune system', joints: 'Joints', kidneys: 'Kidneys', liver: 'Liver', lungs: 'Lungs',
    marrow: 'Bone marrow', muscles: 'Muscles', nails: 'Nails', nerves: 'Nerves', pancreas: 'Pancreas',
    skin: 'Skin', stomach: 'Stomach', teeth: 'Teeth', thyroid: 'Thyroid'
  };
  const TAG_COLORS = {
    Toxic: '#ff7b6b', Radioactive: '#c2e35a', 'Medical use': '#62bfff', Mimic: '#c39bff',
    Inert: '#8fe0ee', Bystander: '#9aa6cc', Synthetic: '#a9a3c4'
  };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lerp = (a, b, k) => a + (b - a) * k;
  const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
  const tierColor = (sym) => HE.tiers[HE.tierOf(sym)].color;

  const layer = document.createElement('div');
  layer.className = 'card-layer';
  layer.hidden = true;
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-modal', 'true');
  layer.setAttribute('aria-labelledby', 'card-title');
  layer.innerHTML = `<div class="card-backdrop"></div>
    <div class="card" tabindex="-1">
      <div class="card-face card-front" aria-hidden="true"></div>
      <div class="card-face card-back"></div>
    </div>`;
  document.body.append(layer);
  const [backdrop, card] = layer.children;
  const [front, back] = card.children;

  let state = 'closed'; // closed | opening | open | turning | closing
  let current = null;
  let progress = 0; // 0 = resting as a tile, 1 = fully turned card
  let tileArt = null, artStage = null, artTick = null;
  let motion = 0, artFrame = 0, pushed = false, returnFocus = null;

  // ---------- Card contents ----------

  const header = (el, subtitle, chip) => `
    <header class="card-head">
      <div class="badge"><small>${el.z}</small><b>${el.sym}</b><small>${el.mass}</small></div>
      <div class="head-text"><h2 id="card-title">${el.name}</h2><p class="tagline">${subtitle}</p></div>
      <span class="tier-chip">${chip}</span>
      <div class="card-buttons">
        <button type="button" data-act="prev" aria-label="Previous element in your body" title="Previous (←)">‹</button>
        <button type="button" data-act="next" aria-label="Next element in your body" title="Next (→)">›</button>
        <button type="button" data-act="close" aria-label="Close" title="Close (Esc)">✕</button>
      </div>
    </header>`;

  const inBodyCard = (el, info, color) => `
    ${header(el, info.tagline, HE.tiers[info.tier].short)}
    <div class="card-body">
      <section class="col-art">
        <figure class="art"><div class="art-stage"></div><figcaption>${info.art}</figcaption></figure>
        <p class="fact"><b>Did you know?</b> ${info.fact}</p>
        <div class="balance">
          <p class="low"><b>Too little</b>${info.low}</p>
          <p class="high"><b>Too much</b>${info.high}</p>
        </div>
      </section>
      <section class="col-info">
        <div class="stats">
          <div><span>In your body</span><b>${info.amount}</b></div>
          <div><span>Of your weight</span><b>${info.share}</b></div>
          <div><span>Daily intake</span><b class="long">${info.daily}</b>${info.dailyNote ? `<small>${info.dailyNote}</small>` : ''}</div>
        </div>
        <ol class="roles">${info.roles.map(([title, text]) => `<li><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol>
        <div class="where">
          <div class="map">${HE.bodyMap(info.where.map(([region]) => region), color)}</div>
          <div>
            <h4>Where to find it in you</h4>
            <ul class="places">${info.where.map(([region, text]) =>
              `<li data-organ="${region}" tabindex="0"><b>${REGIONS[region]}</b><span>${text}</span></li>`).join('')}</ul>
          </div>
        </div>
        <div class="sources"><h4>Get it from</h4>${info.sources.map((s) => `<span>${s}</span>`).join('')}</div>
      </section>
    </div>`;

  const unusedCard = (el, [tag, note, amount]) => {
    // Columns are only chemical families in the main block of the table.
    const cousins = el.row < 8 ? IN_BODY.filter((other) => other.col === el.col && other.row < 8) : [];
    return `
    ${header(el, `${el.family} · not used by your body`, tag)}
    <div class="card-body">
      <section class="col-art">
        <figure class="art"><div class="art-stage"></div><figcaption>Electrons per shell: ${el.shells.join(' · ')}</figcaption></figure>
      </section>
      <section class="col-info">
        <div class="verdict"><h3>Not used by your body</h3><p>${note}</p></div>
        <div class="stats">
          <div><span>In your body</span><b class="long">${amount || (tag === 'Synthetic' ? 'None' : 'Traces at most')}</b></div>
          <div><span>Family</span><b class="long">${el.family}</b></div>
          <div><span>Atomic mass</span><b>${el.mass}</b></div>
        </div>
        ${cousins.length ? `<div class="cousins"><h4>Same column, at work in you</h4>${cousins.map((c) =>
          `<button type="button" data-sym="${c.sym}" style="--tier:${tierColor(c.sym)}"><b>${c.sym}</b> ${c.name}</button>`).join('')}</div>` : ''}
      </section>
    </div>`;
  };

  const render = (sym) => {
    const el = bySym.get(sym);
    const info = HE.content[sym];
    const color = info ? HE.tiers[info.tier].color : TAG_COLORS[HE.notes[sym][0]];
    card.style.setProperty('--tier', color);
    card.classList.toggle('unused', !info);
    back.innerHTML = info ? inBodyCard(el, info, color) : unusedCard(el, HE.notes[sym]);

    const art = info ? HE.art[sym](color) : HE.atomModel(el, color);
    artStage = back.querySelector('.art-stage');
    artStage.innerHTML = art.svg;
    artTick = art.tick;
    if (reducedMotion) artStage.querySelector('svg').pauseAnimations();

    tileArt = HE.drawTile(el);
    front.style.setProperty('--tile', tierColor(sym));
    front.replaceChildren(tileArt);
  };

  const animateArt = () => {
    cancelAnimationFrame(artFrame);
    const start = performance.now();
    const step = (now) => {
      if (artTick && !reducedMotion) artTick(artStage, (now - start) / 1000);
      artFrame = requestAnimationFrame(step);
    };
    artFrame = requestAnimationFrame(step);
  };

  // ---------- Motion ----------

  const run = (duration, frame) => new Promise((resolve) => {
    cancelAnimationFrame(motion);
    const start = performance.now();
    const step = (now) => {
      const p = reducedMotion ? 1 : Math.min(1, Math.max(0, (now - start) / duration));
      frame(ease(p));
      if (p < 1) motion = requestAnimationFrame(step);
      else resolve();
    };
    step(start);
  });

  // Places the card between the tile's rectangle (k = 0) and its own (k = 1), turning it over on the way.
  const pose = (tile, rect, k) => {
    progress = k;
    const turn = 180 * k;
    const sx = lerp(tile.w, rect.width, k) / rect.width;
    const sy = lerp(tile.h, rect.height, k) / rect.height;
    const restX = rect.left + rect.width / 2, restY = rect.top + rect.height / 2;
    const dx = lerp(tile.x + tile.w / 2, restX, k) - restX;
    const dy = lerp(tile.y + tile.h / 2, restY, k) - restY;
    card.style.transform = `translate(${dx}px, ${dy}px) perspective(1800px) translateZ(${Math.sin(Math.PI * k) * 90}px) ` +
      `rotateY(${turn < 90 ? turn : turn - 180}deg) scale(${sx}, ${sy})`;
    card.classList.toggle('flipped', turn >= 90);
    // Counter-stretch so the tile artwork keeps its proportions while the card changes shape.
    if (tileArt) tileArt.style.transform = `translate(-50%, -50%) scaleX(${sy / sx})`;
    backdrop.style.opacity = k;
  };

  const restRect = () => {
    card.style.transform = 'none';
    return card.getBoundingClientRect();
  };

  const tileRect = (sym, rect) => HE.scene?.rectOf(sym) ??
    { x: rect.left + rect.width / 2 - 40, y: rect.top + rect.height / 2 - 49, w: 80, h: 98 };

  // ---------- History ----------

  const hashSym = () => {
    const sym = location.hash.slice(1);
    return bySym.has(sym) ? sym : null;
  };

  const setHash = (sym, push = false) => {
    try {
      const url = sym ? `#${sym}` : location.pathname + location.search;
      history[push ? 'pushState' : 'replaceState'](null, '', url);
      return true;
    } catch {
      return false; // some browsers refuse history changes on file://
    }
  };

  // ---------- Open, turn, close ----------

  const open = (sym, { fromHistory = false } = {}) => {
    if (!bySym.has(sym)) return;
    if (state === 'open') turnTo(sym, 1);
    if (state !== 'closed') return;
    state = 'opening';
    current = sym;
    returnFocus = document.activeElement;
    layer.hidden = false;
    render(sym);
    const rect = restRect();
    const tile = tileRect(sym, rect);
    HE.scene?.setOpen(sym);
    animateArt();
    pushed = !fromHistory && setHash(sym, true);
    card.focus({ preventScroll: true });
    run(820, (k) => pose(tile, rect, k)).then(() => {
      state = 'open';
      card.style.transform = 'none';
      HE.scene?.pause(true);
    });
  };

  const turnTo = (sym, direction) => {
    if (state !== 'open' || sym === current) return;
    state = 'turning';
    const act = document.activeElement?.dataset?.act;
    const turn = (from, to) => run(230, (k) => {
      card.style.transform = `perspective(1800px) rotateY(${lerp(from, to, k)}deg)`;
    });
    turn(0, -90 * direction).then(() => {
      current = sym;
      render(sym);
      HE.scene?.setOpen(sym);
      setHash(sym);
      (back.querySelector(`[data-act="${act}"]`) || card).focus({ preventScroll: true });
      return turn(90 * direction, 0);
    }).then(() => {
      state = 'open';
      card.style.transform = 'none';
    });
  };

  const close = ({ fromHistory = false } = {}) => {
    if (state === 'closed' || state === 'closing') return;
    state = 'closing';
    const sym = current;
    const rect = restRect();
    HE.scene?.pause(false);
    const tile = tileRect(sym, rect);
    HE.scene?.setOpen(sym);
    const from = progress;
    pose(tile, rect, from);
    if (!fromHistory) {
      if (pushed) history.back();
      else setHash(null);
    }
    pushed = false;
    run(640, (k) => pose(tile, rect, from * (1 - k))).then(() => {
      layer.hidden = true;
      cancelAnimationFrame(artFrame);
      back.replaceChildren();
      HE.scene?.setOpen(null);
      state = 'closed';
      current = null;
      returnFocus?.focus?.({ preventScroll: true });
    });
  };

  // Steps through the elements your body uses, in order of atomic number.
  const step = (direction) => {
    if (state !== 'open') return;
    const { z } = bySym.get(current);
    const next = direction > 0
      ? IN_BODY.find((el) => el.z > z) || IN_BODY[0]
      : IN_BODY.findLast((el) => el.z < z) || IN_BODY[IN_BODY.length - 1];
    turnTo(next.sym, direction);
  };

  // ---------- Events ----------

  // On phones the illustration is small, so a tap magnifies it around the finger. Matches the CSS query.
  const phone = window.matchMedia('(max-width: 700px), (max-height: 500px)');
  const zoomArt = (stage, { clientX, clientY }) => {
    const rect = stage.getBoundingClientRect();
    const fx = (clientX - rect.left) / rect.width;
    const fy = (clientY - rect.top) / rect.height;
    if (stage.parentElement.classList.toggle('zoomed')) {
      stage.scrollTo(fx * stage.scrollWidth - rect.width / 2, fy * stage.scrollHeight - rect.height / 2);
    }
  };

  layer.addEventListener('click', (e) => {
    if (e.target === backdrop) return close();
    const stage = e.target.closest('.art-stage');
    if (stage && phone.matches) return zoomArt(stage, e);
    const button = e.target.closest('button');
    if (!button) return;
    const { act, sym } = button.dataset;
    if (act === 'close') close();
    else if (act) step(act === 'next' ? 1 : -1);
    else if (sym) turnTo(sym, 1);
  });

  // Hovering a place lights up its organ, and the other way round.
  const highlight = (organ) => {
    back.querySelector('.bodymap')?.classList.toggle('focus', !!organ);
    back.querySelectorAll('[data-organ]').forEach((n) => n.classList.toggle('on', n.dataset.organ === organ));
  };
  const organOf = (target) => target.closest?.('[data-organ]')?.dataset.organ ?? null;
  back.addEventListener('pointerover', (e) => highlight(organOf(e.target)));
  back.addEventListener('pointerleave', () => highlight(null));
  back.addEventListener('focusin', (e) => highlight(organOf(e.target)));
  back.addEventListener('focusout', () => highlight(null));

  document.addEventListener('keydown', (e) => {
    if (state === 'closed') return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      step(e.key === 'ArrowRight' ? 1 : -1);
    } else if (e.key === 'Tab') {
      // Keep focus inside the card while it is up.
      const stops = [...back.querySelectorAll('button, [tabindex="0"]')];
      if (!stops.length) return;
      const at = stops.indexOf(document.activeElement);
      const next = at < 0 ? (e.shiftKey ? stops.length - 1 : 0) : (at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length;
      e.preventDefault();
      stops[next].focus();
    }
  });

  window.addEventListener('popstate', () => {
    const sym = hashSym();
    if (!sym) close({ fromHistory: true });
    else if (state === 'closed') open(sym, { fromHistory: true });
    else if (sym !== current) turnTo(sym, 1);
  });

  HE.card = {
    open,
    close,
    openFromHash() {
      const sym = hashSym();
      if (sym && state === 'closed') open(sym, { fromHistory: true });
    },
    get current() { return current; }
  };
})();
