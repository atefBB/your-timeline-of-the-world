// ===== Internationalization: English & Arabic =====
const LANG = { EN: 'en', AR: 'ar' };
let currentLang = LANG.EN;

const TRANSLATIONS = {
  en: {
    'app.title': 'Your Timeline of the World',
    'app.subtitle': 'Enter your birth date and explore the history that unfolded around you',
    'explore.btn': 'Explore Timeline',
    'events.label': 'events',
    'filter.all': 'All',
    'filter.politics': 'Politics',
    'filter.science': 'Science',
    'filter.technology': 'Tech',
    'filter.culture': 'Culture',
    'filter.disasters': 'Disasters',
    'filter.sports': 'Sports',
    'filter.space': 'Space',
    'category.politics': 'political',
    'category.science': 'science',
    'category.technology': 'technology',
    'category.culture': 'culture',
    'category.disasters': 'disaster',
    'category.sports': 'sports',
    'category.space': 'space',
    'today': 'Today',
    'today.prefix': '\u2014 Today',
    'today.description': 'You are here. The timeline of history continues to unfold every moment.',
    'error.no_date': 'Please select your birth date.',
    'error.future_date': 'Birth date cannot be in the future.',
    'error.too_old': 'Our historical events database only covers from 1900 onward. Please try a birth date after 1880 for a richer timeline.',
    'error.few_events': 'Our events database starts from {year}. You will see very few events. Consider a later date for a fuller experience.',
    'error.no_events_period': 'No events found in our database for this time period. Events are available from 1900 onward.',
    'error.no_category_events': 'No {label} events in your lifetime. Try a different category.',
    'error.no_events': 'No events found for this period.',
    'error.no_history': 'No historical events found in our database for this time period. Events are available from 1900 to today. Try a different date.',
    'footer.text': 'Data compiled from historical records \u00b7 Events shown from 1900 to present',
    'console.loaded': 'Timeline App loaded. Enter your birth date to explore history.',
    'lang.switch': '\u0627\u0644\u0639\u0631\u0628\u064a\u0629',
    'lang.switch.label': 'Switch to Arabic',
    'stats.years': '{start} \u2014 {end}',
  },
  ar: {
    'app.title': '\u0627\u0644\u062C\u062F\u0648\u0644 \u0627\u0644\u0632\u0645\u0646\u064A \u0644\u0639\u0627\u0644\u0645\u0643',
    'app.subtitle': '\u0623\u062F\u062E\u0644 \u062A\u0627\u0631\u064A\u062E \u0645\u064A\u0644\u0627\u062F\u0643 \u0648\u0627\u0643\u062A\u0634\u0641 \u0627\u0644\u0623\u062D\u062F\u0627\u062B \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629 \u0645\u0646\u0630 \u0648\u0644\u0627\u062F\u062A\u0643 \u062D\u062A\u0649 \u0627\u0644\u064A\u0648\u0645',
    'explore.btn': '\u0627\u0633\u062A\u0643\u0634\u0641 \u0627\u0644\u062C\u062F\u0648\u0644 \u0627\u0644\u0632\u0645\u0646\u064A',
    'events.label': '\u062D\u062F\u062B',
    'filter.all': '\u0627\u0644\u0643\u0644',
    'filter.politics': '\u0627\u0644\u0633\u064A\u0627\u0633\u0629',
    'filter.science': '\u0627\u0644\u0639\u0644\u0648\u0645',
    'filter.technology': '\u0627\u0644\u062A\u0642\u0646\u064A\u0629',
    'filter.culture': '\u0627\u0644\u062B\u0642\u0627\u0641\u0629',
    'filter.disasters': '\u0627\u0644\u0643\u0648\u0627\u0631\u062B',
    'filter.sports': '\u0627\u0644\u0631\u064A\u0627\u0636\u0629',
    'filter.space': '\u0627\u0644\u0641\u0636\u0627\u0621',
    'category.politics': '\u0633\u064A\u0627\u0633\u064A\u0629',
    'category.science': '\u0639\u0644\u0645\u064A\u0629',
    'category.technology': '\u062A\u0642\u0646\u064A\u0629',
    'category.culture': '\u062B\u0642\u0627\u0641\u064A\u0629',
    'category.disasters': '\u0643\u0627\u0631\u062B\u064A\u0629',
    'category.sports': '\u0631\u064A\u0627\u0636\u064A\u0629',
    'category.space': '\u0641\u0636\u0627\u0626\u064A\u0629',
    'today': '\u0627\u0644\u064A\u0648\u0645',
    'today.prefix': '\u2014 \u0627\u0644\u064A\u0648\u0645',
    'today.description': '\u0623\u0646\u062A \u0647\u0646\u0627. \u0645\u0633\u064A\u0631\u0629 \u0627\u0644\u062A\u0627\u0631\u064A\u062E \u0645\u0633\u062A\u0645\u0631\u0629 \u0641\u064A \u0627\u0644\u062A\u0643\u0634\u0641 \u0643\u0644 \u0644\u062D\u0638\u0629.',
    'error.no_date': '\u0627\u0644\u0631\u062C\u0627\u0621 \u0627\u062E\u062A\u064A\u0627\u0631 \u062A\u0627\u0631\u064A\u062E \u0645\u064A\u0644\u0627\u062F\u0643.',
    'error.future_date': '\u0644\u0627 \u064A\u0645\u0643\u0646 \u0623\u0646 \u064A\u0643\u0648\u0646 \u062A\u0627\u0631\u064A\u062E \u0627\u0644\u0645\u064A\u0644\u0627\u062F \u0641\u064A \u0627\u0644\u0645\u0633\u062A\u0642\u0628\u0644.',
    'error.too_old': '\u062A\u063A\u0637\u064A \u0642\u0627\u0639\u062F\u0629 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u062D\u062F\u0627\u062B \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629 \u0627\u0644\u0641\u062A\u0631\u0629 \u0645\u0646 \u0661\u0669\u0660\u0660 \u0641\u0635\u0627\u0639\u062F\u0627\u064B. \u0627\u0644\u0631\u062C\u0627\u0621 \u062A\u062C\u0631\u0628\u0629 \u062A\u0627\u0631\u064A\u062E \u0645\u064A\u0644\u0627\u062F \u0628\u0639\u062F \u0661\u0668\u0668\u0660 \u0644\u0644\u062D\u0635\u0648\u0644 \u0639\u0644\u0649 \u062C\u062F\u0648\u0644 \u0632\u0645\u0646\u064A \u0623\u0643\u062B\u0631 \u062B\u0631\u0627\u0621\u064B.',
    'error.few_events': '\u062A\u0628\u062F\u0623 \u0642\u0627\u0639\u062F\u0629 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0623\u062D\u062F\u0627\u062B \u0645\u0646 \u0639\u0627\u0645 {year}. \u0633\u062A\u0631\u0649 \u0623\u062D\u062F\u0627\u062B\u064B\u0627 \u0642\u0644\u064A\u0644\u0629 \u062C\u062F\u0627\u064B. \u0627\u062E\u062A\u0631 \u062A\u0627\u0631\u064A\u062E\u0627\u064B \u0644\u0627\u062D\u0642\u0627\u064B \u0644\u062A\u062C\u0631\u0628\u0629 \u0623\u0643\u0645\u0644.',
    'error.no_events_period': '\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0623\u062D\u062F\u0627\u062B \u0641\u064A \u0642\u0627\u0639\u062F\u0629 \u0628\u064A\u0627\u0646\u0627\u062A\u0646\u0627 \u0644\u0647\u0630\u0647 \u0627\u0644\u0641\u062A\u0631\u0629 \u0627\u0644\u0632\u0645\u0646\u064A\u0629. \u0627\u0644\u0623\u062D\u062F\u0627\u062B \u0645\u062A\u0627\u062D\u0629 \u0645\u0646 \u0661\u0669\u0660\u0660 \u0641\u0635\u0627\u0639\u062F\u0627\u064B.',
    'error.no_category_events': '\u0644\u0627 \u062A\u0648\u062C\u062F \u0623\u062D\u062F\u0627\u062B {label} \u0641\u064A \u062D\u064A\u0627\u062A\u0643. \u062C\u0631\u0628 \u0641\u0626\u0629 \u0645\u062E\u062A\u0644\u0641\u0629.',
    'error.no_events': '\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0623\u062D\u062F\u0627\u062B \u0644\u0647\u0630\u0647 \u0627\u0644\u0641\u062A\u0631\u0629.',
    'error.no_history': '\u0644\u0645 \u064A\u062A\u0645 \u0627\u0644\u0639\u062B\u0648\u0631 \u0639\u0644\u0649 \u0623\u062D\u062F\u0627\u062B \u062A\u0627\u0631\u064A\u062E\u064A\u0629 \u0641\u064A \u0642\u0627\u0639\u062F\u0629 \u0628\u064A\u0627\u0646\u0627\u062A\u0646\u0627 \u0644\u0647\u0630\u0647 \u0627\u0644\u0641\u062A\u0631\u0629. \u0627\u0644\u0623\u062D\u062F\u0627\u062B \u0645\u062A\u0627\u062D\u0629 \u0645\u0646 \u0661\u0669\u0660\u0660 \u062D\u062A\u0649 \u0627\u0644\u064A\u0648\u0645. \u062C\u0631\u0628 \u062A\u0627\u0631\u064A\u062E\u0627\u064B \u0645\u062E\u062A\u0644\u0641\u0627\u064B.',
    'footer.text': '\u0628\u064A\u0627\u0646\u0627\u062A \u0645\u062C\u0645\u0639\u0629 \u0645\u0646 \u0627\u0644\u0633\u062C\u0644\u0627\u062A \u0627\u0644\u062A\u0627\u0631\u064A\u062E\u064A\u0629 \u00B7 \u0627\u0644\u0623\u062D\u062F\u0627\u062B \u0627\u0644\u0645\u0639\u0631\u0648\u0636\u0629 \u0645\u0646 \u0661\u0669\u0660\u0660 \u062D\u062A\u0649 \u0627\u0644\u064A\u0648\u0645',
    'console.loaded': '\u062A\u0645 \u062A\u062D\u0645\u064A\u0644 \u0627\u0644\u062A\u0637\u0628\u064A\u0642. \u0623\u062F\u062E\u0644 \u062A\u0627\u0631\u064A\u062E \u0645\u064A\u0644\u0627\u062F\u0643 \u0644\u0627\u0633\u062A\u0643\u0634\u0627\u0641 \u0627\u0644\u062A\u0627\u0631\u064A\u062E.',
    'lang.switch': 'English',
    'lang.switch.label': 'Switch to English',
    'stats.years': '{start} \u2014 {end}',
  }
};

