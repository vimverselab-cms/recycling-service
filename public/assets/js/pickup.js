/* pickup.js: household request form with a live estimate, a local draft and the WhatsApp handoff. */
'use strict';
(function () {
  const { $, $$, esc, icon } = UI, K = CONFIG.storageKeys, P = CONFIG.pickup, form = $('#pickup-form');
  let sent = false;
  const radios = (name, list) => list.map((x, i) => '<label class="opt"><input type="radio" name="' + name + '" value="' + esc(x) + '"' + (i ? '' : ' checked') + '><span>' + esc(x) + '</span></label>').join('');
  $('#types').innerHTML = radios('type', P.types);
  $('#windows').innerHTML = radios('window', ['Any time'].concat(P.windows));
  $('#area').insertAdjacentHTML('beforeend', '<optgroup label="On a route">' + CONFIG.areas.filter((a) => a.status === 'available').map((a) => '<option value="' + a.id + '">' + esc(a.name) + '</option>').join('') + '</optgroup><optgroup label="Ask first">' + CONFIG.areas.filter((a) => a.status !== 'available').map((a) => '<option value="' + a.id + '">' + esc(a.name) + '</option>').join('') + '</optgroup>');
  $('#mats').innerHTML = MATERIALS.map((m) => '<div class="mrow" data-row="' + m.id + '"><label><input type="checkbox" id="m-' + m.id + '" data-mat="' + m.id + '"><i class="dot" style="background:' + esc(m.color) + '"></i><span><strong>' + esc(m.name) + '</strong><small>' + esc(m.short) + '</small></span></label><div class="amt" hidden><input class="input" id="a-' + m.id + '" data-amt="' + m.id + '" type="number" inputmode="decimal" min="0" step="any" value="1" aria-label="Amount of ' + esc(m.name.toLowerCase()) + '"><span data-u>bags</span></div></div>').join('');

  const unit = () => form.elements.unit.value === 'kg' ? 'kg' : 'bag';
  const items = () => $$('[data-mat]').filter((x) => x.checked).map((x) => ({ id: x.dataset.mat, amount: $('#a-' + x.dataset.mat).value }));
  const quote = () => Quote.calc({ unit: unit(), area: $('#area').value, items: items().filter((x) => Quote.amountOk(x.amount, unit())) });

  function days(keep) {
    const id = $('#area').value, a = Quote.area(id), list = Quote.nextDays(id), now = keep || (form.elements.date ? form.elements.date.value : '');
    $('#area-note').textContent = a ? Quote.areaText(a) + ' ' + a.note : 'Choose an area to see its route days.';
    $('#days').innerHTML = [['', a && a.status === 'ask' ? 'Whenever you can come' : 'Any route day']].concat(list.map((d) => [d, UI.niceDate(d)])).map((x) => '<label class="opt"><input type="radio" name="date" value="' + x[0] + '"' + (x[0] === (list.includes(now) ? now : '') ? ' checked' : '') + '><span>' + esc(x[1]) + '</span></label>').join('');
  }
  function render() {
    $$('[data-row]').forEach((r) => { const on = $('[data-mat]', r).checked; r.classList.toggle('on', on); $('.amt', r).hidden = !on; $('[data-u]', r).textContent = unit() === 'kg' ? 'kg' : Number($('[data-amt]', r).value) === 1 ? 'bag' : 'bags'; });
    const q = quote(); $('#slip').innerHTML = Quote.slip(q);
    $('[data-bar]').textContent = q.lines.length ? (q.net < 0 ? 'Pay about ' : 'Get about ') + UI.money(Math.abs(q.net)) : 'No estimate yet';
  }
  function save() {
    const v = UI.values(form); delete v.consent;
    const ok = UI.store.set(K.draft, Object.assign(v, { items: items() })); $('#draft').hidden = !ok;
  }

  /* Read the draft back. Only known areas, materials and sane amounts survive. */
  const d = UI.store.get(K.draft, null);
  if (d && typeof d === 'object' && !Array.isArray(d)) {
    ['name', 'phone', 'address', 'note'].forEach((k) => { if (typeof d[k] === 'string') form.elements[k].value = d[k].slice(0, 200); });
    if (Quote.area(d.area)) $('#area').value = d.area;
    if (P.types.includes(d.type)) form.elements.type.value = d.type;
    if (P.windows.includes(d.window)) form.elements.window.value = d.window;
    if (d.unit === 'kg') form.elements.unit.value = 'kg';
    (Array.isArray(d.items) ? d.items : []).forEach((x) => { if (x && Quote.material(x.id)) { $('#m-' + x.id).checked = true; if (Quote.amountOk(x.amount, unit())) $('#a-' + x.id).value = x.amount; } });
    $('#draft').hidden = false;
  }
  if (Quote.area(UI.param('area'))) $('#area').value = UI.param('area');
  if (Quote.material(UI.param('material'))) {
    const id = UI.param('material'), u = UI.param('unit');
    if (u === 'kg' || u === 'bag') form.elements.unit.value = u;
    $('#m-' + id).checked = true; if (Quote.amountOk(UI.param('amount'), unit())) $('#a-' + id).value = UI.param('amount');
  }
  days(d && typeof d === 'object' && typeof d.date === 'string' ? d.date : ''); render();

  form.addEventListener('input', () => { if (!sent) { render(); save(); } });
  form.addEventListener('change', (e) => {
    if (sent) return;
    if (e.target.id === 'area') days();
    render(); save();
    if (e.target.dataset.mat && e.target.checked) { const a = $('#a-' + e.target.dataset.mat); a.focus(); a.select(); }
  });
  $('#draft-clear').addEventListener('click', () => { UI.store.del(K.draft); form.reset(); days(); render(); $('#draft').hidden = true; UI.toast('Draft removed'); $('#area').focus(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault(); if (sent) return;
    const v = UI.values(form), err = [], list = items(), u = unit();
    if (!Quote.area(v.area)) err.push(['area', 'Choose your area']);
    if (!list.length) err.push(['m-' + MATERIALS[0].id, 'Choose at least one material']);
    list.forEach((x) => { if (!Quote.amountOk(x.amount, u)) err.push(['a-' + x.id, Quote.material(x.id).name + ': enter more than 0 and up to ' + Quote.max(u) + (u === 'kg' ? ' kg' : ' bags')]); });
    if (v.date && !Quote.nextDays(v.area).includes(v.date)) err.push(['days', 'That pickup day has passed. Choose another one']);
    if (v.name.length < 2) err.push(['name', 'Enter your name']);
    if (!UI.phoneOk(v.phone)) err.push(['phone', 'Enter an 11 digit mobile number that starts with 01']);
    if (v.address.length < 8) err.push(['address', 'Enter the house, road and flat']);
    if (!v.consent) err.push(['consent', 'Confirm that this is a request, not a booking']);
    if (!UI.report($('#errors'), err)) { if (v.date && err.some((x) => x[0] === 'days')) days(); return; }
    const a = Quote.area(v.area), q = quote(), id = UI.ref(), F = UI.fields;
    const cut = (s, n) => s.length > n ? s.slice(0, Math.max(0, n)) + '…' : s;
    /* Bangla text is long once encoded, so the note is shortened first and the address last. */
    const text = UI.fit((n) => UI.lines('♻️ COLLECTION REQUEST — Ref: ' + id, F(['👤 Name', cut(v.name, 60)], ['📞', UI.cleanPhone(v.phone)]), F(['📍 Area', a.name + (a.status === 'ask' ? ' (ask first)' : '')], ['Address', cut(v.address, n * 16)]), '📦 Type: ' + v.type,
      '🧺 Materials: ' + q.lines.map((l) => l.name + ' ' + (u === 'bag' ? l.amount + (l.amount === 1 ? ' bag' : ' bags') : l.kg + ' kg')).join(', ') + ' · Approx. amount: ' + q.kg + ' kg',
      '🗓️ Preferred window: ' + (v.date ? UI.niceDate(v.date) : a.status === 'ask' ? 'Any day you can come' : 'Any route day') + ', ' + v.window.toLowerCase(),
      '💰 Indicative estimate: ' + Quote.say(q) + (q.unpriced.length ? ', electronics not included' : '') + ' (final acceptance/fee to confirm)', v.note && n > 10 ? '📝 Access: ' + cut(v.note, (n - 10) * 20) : null), 20);
    sent = true; const link = UI.send(text, { ref: id, area: a.id, kg: q.kg }); UI.store.del(K.draft); document.body.classList.remove('has-bar');
    UI.success($('#pickup-view'), { title: 'Your request is ready to send', text: 'Press send in WhatsApp. This is not a booking. We reply to confirm the day, what we can take and any charge.', ref: id, link: link, actions: '<a class="btn btn-ghost" href="/#check">Check your bags</a>' });
  });
  UI.icons();
})();
