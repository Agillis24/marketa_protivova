# Web advokátky Mgr. Markéty Protivové

Web advokátní kanceláře (Praha, Kladno): úvodní stránka a dvě stránky s právními texty (`/pravni-informace/`, `/ochrana-osobnich-udaju/`). Běží na GitHub Pages na doméně **marketaprotivova.cz**.

## Technologie

- Vite 6, React 18, TypeScript
- Tailwind CSS 4, několik komponent shadcn/ui (Radix)
- Ikony lucide-react, fonty Inter a Playfair Display hostované lokálně (@fontsource-variable)
- Kontaktní formulář přes [FormSubmit](https://formsubmit.co) (endpoint `/ajax/`) na adresu protivova@volny.cz
- Mapa Google se načítá až po kliknutí návštěvníka, do té doby web nekontaktuje žádnou cizí službu

## Předrenderování

`npm run build` po běžném buildu vyrenderuje všechny stránky i na serveru (`src/entry-server.tsx`) a skript `scripts/prerender.mjs` vloží hotové HTML do souborů v `dist`. Text webu tak vidí i vyhledávače a roboti, kteří nespouštějí JavaScript (Seznam, AI crawlery), a v prohlížeči se zobrazí dřív. React pak stránku jen „oživí" (hydratace).

Při úpravách komponent proto platí jediné pravidlo: první vykreslení nesmí záviset na `window`, `document`, `localStorage` ani na aktuálním datu. Takový kód patří do `useEffect`. Jinak se HTML v prohlížeči liší od předrenderovaného a React celou stránku zahodí a vykreslí znovu.

## Vývoj

```bash
npm ci
npm run dev
```

Produkční build a jeho náhled:

```bash
npm run build
npm run preview
```

## Nasazení

Každý push do větve `main` spustí workflow `.github/workflows/deploy.yml`, které sestaví web a nahraje složku `dist` na GitHub Pages. Vlastní doména je v souboru `public/CNAME`. DNS musí mířit na GitHub Pages (A záznamy 185.199.108.153 až 185.199.111.153, CNAME pro `www` na `agillis24.github.io`).

## Kde co upravit

| Co | Soubor |
| --- | --- |
| Texty úvodu, služeb, kanceláří, formuláře | `src/app/components/hero.tsx`, `services.tsx`, `offices.tsx`, `contact-form.tsx` |
| Časté dotazy (text i strukturovaná data FAQPage) | `src/app/components/faq.tsx` |
| Právní informace, zásady ochrany osobních údajů | `src/app/components/legal-info.tsx`, `privacy-policy.tsx` |
| Meta tagy, Open Graph, strukturovaná data (JSON-LD) | `index.html`, u právních textů `pravni-informace/index.html` a `ochrana-osobnich-udaju/index.html` |
| Barvy | `src/styles/theme.css` (`--primary`, `--accent`) |
| Hlavní fotka | `public/images/hero-*.avif` a záložní `hero-*.webp` (3 velikosti od každého formátu) |
| Ikony webu | `public/favicon.svg`, z něj vytvořené `favicon-48.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` |
| Náhled při sdílení | `public/og-image.jpg` (1200 x 630) |
| Sitemap, robots, security.txt | `public/sitemap.xml`, `public/robots.txt`, `public/.well-known/security.txt` (pole Expires obnovit do 28. 9. 2027) |

Nová stránka potřebuje čtyři věci: vlastní složku s `index.html`, vstupní soubor v `src/`, záznam v `src/entry-server.tsx` a v `rollupOptions.input` ve `vite.config.ts`. Přidejte ji i do `public/sitemap.xml`.

Po změně kontaktů je uveďte na třech místech: v komponentách (včetně `faq.tsx` a právních textů), v JSON-LD v `index.html` a v `public/ai.txt`.
