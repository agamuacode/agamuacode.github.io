// Skrip bersama untuk semua halaman portfolio.

// ═══ Loader: hanya tampil penuh pada kunjungan pertama dalam satu sesi ═══
(() => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  let seen = false;
  try { seen = sessionStorage.getItem('loaderSeen') === '1'; } catch (e) {}
  if (seen) { loader.classList.add('hidden'); return; }
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      try { sessionStorage.setItem('loaderSeen', '1'); } catch (e) {}
    }, 1200);
  });
})();

// ═══ Hamburger menu ═══
const ham = document.getElementById('hamburger');
const navEl = document.getElementById('navLinks');
ham?.addEventListener('click', () => {
  const open = navEl.classList.toggle('open');
  ham.setAttribute('aria-expanded', open);
});

// ═══ Tautan menu aktif sesuai halaman (body data-page) ═══
const page = document.body.dataset.page;
navEl?.querySelectorAll('a').forEach(a => {
  if (a.dataset.nav === page) {
    a.classList.add('active');
    a.setAttribute('aria-current', 'page');
  }
});

navEl?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navEl.classList.remove('open');
    ham?.setAttribute('aria-expanded', 'false');
  });
});

const partnerTrack = document.getElementById('homePartnersTrack');
const partnerMotionToggle = document.getElementById('homePartnersToggle');
if (partnerTrack && partnerMotionToggle) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    partnerMotionToggle.hidden = true;
  }
  partnerMotionToggle.addEventListener('click', () => {
    const paused = partnerMotionToggle.getAttribute('aria-pressed') !== 'true';
    partnerTrack.classList.toggle('is-paused', paused);
    partnerMotionToggle.setAttribute('aria-pressed', String(paused));
    partnerMotionToggle.setAttribute('aria-label', paused ? 'Lanjutkan pergerakan logo mitra' : 'Jeda pergerakan logo mitra');
    partnerMotionToggle.querySelector('span').textContent = paused ? 'Lanjutkan' : 'Jeda';
    partnerMotionToggle.querySelector('i').classList.toggle('fa-pause', !paused);
    partnerMotionToggle.querySelector('i').classList.toggle('fa-play', paused);
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    navEl?.classList.remove('open');
    ham?.setAttribute('aria-expanded', 'false');
  }
});

// ═══ Scroll-triggered fade-in ═══
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) setTimeout(() => e.target.classList.add('visible'), i * 80);
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade-in').forEach(el => obs.observe(el));

// ═══ Back to Top button ═══
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backBtn.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });
backBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
