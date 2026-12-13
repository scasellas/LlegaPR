// The pictures a cover can carry (compose.js, layout: cover): one flat illustration of the post's
// subject, in ReviewsPR's colours and from its world: the counter, the stand, the phone that taps
// it, the listing on the map, the review box. Each is drawn on a 912 × 700 sheet (its own frame:
// BOX) and works on every cover ground (night, flamboyan, sol, paper): the colours come from the
// ground's palette (PAL), never from the picture. No other company's logo, no price, no rating
// number: stars are a row of five, full or empty. Fields per picture: the comment above each. Add
// a picture here, then to brand/README.md.
(function () {
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  const SANS = 'font-family="Figtree, system-ui, sans-serif"';
  const DISPLAY = 'font-family="Bricolage Grotesque, Arial Narrow, sans-serif" style="font-stretch:82%"';
  const FLAMBOYAN = '#FF4A1C';
  const TINTA = '#14110F';
  const SAL = '#F4EFE6';
  const SOL = '#FFC400';
  const STAR = '#F5B100';

  /** What each ground gives a picture. deep/deeper: the big dark shapes. light: cards and screens
   *  (with `stroke` around them where the ground is pale). g1, g2: the accents drawn straight on
   *  the ground. on: lines and words on the ground. */
  const PAL = {
    night: {
      ground: TINTA, deep: '#2B2622', deeper: '#201D1B', light: SAL, soft: '#3A342E', bar: '#D8CFC0', mute: '#8F877C',
      shade: 'rgb(0 0 0 / .5)', g1: SOL, g2: FLAMBOYAN, stroke: '', on: SAL, wall: '#3A342E', trim: '#57504A',
      glass: TINTA, stripeA: FLAMBOYAN, stripeB: SAL, pencil: SOL, pin: 'dark',
    },
    paper: {
      ground: SAL, deep: TINTA, deeper: '#2B2622', light: '#FFFFFF', soft: '#E4DCCD', bar: '#E1D9CB', mute: '#A8A29B',
      shade: '#E0D7C7', g1: FLAMBOYAN, g2: SOL, stroke: TINTA, on: TINTA, wall: '#E4DCCD', trim: TINTA,
      glass: '#FFFFFF', stripeA: FLAMBOYAN, stripeB: '#FFFFFF', pencil: SOL, pin: 'light',
    },
    flamboyan: {
      ground: FLAMBOYAN, deep: TINTA, deeper: '#2B2622', light: SAL, soft: '#E23E10', bar: '#DDD5C7', mute: '#A8A29B',
      shade: '#D9380B', g1: SOL, g2: TINTA, stroke: '', on: TINTA, wall: SAL, trim: TINTA,
      glass: TINTA, stripeA: TINTA, stripeB: SOL, pencil: SOL, pin: 'onFlamboyan',
    },
    sol: {
      ground: SOL, deep: TINTA, deeper: '#2B2622', light: '#FFFFFF', soft: '#EDB500', bar: '#E6DFD2', mute: '#A8A29B',
      shade: '#E2AC00', g1: FLAMBOYAN, g2: TINTA, stroke: TINTA, on: TINTA, wall: '#FFFFFF', trim: TINTA,
      glass: TINTA, stripeA: FLAMBOYAN, stripeB: '#FFFFFF', pencil: FLAMBOYAN, pin: 'light',
    },
  };

  const rect = (x, y, w, h, rx, fill, more = '') =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${more ? ` ${more}` : ''}/>`;
  const bar = (x, y, w, fill, h = 20) => rect(x, y, w, h, h / 2, fill);
  const oval = (cx, cy, rx, ry, fill) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}"/>`;
  /** A card or a screen: the light shape, outlined where the ground is pale. */
  const sheet = (x, y, w, h, rx, P, more = '') =>
    rect(x, y, w, h, rx, P.light, `${P.stroke ? `stroke="${P.stroke}" stroke-width="5"` : ''} ${more}`.trim());
  /** The short strokes that say "look here": two or three, fanning out from a point. */
  const sparks = (x, y, rot, color, n = 3) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})" stroke="${color}" stroke-width="11" stroke-linecap="round" fill="none">${(n ===
    2
      ? [-24, 24]
      : [-40, 0, 40]
    )
      .map((a) => `<path transform="rotate(${a})" d="M30 0h34"/>`)
      .join('')}</g>`;
  /** A five-pointed star of radius r. `fill` none draws its outline. */
  const star = (cx, cy, r, fill, outline = '', sw = 5) => {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const k = i % 2 ? r * 0.44 : r;
      d += `${i ? 'L' : 'M'}${(cx + k * Math.cos(a)).toFixed(1)} ${(cy + k * Math.sin(a)).toFixed(1)}`;
    }
    return `<path d="${d}Z" fill="${fill}"${outline ? ` stroke="${outline}" stroke-width="${sw}" stroke-linejoin="round"` : ''}/>`;
  };
  /** A row of five stars from x, `on` of them full. */
  const starRow = (x, y, r, gap, on, P, empty = P.bar) =>
    [0, 1, 2, 3, 4].map((i) => star(x + r + i * (2 * r + gap), y, r, i < on ? STAR : empty)).join('');
  const person = (cx, cy, r, fill) =>
    `<circle cx="${cx}" cy="${cy - r * 0.2}" r="${r * 0.36}" fill="${fill}"/><path d="M${cx - r * 0.62} ${cy + r * 0.62}a${r * 0.62} ${r * 0.5} 0 0 1 ${r * 1.24} 0z" fill="${fill}"/>`;
  /** The logo's pin (logo.js), `h` tall with its top left corner at x, y. */
  const pin = (x, y, h, P) => {
    const L = window.BrandLogo;
    const tone =
      P.pin === 'onFlamboyan' ? { pin: TINTA, waves: SOL } : P.pin === 'dark' ? L.TONES.dark : L.TONES.light;
    return `<g transform="translate(${x} ${y}) scale(${(h / 60).toFixed(4)})">${L.pin(tone)}</g>`;
  };
  /** The tap waves: arcs opening to the right of a point, the way the pin's do. */
  const tapWaves = (cx, cy, radii, color, sw = 16, half = 46) =>
    `<path d="${radii
      .map((r) => {
        const a = (half * Math.PI) / 180;
        return `M${(cx + r * Math.cos(a)).toFixed(1)} ${(cy - r * Math.sin(a)).toFixed(1)}A${r} ${r} 0 0 1 ${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
      })
      .join('')}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round"/>`;
  /** A square of dots that reads as a code to scan, without being one. */
  const code = (x, y, s, ink) => {
    const n = 7;
    const u = s / n;
    const on = ['1110111', '1010101', '1110111', '0001000', '1110110', '1011011', '1110101'];
    let out = '';
    for (let r = 0; r < n; r++)
      for (let c = 0; c < n; c++)
        if (on[r][c] === '1') out += rect((x + c * u).toFixed(1), (y + r * u).toFixed(1), (u * 0.86).toFixed(1), (u * 0.86).toFixed(1), u * 0.18, ink);
    return out;
  };
  /** The Stand ReviewsPR: a plaque on a foot, the pin on it, a code under it. 250 wide, 414 tall, from x, y. */
  const stand = (x, y, P) =>
    `<g transform="translate(${x} ${y})">` +
    sheet(0, 0, 250, 392, 28, P) +
    pin(72, 30, 132, { ...P, pin: P.pin === 'dark' ? 'light' : P.pin === 'onFlamboyan' ? 'light' : P.pin }) +
    bar(60, 186, 130, P.bar, 16) +
    bar(84, 214, 82, P.bar, 16) +
    code(73, 252, 104, TINTA) +
    sheet(-30, 384, 310, 30, 13, P) +
    `</g>`;
  /** A phone, upright, 300 × 600 from x, y; `inside` is drawn on its screen (276 × 576, from 12, 12). */
  const phone = (x, y, rot, P, inside) =>
    `<g transform="translate(${x} ${y}) rotate(${rot} 150 300)">` +
    rect(0, 0, 300, 600, 52, P.ground === TINTA ? '#57504A' : TINTA) +
    rect(12, 12, 276, 576, 42, '#FFFFFF') +
    rect(108, 24, 84, 22, 11, TINTA) +
    inside +
    `</g>`;

  const ART = {
    // The counter where they pay, with the stand on it beside the register. Nothing to fill in.
    counter: (a, P) =>
      oval(456, 690, 420, 16, P.shade) +
      rect(64, 596, 784, 96, 0, P.deeper) +
      rect(24, 548, 864, 56, 16, P.deep) +
      // the register: a screen on a stem
      sheet(628, 520, 170, 32, 13, P) +
      sheet(696, 416, 34, 112, 0, P) +
      `<g transform="rotate(-6 713 330)">${sheet(588, 236, 250, 190, 22, P)}${rect(606, 254, 214, 154, 10, P.ground === TINTA ? '#2B2622' : TINTA)}${bar(628, 284, 120, SAL, 16)}${bar(628, 314, 84, '#8F877C', 16)}${rect(628, 352, 96, 34, 17, FLAMBOYAN)}</g>` +
      stand(150, 140, P) +
      tapWaves(418, 236, [46, 92, 138], P.g1, 17) +
      sparks(132, 150, 218, P.g2, 2),

    // A phone coming up to the stand: the tap. Nothing to fill in.
    tap: (a, P) =>
      oval(430, 668, 400, 16, P.shade) +
      rect(24, 612, 864, 48, 16, P.deep) +
      stand(96, 204, P) +
      tapWaves(346, 300, [58, 116, 174], P.g1, 19) +
      phone(
        548,
        40,
        14,
        P,
        rect(40, 78, 62, 62, 16, SAL) +
          bar(118, 88, 120, '#D8CFC0', 17) +
          bar(118, 116, 76, '#E6DFD2', 15) +
          starRow(40, 208, 21, 6, 0, P, '#E2DBCF') +
          rect(40, 262, 220, 150, 18, 'none', 'stroke="#CFC7B9" stroke-width="4"') +
          bar(60, 288, 150, '#E6DFD2', 15) +
          bar(60, 316, 108, '#E6DFD2', 15) +
          rect(140, 440, 120, 50, 25, FLAMBOYAN),
      ) +
      sparks(540, 96, 214, P.g2, 2),

    // The shop under the pin, beside its listing on the map. { stars: 5 } fills that many of the listing's five stars.
    storefront: (a, P) => {
      const on = Math.max(0, Math.min(5, Number(a.stars ?? 5)));
      const n = 9;
      const top = [118, 472];
      const bot = [70, 520];
      const at = (i, edge) => edge[0] + ((edge[1] - edge[0]) * i) / n;
      let awning = '';
      for (let i = 0; i < n; i++) {
        const c = i % 2 ? P.stripeB : P.stripeA;
        const w = (bot[1] - bot[0]) / n;
        awning += `<path d="M${at(i, top)} 244H${at(i + 1, top)}L${at(i + 1, bot)} 372v6a${w / 2} ${w / 2} 0 0 1 -${w} 0v-6Z" fill="${c}"/>`;
      }
      const tile = (x) =>
        `${rect(x, 384, 92, 92, 12, P.ground === TINTA ? '#E4DCCD' : P.soft === '#E23E10' ? '#E4DCCD' : P.soft === '#EDB500' ? '#F4EFE6' : P.soft)}<circle cx="${x + 64}" cy="${412}" r="11" fill="${STAR}"/><path d="M${x + 8} ${468}l26-40 18 24 12-14 20 30z" fill="${P.mute}"/>`;
      return (
        oval(456, 664, 430, 20, P.shade) +
        rect(92, 384, 406, 262, 0, P.wall, P.stroke && P.wall === '#FFFFFF' ? `stroke="${P.stroke}" stroke-width="5"` : '') +
        rect(80, 636, 430, 22, 4, P.trim) +
        rect(98, 200, 394, 46, 6, P.stripeA) +
        awning +
        rect(128, 424, 178, 166, 6, P.glass, `stroke="${P.trim}" stroke-width="6"`) +
        `<path d="M150 560l90-116h34l-90 116zM214 574l66-86v40l-36 46z" fill="${P.glass === '#FFFFFF' ? TINTA : SAL}" fill-opacity=".14"/>` +
        rect(338, 424, 126, 214, 4, P.trim) +
        rect(352, 438, 98, 200, 2, P.ground === TINTA ? '#201D1B' : '#2B2622') +
        rect(378, 482, 46, 26, 4, SOL) +
        `<circle cx="366" cy="548" r="6" fill="${SAL}"/>` +
        pin(213, 22, 206, P) +
        sheet(548, 168, 344, 334, 26, P) +
        bar(576, 204, 196, TINTA, 22) +
        bar(576, 242, 128, P.bar === '#D8CFC0' ? '#CFC6B6' : P.bar, 17) +
        starRow(576, 314, 24, 8, on, P, '#E2DBCF') +
        tile(574) +
        tile(676) +
        tile(778)
      );
    },

    // A review being written. { stars: 0 } fills that many of its five stars (none: nobody has chosen yet).
    review: (a, P) => {
      const on = Math.max(0, Math.min(5, Number(a.stars ?? 0)));
      return (
        `<g transform="rotate(-4 400 360)">` +
        rect(118, 128, 580, 470, 34, P.shade, 'transform="translate(-12 18)"') +
        sheet(118, 128, 580, 470, 34, P) +
        `<circle cx="198" cy="208" r="44" fill="${SAL === P.light ? '#E4DCCD' : SAL}"/>${person(198, 210, 38, '#8F877C')}` +
        bar(264, 184, 210, TINTA, 22) +
        bar(264, 222, 130, '#CFC6B6', 17) +
        [0, 1, 2, 3, 4]
          .map((i) => star(196 + i * 78, 318, 33, i < on ? STAR : 'none', i < on ? '' : '#BDB4A5', 6))
          .join('') +
        bar(160, 392, 440, '#DDD5C7', 20) +
        bar(160, 432, 384, '#DDD5C7', 20) +
        bar(160, 472, 196, '#DDD5C7', 20) +
        rect(368, 462, 7, 40, 3.5, FLAMBOYAN) +
        rect(486, 506, 172, 60, 30, FLAMBOYAN) +
        `<text x="572" y="546" text-anchor="middle" ${SANS} font-size="28" font-weight="700" fill="${TINTA}">Publicar</text>` +
        `</g>` +
        // the pencil
        `<g transform="translate(742 404) rotate(34)">` +
        rect(-30, -250, 60, 44, 12, FLAMBOYAN === P.pencil ? TINTA : FLAMBOYAN) +
        rect(-30, -214, 60, 22, 0, '#CFC6B6') +
        rect(-30, -194, 60, 250, 0, P.pencil, P.stroke && P.pencil === SOL && P.ground === SOL ? '' : '') +
        `<path d="M-30 56h60L0 132z" fill="${SAL}"/><path d="M-11 104h22L0 132z" fill="${TINTA}"/>` +
        `</g>` +
        sparks(690, 566, 150, P.g1, 3)
      );
    },

    // The review box with nothing in it yet. { title: "Reseñas", text: "Todavía no hay reseñas" }
    empty: (a, P) => {
      const line = P.on;
      const ghost = (y) =>
        `<circle cx="226" cy="${y}" r="34" fill="none" stroke="${line}" stroke-opacity=".4" stroke-width="5" stroke-dasharray="12 12"/>` +
        rect(284, y - 26, 250, 20, 10, line, 'fill-opacity=".2"') +
        rect(284, y + 8, 164, 20, 10, line, 'fill-opacity=".13"');
      return (
        `<g transform="rotate(3 456 350)">` +
        rect(150, 96, 612, 500, 36, P.ground === TINTA ? 'rgb(244 239 230 / .05)' : 'rgb(255 255 255 / .28)', `stroke="${line}" stroke-opacity=".62" stroke-width="6" stroke-dasharray="20 16" stroke-linecap="round"`) +
        `<text x="192" y="184" ${DISPLAY} font-size="68" font-weight="800" letter-spacing="-2" fill="${line}">${esc(a.title || 'Reseñas')}</text>` +
        [0, 1, 2, 3, 4].map((i) => star(222 + i * 72, 258, 30, 'none', line, 5)).join('') +
        `<text x="192" y="346" ${SANS} font-size="33" font-weight="500" fill="${line}" fill-opacity=".78">${esc(a.text || 'Todavía no hay reseñas')}</text>` +
        ghost(432) +
        ghost(526) +
        `</g>` +
        sparks(766, 112, -42, P.g1, 3) +
        sparks(146, 590, 140, P.g2, 2)
      );
    },

    // What to have ready, and the date. { done: 1 } ticks that many of the four boxes.
    checklist: (a, P) => {
      const done = Math.max(0, Math.min(4, Number(a.done ?? 1)));
      const band = P.ground === FLAMBOYAN ? TINTA : FLAMBOYAN;
      let days = '';
      for (let r = 0; r < 2; r++)
        for (let c = 0; c < 6; c++) days += rect(548 + c * 56, 318 + r * 60, 44, 46, 9, r === 1 && c === 3 ? SOL : '#E4DCCD');
      let rows = '';
      for (let i = 0; i < 4; i++) {
        const y = 196 + i * 100;
        rows +=
          (i < done
            ? `${rect(166, y, 66, 66, 13, FLAMBOYAN)}<path d="M183 ${y + 34}l12 12 22-25" fill="none" stroke="${TINTA}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`
            : rect(169.5, y + 3.5, 59, 59, 11, 'none', `stroke="#BDB4A5" stroke-width="7"`)) +
          bar(262, y + 22, 204, '#DDD5C7', 23);
      }
      return (
        `<g transform="rotate(5 716 380)">` +
        rect(512, 190, 396, 350, 30, P.shade, 'transform="translate(0 16)"') +
        sheet(512, 190, 396, 350, 30, P) +
        `<path d="M512 296V220a30 30 0 0 1 30-30H878a30 30 0 0 1 30 30v76z" fill="${band}"/>` +
        rect(588, 150, 30, 92, 15, P.ground === TINTA ? SAL : P.ground === FLAMBOYAN ? SAL : TINTA) +
        rect(802, 150, 30, 92, 15, P.ground === TINTA ? SAL : P.ground === FLAMBOYAN ? SAL : TINTA) +
        days +
        `</g>` +
        sparks(876, 136, -48, P.g1, 3) +
        `<g transform="rotate(-5 320 390)">` +
        rect(110, 116, 420, 520, 28, P.shade, 'transform="translate(-10 18)"') +
        sheet(110, 116, 420, 520, 28, P) +
        rows +
        `</g>`
      );
    },
  };

  /** Each picture's frame in its own drawing (x, y, width, height), so it fills the room it gets. */
  const BOX = {
    counter: [0, 96, 912, 620],
    tap: [0, 20, 912, 664],
    storefront: [10, 4, 892, 688],
    review: [70, 70, 800, 590],
    empty: [96, 60, 720, 580],
    checklist: [68, 52, 888, 630],
  };
  /** Pictures that run off the bottom edge of the card. */
  const BLEED = [];

  function draw(a, ground) {
    const fn = ART[a.type];
    if (!fn) throw new Error(`Unknown picture "${a.type}" (use ${Object.keys(ART).join(', ')})`);
    if (!PAL[ground]) throw new Error(`A cover's ground is ${Object.keys(PAL).join(', ')}; not "${ground}"`);
    const bleed = BLEED.includes(a.type);
    return `<svg class="${bleed ? 'bleed' : ''}" viewBox="${BOX[a.type].join(' ')}" preserveAspectRatio="xMid${bleed ? 'YMax' : 'YMid'} meet" aria-hidden="true">${fn(a, PAL[ground])}</svg>`;
  }

  window.ComposeArt = { draw, TYPES: Object.keys(ART), GROUNDS: Object.keys(PAL) };
})();
