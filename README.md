# EduAdmin — Developer README

Small Vite + React + TypeScript admin UI scaffold used for demos and development.

## Prerequisites
- Node.js 18+ (or compatible LTS)
- npm (bundled with Node.js)

## Setup
1. Install dependencies

```bash
npm install
```

2. (Optional) Add environment variables in a `.env` file at project root:

```
VITE_OPENAI_API_KEY=sk-...
```

Restart dev server after changing `.env`.

## Development
Start the dev server (Vite):

```bash
npm run dev
```

By default Vite will pick a free port (commonly 5173 or 5174). To force port 5173:

```bash
npm run dev -- --port 5173
```

Open the app in the browser at the URL shown in the terminal (e.g. `http://localhost:5174/`).

## Build & Preview

```bash
npm run build
npm run preview
```

## Features implemented
- React + TypeScript + Vite + TailwindCSS scaffold
- Routing via React Router
- Reusable UI components and `MainLayout`
- In-memory `api` with localStorage persistence (see `src/data/api.ts`) — data persists under `eduadmin:*` keys
- `Tests` page:
	- AI question generator (stub + LLM hook)
	- PDF / text upload → extracts text (client-side).
	- Editable generated questions and save to test bank
	- Export tests as JSON / CSV
	- Import JSON/CSV with a preview/edit step before saving

## Notes
- PDF parsing currently uses the pdfjs CDN build for simplicity. You can switch to a bundled worker if you need offline builds or to avoid CDN usage.
- LLM integration: set `VITE_OPENAI_API_KEY` to enable `Generate with LLM` (calls OpenAI Chat Completions). This key is used in the browser — for production, proxy calls through a backend to avoid exposing secret keys.
- Local persistence: data is saved to `localStorage` keys:
	- `eduadmin:courses`
	- `eduadmin:batches`
	- `eduadmin:students`
	- `eduadmin:tests`

To clear demo data in the browser console:

```js
localStorage.removeItem('eduadmin:courses')
localStorage.removeItem('eduadmin:batches')
localStorage.removeItem('eduadmin:students')
localStorage.removeItem('eduadmin:tests')
// or localStorage.clear()
```

## Troubleshooting
- White screen on load:
	- Open browser DevTools → Console. Vite prints parsing/runtime errors there.
	- If a server error returns 500 for a module, the terminal and the browser overlay will show a detailed stack and file/line. Fix the indicated file and save to trigger HMR.
- Port in use: Vite will auto-pick an available port (e.g. 5174). To force a port, use `npm run dev -- --port 5173` or stop the running process (Windows):

```powershell
# find and kill vite process (example PID)
taskkill /PID <pid> /F
```

- ESM error with `@vitejs/plugin-react`: ensure `package.json` has `"type":"module"` and `@vitejs/plugin-react` is a compatible version.

## Next steps (suggested)
- Move LLM calls to a backend proxy to protect API keys
- Replace CDN pdfjs with a bundled worker for offline builds
- Add unit tests and CI configuration
- Add a simple Express/JSON backend instead of `localStorage` for multi-user persistence

---
If you want, I can add a short `CONTRIBUTING.md`, pin dev port to `5173`, or scaffold a tiny Express backend next.
