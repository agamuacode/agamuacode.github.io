const articles = [
  {
    slug: 'mulai-belajar-web',
    title: 'Mulai Belajar Web: Memahami HTML, CSS, dan JavaScript',
    category: 'Pengembangan Web',
    excerpt: 'Kenali tiga fondasi web dan urutan belajar yang membantu pemula membangun halaman pertamanya.',
    minutes: 6,
    image: '../assets/img/stt-baptis-homepage.jpeg',
    imageAlt: 'Tampilan halaman utama situs STT Baptis di Tanah Papua',
    icon: 'fa-code',
    sections: [
      { heading: 'Tiga teknologi dengan tugas berbeda', text: 'HTML menyusun isi dan struktur halaman. CSS mengatur tata letak serta tampilannya. JavaScript menambahkan perilaku, misalnya tombol interaktif atau data yang dimuat tanpa memuat ulang halaman.' },
      { heading: 'Belajar berurutan lewat proyek kecil', text: 'Mulai dengan satu halaman profil sederhana. Susun judul, paragraf, gambar, dan tautan dengan HTML, lalu rapikan jarak dan warna dengan CSS. Setelah nyaman, tambahkan interaksi kecil menggunakan JavaScript.' },
      { heading: 'Latihan yang membuat kemajuan terlihat', text: 'Buat perubahan kecil, buka hasilnya di browser, lalu perbaiki satu hal setiap kali. Menyimpan versi kerja dengan Git membantu kamu membandingkan perubahan dan kembali ke versi sebelumnya.' },
      { heading: 'Langkah berikutnya', text: 'Saat halaman dasar sudah berjalan, coba buat versi yang nyaman di ponsel, gunakan formulir, dan publikasikan proyek. Proyek sederhana yang selesai memberi dasar kuat untuk belajar lebih jauh.' }
    ]
  },
  {
    slug: 'desain-responsif',
    title: 'Desain Responsif: Membuat Website Nyaman di Ponsel',
    category: 'Pengembangan Web',
    excerpt: 'Prinsip dasar layout fleksibel, gambar adaptif, dan breakpoint agar konten tetap mudah digunakan di berbagai layar.',
    minutes: 7,
    image: '../assets/img/stt-baptis-homepage.jpeg',
    imageAlt: 'Tampilan halaman utama situs STT Baptis di Tanah Papua',
    icon: 'fa-mobile-screen',
    sections: [
      { heading: 'Mulai dari konten dan layar kecil', text: 'Desain responsif bukan sekadar mengecilkan tampilan desktop. Tentukan informasi paling penting, susun agar mudah dibaca pada layar kecil, kemudian lebarkan tata letak saat ruang layar bertambah.' },
      { heading: 'Gunakan ukuran yang fleksibel', text: 'Pilih grid dan kolom yang dapat menyesuaikan ruang, batasi lebar paragraf agar nyaman dibaca, dan pastikan gambar tidak melampaui kontainer. Hindari lebar tetap yang memaksa pengguna menggulir ke samping.' },
      { heading: 'Uji pada ukuran nyata', text: 'Periksa halaman dengan perangkat dan ukuran viewport yang berbeda. Pastikan menu bisa dijangkau, tombol cukup jelas, teks tidak terpotong, dan formulir tetap mudah diisi.' },
      { heading: 'Jadikan aksesibilitas bagian dari responsif', text: 'Berikan fokus keyboard yang terlihat, kontras warna yang cukup, dan label yang jelas. Pengalaman yang baik harus tetap berfungsi untuk pengguna dengan metode interaksi yang berbeda.' }
    ]
  },
  {
    slug: 'javascript-fetch-api',
    title: 'Mengambil Data API dengan Fetch di JavaScript',
    category: 'Pengembangan Web',
    excerpt: 'Pelajari alur permintaan HTTP, penanganan respons, dan cara menampilkan data API dengan lebih tangguh.',
    minutes: 8,
    image: '../assets/img/stt-baptis-homepage.jpeg',
    imageAlt: 'Tampilan halaman utama situs STT Baptis di Tanah Papua',
    icon: 'fa-arrows-rotate',
    sections: [
      { heading: 'Apa yang dilakukan fetch?', text: 'Fetch mengirim permintaan ke sebuah alamat layanan dan memberikan Promise berisi respons. Respons perlu diperiksa statusnya sebelum isinya dibaca sebagai JSON atau format lain.' },
      { heading: 'Tangani proses dan kemungkinan gagal', text: 'Gunakan async/await agar alur mudah diikuti. Tampilkan status memuat ketika menunggu, pesan yang jelas jika permintaan gagal, dan keadaan kosong jika layanan berhasil tetapi tidak memiliki data.' },
      { heading: 'Jaga data yang ditampilkan', text: 'Perlakukan respons sebagai data eksternal. Gunakan textContent untuk teks biasa, validasi nilai yang dibutuhkan, dan hindari memasukkan data tak tepercaya langsung sebagai HTML.' },
      { heading: 'Uji lebih dari satu keadaan', text: 'Coba respons normal, daftar kosong, koneksi terputus, serta status HTTP yang gagal. Tampilan yang tetap memberi petunjuk di semua keadaan akan lebih berguna bagi pengguna.' }
    ]
  },
  {
    slug: 'git-kolaborasi',
    title: 'Git dan GitHub untuk Kolaborasi Proyek',
    category: 'Alat & Kolaborasi',
    excerpt: 'Pahami cara mencatat perubahan, mengelola cabang, dan berbagi pekerjaan dalam proyek bersama.',
    minutes: 6,
    image: '../assets/img/ruang-kerja.jpg',
    imageAlt: 'Ruang kerja untuk mengembangkan dan mendiskusikan proyek digital',
    icon: 'fa-code-branch',
    sections: [
      { heading: 'Simpan riwayat perubahan dengan Git', text: 'Git mencatat perubahan dalam repository lokal. Setiap commit sebaiknya mewakili satu perubahan yang bisa dijelaskan, sehingga riwayat proyek mudah ditinjau.' },
      { heading: 'Gunakan cabang untuk pekerjaan terpisah', text: 'Branch membantu mengerjakan fitur atau perbaikan tanpa mengganggu jalur utama. Setelah perubahan siap, tinjau diff, jalankan pemeriksaan, lalu gabungkan melalui pull request.' },
      { heading: 'Buat kolaborasi lebih mudah ditinjau', text: 'Jelaskan tujuan perubahan, pecah pekerjaan besar menjadi bagian yang terukur, dan sertakan langkah untuk menguji hasilnya. Diskusi yang spesifik membuat masukan lebih mudah ditindaklanjuti.' },
      { heading: 'Kebiasaan aman untuk repository', text: 'Jangan memasukkan kata sandi, token, atau data pribadi ke commit. Simpan konfigurasi rahasia di luar kode dan periksa perubahan sebelum membagikannya.' }
    ]
  },
  {
    slug: 'ai-untuk-organisasi',
    title: 'Memulai Pemanfaatan AI di Organisasi dengan Bertanggung Jawab',
    category: 'Teknologi & AI',
    excerpt: 'Cara memilih pekerjaan yang tepat untuk dibantu AI, melindungi data, dan tetap melibatkan peninjauan manusia.',
    minutes: 7,
    image: '../assets/img/proyek-bpp-pgbp-papua.jpeg',
    imageAlt: 'Contoh proyek digital untuk kebutuhan organisasi di Papua',
    icon: 'fa-wand-magic-sparkles',
    sections: [
      { heading: 'Mulai dari masalah yang spesifik', text: 'Pilih proses berulang yang memiliki tujuan dan ukuran keberhasilan yang jelas. Contohnya membantu menyusun draf atau mengelompokkan pertanyaan umum—bukan langsung menyerahkan keputusan penting kepada sistem.' },
      { heading: 'Tentukan batas data sejak awal', text: 'Tinjau data apa yang akan digunakan dan siapa yang dapat mengaksesnya. Hindari memasukkan informasi pribadi atau rahasia ke layanan yang belum disetujui organisasi.' },
      { heading: 'Tetapkan pemeriksaan manusia', text: 'Hasil AI dapat keliru atau tidak sesuai konteks. Tetapkan orang yang memeriksa keluaran sebelum dipakai, terutama untuk informasi publik, layanan masyarakat, atau keputusan yang berdampak pada seseorang.' },
      { heading: 'Ukur, evaluasi, dan perbaiki', text: 'Uji pada ruang lingkup kecil, catat kesalahan dan manfaatnya, lalu kumpulkan masukan pengguna. Perluas penggunaan hanya jika prosesnya aman dan hasilnya benar-benar membantu.' }
    ]
  },
  {
    slug: 'digitalisasi-layanan-lokal',
    title: 'Merancang Layanan Digital yang Berangkat dari Kebutuhan Lokal',
    category: 'Papua & Komunitas',
    excerpt: 'Pertanyaan penting sebelum membangun website atau sistem informasi untuk komunitas dan organisasi lokal.',
    minutes: 5,
    image: '../assets/img/proyek-kopi-lani-mendek.jpeg',
    imageAlt: 'Salah satu proyek digital untuk usaha lokal di Papua',
    icon: 'fa-map-location-dot',
    sections: [
      { heading: 'Dengarkan calon pengguna', text: 'Mulai dengan memahami siapa yang akan memakai layanan, kendala yang mereka hadapi, perangkat yang tersedia, dan bagaimana mereka mengakses internet. Wawancara singkat dapat mencegah fitur yang tidak dibutuhkan.' },
      { heading: 'Buat versi awal yang mudah diuji', text: 'Susun alur utama dan konten penting terlebih dahulu. Uji prototipe atau versi sederhana bersama pengguna, lalu perbaiki berdasarkan temuan, bukan asumsi.' },
      { heading: 'Pikirkan operasional setelah peluncuran', text: 'Sepakati siapa yang memperbarui informasi, bagaimana permintaan bantuan ditangani, dan bagaimana salinan data dibuat. Sistem yang mudah dirawat lebih berkelanjutan.' },
      { heading: 'Bangun dengan konteks setempat', text: 'Gunakan bahasa yang dipahami pengguna, pertimbangkan keterbatasan koneksi, dan pastikan tampilan berjalan baik pada ponsel. Teknologi bermanfaat ketika sesuai dengan kebutuhan sehari-hari.' }
    ]
  },
  {
    slug: 'beranda-agamua-code',
    path: '/artikel/proyek/beranda-agamua-code/',
    title: 'Beranda AGAMUA CODE: Ruang Digital untuk Komunitas Papua',
    category: 'Proyek Papua',
    excerpt: 'Mengenal beranda AGAMUA CODE yang memperkenalkan komunitas, menampilkan karya, dan membuka jalur untuk terhubung.',
    minutes: 6,
    image: '../assets/img/proyek-beranda-agamuacode.png',
    imageAlt: 'Tangkapan layar tampilan terbaru beranda AGAMUA CODE',
    icon: 'fa-house',
    sections: [
      { heading: 'Pintu masuk ke AGAMUA CODE', text: 'Beranda ini menjadi titik awal untuk mengenal AGAMUA CODE dan kegiatannya. Pengunjung dapat menemukan pengenalan komunitas, menjelajahi karya digital, serta menuju informasi dan kanal kontak.' },
      { heading: 'Karya komunitas ditampilkan dengan jelas', text: 'Bagian proyek menampilkan karya dengan gambar dan ringkasan tersendiri, sehingga pengunjung dapat membedakan proyek komunitas, organisasi, dan kebutuhan lokal. Tautan menuju cerita proyek memberi konteks lebih lanjut.' },
      { heading: 'Navigasi yang mengarahkan pengunjung', text: 'Navigasi utama menghubungkan beranda dengan halaman tentang, layanan, proyek, artikel, dan kontak. Susunan tersebut membantu pengunjung bergerak dari pengenalan menuju informasi yang mereka butuhkan.' },
      { heading: 'Pengalaman lintas ukuran layar', text: 'Tata letak dan kartu proyek menyesuaikan lebar layar melalui aturan responsif. Struktur ini menjaga konten tetap terbaca dan navigasi tetap mudah digunakan pada desktop, tablet, maupun ponsel.' },
      { heading: 'Dibangun untuk terus berkembang', text: 'Beranda berfungsi sebagai gambaran komunitas sekaligus pintu menuju karya yang terus bertambah. Setiap proyek dapat memiliki visual dan cerita sendiri agar portofolio terasa lebih beragam dan mudah dijelajahi.' }
    ]
  },
  {
    slug: 'website-sacode',
    path: '/artikel/proyek/website-sacode/',
    title: 'Website Komunitas SaCode: Ruang Digital untuk Coding di Papua',
    category: 'Proyek Papua',
    excerpt: 'Cerita di balik portal komunitas teknologi dan coding di Tanah Papua, serta peran website sebagai ruang untuk mengenalkan kegiatan dan karya bersama.',
    minutes: 7,
    image: '../img/sacode.png',
    imageAlt: 'Identitas website Komunitas SaCode, komunitas teknologi dan coding di Tanah Papua',
    icon: 'fa-users',
    sections: [
      { heading: 'Konteks: komunitas membutuhkan rumah digital', text: 'Komunitas teknologi tumbuh dari pertemuan, berbagi pengetahuan, dan karya anggotanya. Website Komunitas SaCode hadir sebagai portal digital untuk komunitas teknologi dan coding di Tanah Papua, sekaligus melengkapi interaksi yang berlangsung di ruang komunitas.' },
      { heading: 'Mengenalkan identitas dan informasi komunitas', text: 'Sebuah portal komunitas membantu pengunjung mengenal siapa komunitasnya dan apa yang menjadi fokusnya. Susunan informasi yang jelas memberi titik awal bagi calon anggota, mitra, dan masyarakat yang ingin mengetahui aktivitas coding di Papua.' },
      { heading: 'Konten yang mudah dijelajahi', text: 'Website komunitas sebaiknya memprioritaskan informasi yang paling dibutuhkan pengunjung: pengenalan komunitas, kabar atau kegiatan, serta cara mengikuti perkembangan. Navigasi yang ringkas membantu orang menemukan informasi tanpa harus memahami struktur internal organisasi.' },
      { heading: 'Identitas lokal di ruang digital', text: 'Kehadiran portal seperti ini turut menunjukkan bahwa kegiatan teknologi dan coding berkembang di Tanah Papua. Identitas visual, bahasa yang akrab, dan cerita anggota dapat membuat ruang digital terasa dekat dengan komunitas yang dilayaninya.' },
      { heading: 'Pelajaran dari proyek', text: 'Proyek komunitas yang baik dimulai dengan mendengar kebutuhan pengelola dan calon pengunjung. Setelah informasi utama disepakati, desain dan fitur dapat disusun bertahap agar website mudah dipelihara dan tetap berguna seiring komunitas berkembang.' }
    ]
  },
  {
    slug: 'portal-akademik-sttb',
    path: '/artikel/proyek/portal-akademik-sttb/',
    title: 'Portal Akademik STT Baptis Papua: Menata Informasi Pendidikan',
    category: 'Proyek Papua',
    excerpt: 'Mengenal kolaborasi website dan portal akademik untuk Sekolah Tinggi Teologi Baptis Papua dari kebutuhan informasi hingga pengalaman pengguna.',
    minutes: 8,
    image: '../assets/img/stt-baptis-homepage.jpeg',
    imageAlt: 'Tampilan halaman utama situs STT Baptis di Tanah Papua',
    icon: 'fa-graduation-cap',
    sections: [
      { heading: 'Informasi akademik yang mudah ditemukan', text: 'Lembaga pendidikan memiliki beragam informasi untuk calon mahasiswa, mahasiswa, staf, dan masyarakat. Website profil dan portal akademik STT Baptis Papua menjadi bagian dari upaya menghadirkan informasi institusi serta akses ke layanan akademik dalam ruang digital.' },
      { heading: 'Bedakan website informasi dan portal layanan', text: 'Website institusi berfungsi mengenalkan lembaga dan menyediakan informasi publik. Portal akademik memiliki konteks penggunaan yang lebih terarah sebagai pintu masuk ke layanan akademik. Memahami perbedaan ini membantu menyusun navigasi dan prioritas konten untuk tiap jenis pengunjung.' },
      { heading: 'Rancang berdasarkan kebutuhan pengguna', text: 'Sebelum menentukan halaman atau fitur, petakan siapa yang akan menggunakan website dan informasi apa yang mereka cari. Calon mahasiswa mungkin membutuhkan informasi institusi, sedangkan pengguna portal memerlukan petunjuk akses yang ringkas dan mudah dipahami.' },
      { heading: 'Perhatikan pengalaman lintas perangkat', text: 'Informasi pendidikan sering dicari melalui ponsel. Struktur halaman, ukuran teks, tombol, dan formulir perlu dirancang agar tetap mudah digunakan pada layar kecil. Uji langsung pada beberapa ukuran layar membantu menemukan bagian yang sulit dijangkau atau dibaca.' },
      { heading: 'Kolaborasi dan pemeliharaan', text: 'Website institusi perlu terus diperbarui seiring perubahan informasi. Menentukan penanggung jawab konten, cara meminta pembaruan, dan ruang lingkup portal sejak awal membantu menjaga layanan tetap relevan setelah proyek selesai.' }
    ]
  },
  {
    slug: 'website-kopi-tiom',
    path: '/artikel/proyek/website-kopi-tiom/',
    title: 'Kopi Tiom dan Lani Mendek: Membawa Usaha Lokal ke Ruang Digital',
    category: 'Proyek Papua',
    excerpt: 'Studi kasus website usaha kopi yang merangkum profil, menu, layanan, dan informasi pemesanan untuk memperkenalkan produk lokal.',
    minutes: 7,
    image: '../assets/img/proyek-kopi-tiom.png',
    imageAlt: 'Tampilan website Kopi Tiom dan Kopi Lani Mendek',
    icon: 'fa-mug-hot',
    sections: [
      { heading: 'Cerita produk lokal secara lebih luas', text: 'Kopi Tiom dan Kopi Lani Mendek membawa nama produk lokal ke audiens yang lebih luas. Website memberi ruang bagi usaha untuk menyampaikan profil, memperkenalkan produk, dan memudahkan pengunjung memahami layanan yang ditawarkan.' },
      { heading: 'Informasi penting dalam satu tempat', text: 'Dalam proyek ini, cakupan website meliputi profil, menu kopi, layanan, dan informasi pemesanan. Menyatukan informasi tersebut membantu calon pelanggan menjelajahi pilihan produk dan mengetahui langkah berikutnya tanpa harus mencari keterangan di banyak tempat.' },
      { heading: 'Perjalanan pengunjung yang jelas', text: 'Halaman yang efektif menyajikan pengenalan usaha terlebih dahulu, lalu membantu pengunjung melihat menu dan layanan. Informasi pemesanan perlu ditulis dengan jelas agar orang tahu cara bertanya atau melakukan pemesanan; website tidak perlu menjanjikan fitur transaksi yang tidak menjadi bagian proyek.' },
      { heading: 'Desain untuk pelanggan ponsel', text: 'Banyak pengunjung menemukan usaha lokal melalui ponsel. Karena itu, foto produk, deskripsi menu, dan tautan pemesanan perlu tetap terbaca serta mudah disentuh di layar kecil. Tata letak yang sederhana juga membantu usaha memperbarui konten secara konsisten.' },
      { heading: 'Nilai digitalisasi bagi UMKM', text: 'Website bukan pengganti kualitas produk maupun pelayanan. Ia menjadi saluran tambahan untuk menceritakan usaha, membangun kepercayaan, dan mengarahkan pelanggan pada informasi yang tepat. Isi yang akurat dan mudah diperbarui adalah bagian penting dari manfaat jangka panjangnya.' }
    ]
  }
];

