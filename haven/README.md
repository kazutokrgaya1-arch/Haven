# Haven

A peaceful wellness dashboard. React + Vite + JavaScript + CSS. Frontend only (v1).

## Run it (Windows PowerShell)

Install Node.js (version 20.19+ or 22.12+), unzip the project, then:

```powershell
cd haven
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173).
Production build: `npm run build` (output in `dist/`).

## Structure

- `src/App.jsx` – layout, sidebar, page switching
- `src/store.jsx` – all app data, saved in localStorage (swap for a database later)
- `src/pages/` – one file per sidebar page
- `src/components/` – dashboard widgets, illustrations, breathing and meditation
- `src/data.js` – moods, reminders, recommended activities
- `src/styles.css` – colors and responsive layout
