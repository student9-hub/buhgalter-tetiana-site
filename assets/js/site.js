/* Спільний скрипт сайту: мова, меню, контакти, «Про мене», FAQ, вікна й форми заявки.
   Тексти сторінки додаються через window.PAGE_I18N = { uk: {...}, en: {...} } до підключення цього файлу. */
(function () {
  var root = document.documentElement;

  /* ---------- Контакти ----------
     [ЗАПОВНИТИ] Справжні посилання й адреса (ТЗ, розд. 7.9 і 13). Достатньо вписати їх тут —
     усі кнопки на сторінці оновляться самі. Поки значення порожнє, кнопка показана
     як «незабаром» і нікуди не веде, щоб відвідувач не потрапив у чужий чат.
     Приклади: telegram: 'https://t.me/imya', viber: 'viber://chat?number=%2B380…',
               whatsapp: 'https://wa.me/380…', email: 'name@example.com' */
  var CONTACTS = { telegram: '', viber: '', whatsapp: '', email: '' };

  /* [ЗАПОВНИТИ] Адреса обробника заявок (Telegram + email). Поки її немає,
     форма чесно показує помилку надсилання, а не вдавану «успішну» відправку. */
  var FORM_ENDPOINT = '';

  /* ---------- Спільні тексти uk / en (англійська — чернетка перекладу) ---------- */
  var T = {
    uk: {
      skip: 'Перейти до основного змісту', brand: 'Бухгалтер Тетяна', navLabel: 'Головне меню', langLabel: 'Мова', menu: 'Меню',
      navServices: 'Послуги', navPrices: 'Ціни', navSteps: 'Як я працюю', navAbout: 'Про мене', navFaq: 'FAQ', navContacts: 'Контакти',
      ctaPrimary: 'Делегувати бухгалтерію', ctaTelegram: 'Написати в Telegram', request: 'Залишити заявку',
      more: 'Детальніше', less: 'Згорнути', soon: 'незабаром',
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
      docTerms: 'Умови надання послуг', docPrivacy: 'Політика конфіденційності',
      docPending: "Текст документа готується і з'явиться тут найближчим часом."
    },
    en: {
      skip: 'Skip to main content', brand: 'Accountant Tetiana', navLabel: 'Main menu', langLabel: 'Language', menu: 'Menu',
      navServices: 'Services', navPrices: 'Prices', navSteps: 'How I work', navAbout: 'About me', navFaq: 'FAQ', navContacts: 'Contacts',
      ctaPrimary: 'Delegate your bookkeeping', ctaTelegram: 'Message me on Telegram', request: 'Send a request',
      more: 'Read more', less: 'Show less', soon: 'coming soon',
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
      docTerms: 'Terms of service', docPrivacy: 'Privacy policy',
      docPending: 'The document is being prepared and will appear here soon.'
    }
  };
  var page = window.PAGE_I18N || {};
  ['uk', 'en'].forEach(function (l) { var p = page[l] || {}; for (var k in p) T[l][k] = p[k]; });

  var lang = 'uk';
  function t(k) { return T[lang][k] != null ? T[lang][k] : T.uk[k]; }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  var langListeners = [];
  function setLang(next) {
    lang = next;
    root.lang = next;
    if (T[lang].title) document.title = t('title');
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach(function (el) { el.placeholder = t(el.dataset.i18nPh); });
    $$('[data-i18n-alt]').forEach(function (el) { el.alt = t(el.dataset.i18nAlt); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-lang]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.lang === next ? 'true' : 'false'); });
    langListeners.forEach(function (fn) { fn(); });
    try { localStorage.setItem('lang', next); } catch (e) {}
  }
  $$('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  /* ---------- Контакти: посилання з CONTACTS ---------- */
  function applyContacts() {
    $$('[data-contact]').forEach(function (a) {
      var kind = a.dataset.contact;
      var value = CONTACTS[kind];
      var badge = a.querySelector('.soon');
      if (value) {
        a.href = kind === 'email' ? 'mailto:' + value : value;
        a.removeAttribute('aria-disabled');
        a.classList.remove('is-pending');
        if (badge) badge.remove();
      } else {
        a.removeAttribute('href');
        a.setAttribute('aria-disabled', 'true');
        a.classList.add('is-pending');
        if (!badge) { badge = document.createElement('span'); badge.className = 'soon'; a.appendChild(badge); }
        badge.textContent = t('soon');
      }
    });
    // Там, де має бути видно саму адресу пошти, показуємо її замість підпису.
    if (CONTACTS.email) $$('[data-contact-label="email"]').forEach(function (el) { el.textContent = CONTACTS.email; });
  }
  langListeners.push(applyContacts);
  applyContacts();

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

  /* ---------- «Про мене»: Детальніше / Згорнути ---------- */
  var aboutToggle = document.getElementById('about-toggle');
  if (aboutToggle) {
    var aboutMore = document.getElementById(aboutToggle.getAttribute('aria-controls'));
    var aboutLabel = aboutToggle.querySelector('[data-i18n]');
    var syncAbout = function () {
      var open = !aboutMore.hidden;
      aboutToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      aboutLabel.textContent = t(open ? 'less' : 'more');
    };
    aboutToggle.addEventListener('click', function () { aboutMore.hidden = !aboutMore.hidden; syncAbout(); });
    langListeners.push(syncAbout);
  }

  /* ---------- FAQ: одночасно відкрита одна відповідь ----------
     Сучасні браузери роблять це самі через <details name="faq">; тут — запасний варіант. */
  $$('.faq__item').forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (!d.open) return;
      $$('.faq__item').forEach(function (other) { if (other !== d && other.open) other.open = false; });
    });
  });

  /* ---------- Вікна ---------- */
  function anyDialogOpen() { return $$('dialog').some(function (d) { return d.open; }); }
  function openDialog(dlg, opener) {
    dlg._opener = opener || document.activeElement;
    dlg._done = false;
    dlg.showModal();
    root.classList.add('is-locked');
    var close = dlg.querySelector('[data-close]');
    if (close) close.focus();
  }
  // Прибирання після закриття. Викликається і одразу з наших обробників, і з події close
  // (Esc), тож спрацьовує рівно один раз, навіть якщо браузер затримає подію.
  function afterClose(dlg) {
    if (dlg._done) return;
    dlg._done = true;
    if (!anyDialogOpen()) root.classList.remove('is-locked');
    if (dlg._opener && dlg._opener.focus) dlg._opener.focus();
  }
  function closeDialog(dlg) { if (dlg.open) dlg.close(); afterClose(dlg); }
  $$('dialog').forEach(function (dlg) {
    dlg.addEventListener('close', function () { afterClose(dlg); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDialog(dlg); });
    $$('[data-close]', dlg).forEach(function (b) { b.addEventListener('click', function () { closeDialog(dlg); }); });
  });

  $$('[data-open-doc]').forEach(function (b) {
    b.addEventListener('click', function () {
      var dlg = document.getElementById('doc-' + b.dataset.openDoc);
      if (dlg) openDialog(dlg, b);
    });
  });

  /* ---------- Форми заявки (у вікні та в блоці «Контакти») ---------- */
  function send(data) {
    if (!FORM_ENDPOINT) return Promise.reject(new Error('no endpoint'));
    return fetch(FORM_ENDPOINT, { method: 'POST', body: data }).then(function (r) { if (!r.ok) throw new Error(r.status); });
  }

  function initRequest(box) {
    var form = box.querySelector('[data-form]');
    var summary = box.querySelector('[data-summary]');
    var sendError = box.querySelector('[data-send-error]');
    var submit = box.querySelector('[data-submit]');
    var success = box.querySelector('[data-success]');
    var serviceLine = box.querySelector('[data-service-line]');
    var serviceName = box.querySelector('[data-service-name]');
    var currentService = '';

    var rules = [
      { el: form.elements.name,    word: 'wName',    ok: function (el) { return el.value.trim() !== ''; } },
      { el: form.elements.contact, word: 'wContact', ok: function (el) { return el.value.trim() !== ''; } },
      { el: form.elements.consent, word: 'wConsent', ok: function (el) { return el.checked; } }
    ];
    function setError(r, on) {
      var errId = r.el.id + '-error';
      document.getElementById(errId).hidden = !on;
      if (on) { r.el.setAttribute('aria-invalid', 'true'); r.el.setAttribute('aria-describedby', errId); }
      else { r.el.removeAttribute('aria-invalid'); r.el.removeAttribute('aria-describedby'); }
    }
    function setService(key) {
      currentService = key || '';
      // У заявку йде українська назва послуги — так Тетяні зручніше.
      form.elements.service.value = currentService ? T.uk[currentService] : '';
      if (serviceLine) {
        serviceName.textContent = currentService ? t(currentService) : '';
        serviceLine.hidden = !currentService;
      }
    }
    function reset() {
      form.reset();
      rules.forEach(function (r) { setError(r, false); });
      summary.textContent = '';
      sendError.hidden = true;
      submit.disabled = false;
      submit.textContent = t('submit');
      form.hidden = false;
      success.hidden = true;
    }
    function showSuccess() {
      form.hidden = true;
      success.hidden = false;
      box.querySelector('[data-success-title]').focus();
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
    box.querySelector('[data-again]').addEventListener('click', function () {
      var key = currentService;
      reset();
      setService(key);
      form.elements.name.focus();
    });
    langListeners.push(function () {
      if (serviceName && currentService) serviceName.textContent = t(currentService);
      if (!submit.disabled) submit.textContent = t('submit');
    });

    return { reset: reset, setService: setService };
  }

  var dialogBox = null;
  $$('[data-request]').forEach(function (box) {
    var api = initRequest(box);
    if (box.closest('#request-dialog')) dialogBox = api;
  });

  var requestDialog = document.getElementById('request-dialog');
  $$('[data-open-request]').forEach(function (b) {
    b.addEventListener('click', function () {
      dialogBox.reset();
      dialogBox.setService(b.dataset.service);
      openDialog(requestDialog, b);
    });
  });

  try { if (localStorage.getItem('lang') === 'en') setLang('en'); } catch (e) {}
})();
