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
  App.jsx               layout: navigace, hero, čísla, práce, služby, postup, o mně, kontakt
  index.css             design tokeny (@theme), reveal animace
  components/           Nav, Hero, Stats, Work, Cover, Services, Process, About, Contact, Footer
                        Logos (vektorová loga firem), Reveal (odhalení při scrollu)
  hooks/                useActiveSection (zvýraznění aktivní sekce v menu)
public/                 favicon.svg, og.png (náhled pro sdílení)
```

## Design

- Tmavá paleta: `#0E100E` / `#171A17` (pozadí), `#F2F4EF` (text), `#45B068` (zelený akcent)
- Písmo: Space Grotesk (nadpisy) + DM Sans (text), Instrument Serif na obálce BA Fashion
- Projekty mají navržené obálky (`src/components/Cover.jsx`). Skutečné fotky stačí nahrát do `public/`
  a v `src/content.js` vyplnit `image` u projektu, `portrait` v profilu nebo `hero.image`.
- Respektuje `prefers-reduced-motion`, plně ovladatelné klávesnicí

## Nasazení

Statický web — `dist/` lze nasadit na Vercel, Netlify nebo Cloudflare Pages (build `npm run build`, výstup `dist`).
Po nasazení doplňte v `index.html` absolutní URL do `og:image` (např. `https://vase-domena.cz/og.png`).
