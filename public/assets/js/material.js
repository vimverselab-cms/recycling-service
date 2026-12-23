/* material.js: one accepted material, read from ?id= */
'use strict';
(function () {
  const { $, esc, money, icon } = UI, view = $('#material'), m = Quote.material(UI.param('id'));
  const others = (list) => '<ul class="others">' + list.map((x) => '<li><a href="/material?id=' + x.id + '"><i class="dot" style="background:' + esc(x.color) + '"></i><span><strong>' + esc(x.name) + '</strong><small>' + esc(x.short) + '</small></span>' + icon('arrow-right') + '</a></li>').join('') + '</ul>';
  if (!m) {
    document.title = 'Material not found';
    view.innerHTML = '<div class="container nf"><div class="htag big"><h1>No tag for that material</h1><p>The link may be old, or we do not collect it. These are the materials on our sample list.</p><a class="btn btn-ghost" target="_blank" rel="noopener" href="' + esc(UI.waLink('Assalamu alaikum, I am not sure whether you collect this item: ')) + '">' + icon('message-circle') + ' Ask on WhatsApp</a></div>' + others(MATERIALS) + '</div>';
    UI.icons(); return;
  }
  document.title = m.name + ': what we accept and how to sort it';
  const r = Quote.rate(m.id), low = m.name.toLowerCase(), ask = UI.waLink('Assalamu alaikum, I am not sure about an item in ' + low + '. Can I send you a photo?');
  const list = (a, i) => '<ul>' + a.map((x) => '<li>' + icon(i) + '<span>' + esc(x) + '</span></li>').join('') + '</ul>';
  view.innerHTML = '<section class="mat-hero">' + UI.img(m.image, m.imageAlt, 1600, 700) + '<div class="container"><div class="htag big"><nav aria-label="Breadcrumb"><a href="/#materials">All materials</a></nav><h1>' + esc(m.name) + '</h1><p>' + esc(m.short) + '.</p><p class="lab">' + (r.indicativeRate ? 'Sample rate ' + money(r.indicativeRate) + ' a kg. One packed bag is about ' + r.bagKg + ' kg.' : 'No sample rate. We price it after we see it.') + '</p><a class="btn on-tag" href="/pickup?material=' + m.id + '">Request a pickup</a></div></div></section>' +
    '<section class="rules"><div class="container"><div class="yes"><h2>' + icon('check') + 'We take</h2>' + list(m.accepted, 'check') + '</div><div class="no"><h2>' + icon('x') + 'Leave out</h2>' + list(m.rejected, 'x') + '</div></div></section>' +
    '<section class="prep"><div class="container"><div><h2>Get it ready</h2><ol>' + m.preparation.map((x) => '<li>' + esc(x) + '</li>').join('') + '</ol></div><div class="warns"><div class="warn">' + icon('triangle-alert') + '<div><h3>What spoils a bag</h3><p>' + esc(m.contamination) + '</p></div></div><div class="warn plain">' + icon('hand') + '<div><h3>Handling</h3><p>' + esc(m.notes) + '</p></div></div><div class="warn plain">' + icon('camera') + '<div><h3>Not sure about something?</h3><p>Send us a photo before you bag it. It is easier than taking it out again.</p><a class="textlink" target="_blank" rel="noopener" href="' + esc(ask) + '">Ask about an item on WhatsApp</a></div></div></div></div></section>' +
    '<section class="more"><div class="container"><h2>Other materials</h2>' + others(MATERIALS.filter((x) => x !== m)) + '<p class="hint">Rules on this page are samples. The operator checks every bag and makes the final decision at pickup.</p></div></section>' +
    '<div class="action-bar"><span class="lab">' + esc(m.name) + '</span><a class="btn btn-primary btn-sm" href="/pickup?material=' + m.id + '">Request a pickup</a></div>';
  UI.icons();
})();