articles.sort((first, second) => Number(second.category === 'Proyek Papua') - Number(first.category === 'Proyek Papua'));

const listView = document.getElementById('articles-list-view');
const detailView = document.getElementById('article-detail-view');
const searchInput = document.getElementById('article-search');
const grid = document.getElementById('articles-grid');
const filters = document.getElementById('articles-filters');
const pagination = document.getElementById('articles-pagination');
const emptyState = document.getElementById('articles-empty');
const articleCategories = [...new Set(articles.map((article) => article.category))];
const articlesPerPage = 9;
let activeCategory = 'Semua topik';
let searchTerm = '';
let currentPage = 1;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function articleHref(article) {
  return article.path || `?baca=${encodeURIComponent(article.slug)}`;
}

function articleRouteAttribute(article) {
  return article.path ? '' : `data-article="${escapeHtml(article.slug)}"`;
}

function articleCard(article) {
  const image = `<img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.imageAlt)}" loading="lazy" />`;
  const href = articleHref(article);
  const routeAttribute = articleRouteAttribute(article);
  return `<article class="articles-card">
    <a class="articles-card-image" href="${escapeHtml(href)}" ${routeAttribute} tabindex="-1" aria-hidden="true">${image}</a>
    <div class="articles-card-copy">
      <h3><a href="${escapeHtml(href)}" ${routeAttribute}>${escapeHtml(article.title)}</a></h3>
      <p>${escapeHtml(article.excerpt)}</p>
      <a class="articles-read-more" href="${escapeHtml(href)}" ${routeAttribute} aria-label="Baca selengkapnya: ${escapeHtml(article.title)}">Baca selengkapnya <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
    </div>
  </article>`;
}

