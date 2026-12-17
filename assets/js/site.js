/* Спільний скрипт сайту: мова, меню, вікно з формою заявки.
   Тексти сторінки додаються через window.PAGE_I18N = { uk: {...}, en: {...} } до підключення цього файлу. */
(function () {
  var root = document.documentElement;

  /* ---------- Спільні тексти uk / en (англійська — чернетка перекладу) ---------- */
  var T = {
    uk: {
      skip: 'Перейти до основного змісту', brand: 'Бухгалтер Тетяна', navLabel: 'Головне меню', langLabel: 'Мова', menu: 'Меню',
      navServices: 'Послуги', navPrices: 'Ціни', navSteps: 'Як я працюю', navAbout: 'Про мене', navFaq: 'FAQ', navContacts: 'Контакти',
      ctaPrimary: 'Делегувати бухгалтерію', ctaTelegram: 'Написати в Telegram',
      formTitle: 'Заявка на бухгалтерію', close: 'Закрити вікно', serviceLabel: 'Послуга:',
      fName: "Ім'я", fNamePh: 'Як до вас звертатися', fNameErr: 'Напишіть, як до вас звертатися',
      fContact: 'Контакт: телефон або нікнейм у Telegram', fContactPh: '+380… або @nickname', fContactErr: 'Вкажіть телефон або нікнейм у Telegram, щоб я могла відповісти',
      fChannel: "Зручний спосіб зв'язку", fGroup: 'Група ФОП', fGroupPh: 'Оберіть, якщо знаєте', fGroup1: '1 група', fGroup2: '2 група', fGroup3: '3 група', fGroupNone: 'Ще не відкрив(-ла)', fGroupLlc: 'ТОВ',
      fComment: 'Коментар', fCommentPh: 'Коротко про ваш бізнес і запитання',
      fConsent: 'Погоджуюся на обробку персональних даних', fConsentErr: 'Без згоди я не можу прийняти заявку',
      sendErr: 'Не вдалося надіслати заявку. Спробуйте ще раз або напишіть мені в Telegram.',
      submit: 'Надіслати заявку', sending: 'Надсилаю…',
      okTitle: 'Дякую!', okText: 'Відповім протягом години в робочий час (Пн–Пт, 9:00–18:00).', again: 'Надіслати ще одну заявку',
      sumStart: 'Заявку не надіслано: заповніть ', field1: 'поле', fieldN: 'поля', wName: "ім'я", wContact: 'контакт', wConsent: 'згоду на обробку даних',
      stub: 'Розділ готується.'
    },
    en: {
      skip: 'Skip to main content', brand: 'Accountant Tetiana', navLabel: 'Main menu', langLabel: 'Language', menu: 'Menu',
      navServices: 'Services', navPrices: 'Prices', navSteps: 'How I work', navAbout: 'About me', navFaq: 'FAQ', navContacts: 'Contacts',
      ctaPrimary: 'Delegate your bookkeeping', ctaTelegram: 'Message me on Telegram',
      formTitle: 'Bookkeeping request', close: 'Close', serviceLabel: 'Service:',
      fName: 'Name', fNamePh: 'How should I address you', fNameErr: 'Tell me how to address you',
      fContact: 'Contact: phone or Telegram username', fContactPh: '+380… or @nickname', fContactErr: 'Enter a phone number or Telegram username so I can reply',
      fChannel: 'Preferred way to contact you', fGroup: 'Sole proprietor group', fGroupPh: 'Choose if you know', fGroup1: 'Group 1', fGroup2: 'Group 2', fGroup3: 'Group 3', fGroupNone: 'Not registered yet', fGroupLlc: 'LLC',
      fComment: 'Comment', fCommentPh: 'A few words about your business and question',
      fConsent: 'I agree to the processing of my personal data', fConsentErr: 'I can’t accept the request without your consent',
      sendErr: 'The request could not be sent. Please try again or message me on Telegram.',
      submit: 'Send request', sending: 'Sending…',
      okTitle: 'Thank you!', okText: 'I’ll reply within an hour during working hours (Mon–Fri, 9:00–18:00).', again: 'Send another request',
      sumStart: 'The request was not sent: please fill in ', field1: 'field', fieldN: 'fields', wName: 'name', wContact: 'contact', wConsent: 'consent to data processing',
      stub: 'This section is coming soon.'
    }
  };
  var page = window.PAGE_I18N || {};
  ['uk', 'en'].forEach(function (l) { var p = page[l] || {}; for (var k in p) T[l][k] = p[k]; });

  var lang = 'uk';
  function t(k) { return T[lang][k] != null ? T[lang][k] : T.uk[k]; }

  function setLang(next) {
    lang = next;
    root.lang = next;
    if (T[lang].title) document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) { el.alt = t(el.dataset.i18nAlt); });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    document.querySelectorAll('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === next ? 'true' : 'false'); });
    if (currentService) document.getElementById('service-name').textContent = t(currentService);
    try { localStorage.setItem('lang', next); } catch (e) {}
  }
  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  /* ---------- Меню-«бургер» ---------- */
  var burger = document.getElementById('burger');
  var nav = document.getElementById('nav');
  var mqMenu = window.matchMedia('(max-width: 1199px)');
  function closeMenu(focusBack) {
    if (!mqMenu.matches) return;
    nav.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    if (focusBack) burger.focus();
  }
  function syncMenu() {
    if (mqMenu.matches) { nav.hidden = true; burger.setAttribute('aria-expanded', 'false'); }
    else nav.hidden = false;
  }
  burger.addEventListener('click', function () {
    var open = nav.hidden;
    nav.hidden = !open;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !nav.hidden && mqMenu.matches) closeMenu(true);
  });
  if (mqMenu.addEventListener) mqMenu.addEventListener('change', syncMenu);
  syncMenu();

  /* ---------- Вікно з формою ---------- */
  var dlg = document.getElementById('request-dialog');
  var opener = null;
  var currentService = '';
  var form = document.getElementById('request-form');
  var summary = document.getElementById('summary');
  var sendError = document.getElementById('send-error');
  var submit = document.getElementById('submit');
  var success = document.getElementById('success');
  var serviceLine = document.getElementById('service-line');

  var rules = [
    { el: form.elements.name,    err: 'f-name-error',    word: 'wName',    ok: function (el) { return el.value.trim() !== ''; } },
    { el: form.elements.contact, err: 'f-contact-error', word: 'wContact', ok: function (el) { return el.value.trim() !== ''; } },
    { el: form.elements.consent, err: 'f-consent-error', word: 'wConsent', ok: function (el) { return el.checked; } }
  ];
  function setError(r, on) {
    document.getElementById(r.err).hidden = !on;
    if (on) { r.el.setAttribute('aria-invalid', 'true'); r.el.setAttribute('aria-describedby', r.err); }
    else { r.el.removeAttribute('aria-invalid'); r.el.removeAttribute('aria-describedby'); }
  }
  function setService(key) {
    currentService = key || '';
    // У заявку йде українська назва послуги — так Тетяні зручніше.
    form.elements.service.value = currentService ? T.uk[currentService] : '';
    document.getElementById('service-name').textContent = currentService ? t(currentService) : '';
    serviceLine.hidden = !currentService;
  }
  function resetForm() {
    form.reset();
    rules.forEach(function (r) { setError(r, false); });
    summary.textContent = '';
    sendError.hidden = true;
    submit.disabled = false;
    submit.textContent = t('submit');
    form.hidden = false;
    success.hidden = true;
  }

  document.querySelectorAll('[data-open-request]').forEach(function (b) {
    b.addEventListener('click', function () {
      opener = b;
      resetForm();
      setService(b.dataset.service);
      dlg.showModal();
      root.classList.add('is-locked');
      dlg.querySelector('[data-close]').focus();
    });
  });
  dlg.addEventListener('close', function () {
    root.classList.remove('is-locked');
    if (opener) opener.focus();
  });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });

  // [ЗАПОВНИТИ] Адреса обробника заявок (Telegram + email). Поки її немає,
  // форма чесно показує помилку надсилання, а не вдавану «успішну» відправку.
  var FORM_ENDPOINT = '';
  function send(data) {
    if (!FORM_ENDPOINT) return Promise.reject(new Error('no endpoint'));
    return fetch(FORM_ENDPOINT, { method: 'POST', body: data }).then(function (r) { if (!r.ok) throw new Error(r.status); });
  }
  function showSuccess() {
    form.hidden = true;
    success.hidden = false;
    document.getElementById('success-title').focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    sendError.hidden = true;
    if (form.elements.website.value) { showSuccess(); return; } // пастка для ботів

    var bad = rules.filter(function (r) { var invalid = !r.ok(r.el); setError(r, invalid); return invalid; });
    if (bad.length) {
      summary.textContent = t('sumStart') + bad.length + ' ' + (bad.length === 1 ? t('field1') : t('fieldN')) + ' — ' +
        bad.map(function (r) { return t(r.word); }).join(', ') + '.';
      bad[0].el.focus();
      return;
    }
    summary.textContent = '';
    submit.disabled = true;
    submit.textContent = t('sending');
    var data = new FormData(form);
    data.append('lang', lang);
    send(data).then(showSuccess, function () { sendError.hidden = false; }).then(function () {
      submit.disabled = false;
      submit.textContent = t('submit');
    });
  });
  document.getElementById('again').addEventListener('click', function () {
    var key = currentService;
    resetForm();
    setService(key);
    form.elements.name.focus();
  });

  try { if (localStorage.getItem('lang') === 'en') setLang('en'); } catch (e) {}
})();
