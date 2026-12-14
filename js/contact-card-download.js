(() => {
  const preview = document.querySelector('.business-card-preview');
  const status = document.getElementById('contact-card-download-status');
  const buttons = document.querySelectorAll('[data-contact-card-download]');

  if (!preview || !status || buttons.length === 0) {
    throw new Error('Elemen unduhan kartu kontak tidak ditemukan.');
  }

  const cardWidthMm = 85.6;
  const cardHeightMm = 53.98;
  const previewWidth = 960;
  const previewHeight = 297;
  const cardSideWidth = 471;

  function prepareExportClone(clonedDocument) {
    const section = clonedDocument.querySelector('.contact-business-section');
    const clonedPreview = clonedDocument.querySelector('.business-card-preview');

    if (!section || !clonedPreview) {
      throw new Error('Pratinjau kartu tidak tersedia untuk diekspor.');
    }

    section.style.width = '960px';
    section.style.maxWidth = '960px';
    section.style.margin = '0';
    clonedPreview.style.width = '960px';
    clonedPreview.style.maxWidth = 'none';
    clonedPreview.style.gridTemplateColumns = 'repeat(2, minmax(0, 1fr))';
    clonedPreview.style.gap = '18px';
    clonedPreview.style.margin = '0';

    clonedPreview.querySelectorAll('.business-card-side').forEach((card) => {
      card.style.aspectRatio = '1.585 / 1';
    });
    clonedPreview.querySelectorAll('figcaption').forEach((caption) => {
      caption.style.display = 'none';
    });
  }

  async function renderCard(selector) {
    const card = document.querySelector(selector);
    if (!card || typeof window.html2canvas !== 'function') {
      throw new Error('Pustaka ekspor gambar belum tersedia.');
    }

    await document.fonts.ready;
    return window.html2canvas(card, {
      backgroundColor: '#f8fbfd',
      scale: 3,
      useCORS: true,
      width: selector === '.business-card-preview' ? previewWidth : cardSideWidth,
      height: previewHeight,
      windowWidth: 1024,
      windowHeight: 900,
      onclone: prepareExportClone,
    });
  }

  function downloadBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function canvasToBlob(canvas) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (!blob) {
          reject(new Error('Gambar kartu gagal dibuat.'));
          return;
        }
        resolve(blob);
      }, 'image/png');
    });
  }

  async function downloadPng() {
    const canvas = await renderCard('.business-card-preview');
    const blob = await canvasToBlob(canvas);
    downloadBlob(blob, 'kartu-identitas-agamua-code.png');
  }

  async function downloadPdf() {
    const JsPDF = window.jspdf && window.jspdf.jsPDF;
    if (typeof JsPDF !== 'function') {
      throw new Error('Pustaka ekspor PDF belum tersedia.');
    }

    const front = await renderCard('.card-front');
    const back = await renderCard('.card-back');
    const pdf = new JsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: [cardWidthMm, cardHeightMm],
      compress: true,
    });

    pdf.addImage(front.toDataURL('image/jpeg', 0.96), 'JPEG', 0, 0, cardWidthMm, cardHeightMm, undefined, 'FAST');
    pdf.addPage([cardWidthMm, cardHeightMm], 'landscape');
    pdf.addImage(back.toDataURL('image/jpeg', 0.96), 'JPEG', 0, 0, cardWidthMm, cardHeightMm, undefined, 'FAST');
    pdf.save('kartu-identitas-agamua-code.pdf');
  }

  buttons.forEach((button) => {
    button.addEventListener('click', async () => {
      button.disabled = true;
      status.classList.remove('is-error');
      status.textContent = 'Menyiapkan kartu untuk diunduh…';

      try {
        if (button.dataset.contactCardDownload === 'png') {
          await downloadPng();
          status.textContent = 'Kartu PNG depan dan belakang berhasil diunduh.';
        } else if (button.dataset.contactCardDownload === 'pdf') {
          await downloadPdf();
          status.textContent = 'PDF kartu dua sisi berhasil diunduh.';
        } else {
          throw new Error('Format unduhan kartu tidak dikenal.');
        }
      } catch (error) {
        console.error('Gagal mengunduh kartu identitas AGAMUA CODE.', error);
        status.classList.add('is-error');
        status.textContent = 'Unduhan gagal. Periksa koneksi internet, lalu coba lagi.';
      } finally {
        button.disabled = false;
      }
    });
  });
})();