function t(key, params) {
  let str = TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang][key];
  if (str === undefined) {
    str = TRANSLATIONS[LANG.EN][key] || key;
  }
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), v);
    }
  }
  return str;
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === LANG.AR ? 'rtl' : 'ltr';
  document.body.classList.toggle('rtl', lang === LANG.AR);

  // Update all data-i18n elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });

  // Update the language toggle button text
  const toggleBtn = document.getElementById('langToggle');
  if (toggleBtn) {
    toggleBtn.textContent = t('lang.switch');
    toggleBtn.setAttribute('aria-label', t('lang.switch.label'));
  }

  // Update input placeholder and aria-label
  const dateInput = document.getElementById('birthDate');
  if (dateInput) {
    dateInput.setAttribute('aria-label', lang === LANG.EN ? 'Select your birth date' : '\u0627\u062E\u062A\u0631 \u062A\u0627\u0631\u064A\u062E \u0645\u064A\u0644\u0627\u062F\u0643');
  }

  // Dispatch custom event for script.js to re-render timeline
  window.dispatchEvent(new CustomEvent('languagechange', { detail: { lang } }));

  localStorage.setItem('preferred-lang', lang);
}

function loadSavedLanguage() {
  const saved = localStorage.getItem('preferred-lang');
  if (saved === LANG.EN || saved === LANG.AR) {
    setLanguage(saved);
  } else {
    // Detect browser language
    const browserLang = navigator.language || navigator.userLanguage;
    if (browserLang && browserLang.startsWith('ar')) {
      setLanguage(LANG.AR);
    }
  }
}
