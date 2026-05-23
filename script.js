// ===== State =====
let currentFilter = 'all';
let filteredEvents = [];
let allPersonalEvents = [];

// Earliest event in our database
const EARLIEST_EVENT_YEAR = 1901;

// ===== Month names =====
const MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const MONTHS_EN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// ===== DOM Elements =====
const birthDateInput = document.getElementById('birthDate');
const exploreBtn = document.getElementById('exploreBtn');
const timelineSection = document.getElementById('timelineSection');
const timelineEvents = document.getElementById('timelineEvents');
const eventCountEl = document.getElementById('eventCount');
const yearRangeEl = document.getElementById('yearRange');
const errorMessage = document.getElementById('errorMessage');
const filterBtns = document.querySelectorAll('.filter-btn');
const langToggle = document.getElementById('langToggle');

// Use dynamic current date
const today = new Date();
birthDateInput.max = today.toISOString().split('T')[0];

const todayYear = today.getFullYear();

// ===== Utility =====
function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
  const months = currentLang === LANG.AR ? MONTHS_AR : MONTHS_EN;

  if (currentLang === LANG.AR) {
    return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  }
  return `${MONTHS_EN[d.getMonth()]} ${String(d.getDate()).padStart(2, '0')}, ${d.getFullYear()}`;
}

function getYear(dateStr) {
  return dateStr.slice(0, 4);
}

function parseDate(dateStr) {
  return new Date(dateStr + 'T00:00:00');
}

function showError(msg) {
  errorMessage.querySelector('span').textContent = msg;
  errorMessage.classList.remove('hidden');
  timelineSection.classList.add('hidden');
}

function hideError() {
  errorMessage.classList.add('hidden');
}

// ===== Event Filtering =====
function getEventsForDateRange(birthDate) {
  const birth = parseDate(birthDate);
  const birthYear = parseInt(getYear(birthDate));
  const end = new Date(today);

  // Get events from the static database
  const events = WORLD_EVENTS.filter(ev => {
    // Skip the decorative "Today" event from the static data — we add it dynamically
    if (ev.title === 'Today') return false;
    const evYear = parseInt(getYear(ev.date));
    const evDate = parseDate(ev.date);
    if (evYear < birthYear) return false;
    if (evYear === birthYear && evDate < birth) return false;
    if (evDate > end) return false;
    return true;
  });

  // Add a dynamic "Today" marker at the current date
  const todayStr = today.toISOString().split('T')[0];
  const todayEvent = {
    date: todayStr,
    title: t('today'),
    description: t('today.description'),
    category: 'culture',
  };
  events.push(todayEvent);

  return events;
}

function filterEvents(category) {
  if (category === 'all') return allPersonalEvents;
  return allPersonalEvents.filter(ev => ev.category === category);
}

function translateCategory(cat) {
  return t('filter.' + cat);
}

// ===== Rendering =====
function renderTimeline(events, filterApplied) {
  if (!events || events.length === 0) {
    let msg;
    if (!allPersonalEvents || allPersonalEvents.length === 0) {
      msg = t('error.no_events_period');
    } else if (filterApplied && filterApplied !== 'all') {
      const label = t('category.' + filterApplied);
      msg = t('error.no_category_events', { label });
    } else {
      msg = t('error.no_events');
    }
    timelineEvents.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">&#128197;</div>
        <div class="empty-state-text">${msg}</div>
      </div>
    `;
    updateStats(events);
    return;
  }

  let html = '';
  let currentYear = null;

  events.forEach((event, index) => {
    const year = getYear(event.date);
    const category = event.category;

    // Year separator
    if (year !== currentYear) {
      currentYear = year;
      const isTodayYear = parseInt(year) === todayYear;
      html += `
        <div class="year-separator" style="animation-delay: ${index * 0.02}s">
          <div class="year-separator-content">
            ${year}
            ${isTodayYear ? '<span class="year-separator-today">' + t('today.prefix') + '</span>' : ''}
          </div>
        </div>
      `;
    }

    const isTodayEvent = event.title === t('today');
    const catLabel = translateCategory(category);
    // Use Arabic fields when language is Arabic
    const eventTitle = (currentLang === LANG.AR && event.titleAr) ? event.titleAr : event.title;
    const eventDesc = (currentLang === LANG.AR && event.descriptionAr) ? event.descriptionAr : event.description;
    html += `
      <div class="event-card" data-category="${category}" style="animation-delay: ${index * 0.02}s">
        <div class="event-card-inner">
          <div class="event-date-badge">
            ${formatDate(event.date)}
            <span class="event-category-tag">${catLabel}</span>
          </div>
          <div class="event-title" style="${isTodayEvent ? 'color: var(--accent-gold);' : ''}">${eventTitle}</div>
          <div class="event-description">${eventDesc}</div>
        </div>
      </div>
    `;
  });

  timelineEvents.innerHTML = html;
  updateStats(events);
}

function updateStats(events) {
  eventCountEl.textContent = events.length;
  if (allPersonalEvents.length > 0) {
    const firstYear = getYear(allPersonalEvents[0].date);
    yearRangeEl.textContent = t('stats.years', { start: firstYear, end: todayYear });
  } else {
    yearRangeEl.textContent = '';
  }
}

function updateFilterUI(activeFilter) {
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === activeFilter);
  });
}

// ===== Main Action =====
function exploreTimeline() {
  hideError();

  const birthDate = birthDateInput.value;
  if (!birthDate) {
    showError(t('error.no_date'));
    return;
  }

  const birth = parseDate(birthDate);
  if (birth > today) {
    showError(t('error.future_date'));
    return;
  }

  const birthYear = parseInt(getYear(birthDate));

  if (birthYear < 1880) {
    showError(t('error.too_old'));
    return;
  }

  if (birthYear < EARLIEST_EVENT_YEAR) {
    showError(t('error.few_events', { year: EARLIEST_EVENT_YEAR }));
    // Still let them proceed — show what we have
  }

  // Get events from birth date to today
  allPersonalEvents = getEventsForDateRange(birthDate);

  if (allPersonalEvents.length <= 1 && birthYear < EARLIEST_EVENT_YEAR) {
    showError(t('error.no_history'));
    return;
  }

  // Apply current filter
  currentFilter = 'all';
  updateFilterUI('all');
  filteredEvents = filterEvents('all');
  renderTimeline(filteredEvents);

  // Show timeline section
  timelineSection.classList.remove('hidden');
  setTimeout(() => {
    timelineSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

// ===== Event Listeners =====
exploreBtn.addEventListener('click', exploreTimeline);

birthDateInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') exploreTimeline();
});

// Language toggle
langToggle.addEventListener('click', () => {
  const newLang = currentLang === LANG.EN ? LANG.AR : LANG.EN;
  setLanguage(newLang);
});

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    currentFilter = filter;
    updateFilterUI(filter);
    filteredEvents = filterEvents(filter);
    renderTimeline(filteredEvents, filter);

    // Scroll to top of timeline
    const timelineContainer = document.querySelector('.timeline-container');
    if (timelineContainer) {
      timelineContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// Listen for language changes to re-render
window.addEventListener('languagechange', () => {
  if (allPersonalEvents.length > 0) {
    // Re-compute events to get translated Today title/description
    const birthDate = birthDateInput.value;
    if (birthDate) {
      allPersonalEvents = getEventsForDateRange(birthDate);
      filteredEvents = filterEvents(currentFilter);
      renderTimeline(filteredEvents, currentFilter);
    }
  }
});

// Load saved language preference
loadSavedLanguage();

console.log(t('console.loaded'));
