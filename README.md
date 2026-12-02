# Adam Rajch — portfolio

Osobní web / portfolio. React 19 + Vite + Tailwind CSS v4, animace čistě přes CSS (cubic-bezier), bez dalších knihoven.

## Spuštění

```bash
npm install
npm run dev       # vývoj na http://localhost:5173
npm run build     # produkční build do dist/
npm run preview   # náhled buildu
```

## Úprava obsahu

Veškeré texty (EN i CS) jsou v jednom souboru `src/content.js` — projekty, dovednosti, vzdělání, kontakty. Komponenty není potřeba měnit.

## Struktura

```
src/
  content.js            texty EN / CS + kontaktní údaje
  App.jsx               layout: top bar, hero, sticky aside + obsah, kontakt
  index.css             design tokeny (@theme), grain, reveal animace
  components/           TopBar, Hero, Aside, Work, Approach, Credentials, Contact, Footer
                        Magnetic (magnetické CTA), Reveal (odhalení při scrollu)
  hooks/                useClock (živý čas v Herningu), useActiveSection
public/                 favicon.svg, og.png (náhled pro sdílení)
```

## Design

- Paleta: `#F4F3EF` (alabaster), `#111111` (ink), `#FF3B00` (International Orange)
- Písmo: Space Grotesk (nadpisy) + JetBrains Mono (metadata)
- Respektuje `prefers-reduced-motion`, plně ovladatelné klávesnicí

## Nasazení

Statický web — `dist/` lze nasadit na Vercel, Netlify nebo Cloudflare Pages (build `npm run build`, výstup `dist`).
Po nasazení doplňte v `index.html` absolutní URL do `og:image` (např. `https://vase-domena.cz/og.png`).
