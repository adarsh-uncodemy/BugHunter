# BugHunter — Intelligent Website Testing Frontend

A responsive React + Vite frontend for an intelligent website testing and bug-detection dashboard. The app is designed as a usable frontend prototype: navigation, filters, issue handling, test-case CRUD, preferences, and report exports work in the browser.

## Run locally

**Requirements:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Functional features

- Responsive dashboard with scan, issue, and quality summaries derived from saved local records.
- Website scan form with URL validation, scan type selection, and configurable checks.
- Demo scan progress with cancellation and a completion report. Generated findings are clearly marked as sample data.
- Bug reports with search, severity/status filters, issue details, selector copy, and resolve/reopen actions.
- Test-case library: create, edit, run demo tests, filter by result, and delete test cases.
- Scan history with search, status filtering, summary totals, and report export.
- Settings for notification preferences, scan preferences, and dark mode.
- Notification popover with links to issue details.
- Command palette opened by clicking search or pressing `Ctrl + K` / `Cmd + K`.
- JSON export containing scans, issues, test cases, and settings.
- Local persistence using browser `localStorage`; records and preferences remain after refresh in the same browser.

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
bughunter-frontend/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Important: demo scan vs real website testing

This delivery is a **frontend-only prototype**. The scan progress and findings are generated locally so you can use the workflow without a server. The app does **not** launch a browser, crawl the entered site, inspect its DOM, execute its forms, or detect real defects. Likewise, email notifications, automatic retry, screenshot evidence, billing, and API-key management are preferences/placeholders until a backend service is connected.

For real testing, add a backend service that runs Playwright (or Selenium) in an isolated worker. A suggested API is:

- `POST /api/scans` — create a scan with `{ url, type, options }`.
- `GET /api/scans/:id` — retrieve status and progress.
- `GET /api/scans/:id/issues` — retrieve issue findings and screenshot/console evidence.
- `GET /api/issues` — list and filter issues.
- `PATCH /api/issues/:id` — update issue status.
- `GET/POST/PATCH/DELETE /api/test-cases` — manage test definitions.

Replace the local demo scan functions in `src/App.jsx` with these API calls when the backend is available. Do not expose a privileged automation service directly to arbitrary public requests; validate targets, restrict private-network destinations, and run browsers in sandboxed workers.
