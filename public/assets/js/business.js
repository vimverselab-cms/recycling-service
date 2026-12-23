/* business.js: recurring collection inquiry for offices, cafes and small shops. */
'use strict';
(function () {
  const { $, $$, esc, icon } = UI, K = CONFIG.storageKeys, form = $('#biz-form'); let sent = false;
  const by = (list, id) => list.find((x) => x.id === id);
  const opts = (name, list, on) => list.map((x) => '<label class="opt"><input type="radio" name="' + name + '" value="' + x.id + '"' + (x.id === on ? ' checked' : '') + '><span>' + esc(x.name) + '</span></label>').join('');
  $('#kinds').innerHTML = opts('kind', BUSINESS_TYPES, 'office');
  $('#streams').innerHTML = MATERIALS.map((m) => '<label class="opt"><input type="checkbox" id="s-' + m.id + '" data-stream="' + m.id + '"><span><i class="dot" style="background:' + esc(m.color) + '"></i>' + esc(m.name) + '</span></label>').join('');
  $('#cadences').innerHTML = opts('cadence', CADENCES, 'weekly'); $('#containers').innerHTML = opts('containers', CONTAINERS, 'none');
  $('#area').insertAdjacentHTML('beforeend', CONFIG.areas.map((a) => '<option value="' + a.id + '">' + esc(a.name) + (a.status === 'ask' ? ' (ask first)' : '') + '</option>').join(''));
  const streams = () => $$('[data-stream]').filter((x) => x.checked).map((x) => x.dataset.stream);
  const kgOk = (v) => v !== '' && Number.isFinite(Number(v)) && Number(v) > 0 && Number(v) <= 2000;
  function preset(id) { const b = by(BUSINESS_TYPES, id); if (!b) return; $$('[data-stream]').forEach((x) => { x.checked = b.streams.includes(x.dataset.stream); }); $('#kg').value = b.kg; form.elements.cadence.value = b.cadence; form.elements.containers.value = b.containers; }
  function render() {
    const v = UI.values(form), k = by(BUSINESS_TYPES, v.kind), c = by(CADENCES, v.cadence), list = streams(), a = Quote.area(v.area), ok = kgOk(v.kg);
    $('#kind-note').textContent = k.note;
    $('#sheet').innerHTML = '<dl class="slip-rows">' + [['Place', k.name], ['Streams', list.length ? list.map((x) => Quote.material(x).name).join(', ') : 'None chosen'], ['Visits', c.name + ', about ' + c.visits + ' a month'], ['Each visit', ok ? Number(v.kg) + ' kg' : 'Enter a weight'], ['Containers', by(CONTAINERS, v.containers).name], ['Area', a ? a.name : 'Not chosen']].map((r) => '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>').join('') + '</dl><p class="slip-total"><span>Roughly, in a month</span><strong>' + (ok ? (Number(v.kg) * c.visits).toLocaleString('en-IN') + ' kg' : '0 kg') + '</strong></p>';
  }
  const d = UI.store.get(K.business, null);
  if (d && typeof d === 'object' && !Array.isArray(d) && by(BUSINESS_TYPES, d.kind)) {
    form.elements.kind.value = d.kind; preset(d.kind);
    if (Array.isArray(d.streams)) $$('[data-stream]').forEach((x) => { x.checked = d.streams.includes(x.dataset.stream); });
    if (by(CADENCES, d.cadence)) form.elements.cadence.value = d.cadence; if (by(CONTAINERS, d.containers)) form.elements.containers.value = d.containers;
    if (kgOk(d.kg)) $('#kg').value = d.kg; if (Quote.area(d.area)) $('#area').value = d.area;
    ['business', 'name', 'phone', 'address', 'note'].forEach((n) => { if (typeof d[n] === 'string') form.elements[n].value = d[n].slice(0, 300); }); $('#draft').hidden = false;
  } else preset('office');
  render();
  const save = () => { const v = UI.values(form); delete v.consent; $('#draft').hidden = !UI.store.set(K.business, Object.assign(v, { streams: streams() })); };
  form.addEventListener('input', (e) => { if (sent) return; if (e.target.name === 'kind') preset(e.target.value); render(); save(); });
  $('#draft-clear').addEventListener('click', () => { UI.store.del(K.business); form.reset(); preset('office'); render(); $('#draft').hidden = true; UI.toast('Draft removed'); $('#business').focus(); });
  form.addEventListener('submit', (e) => {
    e.preventDefault(); if (sent) return;
    const v = UI.values(form), err = [], list = streams(), a = Quote.area(v.area);
    if (v.business.length < 2) err.push(['business', 'Enter the business name']);
    if (!list.length) err.push(['s-' + MATERIALS[0].id, 'Choose at least one material stream']);
    if (!kgOk(v.kg)) err.push(['kg', 'Enter a weight above 0 and up to 2,000 kg']);
    if (!a) err.push(['area', 'Choose the service area']);
    if (v.address.length < 8) err.push(['address', 'Enter the address of the premises']);
    if (v.name.length < 2) err.push(['name', 'Enter a contact person']);
    if (!UI.phoneOk(v.phone)) err.push(['phone', 'Enter an 11 digit mobile number that starts with 01']);
    if (!v.consent) err.push(['consent', 'Confirm that this is an inquiry, not a contract']);
    if (!UI.report($('#errors'), err)) return;
    const id = UI.ref(), F = UI.fields, c = by(CADENCES, v.cadence), cut = (s, n) => s.length > n ? s.slice(0, Math.max(0, n)) + '…' : s;
    const text = UI.fit((n) => UI.lines('🏢 BUSINESS COLLECTION INQUIRY — Ref: ' + id, F(['🏷️ Business', cut(v.business, 60)], ['Type', by(BUSINESS_TYPES, v.kind).name]), F(['👤 Contact', cut(v.name, 60)], ['📞', UI.cleanPhone(v.phone)]), F(['📍 Area', a.name + (a.status === 'ask' ? ' (ask first)' : '')], ['Address', cut(v.address, n * 16)]),
      '🧺 Streams: ' + list.map((x) => Quote.material(x).name).join(', '), F(['🗓️ Requested cadence', c.name], ['Approx. per visit', Number(v.kg) + ' kg']), '📦 Containers: ' + by(CONTAINERS, v.containers).name, v.note && n > 10 ? '📝 Access: ' + cut(v.note, (n - 10) * 20) : null, 'Terms, schedule and fees to be agreed.'), 20);
    sent = true; const link = UI.send(text, { ref: id, business: true }); UI.store.del(K.business);
    UI.success($('#biz-view'), { title: 'Your inquiry is ready to send', text: 'Press send in WhatsApp. No schedule or contract exists until both sides agree to it in writing.', ref: id, link: link, actions: '<a class="btn btn-ghost" href="/">Back to home</a>' });
  });
  UI.icons();
})();
