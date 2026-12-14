(() => {
  const getCanonicalUrl = () => document.querySelector('link[rel="canonical"]')?.href || location.href;

  function refreshShareToolbars(root = document) {
    root.querySelectorAll('.share-toolbar').forEach((toolbar) => {
      const title = toolbar.dataset.shareTitle || document.title;
      const url = toolbar.dataset.shareUrl || getCanonicalUrl();
      const message = `${title} ${url}`;

      toolbar.querySelectorAll('[data-share-platform]').forEach((link) => {
        const platform = link.dataset.sharePlatform;
        const encodedUrl = encodeURIComponent(url);
        const encodedTitle = encodeURIComponent(title);
        const encodedMessage = encodeURIComponent(message);
        const targets = {
          whatsapp: `https://wa.me/?text=${encodedMessage}`,
          facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
          linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
          x: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`
        };
        if (targets[platform]) link.href = targets[platform];
      });

      const nativeShare = toolbar.querySelector('[data-share-native]');
      if (nativeShare) nativeShare.hidden = typeof navigator.share !== 'function';
    });
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return;
      } catch (error) {
        const fallbackError = error;
        if (!copyWithSelection(text)) throw fallbackError;
        return;
      }
    }
    if (!copyWithSelection(text)) throw new Error('Clipboard API tidak tersedia.');
  }

  function copyWithSelection(text) {
    const field = document.createElement('textarea');
    field.value = text;
    field.setAttribute('readonly', '');
    field.style.position = 'fixed';
    field.style.opacity = '0';
    document.body.append(field);
    field.select();
    const copied = document.execCommand('copy');
    field.remove();
    return copied;
  }

  document.addEventListener('click', async (event) => {
    const copyButton = event.target.closest('[data-share-copy]');
    const nativeButton = event.target.closest('[data-share-native]');
    if (!copyButton && !nativeButton) return;

    const toolbar = event.target.closest('.share-toolbar');
    const status = toolbar?.querySelector('.share-status');
    const title = toolbar?.dataset.shareTitle || document.title;
    const url = toolbar?.dataset.shareUrl || getCanonicalUrl();

    if (copyButton) {
      try {
        await copyText(url);
        if (status) status.textContent = 'Tautan berhasil disalin.';
      } catch (error) {
        if (status) status.textContent = 'Tautan tidak dapat disalin. Silakan salin alamat halaman dari bilah alamat.';
      }
      return;
    }

    try {
      await navigator.share({ title, text: title, url });
      if (status) status.textContent = 'Halaman berhasil dibagikan.';
    } catch (error) {
      if (error.name !== 'AbortError' && status) status.textContent = 'Halaman belum dapat dibagikan dari perangkat ini.';
    }
  });

  window.refreshShareToolbars = refreshShareToolbars;
  refreshShareToolbars();
})();
