(() => {
  const preferenceKey = 'agamuacode-language';
  const statusText = {
    id: {
      loading: 'Memuat layanan terjemahan…',
      unavailable: 'Terjemahan tidak tersedia. Periksa koneksi internet lalu coba lagi.',
      translating: 'Menerjemahkan halaman…',
    },
    en: {
      loading: 'Loading translation service…',
      unavailable: 'Translation is unavailable. Check your internet connection and try again.',
      translating: 'Translating page…',
    },
  };
  const styleLink = document.createElement('link');
  styleLink.rel = 'stylesheet';
  styleLink.href = '/css/language-toggle.css';
  document.head.appendChild(styleLink);

  const control = document.createElement('div');
  control.className = 'language-control';
  control.setAttribute('role', 'group');
  control.setAttribute('aria-label', 'Pilih bahasa / Choose language');
  control.setAttribute('aria-description', 'Terjemahan English menggunakan Google Translate; teks halaman dikirim ke Google melalui sambungan aman.');
  control.title = 'English translation uses Google Translate. Public page text is sent securely to Google when you choose EN.';
  control.innerHTML = `
    <svg class="language-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9"></circle>
      <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"></path>
    </svg>
    <button class="language-toggle-button" type="button" data-language="id" aria-pressed="true" title="Bahasa Indonesia">ID</button>
    <button class="language-toggle-button" type="button" data-language="en" aria-pressed="false" title="English — Google Translate">EN</button>
    <span class="language-status" role="status" aria-live="polite"></span>
  `;
  const navInner = document.querySelector('.nav-inner');
  const menuButton = navInner?.querySelector('#hamburger');
  if (navInner) {
    if (menuButton) navInner.insertBefore(control, menuButton);
    else navInner.appendChild(control);
  } else {
    control.classList.add('language-control-floating');
    document.body.appendChild(control);
  }

  const widget = document.createElement('div');
  widget.id = 'google_translate_element';
  widget.setAttribute('aria-hidden', 'true');
  document.body.appendChild(widget);

  const buttons = [...control.querySelectorAll('.language-toggle-button')];
  const status = control.querySelector('.language-status');
  let widgetReady = false;
  let pendingEnglish = false;
  let translationTimer;

  const getPreference = () => {
    try {
      return localStorage.getItem(preferenceKey) === 'en' ? 'en' : 'id';
    } catch (error) {
      return 'id';
    }
  };
  const getStatusText = (key) => statusText[getPreference()][key];

  const setPreference = (language) => {
    try {
      localStorage.setItem(preferenceKey, language);
    } catch (error) {
      console.warn('Preferensi bahasa tidak dapat disimpan.', error);
    }
    buttons.forEach((button) => {
      const selected = button.dataset.language === language;
      button.setAttribute('aria-pressed', String(selected));
    });
  };

  const setTranslationCookie = () => {
    document.cookie = 'googtrans=/id/en; path=/; max-age=31536000; SameSite=Lax';
  };

  const clearTranslationCookie = () => {
    document.cookie = 'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax';
    document.cookie = `googtrans=; path=/; domain=${location.hostname}; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax`;
  };

  const requestEnglish = (attempt = 0) => {
    const languageSelect = document.querySelector('.goog-te-combo');
    if (!languageSelect) {
      if (attempt >= 50) {
        status.textContent = getStatusText('unavailable');
        pendingEnglish = false;
        return;
      }
      pendingEnglish = true;
      status.textContent = getStatusText('loading');
      window.setTimeout(() => requestEnglish(attempt + 1), 200);
      return;
    }

    pendingEnglish = false;
    languageSelect.value = 'en';
    languageSelect.dispatchEvent(new Event('change'));
    document.documentElement.lang = 'en';
    status.textContent = getStatusText('translating');
    window.clearTimeout(translationTimer);
    translationTimer = window.setTimeout(() => {
      status.textContent = '';
    }, 5000);
  };

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const language = button.dataset.language;
      const previousLanguage = getPreference();
      setPreference(language);
      if (language === 'id') {
        const translated = document.cookie.split(';').some((cookie) => cookie.trim() === 'googtrans=/id/en');
        clearTranslationCookie();
        document.documentElement.lang = 'id';
        status.textContent = '';
        if (translated || previousLanguage === 'en') window.location.reload();
        return;
      }

      setTranslationCookie();
      if (widgetReady) requestEnglish();
      else {
        pendingEnglish = true;
        status.textContent = getStatusText('loading');
      }
    });
  });

  window.googleTranslateElementInit = () => {
    try {
      new window.google.translate.TranslateElement({
        pageLanguage: 'id',
        includedLanguages: 'id,en',
        autoDisplay: false,
      }, 'google_translate_element');
      widgetReady = true;
      if (pendingEnglish || getPreference() === 'en') requestEnglish();
      window.clearTimeout(widgetLoadTimer);
    } catch (error) {
      status.textContent = getStatusText('unavailable');
      console.error('Layanan terjemahan gagal dimulai.', error);
    }
  };

  const widgetLoadTimer = window.setTimeout(() => {
    if (!widgetReady) status.textContent = getStatusText('unavailable');
  }, 12000);

  const googleScript = document.createElement('script');
  googleScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  googleScript.async = true;
  googleScript.onerror = () => {
    window.clearTimeout(widgetLoadTimer);
    status.textContent = getStatusText('unavailable');
    console.error('Skrip Google Translate tidak dapat dimuat.');
  };
  document.head.appendChild(googleScript);

  setPreference(getPreference());
})();
