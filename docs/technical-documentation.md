# Technical Documentation

## Architecture Overview

This portfolio is a **single-page application** built entirely in vanilla HTML, CSS, and JavaScript — no frameworks, no build tools. The three files split responsibility cleanly:

```
index.html     → Structure & content (semantic HTML5)
css/styles.css → All visual design (CSS3 with custom properties)
js/script.js   → All behaviour & interactivity (ES6+ JavaScript)
```

---

## File Descriptions

### `index.html`
The single HTML file contains every section of the site. Decisions worth noting:

- **One `<h1>`** in the hero, everything else uses `<h2>` or below — important for SEO and accessibility.
- **Semantic landmark elements** (`<header>`, `<section>`, `<article>`, `<footer>`, `<nav>`) so screen readers and search engines understand the page structure.
- **`data-theme` on `<html>`** — a single attribute controls light/dark mode across every component.
- **`data-category` on project articles** — lets the filter system match cards without any extra DOM queries.
- **`novalidate` on the contact form** — turns off the browser's default popup validation so our custom JavaScript can control the error messages and styling.
- **Inline SVGs** for icons and project mockups — zero extra HTTP requests and crisp at any screen resolution.

### `css/styles.css`
All styles in one file, organised with a numbered table of contents. Key design patterns:

| Pattern | What it does |
|---------|--------------|
| **CSS Custom Properties** | ~40 design tokens for colours, fonts, spacing, shadows, and radii. Dark mode just overrides these under `[data-theme="dark"]` — no duplicate style rules. |
| **BEM naming** | Block-Element-Modifier convention keeps selectors flat and predictable (e.g. `.project-card__title`, `.btn--primary`). |
| **CSS Grid** | Used for the project grid and skills grid where auto-fill column behaviour is needed. |
| **Flexbox** | Used for navigation, hero actions, footer, and anything that needs simple row/column flow. |
| **Glassmorphism header** | `backdrop-filter: blur(16px)` with a semi-transparent background. The `-webkit-` prefix is included for Safari. |
| **Media queries** | Three breakpoints: `1024px` (tablet), `768px` (mobile), `480px` (small mobile). Desktop-first approach. |

### `js/script.js`
All JavaScript runs inside a single `DOMContentLoaded` listener. Features, in order:

| # | Feature | Key API / technique |
|---|---------|---------------------|
| 1 | Theme toggle | `localStorage`, `data-theme` attribute |
| 2 | Time-of-day greeting | `new Date().getHours()` |
| 3 | Mobile menu | `classList.toggle('open')` on nav and hamburger |
| 4 | Active nav on scroll | `scroll` event, `offsetTop` comparisons |
| 5 | Scroll-reveal | `IntersectionObserver` with `threshold: 0.15` |
| 6 | Contact form validation | `blur` events, email regex, `submit` prevention |
| 7 | Floating particles | Dynamically created `<div>` elements, CSS animation |
| 8 | Header shadow | `scroll` event, `classList.toggle('scrolled')` |
| 9 | Disabled links | `preventDefault` on placeholder project buttons |
| 10 | Project search & filter | `input` and `click` events, string matching + array includes |
| 11 | **Weather widget** | `fetch`, `async/await`, Open-Meteo API |

---

## Weather Integration