function shareToolbar(article, articleUrl) {
  return `<div class="article-detail-share"><span>Bagikan artikel</span><div class="share-toolbar" data-share-title="${escapeHtml(article.title)}" data-share-url="${escapeHtml(articleUrl)}">
    <a data-share-platform="whatsapp" target="_blank" rel="noopener noreferrer" aria-label="Bagikan melalui WhatsApp"><i class="fa-brands fa-whatsapp" aria-hidden="true"></i></a>
    <a data-share-platform="facebook" target="_blank" rel="noopener noreferrer" aria-label="Bagikan melalui Facebook"><i class="fa-brands fa-facebook-f" aria-hidden="true"></i></a>
    <a data-share-platform="linkedin" target="_blank" rel="noopener noreferrer" aria-label="Bagikan melalui LinkedIn"><i class="fa-brands fa-linkedin-in" aria-hidden="true"></i></a>
    <a data-share-platform="x" target="_blank" rel="noopener noreferrer" aria-label="Bagikan melalui X"><i class="fa-brands fa-x-twitter" aria-hidden="true"></i></a>
    <button type="button" data-share-copy aria-label="Salin tautan artikel"><i class="fa-solid fa-link" aria-hidden="true"></i></button>
    <button type="button" data-share-native aria-label="Bagikan artikel dari perangkat ini"><i class="fa-solid fa-share-nodes" aria-hidden="true"></i></button>
    <span class="share-status" role="status" aria-live="polite"></span>
  </div></div>`;
}

