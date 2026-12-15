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

let homeGalleryGrid = document.getElementById('homeGalleryGrid');
const galleryMenuPages = ['beranda', 'tentang', 'keahlian', 'proyek', 'artikel', 'kontak'];
if (!homeGalleryGrid && galleryMenuPages.includes(page) && !document.body.classList.contains('article-detail-page')) {
  const mainContent = document.querySelector('main');
  if (!mainContent) {
    console.error('Galeri tidak dapat ditampilkan karena elemen main tidak ditemukan.');
  } else {
    const galleryPhotos = [
      { src: '/assets/img/ruang-kerja.jpg', alt: 'Foto ruang kerja komputer' },
      { src: '/assets/img/sacodecode.jpeg', alt: 'Foto kegiatan komunitas SaCode' },
      { src: '/assets/img/galeri/diskusi-tim.jpg', alt: 'Foto diskusi tim' },
      { src: '/assets/img/galeri/presentasi-tim.jpg', alt: 'Foto presentasi tim' },
      { src: '/assets/img/galeri/perencanaan-tim.jpg', alt: 'Foto perencanaan tim' },
      { src: '/assets/img/galeri/kolaborasi-tim.jpg', alt: 'Foto kolaborasi tim' },
    ];
    const galleryCards = galleryPhotos.map((photo, index) => `
      <button class="home-gallery-item" type="button" data-gallery-src="${photo.src}" data-gallery-alt="${photo.alt}" aria-label="Buka foto ${index + 1}">
        <img src="${photo.src}" alt="" loading="lazy" decoding="async" />
      </button>
    `).join('');
    mainContent.insertAdjacentHTML('beforeend', `
      <section class="home-section home-gallery" aria-label="Galeri foto AGAMUA CODE">
        <div class="home-shell"><div class="home-gallery-grid" id="homeGalleryGrid">${galleryCards}</div></div>
      </section>
      <dialog class="home-gallery-dialog" id="homeGalleryDialog" aria-label="Tampilan foto galeri">
        <button class="home-gallery-close" id="homeGalleryClose" type="button" aria-label="Tutup foto"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
        <button class="home-gallery-nav home-gallery-prev" id="homeGalleryPrev" type="button" aria-label="Foto sebelumnya"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i></button>
        <div class="home-gallery-view"><img id="homeGalleryImage" src="" alt="" /></div>
        <button class="home-gallery-nav home-gallery-next" id="homeGalleryNext" type="button" aria-label="Foto berikutnya"><i class="fa-solid fa-chevron-right" aria-hidden="true"></i></button>
      </dialog>
    `);
    homeGalleryGrid = document.getElementById('homeGalleryGrid');
  }
}

if (homeGalleryGrid) {
  const galleryItems = Array.from(homeGalleryGrid.querySelectorAll('.home-gallery-item'));
  const galleryDialog = document.getElementById('homeGalleryDialog');
  const galleryImage = document.getElementById('homeGalleryImage');
  const galleryClose = document.getElementById('homeGalleryClose');
  const galleryPrev = document.getElementById('homeGalleryPrev');
  const galleryNext = document.getElementById('homeGalleryNext');
  let currentGalleryIndex = 0;
  let galleryTrigger = null;

  const showGalleryItem = (index) => {
    currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentGalleryIndex];
    galleryImage.src = item.dataset.gallerySrc;
    galleryImage.alt = item.dataset.galleryAlt;
    galleryPrev.hidden = galleryItems.length < 2;
    galleryNext.hidden = galleryItems.length < 2;
  };

  homeGalleryGrid.addEventListener('click', (event) => {
    const item = event.target.closest('.home-gallery-item');
    if (!item) return;
    galleryTrigger = item;
    showGalleryItem(galleryItems.indexOf(item));
    galleryDialog.showModal();
  });

  galleryClose.addEventListener('click', () => galleryDialog.close());
  galleryPrev.addEventListener('click', () => showGalleryItem(currentGalleryIndex - 1));
  galleryNext.addEventListener('click', () => showGalleryItem(currentGalleryIndex + 1));
  galleryDialog.addEventListener('click', (event) => {
    if (event.target === galleryDialog) galleryDialog.close();
  });
  galleryDialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    galleryDialog.close();
  });
  galleryDialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      galleryDialog.close();
    } else if (event.key === 'ArrowLeft' && galleryItems.length > 1) {
      event.preventDefault();
      showGalleryItem(currentGalleryIndex - 1);
    } else if (event.key === 'ArrowRight' && galleryItems.length > 1) {
      event.preventDefault();
      showGalleryItem(currentGalleryIndex + 1);
    }
  });
  galleryDialog.addEventListener('close', () => {
    galleryTrigger?.focus();
    galleryTrigger = null;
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
