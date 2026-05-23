// ===== State =====
let currentFilter = 'all';
let filteredEvents = [];
let allPersonalEvents = [];

// Earliest event in our database
const EARLIEST_EVENT_YEAR = 1901;

// ===== English month names =====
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

// Use dynamic current date
const today = new Date();
birthDateInput.max = today.toISOString().split('T')[0];

const todayYear = today.getFullYear();

// ===== Utility =====
function formatDate(dateStr) {
  const d = new Date(dateStr + 'T00:00:00');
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
    title: 'Today',
    description: 'You are here. The timeline of history continues to unfold every moment.',
    category: 'culture',
  };
  events.push(todayEvent);

  return events;
}

function filterEvents(category) {
  if (category === 'all') return allPersonalEvents;
  return allPersonalEvents.filter(ev => ev.category === category);
}

// ===== Rendering =====
function renderTimeline(events, filterApplied) {
  if (!events || events.length === 0) {
    let msg;
    if (!allPersonalEvents || allPersonalEvents.length === 0) {
      msg = 'No events found in our database for this time period. Events are available from 1900 onward.';
    } else if (filterApplied && filterApplied !== 'all') {
      const label = translateCategory(filterApplied);
      msg = 'No ' + label + ' events in your lifetime. Try a different category.';
    } else {
      msg = 'No events found for this period.';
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
            ${isTodayYear ? '<span class="year-separator-today">\u2014 Today</span>' : ''}
          </div>
        </div>
      `;
    }

    const isTodayEvent = event.title === 'Today';
    html += `
      <div class="event-card" data-category="${category}" style="animation-delay: ${index * 0.02}s">
        <div class="event-card-inner">
          <div class="event-date-badge">
            ${formatDate(event.date)}
            <span class="event-category-tag">${translateCategory(category)}</span>
          </div>
          <div class="event-title" style="${isTodayEvent ? 'color: var(--accent-gold);' : ''}">${event.title}</div>
          <div class="event-description">${event.description}</div>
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
    yearRangeEl.textContent = firstYear + ' \u2014 ' + todayYear;
  } else {
    yearRangeEl.textContent = '';
  }
}

function updateFilterUI(activeFilter) {
  filterBtns.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === activeFilter);
  });
}

function translateCategory(cat) {
  const labels = {
    politics: 'Political',
    science: 'Science',
    technology: 'Technology',
    culture: 'Cultural',
    disasters: 'Disaster',
    sports: 'Sports',
    space: 'Space',
  };
  return labels[cat] || cat;
}

// ===== Main Action =====
function exploreTimeline() {
  hideError();

  const birthDate = birthDateInput.value;
  if (!birthDate) {
    showError('Please select your birth date.');
    return;
  }

  const birth = parseDate(birthDate);
  if (birth > today) {
    showError('Birth date cannot be in the future.');
    return;
  }

  const birthYear = parseInt(getYear(birthDate));

  if (birthYear < 1880) {
    showError('Our historical events database only covers from 1900 onward. Please try a birth date after 1880 for a richer timeline.');
    return;
  }

  if (birthYear < EARLIEST_EVENT_YEAR) {
    showError('Our events database starts from ' + EARLIEST_EVENT_YEAR + '. You will see very few events. Consider a later date for a fuller experience.');
    // Still let them proceed — show what we have
  }

  // Get events from birth date to today
  allPersonalEvents = getEventsForDateRange(birthDate);

  if (allPersonalEvents.length <= 1 && birthYear < EARLIEST_EVENT_YEAR) {
    showError('No historical events found in our database for this time period. Events are available from 1900 to today. Try a different date.');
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

console.log('Timeline App loaded. Enter your birth date to explore history.');