function articleNavigationLink(article, label, direction) {
  if (!article) return `<span class="article-navigation-empty"></span>`;
  const href = articleHref(article);
  const icon = direction === 'previous' ? 'fa-arrow-left' : 'fa-arrow-right';
  return `<a href="${escapeHtml(href)}" ${articleRouteAttribute(article)} class="article-navigation-link article-navigation-${direction}">
    <span><i class="fa-solid ${icon}" aria-hidden="true"></i> ${label}</span><strong>${escapeHtml(article.title)}</strong>
  </a>`;
}

function renderFilters() {
  const categories = ['Semua topik', ...articleCategories];
  filters.innerHTML = categories.map((category) => `<button type="button" data-category="${escapeHtml(category)}" aria-pressed="${activeCategory === category}">${escapeHtml(category)}</button>`).join('');
}

function renderPagination(totalPages) {
  if (totalPages <= 1) {
    pagination.hidden = true;
    pagination.innerHTML = '';
    return;
  }
  pagination.hidden = false;
  const pageButtons = Array.from({ length: totalPages }, (_, index) => {
    const page = index + 1;
    return `<button type="button" data-page="${page}" aria-label="Halaman ${page}" aria-current="${currentPage === page ? 'page' : 'false'}">${page}</button>`;
  }).join('');
  pagination.innerHTML = `<button type="button" data-page="${currentPage - 1}" ${currentPage === 1 ? 'disabled' : ''}>Sebelumnya</button>${pageButtons}<button type="button" data-page="${currentPage + 1}" ${currentPage === totalPages ? 'disabled' : ''}>Berikutnya</button>`;
}

