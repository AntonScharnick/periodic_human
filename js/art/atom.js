// Animated Bohr model, used on the cards of elements the body does not use.
(() => {
  const HE = window.HE;
  const { r1 } = HE.kit;

  HE.atomModel = (el, color) => {
    const a = new HE.kit.Art(color);
    const cx = 320, cy = 230, tilt = 0.9;
    const shells = el.shells;
    const count = shells.length;
    const mass = Math.round(parseFloat(el.mass.replace(/[^\d.]/g, '')));
    const neutrons = Math.max(0, mass - el.z);
    const nucleons = el.z + neutrons;

    a.add(a.glow(cx, cy, 230, color, 0.16));

    const step = count > 1 ? Math.min(44, (200 - 64) / (count - 1)) : 0;
    const radius = (k) => (count === 1 ? 100 : 64 + k * step);

    let rings = '';
    shells.forEach((n, k) => {
      const r = radius(k);
      const er = n > 18 ? 4 : n > 8 ? 4.8 : 6;
      const dur = 9 + k * 5;
      let electrons = '';
      for (let i = 0; i < n; i++) {
        const ang = (i / n) * Math.PI * 2 + k * 0.7;
        const x = r1(Math.cos(ang) * r), y = r1(Math.sin(ang) * r);
        electrons += `<circle cx="${x}" cy="${y}" r="${er * 2.1}" fill="${a.haloFill('#9fd8ff')}" opacity=".55"/>`;
        electrons += `<circle cx="${x}" cy="${y}" r="${er}" fill="${a.sphereFill('#8ccaff')}"/>`;
      }
      rings += `<circle r="${r}" fill="none" stroke="${color}" stroke-opacity="${0.5 - k * 0.03}" stroke-width="1.4"/>`;
      rings += `<g>${electrons}${a.spin(0, 0, dur, k % 2 === 1)}</g>`;
    });
    a.add(`<g transform="translate(${cx} ${cy}) scale(1 ${tilt})">${rings}</g>`);

    // Nucleus: nucleons packed in a sunflower spiral, protons and neutrons mixed.
    const shown = Math.min(nucleons, 90);
    const spread = shown > 1 ? 27 / Math.sqrt(shown) : 0;
    const nr = shown > 1 ? Math.max(3.6, spread * 1.25) : 15;
    let nucleus = a.glow(cx, cy, 58, '#ffb3a0', 0.5, a.pulse('r', '54;62;54', 3));
    for (let i = shown - 1; i >= 0; i--) {
      const rr = spread * Math.sqrt(i + 0.3);
      const th = i * 2.39996;
      const proton = Math.floor(((i + 1) * el.z) / nucleons) > Math.floor((i * el.z) / nucleons) || shown === 1;
      nucleus += `<circle cx="${r1(cx + Math.cos(th) * rr)}" cy="${r1(cy + Math.sin(th) * rr)}" r="${r1(nr)}" fill="${a.sphereFill(proton ? '#ff6f7d' : '#8f9bc4')}"/>`;
    }
    a.add(nucleus);

    // Electron count per shell, on the upper-right of each ring.
    shells.forEach((n, k) => {
      const r = radius(k);
      const x = cx + Math.cos(-0.72) * r, y = cy + Math.sin(-0.72) * r * tilt;
      a.add(`<circle cx="${r1(x)}" cy="${r1(y)}" r="10.5" fill="#0d1230" stroke="${color}" stroke-opacity=".7"/>`);
      a.add(a.text(x, y + 4, n, { size: 11, weight: 700 }));
    });

    const legend = (x, y, c, label) =>
      `<circle cx="${x}" cy="${y - 4.5}" r="5.5" fill="${a.sphereFill(c)}"/>` + a.text(x + 11, y, label, { size: 13, anchor: 'start', fill: '#aab4e0' });
    a.add(legend(24, 36, '#ff6f7d', `${el.z} proton${el.z > 1 ? 's' : ''}`));
    a.add(legend(24, 58, '#8f9bc4', `${neutrons} neutron${neutrons === 1 ? '' : 's'}`));
    a.add(legend(24, 80, '#8ccaff', `${el.z} electron${el.z > 1 ? 's' : ''}`));

    return a.build(`Bohr model of ${el.name}: ${el.z} protons, electrons per shell ${shells.join(', ')}`);
  };
})();
