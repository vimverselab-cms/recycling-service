/* quote.js: the estimate and the route calendar in one place. Bad or missing input never gives NaN. */
'use strict';
window.Quote = (function () {
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const LONG = { Sun: 'Sunday', Mon: 'Monday', Tue: 'Tuesday', Wed: 'Wednesday', Thu: 'Thursday', Fri: 'Friday', Sat: 'Saturday' };
  const num = (v) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : 0; };
  const round1 = (n) => Math.round(n * 10) / 10;
  const material = (id) => MATERIALS.find((m) => m.id === id);
  const rate = (id) => CONFIG.rates.find((r) => r.materialId === id) || { indicativeRate: 0, bagKg: 5 };
  const area = (id) => CONFIG.areas.find((a) => a.id === id);
  const max = (unit) => unit === 'kg' ? CONFIG.pickup.maxKg : CONFIG.pickup.maxBags;
  const amountOk = (v, unit) => { const n = Number(v); return v !== '' && v != null && Number.isFinite(n) && n > 0 && n <= max(unit); };

  /* items: [{ id, amount }], unit: "bag" or "kg". net above 0 = we may pay you, below 0 = you may pay us. */
  function calc(o) {
    const unit = o.unit === 'kg' ? 'kg' : 'bag', a = area(o.area);
    const lines = (o.items || []).filter((x) => material(x.id) && num(x.amount)).map((x) => {
      const r = rate(x.id), kg = round1(Math.min(num(x.amount), max(unit)) * (unit === 'kg' ? 1 : num(r.bagKg)));
      return { id: x.id, name: material(x.id).name, amount: num(x.amount), kg, rate: num(r.indicativeRate), value: Math.round(kg * num(r.indicativeRate)) };
    });
    const kg = round1(lines.reduce((s, l) => s + l.kg, 0)), value = lines.reduce((s, l) => s + l.value, 0);
    const free = !!a && a.status === 'available' && kg >= CONFIG.pickup.freeFromKg, charge = a && lines.length && !free ? num(a.charge) : 0;
    return { unit, area: a, lines, kg, value, charge, free: free && lines.length > 0, net: value - charge, unpriced: lines.filter((l) => !l.rate), light: lines.length > 0 && kg < CONFIG.pickup.minKg };
  }
  const say = (q) => q.net > 0 ? 'about ' + UI.money(q.net) + ' to you' : q.net < 0 ? 'about ' + UI.money(-q.net) + ' for you to pay' : 'nothing to pay either way';

  /* Dhaka wall clock, whatever the visitor's own time zone is. */
  const dhaka = (now) => new Date((now || new Date()).toLocaleString('en-US', { timeZone: 'Asia/Dhaka' }));
  function nextDays(id, now, count) {
    const a = area(id); if (!a || a.status !== 'available') return [];
    const t = dhaka(now), out = [];
    for (let i = t.getHours() >= CONFIG.pickup.cutoffHour ? 2 : 1; i <= CONFIG.pickup.daysAhead && out.length < (count || 4); i++) {
      const d = UI.addDays(t, i); if (a.days.includes(DAYS[d.getDay()])) out.push(UI.iso(d));
    }
    return out;
  }
  const dayText = (a) => a.days.map((d) => LONG[d]).join(' and ');
  const areaText = (a) => a.status === 'available' ? a.name + ' is on the sample route: ' + dayText(a) + '.' : a.name + ' has no regular route. Send a request and we will tell you whether we can come.';
  /* The paper slip used on the landing page and the request form. */
  function slip(q) {
    const e = UI.esc, m = UI.money;
    if (!q.lines.length) return '<p class="slip-empty">Add a material and an amount to see the sums.</p>';
    return '<dl class="slip-rows">' + q.lines.map((l) => '<div><dt>' + e(l.name) + '<small>' + (q.unit === 'bag' ? l.amount + (l.amount === 1 ? ' bag, about ' : ' bags, about ') : '') + l.kg + ' kg' + (l.rate ? ' × ' + m(l.rate) : '') + '</small></dt><dd>' + (l.rate ? m(l.value) : 'After we see it') + '</dd></div>').join('') +
      '<div><dt>Pickup charge<small>' + (!q.area ? 'Choose an area' : q.free ? 'Dropped from ' + CONFIG.pickup.freeFromKg + ' kg' : e(q.area.name) + (q.area.status === 'ask' ? ', if we can come' : '')) + '</small></dt><dd>' + (!q.area ? 'Not added yet' : q.charge ? '−' + m(q.charge) : m(0)) + '</dd></div></dl>' +
      '<p class="slip-total"><span>' + (q.net < 0 ? 'You may pay about' : 'We may pay you about') + '</span><strong>' + m(Math.abs(q.net)) + '</strong></p>' +
      (q.light ? '<p class="slip-note">Under ' + CONFIG.pickup.minKg + ' kg is a small load. We may suggest waiting or sharing a pickup with a neighbour.</p>' : '') +
      (q.unpriced.length ? '<p class="slip-note">Electronics are not in the total. We price them after we see them.</p>' : '');
  }
  return { DAYS, LONG, material, rate, area, max, amountOk, calc, say, dhaka, nextDays, dayText, areaText, slip };
})();