function renderArticles() {
  const query = searchTerm.trim().toLocaleLowerCase('id');
  const visible = articles.filter((article) => {
    const matchesCategory = activeCategory === 'Semua topik' || article.category === activeCategory;
    const body = article.sections.map((section) => `${section.heading} ${section.text}`).join(' ');
    const text = `${article.title} ${article.category} ${article.excerpt} ${body}`.toLocaleLowerCase('id');
    return matchesCategory && (!query || text.includes(query));
  });
  document.getElementById('articles-count').textContent = `${visible.length} artikel`;
  const totalPages = Math.ceil(visible.length / articlesPerPage);
  if (!Number.isInteger(currentPage) || currentPage < 1) currentPage = 1;
  currentPage = Math.min(currentPage, Math.max(totalPages, 1));
  const start = (currentPage - 1) * articlesPerPage;
  grid.innerHTML = visible.slice(start, start + articlesPerPage).map((article) => articleCard(article)).join('');
  emptyState.hidden = visible.length > 0;
  grid.hidden = visible.length === 0;
  renderPagination(totalPages);
  renderFilters();
}

const defaultArticleDescription = document.querySelector('meta[name="description"]').content;
const defaultArticleTitle = document.title;
const defaultArticleImage = document.querySelector('meta[property="og:image"]').content;

