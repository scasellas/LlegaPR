// Builds a ReviewsPR social card from its spec: a headline that says the thing, and one device, a
// recognizable scene from an owner's phone, drawn large. The same cards are a still image
// (social-post.html), a carousel's slides, and a Reel's beats (reel.html, where each piece gets
// data-in / data-fx so it can arrive in turn, and the headline comes word by word). Styles:
// compose.css. The logo: logo.js. Fields: Compose.card below.
(function () {
  const esc = (s) =>
    String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  /** A headline's text: a line break in it is kept (write it as \n to choose where a line ends). */
  const br = (s) => esc(s).replace(/\n/g, '<br>');
  const stroke = (d, w = 3.4) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  /** A status is a mark and a word. The marks are drawn, so they look the same on every computer. */
  const MARKS = {
    good: stroke('<path d="M5 12.5l4.6 4.6L19 7.4"/>'),
    fix: stroke('<path d="M12 5v8.4"/><path d="M12 18.6v.2"/>', 3.8),
    missing: stroke('<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>'),
    unknown: stroke('<path d="M8.3 9a3.8 3.8 0 1 1 5.6 3.3c-1.2.7-1.9 1.3-1.9 2.7"/><path d="M12 18.9v.2"/>', 3.2),
  };
  const ICON = {
    handset:
      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>',
    person:
      '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 12c2.2 0 4-1.8 4-4s-1.8-4-4-4-4 1.8-4 4 1.8 4 4 4zm0 2c-2.7 0-8 1.3-8 4v2h16v-2c0-2.7-5.3-4-8-4z"/></svg>',
    sig: '<svg viewBox="0 0 132 28" fill="currentColor"><rect x="0" y="18" width="7" height="10" rx="2"/><rect x="11" y="13" width="7" height="15" rx="2"/><rect x="22" y="7" width="7" height="21" rx="2"/><rect x="33" y="0" width="7" height="28" rx="2"/><rect x="62" y="2" width="58" height="24" rx="7" fill="none" stroke="currentColor" stroke-width="2.5" opacity=".5"/><rect x="66" y="6" width="42" height="16" rx="4"/><rect x="123" y="9" width="4" height="10" rx="2" opacity=".5"/></svg>',
    star: (on) =>
      `<svg class="${on ? 'on' : ''}" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7-6.3-3.4-6.3 3.4 1.3-7L1.8 9.200l7.1-.9z"/></svg>`,
    ticks:
      '<svg viewBox="0 0 34 20" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 10.500l5.500 5.500L19 4"/><path d="M14 14.500l1.500 1.500L27 4"/></svg>',
    arrow: stroke('<path d="M5 12h14M13 6l6 6-6 6"/>', 3),
    bang: stroke('<path d="M12 4.500v9.500"/><path d="M12 19.300v.2"/>', 3.6),
  };
  /** Five stars, `n` of them full. Never typed: the glyph isn't in the brand's fonts. */
  const stars = (n) => {
    const full = Math.max(0, Math.min(5, Math.round(Number(n) || 0)));
    return `<span class="dv-stars" aria-label="${full} de 5">${[0, 1, 2, 3, 4].map((i) => ICON.star(i < full)).join('')}</span>`;
  };
  /** The logo for a ground: logo.svg on light, logo-oscuro on the dark one, white on flamboyán, one ink on sol. */
  const TONE = { night: 'dark', flamboyan: 'flamboyan', sol: 'sol' };
  const logo = (ground, opt) => window.BrandLogo.draw(TONE[ground] || 'light', opt);
  /** The logo's tap waves, large: a dot and three arcs opening from the card's bottom right corner. */
  const waves = () => {
    const arc = (r) => {
      const a0 = ((225 - 43) * Math.PI) / 180,
        a1 = ((225 + 43) * Math.PI) / 180;
      const p = (a) => `${(900 + r * Math.cos(a)).toFixed(1)} ${(900 + r * Math.sin(a)).toFixed(1)}`;
      return `M${p(a0)}A${r} ${r} 0 0 1 ${p(a1)}`;
    };
    return `<svg class="waves" viewBox="0 0 900 900" aria-hidden="true"><circle cx="772" cy="772" r="62" fill="currentColor"/><path d="${[330, 560, 790].map(arc).join('')}" fill="none" stroke="currentColor" stroke-width="124" stroke-linecap="round"/></svg>`;
  };

  // In a Reel, each piece arrives in turn: `at()` stamps the next slot of the beat's clock on it.
  let clock = null;
  const at = (fx, gap = 0.28, base = '') => {
    if (!clock) return '';
    const t = clock.t;
    clock.t += gap;
    return ` data-in="${t.toFixed(2)}" data-fx="${fx}"${base ? ` data-base="${base}"` : ''}`;
  };

  const status = (kind, text, cls = '') =>
    `<span class="st ${kind} ${cls}"><i>${MARKS[kind] ?? ''}</i>${esc(text)}</span>`;
  const initials = (name) =>
    String(name || '')
      .replace(/[^\p{L}\s]/gu, ' ')
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('');
  /** A message's text: line breaks kept, and anything shaped like a link underlined like one. */
  const msg = (s) =>
    esc(s)
      .replace(/\n/g, '<br>')
      .replace(/(^|[\s(>])((?:[a-z0-9-]+\.)+[a-z]{2,}\/[^\s<)]*)/gi, '$1<u>$2</u>');
  const phone = (cls, bar, inner, loop = '') => {
    const rise = at('rise', 0.3); // first, so the pieces inside (built by `inner()`) come after it
    return `<div class="dv-phone"${rise}${loop ? ` data-loop="${loop}"` : ''}><div class="dv-screen ${cls}"><div class="dv-bar ${bar}"><span>9:41</span><i class="dv-island"></i>${ICON.sig}</div>${inner()}</div></div>`;
  };
  /** A torn bottom edge for the paper. */
  const zigzag = (n = 24, d = 22) => {
    const pts = ['0 0', '100% 0', `100% calc(100% - ${d}px)`];
    for (let i = n - 1; i >= 0; i--)
      pts.push(`${(((i + 0.5) / n) * 100).toFixed(2)}% 100%`, `${((i / n) * 100).toFixed(2)}% calc(100% - ${d}px)`);
    return `polygon(${pts.join(',')})`;
  };
  const AVATARS = ['#8a5a44', '#3f6b5c', '#7a4b78', '#3d5a80', '#9a6b1f'];

  /** The devices: one per idea. Each is drawn the way the real thing looks on an owner's phone. */
  const DEVICES = {
    // A call coming in. { caller, line, says, says_label, key: the keypad key the recording asks for, struck out }
    call: (d, loop) =>
      phone(
        'call',
        'on-dark',
        () =>
          `<div class="call-banner"${at('drop')}><span class="av">${ICON.person}</span><span class="who"><small>${esc(d.line || 'Llamada entrante')}</small><b>${esc(d.caller || 'Número desconocido')}</b></span><span class="cb no">${ICON.handset}</span><span class="cb yes">${ICON.handset}</span></div>` +
          (d.says
            ? `<div class="call-says"${at('pop', 0.5)}><small>${esc(d.says_label || 'Dice la grabación')}</small>${esc(d.says)}</div>`
            : '') +
          (d.key
            ? `<div class="call-keys"${at('up', 0.5)}>${['1', '2', '3', '4', '5', '6']
                .map(
                  (k) =>
                    `<span class="${k === String(d.key) ? 'hit' : ''}">${k}${k === String(d.key) ? `<i${at('slam', 0.3)}>${MARKS.missing}</i>` : ''}</span>`,
                )
                .join('')}</div>`
            : ''),
        loop,
      ),
    // A message thread. { name, status, messages: [{ from: me | them, text, time }] }; a message may
    // instead be { day: "lunes" }, the day's label between messages.
    chat: (d, loop) =>
      phone(
        'chat',
        'on-dark',
        () =>
          `<div class="chat-head"><span class="av">${esc(initials(d.name))}</span><span><b>${esc(d.name)}</b><small>${esc(d.status || 'en línea')}</small></span></div><div class="chat-msgs">${(
            d.messages || []
          )
            .map((m) =>
              m.day
                ? `<div class="dv-day"${at('up', 0.35)}>${esc(m.day)}</div>`
                : `<div class="dv-msg ${m.from === 'me' ? 'me' : 'them'}"${at('pop', 0.9)}>${msg(m.text)}<time>${esc(m.time || '')}${m.from === 'me' ? ICON.ticks : ''}</time></div>`,
            )
            .join('')}</div>`,
        loop,
      ),
    // A notice that takes over the screen. { title, text, button }
    notice: (d, loop) =>
      phone(
        'notice',
        'on-light',
        () =>
          `<div class="notice-in"><span class="ico"${at('pop')}>${ICON.bang}</span><h3${at('up')}>${esc(d.title)}</h3>${d.text ? `<p${at('up')}>${esc(d.text)}</p>` : ''}${d.button ? `<span class="nb"${at('pop')}>${esc(d.button)}</span>` : ''}</div>`,
        loop,
      ),
    // The reviews a Customer reads. { title, count, reviews: [{ name, stars: 0 to 5, text, time, color, flag: { status, text } }] }
    reviews: (d, loop) =>
      phone(
        'reviews',
        'on-light',
        () =>
          `<div class="rev-head"><b>${esc(d.title || 'Reseñas')}</b><small>${esc(d.count || '')}</small></div>${(
            d.reviews || []
          )
            .map(
              (m, i) =>
                `<div class="dv-rev ${m.flag ? 'flag' : ''}"${at('up', 0.45)}><span class="av" style="background:${esc(m.color || AVATARS[i % AVATARS.length])}">${esc(initials(m.name))}</span><b>${esc(m.name)}</b><time>${esc(m.time || '')}</time>${m.stars == null ? '' : stars(m.stars)}${m.text ? `<span class="txt">${esc(m.text)}</span>` : ''}${m.flag ? status(m.flag.status, m.flag.text, 'sm') : ''}</div>`,
            )
            .join('')}`,
        loop,
      ),
    // The review box that opens when the stand is tapped. { name, sub, stars: 0 to 5 (0: none chosen
    // yet), text (what is being typed; without it the box shows `placeholder`), button }
    review: (d, loop) =>
      phone(
        'write',
        'on-light',
        () =>
          `<div class="write-in"><div class="biz"><span class="av">${esc(initials(d.name))}</span><span><b>${esc(d.name)}</b><small>${esc(d.sub || 'Publicar en Google')}</small></span></div><div class="starrow"${at('pop', 0.4)}>${stars(d.stars)}</div><div class="box ${d.text ? '' : 'empty'}"${at('up', 0.4)}>${d.text ? `${esc(d.text)}<i class="caret"></i>` : esc(d.placeholder || 'Cuenta cómo te fue')}</div><span class="pub ${d.text || Number(d.stars) ? '' : 'off'}"${at('pop')}>${esc(d.button || 'Publicar')}</span></div>`,
        loop,
      ),
    // A place on the map. { name, rating, reviews, stars: how many of the five are full (default: the
    // rating, rounded), category, status, hours, closed }. Without `rating` the line reads `reviews` alone
    // ("Sin reseñas").
    place: (d, loop) =>
      phone(
        'place',
        'on-light',
        () =>
          `<div class="dv-map"><i class="rd r2"></i><i class="rd r1"></i><span class="pin"><svg viewBox="0 0 48 60">${window.BrandLogo.pin(window.BrandLogo.TONES.light)}</svg></span></div><div class="dv-sheet"><h3>${esc(d.name)}</h3><p class="rate">${d.rating != null && d.rating !== '' ? `<b>${esc(d.rating)}</b> ${stars(d.stars ?? d.rating)} (${esc(d.reviews)})` : `${stars(0)} ${esc(d.reviews || 'Sin reseñas')}`}</p><p class="cat">${esc(d.category)}</p><p class="open ${d.closed ? 'closed' : ''}"${at('up')}><b>${esc(d.status)}</b> · ${esc(d.hours)}</p><p class="acts"><span>Cómo llegar</span><span>Llamar</span><span>Reseñas</span></p></div>`,
        loop,
      ),
    // A slip of paper. { heading, sub, rows: [{ label, value, status }], total: { label, value } }
    receipt: (d) =>
      `<div class="dv-paperwrap"${at('rise', 0.35, 'rotate(-3deg)')}><div class="dv-receipt" style="clip-path:${zigzag()}"><h3>${esc(d.heading)}</h3><p class="sub">${esc(d.sub || '')}</p>${(
        d.rows || []
      )
        .map(
          (r) =>
            `<p class="row"${at('up', 0.35)}><span>${esc(r.label)}</span><i></i>${r.status ? status(r.status, r.value, 'sm') : `<b>${esc(r.value)}</b>`}</p>`,
        )
        .join(
          '',
        )}${d.total ? `<p class="total"><span>${esc(d.total.label)}</span><b>${esc(d.total.value)}</b></p>` : ''}</div></div>`,
  };

  const LAYOUTS = ['scene', 'cover', 'message', 'rows', 'verdict', 'close'];
  const GROUNDS = ['night', 'flamboyan', 'sol', 'paper', 'map', 'chat'];

  /**
   * One card. Fields:
   *   layout: scene | cover | message | rows | verdict | close
   *   ground: night | flamboyan | sol | paper | map      (defaults: scene night, close night, cover night,
   *                                                       the rest paper; a cover: night | flamboyan | sol | paper;
   *                                                       chat: only for a message whose words go in a chat app)
   *   title, title_em                               the headline: plain, then its turn in the serif italic
   *   body                                          one short line under it (hidden on a square scene)
   *   scene:   device { type: call | chat | notice | reviews | review | place | receipt, … },
   *            sign { text, sub }, badge { status, text } stamped on the device, fx: ring (a Reel: the phone rings)
   *   cover:   art { type: counter | tap | storefront | review | empty | checklist, … }: one flat
   *            picture under the headline (art.js). The headline's turn (title_em) sits under it.
   *   message: bubble (the words to say), time, note. The bubble is in the brand's colours;
   *            ground: chat draws it as a chat app's message, for words that are sent in one
   *   rows:    rows [{ status: good | fix | missing | unknown, text }]
   *   verdict: badge { status, text } above the line, optional
   *   close:   button ("Link en la bio"), addr (the address under it: reviewspr.com)
   *   n, total, hint                                a carousel's counter; the cover's swipe hint
   * opt: { reel: true } draws it as a Reel's beat (1080 × 1920, the safe zone, pieces timed).
   */
  function card(c, opt = {}) {
    clock = opt.reel ? { t: 0.1 } : null;
    const layout = c.layout;
    const ground = c.ground || (layout === 'scene' || layout === 'close' || layout === 'cover' ? 'night' : 'paper');
    if (!GROUNDS.includes(ground)) throw new Error(`Unknown ground "${ground}" (use ${GROUNDS.join(', ')})`);
    const counter =
      c.hint && c.n === 1
        ? `<span class="counter hint">${esc(c.hint)}</span>`
        : c.n && c.total
          ? `<span class="counter">${c.n} / ${c.total}</span>`
          : '';
    // A Reel has no corner for the logo (the apps' own chrome sits there): its close carries it.
    const top = opt.reel ? '' : `<header class="top"><p class="brand">${logo(ground)}</p>${counter}</header>`;
    // In a Reel the headline arrives word by word; the next piece doesn't wait for the last word.
    const t0 = clock ? clock.t : 0;
    const say = (s) =>
      clock
        ? String(s ?? '')
            .split('\n')
            .map((line) =>
              line
                .split(/\s+/)
                .filter(Boolean)
                .map((w) => `<i class="w"${at('word', 0.04)}>${esc(w)}</i>`)
                .join(' '),
            )
            .join('<br>')
        : br(s);
    const h = `<h1 class="h ${c.inline ? 'inline' : ''} ${String(c.title || '').length <= 12 ? 'short' : ''}"><span>${say(c.title)}</span>${c.title_em ? ` <em>${clock ? `<span class="hl">${say(c.title_em)}</span>` : say(c.title_em)}</em>` : ''}</h1>`;
    if (clock) clock.t = t0 + (layout === 'scene' || layout === 'cover' ? 0 : 0.3);
    const lede = c.body ? `<p class="lede"${at('up', layout === 'scene' ? 0 : 0.3)}>${esc(c.body)}</p>` : '';
    let inner = '';
    let cls = '';
    if (layout === 'scene') {
      const d = c.device || {};
      if (!DEVICES[d.type]) throw new Error(`Unknown device "${d.type}" (use ${Object.keys(DEVICES).join(', ')})`);
      const device = DEVICES[d.type](d, c.fx === 'ring' ? 'ring' : '');
      const sign = c.sign
        ? `<div class="dv-sign"${at('swing', 0.6, 'rotate(7deg)')}><b>${esc(c.sign.text)}</b>${c.sign.sub ? `<span>${esc(c.sign.sub)}</span>` : ''}</div>`
        : '';
      const badge = c.badge
        ? `<span class="stamp"${at('slam', 0.5, 'rotate(-7deg)')}>${status(c.badge.status, c.badge.text)}</span>`
        : '';
      inner = `${top}<div class="say">${h}${lede}</div><div class="stage">${device}${sign}${badge}</div>`;
    } else if (layout === 'cover') {
      const a = typeof c.art === 'string' ? { type: c.art } : c.art || {};
      const art = window.ComposeArt.draw(a, ground);
      inner = `${top}<div class="say">${h}</div><div class="stage"><div class="art"${at('rise', 0.4)}>${art}</div></div>`;
    } else if (layout === 'message') {
      inner = `${waves()}${top}<div class="mid"><div class="say">${h}${lede}</div><div class="bubblewrap"><div class="dv-msg me"${at('pop', 0.6)}>${msg(c.bubble)}${c.time ? `<time>${esc(c.time)}${ICON.ticks}</time>` : ''}</div>${c.note ? `<p class="note"${at('up')}>${esc(c.note)}</p>` : ''}</div></div>`;
    } else if (layout === 'rows') {
      inner = `${waves()}${top}<div class="mid"><div class="say">${h}${lede}</div><div class="rows">${(c.rows || [])
        .map(
          (r) =>
            `<p class="r"${at('side', 0.75)}><span class="mk ${esc(r.status)}">${MARKS[r.status] ?? ''}</span><span>${esc(r.text)}</span></p>`,
        )
        .join('')}</div></div>`;
    } else if (layout === 'verdict') {
      cls = c.badge ? 'has-badge' : '';
      const badge = c.badge ? `<p class="vbadge"${at('pop', 0.35)}>${status(c.badge.status, c.badge.text)}</p>` : '';
      inner = `${waves()}${top}<div class="mid"><div class="say">${badge}${h}${lede}</div></div>`;
    } else if (layout === 'close') {
      inner = `${waves()}${top}<div class="mid"><div class="closelogo">${logo(ground, { lema: true })}</div><div class="say">${h}${lede}</div><span class="cta-btn"${at('pop', 0.4)}>${esc(c.button || 'Link en la bio')}<i>${ICON.arrow}</i></span><p class="sig"${at('up')}><span class="lema">Que Google lo sepa.</span><span class="addr">${esc(c.addr || 'reviewspr.com')}</span></p></div>`;
    } else {
      throw new Error(`Unknown layout "${layout}" (use ${LAYOUTS.join(', ')})`);
    }
    const square = !opt.reel && (c.height || 1350) <= 1100;
    const out = `<div class="cx g-${ground} l-${layout} ${cls} ${opt.reel ? 'reel' : ''} ${square ? 'sq' : ''}" style="--h:${opt.reel ? 1920 : c.height || 1350}px">${inner}</div>`;
    clock = null;
    return out;
  }

  /** A scene's headline is as big as it can be in three lines while the device keeps half the card
   *  (`keep`, a share of the card's height; a Reel passes the height its safe zone leaves). */
  function fit(root = document, keep = 0.5) {
    const cx = root.querySelector('.cx');
    const stage = cx && cx.querySelector('.stage');
    if (!stage) return;
    const h = cx.querySelector('.h');
    const R = cx.getBoundingClientRect();
    const lines = (el) =>
      el ? Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight)) : 0;
    const [plain, turn] = [h.querySelector('span'), h.querySelector('em')];
    if (cx.classList.contains('l-cover')) {
      // A cover: the headline as big as fits in three lines, then its turn under it, on one line
      // when it can be (it shrinks to get there) and on two when the headline is short.
      // On a square the picture gives the headline more of the card.
      const share = R.height <= 1100 ? Math.min(keep, 0.47) : keep;
      // A line break the writer chose stays the only one: each part on its own line.
      const parts = plain.innerHTML.split('<br>').length;
      const room = () => R.bottom - stage.getBoundingClientRect().top >= R.height * share;
      const wide = () => h.scrollWidth <= h.clientWidth + 1;
      for (const size of [150, 140, 130, 120, 112, 104, 96, 88, 80]) {
        h.style.fontSize = `${size}px`;
        if (lines(plain) > 3 || (parts > 1 && lines(plain) !== parts)) continue;
        for (const [ratio, max] of [
          [0.86, 1],
          [0.78, 1],
          [0.7, 1],
          [0.86, 2],
          [0.78, 2],
        ]) {
          if (turn) turn.style.fontSize = `${ratio}em`;
          if (lines(turn) <= max && lines(plain) + lines(turn) <= 4 && wide() && room()) return;
        }
      }
      return;
    }
    for (const size of [136, 124, 112, 100, 90, 80]) {
      h.style.fontSize = `${size}px`;
      if (
        lines(plain) + lines(turn) <= 3 &&
        h.scrollWidth <= h.clientWidth + 1 &&
        R.bottom - stage.getBoundingClientRect().top >= R.height * keep
      )
        return;
    }
  }

  /** What doesn't fit, for a still card: the renderer stops on any of these. */
  function fitProblems(root = document) {
    const cx = root.querySelector('.cx');
    if (!cx) return [];
    const R = cx.getBoundingClientRect();
    const out = [];
    const say = cx.querySelector('.h').getBoundingClientRect();
    if (say.right > R.right - 60) out.push('the headline runs off the right edge; shorten it');
    const stage = cx.querySelector('.stage');
    if (stage) {
      const room = R.bottom - stage.getBoundingClientRect().top;
      if (room < 430)
        out.push(
          `the headline leaves only ${Math.round(room)} px for the ${cx.classList.contains('l-cover') ? 'picture' : 'device'}; keep it to 2 or 3 lines`,
        );
    } else {
      const bottom = Math.max(
        ...[...cx.querySelectorAll('.say, .rows, .bubblewrap, .cta-btn, .sig')].map(
          (e) => e.getBoundingClientRect().bottom,
        ),
      );
      if (bottom > R.bottom - 70) out.push('the text runs off the bottom; shorten it');
      const first = cx.querySelector('.mid > :first-child:not(.closelogo), .mid > .closelogo + *');
      const top = cx.querySelector('.top');
      if (first && top && first.getBoundingClientRect().top < top.getBoundingClientRect().bottom + 20)
        out.push('the text runs into the logo; shorten it');
    }
    return out;
  }

  window.Compose = { card, fit, fitProblems, waves, LAYOUTS, GROUNDS, DEVICES: Object.keys(DEVICES) };
})();
