/* app.js: landing page. Area check, material wall, bag checklist, item lookup, route board and estimator. */
'use strict';
(function () {
  const { $, $$, esc, money, icon } = UI;
  const options = CONFIG.areas.map((a) => '<option value="' + esc(a.id) + '">' + esc(a.name) + '</option>').join('');

  /* ---------- area check in the hero ---------- */
  const heroArea = $('#hero-area'); heroArea.insertAdjacentHTML('beforeend', options);
  function heroCheck() {
    const a = Quote.area(heroArea.value), out = $('#hero-answer');
    out.innerHTML = a ? icon(a.status === 'available' ? 'circle-check' : 'circle-help') + '<span>' + esc(Quote.areaText(a)) + '</span>' : icon('map-pin') + '<span>Choose an area to see whether it is on a route.</span>';
    $('#hero-go').href = '/pickup' + (a ? '?area=' + a.id : ''); UI.icons();
  }
  heroArea.addEventListener('change', heroCheck); heroCheck();

  /* ---------- material wall ---------- */
  $('#wall').innerHTML = MATERIALS.map((m) => {
    const r = Quote.rate(m.id).indicativeRate;
    return '<article class="sw">' + UI.img(m.image, m.imageAlt, 560, 900) + '<div class="htag"><h3><a href="/material?id=' + m.id + '">' + esc(m.name) + '</a></h3><p>' + esc(m.short) + '</p><p class="lab">' + (r ? money(r) + ' a kg, sample rate' : 'Priced after we see it') + '</p><p class="not">' + icon('x') + '<span>' + esc(m.rejected[0]) + '</span></p></div></article>';
  }).join('');

  /* ---------- check before bagging ---------- */
  const checks = $$('#checks input');
  function count() {
    const n = checks.filter((c) => c.checked).length;
    $('#check-out').textContent = n === checks.length ? 'Ready to bag. One material in each bag.' : n ? n + ' of ' + checks.length + ' done' : 'Tick each one as you go.';
    $('#check-go').hidden = n !== checks.length;
  }
  checks.forEach((c) => c.addEventListener('change', count)); count();

  /* ---------- item lookup ---------- */
  const V = { yes: ['check', 'Yes'], part: ['scissors', 'Partly'], ask: ['message-circle', 'Ask first'], no: ['x', 'No'] };
  let picked = ITEMS[0].name;
  function lookup() {
    const q = $('#item-q').value.trim().toLowerCase(), list = ITEMS.filter((x) => x.name.toLowerCase().includes(q) || (x.material && Quote.material(x.material).name.toLowerCase().includes(q)));
    $('#item-list').innerHTML = list.map((x) => '<button type="button" class="chip" data-item="' + esc(x.name) + '" aria-pressed="' + (x.name === picked) + '">' + esc(x.name) + '</button>').join('');
    $('#item-none').hidden = list.length > 0; if (!list.length) $('#item-ask').href = UI.waLink('Assalamu alaikum, can you collect this: ' + $('#item-q').value.trim().slice(0, 80) + '?');
  }
  function verdict() {
    const x = ITEMS.find((i) => i.name === picked), m = x.material && Quote.material(x.material), v = V[x.verdict];
    $('#verdict').className = 'verdict v-' + x.verdict;
    $('#verdict').innerHTML = '<p class="v-word">' + icon(v[0]) + '<span>' + v[1] + '</span></p><div><h3>' + esc(x.name) + '</h3><p>' + esc(x.why) + '</p>' + (m ? '<a class="textlink" href="/material?id=' + m.id + '">Rules for ' + esc(m.name.toLowerCase()) + '</a>' : '') + '</div>'; UI.icons();
  }
  $('#item-q').addEventListener('input', lookup);
  $('#item-list').addEventListener('click', (e) => { const b = e.target.closest('[data-item]'); if (!b) return; picked = b.dataset.item; $$('[data-item]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); verdict(); });
  lookup(); verdict();

  /* ---------- route board ---------- */
  const week = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu']; let chosen = '';
  const pill = (a) => '<button type="button" class="stop' + (a.status === 'ask' ? ' ask' : '') + '" data-area="' + a.id + '" aria-pressed="' + (a.id === chosen) + '">' + esc(a.name) + '</button>';
  function board() {
    const q = $('#area-q').value.trim().toLowerCase(), s = $('#area-status').value;
    const list = CONFIG.areas.filter((a) => a.name.toLowerCase().includes(q) && (!s || a.status === s)), asks = list.filter((a) => a.status === 'ask');
    if (chosen && !list.some((a) => a.id === chosen)) chosen = '';
    if (!chosen && list.length === 1) chosen = list[0].id;
    $('#area-count').textContent = list.length === 1 ? '1 area' : list.length + ' areas';
    $('#board').hidden = !list.length; $('#area-none').hidden = !!list.length;
    $('#board').innerHTML = week.map((d) => { const on = list.filter((a) => a.days.includes(d)); return '<div class="day' + (on.length ? '' : ' none') + '"><h3>' + Quote.LONG[d] + '</h3><div>' + (on.length ? on.map(pill).join('') : '<span class="muted">No match</span>') + '</div></div>'; }).join('') +
      (asks.length ? '<div class="day wide"><h3>No regular route, ask first</h3><div>' + asks.map(pill).join('') + '</div></div>' : '');
    detail();
  }
  function detail() {
    const a = Quote.area(chosen), el = $('#area-detail');
    el.innerHTML = a ? '<div><h3>' + esc(a.name) + '</h3><p>' + esc(Quote.areaText(a)) + ' ' + esc(a.note) + '</p><p class="lab">Sample pickup charge ' + money(a.charge) + (a.status === 'available' ? ', dropped from ' + CONFIG.pickup.freeFromKg + ' kg' : ', if we can come') + '</p></div><a class="btn btn-primary" href="/pickup?area=' + a.id + '">' + (a.status === 'available' ? 'Request a pickup here' : 'Ask about ' + esc(a.name)) + '</a>'
      : '<p class="muted">Select an area to see its notes and sample charge.</p>';
  }
  $('#area-q').addEventListener('input', board); $('#area-status').addEventListener('change', board);
  $('#board').addEventListener('click', (e) => { const b = e.target.closest('[data-area]'); if (!b) return; chosen = b.dataset.area; $$('.stop').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.area === chosen))); detail(); });
  $('#area-reset').addEventListener('click', () => { $('#area-q').value = ''; $('#area-status').value = ''; board(); $('#area-q').focus(); });
  board();

  /* ---------- estimator ---------- */
  const mat = $('#e-material'), amt = $('#e-amount'), ar = $('#e-area'); let unit = 'bag';
  mat.innerHTML = MATERIALS.map((m) => '<option value="' + m.id + '">' + esc(m.name) + '</option>').join(''); ar.insertAdjacentHTML('beforeend', options);
  amt.value = 3; ar.value = CONFIG.areas[0].id;
  function estimate() {
    const ok = Quote.amountOk(amt.value, unit), err = $('#e-error'), r = Quote.rate(mat.value);
    err.hidden = ok; err.textContent = 'Enter an amount above 0 and up to ' + Quote.max(unit) + (unit === 'kg' ? ' kg.' : ' bags.'); amt.setAttribute('aria-invalid', String(!ok));
    $('#e-hint').textContent = 'We count one packed 50 litre bag of ' + Quote.material(mat.value).name.toLowerCase() + ' as ' + r.bagKg + ' kg.';
    $('#e-slip').innerHTML = Quote.slip(Quote.calc({ unit, area: ar.value, items: ok ? [{ id: mat.value, amount: amt.value }] : [] }));
    $('#e-go').href = '/pickup?' + new URLSearchParams(Object.assign({ material: mat.value, unit }, ok ? { amount: amt.value } : {}, ar.value ? { area: ar.value } : {}));
  }
  [mat, ar].forEach((x) => x.addEventListener('change', estimate)); amt.addEventListener('input', estimate);
  $$('[data-unit]').forEach((b) => b.addEventListener('click', () => { unit = b.dataset.unit; $$('[data-unit]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); estimate(); }));
  $$('[data-updated]').forEach((x) => { x.textContent = CONFIG.ratesUpdated; });
  estimate(); UI.icons();
})();