function setMetaContent(selector, value) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute('content', value);
}

function updateArticleMetadata(article, articleUrl) {
  const title = article ? `${article.title} — Artikel AGAMUA CODE` : 'Artikel tidak ditemukan — AGAMUA CODE';
  const description = article ? article.excerpt : 'Artikel yang kamu cari tidak tersedia.';
  const image = article ? new URL(article.image, location.href).href : defaultArticleImage;
  document.title = title;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('link[rel="canonical"]').href = articleUrl;
  setMetaContent('meta[property="og:type"]', article ? 'article' : 'website');
  setMetaContent('meta[property="og:url"]', articleUrl);
  setMetaContent('meta[property="og:title"]', title);
  setMetaContent('meta[property="og:description"]', description);
  setMetaContent('meta[property="og:image"]', image);
  setMetaContent('meta[property="og:image:alt"]', article ? article.imageAlt : 'AGAMUA CODE, komunitas teknologi dari Tanah Papua');
  setMetaContent('meta[name="twitter:url"]', articleUrl);
  setMetaContent('meta[name="twitter:title"]', title);
  setMetaContent('meta[name="twitter:description"]', description);
  setMetaContent('meta[name="twitter:image"]', image);
  setMetaContent('meta[name="twitter:image:alt"]', article ? article.imageAlt : 'AGAMUA CODE, komunitas teknologi dari Tanah Papua');

  document.getElementById('dynamic-article-jsonld')?.remove();
  if (!article) return;
  const structuredData = document.createElement('script');
  structuredData.id = 'dynamic-article-jsonld';
  structuredData.type = 'application/ld+json';
  structuredData.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    image,
    mainEntityOfPage: articleUrl,
    author: { '@type': 'Organization', name: 'AGAMUA CODE' },
    publisher: {
      '@type': 'Organization',
      name: 'AGAMUA CODE',
      logo: { '@type': 'ImageObject', url: new URL('/img/agamuacode.png', location.origin).href }
    }
  });
  document.head.append(structuredData);
}

