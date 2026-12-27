// Front-view body silhouette with highlightable organs. Viewer's right is the
// person's left, so the heart and stomach sit on the right side of the drawing.
(() => {
  const HE = window.HE;

  // Right half of the outline as [c1x, c1y, c2x, c2y, x, y] cubic segments from the crown.
  const HALF = [
    [114, 10, 123, 22, 123, 38], [123, 52, 116, 62, 110, 67], [110, 72, 110, 74, 112, 76],
    [118, 80, 134, 82, 142, 88], [150, 94, 153, 106, 155, 120], [157, 136, 160, 150, 163, 165],
    [167, 182, 170, 200, 172, 214], [176, 220, 181, 232, 178, 240], [175, 248, 170, 249, 168, 244],
    [166, 238, 166, 228, 163, 220], [160, 208, 154, 188, 150, 172], [147, 162, 145, 150, 142, 138],
    [140, 130, 138, 122, 134, 118], [132, 130, 128, 150, 126, 168], [125, 182, 132, 196, 134, 212],
    [136, 232, 133, 262, 130, 288], [129, 300, 128, 306, 128, 314], [130, 330, 132, 345, 129, 365],
    [126, 385, 122, 402, 122, 414], [124, 422, 132, 426, 131, 432], [128, 437, 114, 437, 110, 434],
    [108, 428, 110, 420, 110, 414], [108, 400, 106, 380, 106, 362], [106, 345, 104, 325, 106, 312],
    [105, 290, 101, 250, 100, 228]
  ];

  const outline = (() => {
    let d = 'M100 10';
    HALF.forEach((s) => (d += `C${s.join(' ')}`));
    for (let i = HALF.length - 1; i >= 0; i--) {
      const [c1x, c1y, c2x, c2y] = HALF[i];
      const [px, py] = i ? HALF[i - 1].slice(4) : [100, 10];
      d += `C${200 - c2x} ${c2y} ${200 - c1x} ${c1y} ${200 - px} ${py}`;
    }
    return d + 'Z';
  })();

  const circle = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const path = (d, extra = '') => `<path d="${d}" ${extra}/>`;
  const stroke = (d, w, extra = '') =>
    `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const both = (markup) => `${markup}<g transform="translate(200 0) scale(-1 1)">${markup}</g>`;
  const detail = (d, w = 1) => `<path d="${d}" fill="none" stroke="#0b1030" stroke-opacity=".55" stroke-width="${w}" stroke-linecap="round"/>`;

  const cellDots = (() => {
    const rand = HE.kit.rng(91);
    const boxes = [
      [84, 16, 32, 44, 10], [74, 90, 52, 70, 30], [80, 162, 40, 50, 16],
      [147, 108, 10, 60, 6], [43, 108, 10, 60, 6], [163, 185, 10, 55, 4], [27, 185, 10, 55, 4],
      [108, 230, 18, 80, 12], [74, 230, 18, 80, 12], [112, 322, 13, 90, 8], [75, 322, 13, 90, 8]
    ];
    let s = '';
    for (const [x, y, w, h, n] of boxes) {
      for (let i = 0; i < n; i++) {
        s += `<circle cx="${(x + rand() * w).toFixed(1)}" cy="${(y + rand() * h).toFixed(1)}" r="${(0.9 + rand() * 1.5).toFixed(1)}"/>`;
      }
    }
    return s;
  })();

  const organs = {
    skin: stroke(outline, 3.2),
    muscles: both(
      path('M102 90C116 86 134 90 138 100C134 114 118 122 102 116Z', 'opacity=".85"') +
      path('M143 100C152 108 156 128 154 142C148 140 142 122 140 108Z') +
      path('M156 170C164 180 168 200 168 212C162 206 154 188 152 174Z') +
      path('M106 230C120 222 132 236 130 262C128 286 116 302 110 296C104 280 102 244 106 230Z') +
      path('M112 322C124 326 130 346 126 366C120 372 112 350 112 322Z') +
      path('M102 124h10v10h-10zM102 137h10v10h-10zM102 150h10v10h-10z', 'opacity=".8"')
    ),
    bones:
      stroke('M82 36C82 16 118 16 118 36C118 48 112 52 108 54L107 62Q100 66 93 62L92 54C88 52 82 48 82 36Z', 2.6) +
      stroke('M100 68V212', 4, 'stroke-dasharray="5 3"') +
      both(
        stroke('M102 84Q120 80 138 92', 3) +
        stroke('M102 96Q128 94 128 112M102 108Q130 106 128 124M102 120Q128 120 126 136M102 132Q122 132 122 146', 2) +
        stroke('M101 200C110 190 130 192 128 204C126 216 112 222 102 222', 3.5) +
        stroke('M141 96L159 164M160 172L171 216M165 172L174 214', 3.4) +
        stroke('M117 212L119 306', 5) +
        stroke('M119 318L116 408M125 322L122 404', 3) +
        stroke('M171 224L174 238M167 224L170 240M117 418L127 431M113 419L116 433', 1.6)
      ),
    marrow: both(
      stroke('M117.4 232L118.4 286', 2.4, 'class="marrow-core"') +
      stroke('M144 108L154 146', 2.2, 'class="marrow-core"') +
      circle(115, 204, 3.4)
    ) + stroke('M100 96V128', 4),
    nerves:
      stroke('M100 40V196', 2.4) +
      both(
        stroke('M100 84Q120 90 140 100L160 168L172 232M100 106Q116 108 126 122M100 124Q114 128 122 142M100 146Q112 150 118 166M100 170L114 196L118 260L120 330L118 424M118 268L126 292M120 334L126 360M160 170L152 196M140 102L150 134', 1.4)
      ),
    blood:
      stroke('M108 120C106 104 96 102 100 116L100 196', 3.6) +
      both(
        stroke('M102 108L106 74L108 52M106 100Q124 92 142 100L160 166L172 226M100 196L116 220L120 312L118 420M100 150L86 164M100 168L118 180M118 250L128 290M160 168L156 204M106 68L114 40', 2.1)
      ),
    lungs:
      path('M94 94C84 92 76 106 74 124C73 136 74 142 79 143C85 139 91 137 96 136C97 122 98 102 94 94Z') +
      path('M106 94C116 92 124 106 126 124C127 136 126 142 121 143C117 141 114 138 111 134C116 128 116 116 108 112C103 106 102 98 106 94Z') +
      stroke('M100 70V100L94 110M100 100L106 108', 2.6) +
      detail('M78 126Q86 124 94 114M122 128Q116 128 112 122', 1.2),
    liver:
      path('M73 141C82 133 104 134 116 141C113 148 104 151 98 154C91 158 85 164 78 163C73 157 71 147 73 141Z') +
      detail('M97 137Q95 146 97 154'),
    kidneys:
      path('M87 164C81 163 77 170 79 178C81 185 89 186 90 180C91 176 87 175 87 172C88 169 91 168 90 166C90 165 89 164 87 164Z') +
      path('M113 160C119 159 123 166 121 174C119 181 111 182 110 176C109 172 113 171 113 168C112 165 109 164 110 162C110 161 111 160 113 160Z') +
      stroke('M87 173Q96 182 98 204M113 169Q104 180 102 204', 1.2),
    pancreas: path('M90 167C96 159 108 163 122 157C125 162 118 167 110 169C102 171 93 174 90 167Z') + detail('M94 167Q108 166 118 161'),
    stomach:
      path('M110 134C112 140 110 142 114 141C122 136 129 146 126 157C123 169 112 173 102 170C104 165 110 164 113 159C116 153 108 148 108 134Z'),
    gut:
      stroke('M84 210V186Q84 178 92 178H108Q116 178 116 186V200Q116 210 106 210H101V220', 5.5) +
      stroke('M92 188Q100 182 108 189Q102 195 93 195Q96 203 108 198Q111 204 100 205Q94 204 92 207', 3.4),
    heart:
      `<g transform="rotate(-18 108 121)">${path('M108 135C99 129 95 122 97 116C99 109 106 110 108 115C110 110 118 109 120 116C122 123 116 129 108 135Z')}</g>` +
      stroke('M106 112V102M111 112Q112 102 119 103', 2.6),
    immune:
      path('M94 90C98 88 102 88 106 90C108 98 104 104 100 102C96 104 92 98 94 90Z') +
      path('M123 144C130 142 133 152 128 159C123 163 120 158 121 152C121 148 122 145 123 144Z') +
      both(circle(112, 72, 2.8) + circle(115, 78, 2.2) + circle(134, 108, 3) + circle(131, 115, 2.4) + circle(137, 114, 2) +
        circle(114, 218, 3) + circle(119, 224, 2.4) + circle(110, 224, 2) + circle(158, 166, 2.2) + circle(127, 312, 2.2)) +
      stroke('M112 72Q122 90 134 108M134 108Q122 150 108 178Q112 200 114 218', 1, 'stroke-dasharray="2 3"'),
    thyroid: path('M92 69C96 67 98 72 100 73C102 72 104 67 108 69C111 76 107 81 102 77L100 76L98 77C93 81 89 76 92 69Z'),
    brain:
      path('M83 30C82 19 90 14 100 14C110 14 118 19 117 30C118 36 112 41 107 39C105 44 95 44 93 39C88 41 82 36 83 30Z') +
      detail('M100 15V40M90 20q6 2 2 8q-4 4 3 7M110 20q-6 2 -2 8q4 4 -3 7M85 28q5 -1 8 3M115 28q-5 -1 -8 3'),
    eyes: both(path('M103 43Q108 38 113 43Q108 48 103 43Z') + '<circle cx="108" cy="43" r="2" fill="#0b1030"/>'),
    teeth:
      path('M91 54Q100 57 109 54Q108 61 100 62Q92 61 91 54Z') +
      detail('M95 55.4V60.6M100 56V62M105 55.4V60.6M92 57.6Q100 59.6 108 57.6', 0.9),
    hair: path('M76 40C72 14 86 4 100 4C114 4 128 14 124 40C121 24 114 17 104 17C98 22 86 22 82 26C79 30 77 34 76 40Z'),
    nails: both(circle(176, 244, 2.6) + circle(171.5, 246.5, 2.6) + circle(168.5, 243, 2.2) + circle(129, 434, 2.6) + circle(122, 436, 2.2) + circle(116, 435.5, 2)),
    joints: both(
      [[140, 95, 6.5], [161, 167, 5.5], [172, 218, 4.5], [117, 212, 7], [119, 312, 6.5], [116, 412, 5]]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="currentColor" stroke-width="2.4"/>` + circle(x, y, 2))
        .join('')
    ),
    cells: cellDots
  };

  const ORDER = ['skin', 'muscles', 'bones', 'marrow', 'nerves', 'blood', 'lungs', 'liver', 'kidneys', 'pancreas',
    'stomach', 'gut', 'heart', 'immune', 'thyroid', 'brain', 'eyes', 'teeth', 'hair', 'nails', 'joints', 'cells'];

  let mapSeq = 0;

  HE.bodyMap = (regions, color) => {
    const wanted = new Set(regions);
    const layers = ORDER.filter((id) => wanted.has(id))
      .map((id) => `<g class="organ" data-organ="${id}" fill="currentColor">${organs[id]}</g>`)
      .join('');
    const fill = `skinfill${++mapSeq}`;
    return `<svg class="bodymap" viewBox="0 0 200 444" style="color:${color}" role="img" aria-label="Where in the body">` +
      `<defs><linearGradient id="${fill}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3566"/><stop offset="1" stop-color="#141a3a"/></linearGradient></defs>` +
      `<path d="${outline}" fill="url(#${fill})" stroke="#8f9be0" stroke-opacity=".45" stroke-width="1.2"/>` +
      `${layers}</svg>`;
  };
})();
