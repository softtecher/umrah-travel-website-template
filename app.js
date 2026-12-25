(() => {
  const { SITE, PACKAGES } = window;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter((c) => c !== null));
    return node;
  };
  const money = (n) => new Intl.NumberFormat(SITE.locale, { style: 'currency', currency: SITE.currency, maximumFractionDigits: 0 }).format(n);
  const dateText = (d) => new Intl.DateTimeFormat(SITE.locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${d}T00:00:00Z`));
  const waLink = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

  /* Pictures are drawn, so the template ships without photos to license. */
  const SCENES = {
    dawn: ['#f7c58a', '#fbe3c0', '#d98a4e', '#a8480f', '#fff4dd', 58],
    day: ['#8fbfe3', '#d6eaf6', '#e2b983', '#b77b3d', '#fffbe8', 36],
    dusk: ['#3c4f86', '#e98a6a', '#6a3f63', '#33254d', '#ffd9a0', 82],
    night: ['#0f2036', '#2a4a70', '#1a3350', '#0a1726', '#f3ead2', 34],
  };
  let uid = 0;
  const arch = (name) => {
    const [top, low, far, near, sun, y] = SCENES[name] ?? SCENES.day;
    const id = `a${++uid}`;
    const stars = name === 'night' ? [[24, 62], [78, 44], [88, 78], [36, 92], [62, 24]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1" fill="#fff"/>`).join('') : '';
    const box = document.createElement('div');
    box.innerHTML = `<svg viewBox="0 0 110 160" aria-hidden="true"><defs>
      <clipPath id="${id}"><path d="M3 160V62C3 34 24 18 55 2c31 16 52 32 52 60v98z"/></clipPath>
      <linearGradient id="${id}g" x2="0" y2="1"><stop stop-color="${top}"/><stop offset=".8" stop-color="${low}"/></linearGradient></defs>
      <g clip-path="url(#${id})"><path fill="url(#${id}g)" d="M0 0h110v160H0z"/>${stars}<circle cx="70" cy="${y}" r="10" fill="${sun}"/>
      <path fill="${far}" d="M0 118l16-7 5 3V92l3-6 3 6v24l12 3c1-13 7-18 14-22 7 4 13 9 14 22l15-4V84l3-8 3 8v28l22 7v41H0z"/>
      <path fill="${near}" d="M0 138c24-13 44 7 66-1 18-7 30-7 44 0v23H0z"/></g></svg>`;
    return box.firstElementChild;
  };

  $$('[data-site]').forEach((n) => { n.textContent = SITE[n.dataset.site]; });
  $$('[data-wa]').forEach((n) => { n.href = waLink(n.dataset.wa); });
  $$('[data-tel]').forEach((n) => { n.textContent = SITE.phone; n.href = `tel:${SITE.phone.replace(/[^+\d]/g, '')}`; });
  $$('[data-mail]').forEach((n) => { n.textContent = SITE.email; n.href = `mailto:${SITE.email}`; });
  document.title = `Umrah, Hajj and tour packages | ${SITE.name}`;
  $('#arches').append(arch('dusk'), arch('dawn'), arch('night'));

  const seatText = (n) => {
    if (n === null) return null;
    if (n === 0) return el('span', { className: 'seats full', textContent: 'Full' });
    return el('span', { className: n <= 6 ? 'seats few' : 'seats', textContent: `${n} ${n === 1 ? 'place' : 'places'} left` });
  };

  const card = (p) => {
    const ask = el('a', { className: 'btn small', href: '#ask', textContent: p.seats === 0 ? 'Join waiting list' : 'Ask about this' });
    ask.addEventListener('click', () => { $('#pack').value = p.id; });
    const price = el('div', { className: 'price', textContent: p.price === null ? 'To be announced' : money(p.price) });
    if (p.price !== null) price.append(el('small', { textContent: 'per person' }));
    const seats = seatText(p.seats);
    return el('article', { className: 'pack' },
      arch(p.scene),
      el('div', {}, el('h3', { textContent: p.title }), el('div', { className: 'meta' },
        p.nights === null ? null : el('span', { textContent: `Leaves ${dateText(p.date)}` }), el('span', { textContent: p.stay }), seats)),
      el('div', { className: 'side' }, price, ask),
      el('details', {}, el('summary', { textContent: 'Day-by-day plan' }),
        el('div', { className: 'plan' },
          el('ol', {}, ...p.days.map(([d, t]) => el('li', {}, el('b', { textContent: d }), el('span', { textContent: t })))),
          el('div', {}, el('b', { textContent: 'Included' }), el('ul', {}, ...p.includes.map((t) => el('li', { textContent: t })))))));
  };

  const show = (type) => {
    const found = PACKAGES.filter((p) => type === 'all' || p.type === type);
    $('#list').replaceChildren(...found.map(card));
    $('#count').textContent = found.length ? `${found.length} ${found.length === 1 ? 'trip' : 'trips'}` : 'No trips here yet. Ask us and we will plan one.';
    $$('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === type)));
  };
  $$('[data-filter]').forEach((b) => b.addEventListener('click', () => show(b.dataset.filter)));
  show('all');

  $('#pack').append(...PACKAGES.map((p) => el('option', { value: p.id, textContent: p.title })), el('option', { value: 'other', textContent: 'Something else' }));

  const form = $('#form');
  const check = (input) => {
    const label = input.closest('label');
    const bad = !input.validity.valid || (input.type !== 'number' && !input.value.trim());
    label.classList.toggle('bad', bad);
    input.setAttribute('aria-invalid', String(bad));
    $('small', label).textContent = bad ? (input.type === 'number' ? `Enter a number from ${input.min} to ${input.max}.` : 'Please enter your name.') : '';
    return !bad;
  };
  const needed = $$('input[required]', form);
  needed.forEach((i) => i.addEventListener('input', () => { if (i.closest('label').classList.contains('bad')) check(i); }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const wrong = needed.filter((i) => !check(i));
    if (wrong.length) { wrong[0].focus(); return; }
    const d = Object.fromEntries(new FormData(form));
    const pack = PACKAGES.find((p) => p.id === d.pack)?.title ?? 'Something else';
    const text = [`Hello, my name is ${d.name.trim()}.`, `Package: ${pack}`, `Travellers: ${d.adults} adults, ${d.children} children`, d.note.trim()].filter(Boolean).join('\n');
    if (e.submitter?.value === 'email') location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(pack)}&body=${encodeURIComponent(text)}`;
    else window.open(waLink(text), '_blank', 'noopener');
  });
})();