function renderDetail(slug) {
  const article = articles.find((item) => item.slug === slug);
  if (!article) {
    detailView.innerHTML = `<div class="article-not-found"><p class="articles-kicker">Artikel tidak tersedia</p><h1>Halaman yang kamu cari tidak ditemukan.</h1><a href="./" data-back-to-list><i class="fa-solid fa-arrow-left"></i> Kembali ke artikel</a></div>`;
    updateArticleMetadata(null, location.href);
    return;
  }
  const sections = article.sections.map((section) => `<section><h2>${escapeHtml(section.heading)}</h2><p>${escapeHtml(section.text)}</p></section>`).join('');
  const articleUrl = article.path ? new URL(article.path, location.href).href : location.href;
  const articleIndex = articles.indexOf(article);
  const related = articles.filter((item) => item.slug !== article.slug && item.category === article.category).slice(0, 3);
  const recommended = related.length ? related : articles.filter((item) => item.slug !== article.slug).slice(0, 3);
  detailView.innerHTML = `<nav class="article-detail-breadcrumb" aria-label="Breadcrumb"><a href="../">Beranda</a><i class="fa-solid fa-chevron-right" aria-hidden="true"></i><a href="./">Artikel</a><i class="fa-solid fa-chevron-right" aria-hidden="true"></i><span>${escapeHtml(article.title)}</span></nav>
    <header class="article-detail-header"><span class="articles-category">${escapeHtml(article.category)}</span><h1>${escapeHtml(article.title)}</h1>
      <div class="article-detail-meta"><span><i class="fa-regular fa-user" aria-hidden="true"></i> AGAMUA CODE</span><span><i class="fa-regular fa-clock" aria-hidden="true"></i> ${article.minutes} menit membaca</span></div>
    </header>
    <figure class="article-detail-cover"><img src="${escapeHtml(article.image)}" alt="${escapeHtml(article.imageAlt)}" /><figcaption>${escapeHtml(article.imageAlt)}</figcaption></figure>
    <div class="article-detail-body">${sections}
      <aside class="article-detail-note"><i class="fa-solid fa-lightbulb"></i><p>Belajar paling efektif dimulai dari kebutuhan nyata. Coba praktikkan satu langkah kecil dari panduan ini pada proyekmu.</p></aside>
    </div>
    <div class="article-detail-tags" aria-label="Topik artikel"><a href="./?kategori=${encodeURIComponent(article.category)}"><i class="fa-solid fa-tag" aria-hidden="true"></i>${escapeHtml(article.category)}</a><a href="./?kategori=${encodeURIComponent(article.category)}">AGAMUA CODE</a></div>
    ${shareToolbar(article, articleUrl)}
    <nav class="article-detail-navigation" aria-label="Artikel sebelumnya dan berikutnya">
      ${articleNavigationLink(articles[articleIndex - 1], 'Artikel sebelumnya', 'previous')}
      ${articleNavigationLink(articles[articleIndex + 1], 'Artikel berikutnya', 'next')}
    </nav>
    <section class="article-detail-footer"><div><span class="articles-kicker">Hubungi AGAMUA CODE</span><h2>Wujudkan ide digital bersama komunitas Papua.</h2><p>Diskusikan kebutuhan website, sistem, atau proyek digital Anda bersama kami.</p></div><a class="articles-contact-link" href="../kontak/">Hubungi kami <i class="fa-solid fa-arrow-right"></i></a></section>
    <section class="article-related"><div class="articles-section-head"><div><p class="articles-kicker">Lanjutkan membaca</p><h2>Artikel terkait</h2></div></div><div class="articles-card-grid">${recommended.map((item) => articleCard(item)).join('')}</div></section>`;
  updateArticleMetadata(article, articleUrl);
  window.refreshShareToolbars?.(detailView);
}

