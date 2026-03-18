# Incident Timeline Builder 🚨

A visual tool for building and documenting incident timelines during postmortem reviews. Create, reorder, and export incident events with severity coding, automatic duration tracking, and markdown export.

🌐 **[Live Demo](https://vineeththomasalex.github.io/incident-timeline-builder/)**

![Incident Timeline Builder](screenshot.png)

## Features

- **Visual Timeline** — Chronological event cards with severity-colored borders and connecting duration bars
- **Severity Color Coding** — Critical (red), Warning (amber), Info (blue), and Resolved (green) indicators
- **Drag-and-Drop Reordering** — Rearrange events on the timeline with native HTML5 drag and drop
- **Incident Templates** — Pre-built templates for Service Outage, Data Integrity, and Security incidents
- **Markdown Export** — Copy or download your timeline as a formatted markdown document for postmortem docs
- **Auto-Calculated Stats** — Total Duration, Time to Detect, Time to Mitigate, Time to Resolve, event counts
- **localStorage Persistence** — Your timeline is saved automatically and restored between sessions
- **Add / Edit / Delete Events** — Full CRUD for timeline events with timestamp, severity, and category fields

## Tech Stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- HTML5 Drag & Drop API
- localStorage for persistence
- [Vite](https://vite.dev/) 8

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Testing

End-to-end tests are written with [Playwright](https://playwright.dev/):

```bash
# Install Playwright browsers (first time)
npx playwright install chromium

# Run all tests
npx playwright test

# Run tests with UI
npx playwright test --ui
```

## License

MIT
