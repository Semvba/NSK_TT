# NSK Tijdrijden 2026

Website voor het Nationaal Studenten Kampioenschap Tijdrijden 2026 — gebouwd met **Next.js** (App Router), mobile-first.

## Lokaal draaien

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Bouwen

```bash
npm run build
npm start
```

## Deployen op Vercel

1. Push deze map naar een GitHub-repository.
2. Ga naar [vercel.com](https://vercel.com) → **Add New… → Project** en importeer de repo.
3. Vercel detecteert Next.js automatisch — klik **Deploy**. Geen extra instellingen nodig.

Of via de CLI:

```bash
npm i -g vercel
vercel
```

## Structuur

```
app/
  layout.jsx      # <html>, metadata, fonts
  page.jsx        # alle secties van de pagina
  globals.css     # alle styling (mobile-first, breakpoints op 640px en 980px)
components/
  SiteNav.jsx     # navigatie + mobiel menu (client component)
  Countdown.jsx   # live aftelklok (client component)
public/
  images/         # foto's
```

## Contact

Contactknoppen openen direct de mailapp (`mailto:`) — er is **geen formulier of backend** nodig.
Wil je het mailadres of de tekst aanpassen? Zoek op `nsktijdrijden@wtos.nl` in `app/page.jsx`.

## Logo's

De officiële logo's van WTOS en Domrenner staan in `public/images/`
(`wtos-logo.png` en `domrenner-logo.png`) en worden getoond bij "Over ons".
Een nieuw logo? Vervang simpelweg het bestand met dezelfde naam.

## Afbeeldingen optimaliseren (optioneel)

De foto's zijn grote originelen (2–3 MB). Voor snellere laadtijden op mobiel kun je ze
comprimeren (bijv. naar ~200–400 KB) of de Next.js `<Image>`-component gebruiken.