function renderRoute() {
  const slug = new URLSearchParams(location.search).get('baca');
  const isDetail = Boolean(slug);
  listView.hidden = isDetail;
  detailView.hidden = !isDetail;
  document.body.classList.toggle('article-detail-page', isDetail);
  document.querySelector('.articles-hero').hidden = isDetail;
  if (isDetail) {
    renderDetail(slug);
    window.scrollTo({ top: 0, behavior: 'auto' });
  } else {
    const category = new URLSearchParams(location.search).get('kategori');
    activeCategory = articleCategories.includes(category) ? category : 'Semua topik';
    currentPage = 1;
    const listUrl = new URL('./', location.href).href;
    document.title = defaultArticleTitle;
    document.querySelector('meta[name="description"]').content = defaultArticleDescription;
    document.querySelector('link[rel="canonical"]').href = listUrl;
    setMetaContent('meta[property="og:type"]', 'website');
    setMetaContent('meta[property="og:url"]', listUrl);
    setMetaContent('meta[property="og:title"]', defaultArticleTitle);
    setMetaContent('meta[property="og:description"]', defaultArticleDescription);
    setMetaContent('meta[property="og:image"]', defaultArticleImage);
    setMetaContent('meta[property="og:image:alt"]', 'AGAMUA CODE, komunitas teknologi dari Tanah Papua');
    setMetaContent('meta[name="twitter:url"]', listUrl);
    setMetaContent('meta[name="twitter:title"]', defaultArticleTitle);
    setMetaContent('meta[name="twitter:description"]', defaultArticleDescription);
    setMetaContent('meta[name="twitter:image"]', defaultArticleImage);
    setMetaContent('meta[name="twitter:image:alt"]', 'AGAMUA CODE, komunitas teknologi dari Tanah Papua');
    document.getElementById('dynamic-article-jsonld')?.remove();
    renderArticles();
  }
}

function openArticle(slug) {
  const url = new URL(location.href);
  url.searchParams.set('baca', slug);
  history.pushState({ article: slug }, '', url);
  renderRoute();
}

renderFilters();
renderArticles();

document.getElementById('article-search-form').addEventListener('submit', (event) => event.preventDefault());
searchInput.addEventListener('input', () => {
  searchTerm = searchInput.value;
  currentPage = 1;
  renderArticles();
});

document.getElementById('articles-reset').addEventListener('click', () => {
  activeCategory = 'Semua topik';
  searchTerm = '';
  currentPage = 1;
  searchInput.value = '';
  renderArticles();
});

document.addEventListener('click', (event) => {
  const articleLink = event.target.closest('[data-article]');
  if (articleLink) {
    event.preventDefault();
    openArticle(articleLink.dataset.article);
    return;
  }
  const categoryButton = event.target.closest('[data-category]');
  if (categoryButton) {
    activeCategory = categoryButton.dataset.category;
    currentPage = 1;
    renderArticles();
    return;
  }
  const pageButton = event.target.closest('[data-page]');
  if (pageButton && !pageButton.disabled) {
    const requestedPage = Number(pageButton.dataset.page);
    if (!Number.isInteger(requestedPage) || requestedPage < 1) return;
    currentPage = requestedPage;
    renderArticles();
    return;
  }
  if (event.target.closest('[data-back-to-list]')) {
    event.preventDefault();
    history.pushState({}, '', location.pathname);
    renderRoute();
  }
});

window.addEventListener('popstate', renderRoute);
renderRoute();