### API Choice
The weather widget uses the [Open-Meteo API](https://open-meteo.com/) — it's completely free, requires no API key, and provides accurate forecasts using ECMWF model data.

### Location
KFUPM campus in Dhahran, Eastern Province, KSA:
- Latitude: `26.3075`
- Longitude: `50.1547`
- Timezone: `Asia/Riyadh`

### Data Fetched
A single `GET` request retrieves:

**Current conditions** (`current` parameter):
- `temperature_2m` — actual temperature at 2 m height
- `apparent_temperature` — real-feel temperature accounting for wind and humidity
- `relative_humidity_2m` — humidity percentage
- `wind_speed_10m` — wind speed in km/h
- `weather_code` — WMO code describing sky conditions
- `uv_index` — UV index at the current moment

**Daily forecast** (`daily` parameter, 2 days):
- `weather_code`, `temperature_2m_max`, `temperature_2m_min`, `precipitation_probability_max`

### WMO Code Mapping
Weather descriptions and emoji icons come from a lookup table of WMO numerical codes (e.g. `0` = clear sky, `95` = thunderstorm). Any code not in the table falls back to a generic `🌡️ Unknown conditions` entry.

### UI States
The widget has three states managed by `showWeatherState(state)`:
- **Loading** — shown immediately, spinner animates while the request is in flight.
- **Error** — shown if the fetch fails or returns a non-OK status; includes a Retry button that re-calls `loadWeather()`.
- **Data** — the full current + forecast layout, animated in with `fadeInUp`.

### Date Format
All dates are displayed as `dd/mm/yyyy` using a `formatDate()` helper. When constructing a `Date` from a date-only string (e.g. `"2026-04-19"`), the string gets a `T00:00:00` suffix to ensure it's interpreted as local time rather than UTC midnight (which can shift the displayed date by one day in +3 timezones).

---

## Responsive Design

The site is **desktop-first** with three CSS `max-width` breakpoints:

| Viewport | Layout changes |
|----------|---------------|
| > 1024px | Full nav, two-column project grid, side-by-side About |
| 768px – 1024px | Single-column project grid, centred About |
| < 768px | Hamburger nav drawer, single-column everywhere, 2×2 weather detail grid |
| < 480px | Reduced font sizes and padding, stacked stats and project links |

Tested using Chrome DevTools at 1920 px, 1024 px, 768 px, 375 px, and 320 px.

---

## Design Decisions

### Colour palette
- **Primary** `#6C63FF` — violet, distinctive and modern
- **Accent** `#3B82F6` — blue, used for gradients and complementary highlights
- **Success** `#22C55E` — form validation success state
- **Error** `#EF4444` — form validation errors
- **Backgrounds** — light mode uses off-whites (`#FAFBFF`, `#F1F5F9`); dark mode uses deep navy (`#0B1121`, `#111827`)

### Typography
- **Font**: Inter (Google Fonts) — modern and highly readable at small sizes
- **Scale**: `0.75rem` → `3.5rem` modular scale
- **Weights**: 300 to 800 to establish clear visual hierarchy

### Animations
- **Hero fade-in**: staggered `fadeInUp` from 0 s to 0.8 s
- **Scroll reveal**: elements fade up 40 px using `IntersectionObserver`
- **Card hover**: `translateY(-6px)` lift with shadow deepening
- **Weather icon**: gentle float loop (`translateY(0)` ↔ `translateY(-8px)`)
- **Loading spinner**: CSS `rotate` keyframe, no JavaScript needed

---

## Performance

- **No external dependencies** — zero JavaScript libraries or CSS frameworks
- **Inline SVGs** — no image requests for icons or project mockups
- **Passive scroll listeners** — `{ passive: true }` on all scroll handlers avoids layout jank
- **`IntersectionObserver`** — far more performant than polling `scrollY` for scroll-reveal
- **CSS transitions over animations** where possible — GPU-accelerated and less expensive
- **Single API call** — the weather widget fetches everything it needs in one request (current + daily in one URL)
- **`preconnect`** links for Google Fonts — reduces font load latency

---

## Browser Compatibility

| Browser | Status |
|---------|--------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 15+ | ✅ Full (`-webkit-backdrop-filter` included) |
| Edge 90+ | ✅ Full |
| IE 11 | ❌ Not supported — CSS custom properties, `IntersectionObserver`, and `async/await` all require modern browsers |

---

## Accessibility

- Semantic HTML5 landmark elements throughout
- `aria-label` on icon-only buttons (theme toggle, hamburger)
- All interactive elements are keyboard-focusable
- Colour contrast meets WCAG AA in both light and dark themes
- Single `<h1>` with proper heading hierarchy below it
