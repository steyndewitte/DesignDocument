# Evergreen Design System

Een herbruikbaar design system op basis van [shadcn](https://ui.shadcn.com), zodat UI-elementen er in al je projecten hetzelfde uitzien. Warm en elegant: diep flessengroen op warme off-white en zand-neutralen, met Marcellus-koppen en Inter als interface-font.

- **Demo:** https://steyndewitte.github.io/DesignDocument/
- **Registry:** https://steyndewitte.github.io/DesignDocument/r/registry.json

## Kleurenpalet

| Kleur | Hex | Rol |
|---|---|---|
| Flessengroen | `#1F4D3F` | `primary`, `ring`, `accent-foreground` |
| Warm off-white | `#FAF8F4` | `background` (licht) |
| Wit | `#FFFFFF` | `card` / `popover` — kaarten liften via zachte schaduwen |
| Zand | `#E8E2D6` | `secondary` |
| Salie | `#DDE8E0` | `accent` (hover-vlakken) |
| Warm bijna-zwart | `#292524` | `foreground` |
| Terracotta-rood | `#A23E2A` | `destructive` |

Alle kleurcombinaties zijn gecontroleerd op WCAG-contrast (minimaal AA, meestal AAA). Er is een licht én een donker thema; dark mode gebruikt groen-getint charcoal (`#171A17`) met een lichtere groene `primary` (`#6FBF9C`) voor voldoende contrast, en werkt via de `dark`-class op `<html>`.

## Typografie

| Font | Rol | Token |
|---|---|---|
| [Marcellus](https://fonts.google.com/specimen/Marcellus) | Koppen (CardTitle, DialogTitle, `font-heading`) | `--font-heading` |
| [Inter](https://fonts.google.com/specimen/Inter) | Body en UI | `--font-sans` |

> **Let op:** Marcellus heeft maar één gewicht (400). Gebruik geen `font-medium`/`font-semibold` op elementen met de heading-font — de browser maakt daar lelijke faux-bold van. Gebruik `font-normal` met eventueel `tracking-wide`.

De registry bevat `registry:font`-items (`font-inter`, `font-marcellus`) die door een recente shadcn CLI automatisch worden geïnstalleerd (via `@fontsource`). Werkt dat niet (oudere CLI), voeg dan zelf de fonts toe, óf via npm:

```bash
npm install @fontsource-variable/inter @fontsource/marcellus
```

```css
@import "@fontsource-variable/inter";
@import "@fontsource/marcellus";
```

…óf via een `<link>`-tag in je `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Marcellus&display=swap" rel="stylesheet">
```

## Schaduwen

Het thema definieert een warm-getinte schaduwschaal (`--shadow-2xs` t/m `--shadow-xl`) zodat elevatie niet koud-grijs oogt op de warme achtergrond. Kaarten gebruiken `shadow-sm`, dialogen `shadow-lg`, knoppen en invoervelden `shadow-xs`.

## Gebruiken in een project

Het design system wordt verspreid als **shadcn registry**: statische JSON-bestanden op GitHub Pages. Je projecten installeren het thema en de componenten met één commando; de broncode komt gewoon in je eigen project terecht.

### Nieuw project (aanbevolen stack: Vite + React + TypeScript)

Deze stack werkt ook als frontend voor [Tauri v2](https://v2.tauri.app) (desktop- en mobiele apps).

```bash
npm create vite@latest mijn-app -- --template react-ts
cd mijn-app
npm install
npm install tailwindcss @tailwindcss/vite
npm install -D @types/node
```

Voeg de Tailwind-plugin en het `@`-alias toe aan `vite.config.ts`:

```ts
import path from "path"
import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
})
```

Voeg in `tsconfig.json` en `tsconfig.app.json` toe aan `compilerOptions`:

```json
"paths": { "@/*": ["./src/*"] }
```

Zet in `src/index.css`:

```css
@import "tailwindcss";
```

Installeer daarna het volledige design system (thema + fonts + componenten) in één keer:

```bash
npx shadcn@latest init https://steyndewitte.github.io/DesignDocument/r/evergreen-style.json
```

### Alleen het thema (bestaand shadcn-project)

```bash
npx shadcn@latest add https://steyndewitte.github.io/DesignDocument/r/evergreen-theme.json
```

### Oude pastel-URL's (deprecated)

De registry heette eerder "pastel". De oude URL's (`/r/pastel-style.json`, `/r/pastel-theme.json`) blijven werken als alias, maar leveren het nieuwe Evergreen-thema. Stap waar mogelijk over op de `evergreen-*` URL's; de aliassen verdwijnen op termijn.

### Extra componenten toevoegen

Alle officiële shadcn-componenten nemen automatisch het Evergreen-thema over, omdat het thema alleen standaard-tokens gebruikt:

```bash
npx shadcn@latest add accordion avatar calendar
```

## Dark mode in je app

Zet de class `dark` op het `<html>`-element om het donkere thema te activeren. Zie [`src/components/theme-toggle.tsx`](src/components/theme-toggle.tsx) voor een kant-en-klare toggle die de voorkeur in `localStorage` bewaart.

## Dit repo ontwikkelen

```bash
npm install
npm run dev              # demopagina op http://localhost:5173/DesignDocument/
npm run registry:build   # genereert public/r/*.json uit registry.json (+ pastel-aliassen)
npm run build            # registry + demo-site naar dist/
```

### Kleuren aanpassen

De thematokens staan op **drie plekken** en moeten in sync blijven:

1. `src/index.css` — gebruikt door de demopagina
2. `registry.json`, item `evergreen-theme` (`cssVars`)
3. `registry.json`, item `evergreen-style` (`cssVars`)

Dat geldt ook voor de `cssVars.theme`-waarden (radius, fonts, schaduwen).

### Deploy

Bij elke push naar `main` bouwt GitHub Actions de demo-site en de registry en deployt beide naar GitHub Pages (zie `.github/workflows/deploy.yml`).

Eenmalige setup: GitHub repo → **Settings → Pages → Source: GitHub Actions**.
