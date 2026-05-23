# Your Timeline of the World 🌍⏳

A bilingual (English/Arabic) web application that generates a personalized timeline of world history — from your birth date to today. Enter when you were born and explore the events that shaped the world throughout your lifetime.

## ✨ Features

- **Personalized timelines** — Enter any birth date and instantly see a chronological list of significant world events from that day onward
- **200+ curated events** — Spanning 1901 through the present, across politics, science, technology, culture, disasters, sports, and space exploration
- **Category filters** — Narrow down by any of 7 categories: Politics, Science, Tech, Culture, Disasters, Sports, Space
- **Bilingual support** — Full English **and** Arabic interfaces with a one-click language toggle
- **Right-to-Left (RTL) layout** — When Arabic is selected, the UI fully mirrors to RTL with proper Arabic typography
- **Dynamic "Today" marker** — A special card always marks the current date, using real-time data
- **Dark theme** — Modern, responsive design with smooth animations, color-coded category badges, and hover effects
- **Mobile responsive** — Works beautifully on phones, tablets, and desktops
- **Persistent language preference** — Your language choice is saved in your browser for future visits

## 🚀 Getting Started

No build tools or servers required — this is a pure static site.

### Option 1: Open directly

Just open `index.html` in any modern web browser.

### Option 2: Serve locally (recommended)

```bash
# Using Python
python3 -m http.server 8080

# Or using Node.js
npx serve .
```

Then navigate to `http://localhost:8080` in your browser.

### Option 3: Deploy anywhere

Upload the files to any static hosting service:
- [GitHub Pages](https://pages.github.com)
- [Netlify](https://netlify.com)
- [Vercel](https://vercel.com)
- [Cloudflare Pages](https://pages.cloudflare.com)

## 🎯 How to Use

1. Open the app in your browser
2. Click the date input and select your birth date
3. Click **Explore Timeline** (or press Enter)
4. Scroll through the timeline of world events from your birth to today
5. Use the **category filter buttons** to focus on specific types of events
6. Click **العربية** / **English** to switch between languages at any time

## 📁 File Structure

```
├── index.html      # Main HTML page with the UI structure
├── style.css       # All styling — dark theme, animations, RTL support
├── events.js       # 200+ curated world events (English + Arabic)
├── script.js       # Application logic — filtering, rendering, i18n
├── i18n.js         # Translation strings (English & Arabic) + i18n engine
└── README.md       # This file
```

## 🗺️ Events Database

The events span over **125 years of world history**, covering:

| Category     | Color   | Examples                                        |
|-------------|---------|-------------------------------------------------|
| Politics    | 🔵 Blue  | Wars, treaties, elections, protests             |
| Science     | 🟢 Green | Discoveries, Nobel Prizes, medical breakthroughs |
| Technology  | 🔷 Cyan  | Inventions, internet milestones, product launches|
| Culture     | 🟣 Purple| Music, film, art, influential figures            |
| Disasters   | 🔴 Red   | Natural disasters, accidents, tragedies          |
| Sports      | 🟠 Orange| Olympics, World Cups, historic sporting moments  |
| Space       | 🔵 Blue  | Moon landings, Mars rovers, telescope launches   |

Each event includes:
- **Date** in YYYY-MM-DD format
- **Title** and **description** in English
- **TitleAr** and **descriptionAr** in Arabic (full Arabic translations for every event)
- **Category** tag for filtering

## 🌐 Arabic Language Support

Switching to Arabic does the following:

- **Translates all UI text** — buttons, labels, error messages, stats
- **Translates all event titles & descriptions** — every single event has a fully translated Arabic version
- **Switches the layout to RTL** — the timeline line, event cards, filter buttons, and language toggle all flip to the right side
- **Changes font** — loads and prioritizes [Tajawal](https://fonts.google.com/specimen/Tajawal), a modern Arabic typeface
- **Formats dates** in Arabic — showing Arabic month names (يناير, فبراير, etc.)
- **Saves your preference** — the app remembers your language choice using `localStorage`
- **Auto-detects browser language** — if your browser is set to Arabic, the app starts in Arabic automatically

## 🛠️ Customization

### Adding events

Open `events.js` and add a new object to the `WORLD_EVENTS` array:

```javascript
{ date: "2026-01-01", title: "Your Event", titleAr: "حدثك", description: "Description in English", descriptionAr: "الوصف بالعربية", category: "science" },
```

### Modifying translations

Open `i18n.js` and edit the `TRANSLATIONS` object. Each language has entries like:

```javascript
en: { 'filter.space': 'Space' },
ar: { 'filter.space': 'الفضاء' },
```

### Styling

The app uses CSS custom properties (variables) for theming. Edit `:root` in `style.css`:

```css
:root {
  --accent-gold: #f0c040;   /* Primary accent color */
  --bg-primary: #0a0a0f;    /* Background color */
  --text-primary: #e8e8f0;  /* Text color */
}
```

## 📜 License

This project is open source and available for personal and educational use. Events data is compiled from historical records for reference purposes.

---

<p align="center" dir="rtl">
<b>🇸🇦 العربية</b><br>
تطبيق ويب يعرض لك الأحداث العالمية التي حدثت منذ تاريخ ميلادك وحتى اليوم. يدعم اللغتين العربية والإنجليزية.
</p>
