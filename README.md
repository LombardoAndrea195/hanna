# Hanna Siamashka · biglietto da visita online

Sito statico a forma di passaporto (React + Vite), costruito sul design system **kami** di OpenDesign
(carta pergamena, un solo accento blu inchiostro, serif a peso unico). Bilingue EN / IT.

**Online:** https://lombardoandrea195.github.io/hanna/

## Sviluppo

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera la cartella dist/
npm run preview   # anteprima della build
```

## Dove modificare cosa

| Cosa | File |
|---|---|
| Testi EN / IT, contatti, capitoli, lingue, competenze | `src/content.js` |
| Timbri (forma, rotazione, intensità, scritte) | `src/content.js` → `journeyStamps`, `languages` |
| Foto | `src/assets/hanna.jpg` (quadrata, ~512 px) |
| Colori, font, spaziature (design system kami) | `src/styles/tokens.css` |
| Layout e animazioni | `src/styles/app.css`, `src/components/` |
| Titolo, descrizione e anteprima per i link condivisi | `index.html`, `public/og-image.png` (1200×630) |
| Icone | `public/favicon.svg`, `public/apple-touch-icon.png`, `public/icon-512.png` |

## Pubblicazione

Ogni push su `main` pubblica il sito su GitHub Pages tramite `.github/workflows/deploy.yml`
(Settings → Pages → Source: *GitHub Actions*).

Se cambi indirizzo (per esempio un dominio personale), aggiorna gli URL assoluti in `index.html`
(`canonical`, `og:url`, `og:image`). Il QR code in fondo alla pagina si aggiorna da solo.

In alternativa la build in `dist/` funziona su qualsiasi hosting statico (Netlify Drop, Vercel, Cloudflare Pages).
