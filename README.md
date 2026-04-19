# Smart Campus — Information Portal

A lightweight static website that provides campus information: departments, faculty, events, resources, notices, and contact details. The site renders data from the `data/` folder (JSON & XML) using client-side JavaScript and is intended to be served as a simple static site.

## Features
- Home page with hero, quick links, and campus selector.
- Pages for Departments, Faculty, Events, Resources, and Contact (under `html/`).
- Data-driven content using `data/*.json` and `data/notices.xml`.
- Simple login modal and profile UI with client-side auth hooks in `js/auth.js`.

## Quick Start
1. Open the site locally by opening `index.html` in your browser (works without a server for basic testing).
2. For a better local dev experience (recommended), run a local static server from the project root:

	 ```bash
	 # Python 3
	 python3 -m http.server 8000

	 # Then open http://localhost:8000 in your browser
	 ```

## File Structure
- `index.html` — main landing page
- `login.html` — login page/modal (if used separately)
- `css/` — styles (includes `style.css`)
- `js/` — client-side scripts
	- `main.js` — common utilities and UI glue
	- `data.js` — data loading and rendering helpers
	- `auth.js` — login/profile handling
	- page-specific scripts: `departments.js`, `faculty.js`, `events.js`, `resources.js`, `contact.js`
- `html/` — subpages (departments.html, faculty.html, events.html, resources.html, contact.html)
- `data/` — data sources: `departments.json`, `events.json`, `faculty.json`, `resources.json`, `notices.xml`

## Development Notes
- Data-driven pages read JSON/XML from `data/` and render into HTML using the scripts in `js/`.
- Use the browser console to debug rendering logic and data loading (inspect `fetch` calls or the `data.js` helpers).
- When editing styles, update `css/style.css` and refresh the browser; use a local server for proper relative path handling.

## Next Steps & Suggestions
- Add a small build/dev script (npm + lite-server or `serve`) for faster local iteration and live reload.
- Add CONTRIBUTING and a LICENSE if you plan to share or collaborate.

---
Updated README to clarify purpose, usage, and project structure.
