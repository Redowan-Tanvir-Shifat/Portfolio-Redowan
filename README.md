# Portfolio — Redowan Tanvir Shifat

Minimal, sharp, JSON-driven academic and engineering portfolio built with **React**, **Vite**, and **Tailwind CSS**.

## Directory Structure

```text
Portfolio-Redowan/
├── public/
│   ├── images/          # Place profile.jpg here
│   └── papers/          # Place cv.pdf and paper PDFs here
├── src/
│   ├── components/      # Modular UI sections (Header, Research, Projects, Education & Skills)
│   ├── data/
│   │   └── portfolio.json   # Single source of truth for all content
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Updating Content

Edit `src/data/portfolio.json`:
- **Profile photo:** Drop your photo at `public/images/profile.jpg` (or update `basics.avatar`).
- **CV / Papers:** Drop files into `public/papers/` and link them as `"/papers/filename.pdf"`.
- **Research entries:** Each entry supports `dataset` (optional), `methodology` (optional), and `resultsTable` (optional — omit or set to `null` if there is no output table). Set `defaultExpanded: true` on entries you want open by default.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```
