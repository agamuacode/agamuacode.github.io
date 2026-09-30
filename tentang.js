/* Halaman Tentang: pendiri, sejarah, motivasi, visi-misi, tujuan, tim.
   Butuh script.js (helper $, esc, api, ico, fail). */
(async () => {
  const box = $('#founder'); if (!box) return;
  let a, team, contact = [];
  try {
    [a, team] = await Promise.all([api('about'), api('team')]);
    contact = await api('contact').catch(() => []);
  } catch { fail(box); $('#about-desc').textContent = ''; return; }

  const initials = (n) => String(n).replace(/,.*$/, '').split(' ').filter(Boolean).map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const list = (arr, fn) => (arr || []).map(fn).join('');
  const hrefOf = (label) => (contact.find((c) => c.label === label) || {}).href;

  /* Pengantar */
  $('#about-desc').textContent = a.description;

  /* Kartu pendiri */
  const f = a.founder;
  if (f) {
    const wa = hrefOf('WhatsApp'), mail = hrefOf('Email');
    box.innerHTML = `
      <div class="fd-photo" style="--h:222">
        <img src="${esc(f.photo)}" alt="Foto ${esc(f.name)}, founder AGAMUA CODE" data-ini="${esc(initials(f.name))}">
        <span class="fd-badge">Founder</span>
        ${f.photo2 ? `<img class="fd-mini" src="${esc(f.photo2)}" alt="" loading="lazy">` : ''}
      </div>
      <div class="fd-body">
        <p class="level">${esc(f.label || 'Pendiri')}</p>
        <h3>${esc(f.name)}</h3>
        <p class="fd-role">${esc(f.title)}</p>
        <p class="fd-bio">${esc(f.bio)}</p>
        <ul class="fd-facts">${list(f.facts, (x) => `<li>${esc(x)}</li>`)}</ul>
        <div class="fd-actions">
          ${wa ? `<a class="btn primary" href="${esc(wa)}" target="_blank" rel="noopener">Hubungi via WhatsApp</a>` : ''}
          ${mail ? `<a class="btn" href="${esc(mail)}">Kirim email</a>` : ''}
        </div>
        ${f.works && f.works.length ? `<div class="fd-works-wrap"><h4>Karya dan proyek</h4><div class="fd-works">${list(f.works, (w) => `<a href="${esc(w.link)}"><img src="${esc(w.image)}" alt="" loading="lazy"><span>${esc(w.title)}</span></a>`)}</div></div>` : ''}
      </div>`;
  } else { box.remove(); }

  /* Sejarah */
  $('#history').innerHTML = list(a.history, (h) => `<li><small>${esc(h.label)}</small><h3>${esc(h.title)}</h3><p>${esc(h.text)}</p></li>`);

  /* Motivasi */
  if (a.motivation) {
    $('#motive-lead').textContent = a.motivation.lead;
    $('#motive').innerHTML = list(a.motivation.points, (p) => `<article class="mot"><span class="mot-ico">${ico(p.icon)}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></article>`);
  }

  /* Visi dan misi */
  $('#about-visi').textContent = a.vision;
  $('#about-misi').innerHTML = list(a.mission, (m) => `<li>${esc(m)}</li>`);

  /* Tujuan di era digital */
  $('#goals').innerHTML = list(a.goals, (g, i) => `<article class="goal"><span class="goal-no">${String(i + 1).padStart(2, '0')}</span><span class="goal-ico">${ico(g.icon)}</span><h3>${esc(g.title)}</h3><p>${esc(g.text)}</p></article>`);

  /* Tim */
  $('#team').innerHTML = list(team, (t) => `
    <article class="card member">
      <div class="m-photo" style="--h:${t.hue}">${t.photo ? `<img src="${esc(t.photo)}" alt="Foto ${esc(t.name)}" loading="lazy" data-ini="${esc(initials(t.name))}">` : `<span>${esc(initials(t.name))}</span>`}</div>
      <div class="m-body">
        <h3>${esc(t.name)}</h3>
        <span class="role">${esc(t.role)}</span>
        <p>${esc(t.bio)}</p>
        <div class="tags">${list(t.skills, (s) => `<span>${esc(s)}</span>`)}</div>
      </div>
    </article>`);

  /* Foto yang gagal dimuat diganti inisial */
  document.addEventListener('error', (e) => {
    const im = e.target;
    if (im.tagName !== 'IMG' || !im.dataset.ini) return;
    const s = document.createElement('span'); s.className = 'ini'; s.textContent = im.dataset.ini;
    im.replaceWith(s);
  }, true);
})();
