# Pastel Design System

Een herbruikbaar design system op basis van [shadcn](https://ui.shadcn.com), zodat UI-elementen er in al je projecten hetzelfde uitzien.

- **Demo:** https://steyndewitte.github.io/DesignDocument/
- **Registry:** https://steyndewitte.github.io/DesignDocument/r/registry.json

## Kleurenpalet

| Kleur | Hex | Rol |
|---|---|---|
| Zalmroze | `#FFA69E` | `primary` |
| Crème | `#FAF3DD` | `background` (licht) / `foreground` (donker) |
| Mintgroen | `#B8F2E6` | `secondary` |
| Lichtblauw | `#AED9E0` | `accent` |
| Payne's gray | `#5E6472` | `muted-foreground`, basis voor tekst- en dark-mode-kleuren |

De pastelkleuren zijn te licht om tekst op te zetten; daarom dragen donkere afgeleiden van `#5E6472` de tekstkleuren. Alle kleurcombinaties zijn gecontroleerd op WCAG-contrast (minimaal AA). Er is een licht én een donker thema; dark mode werkt via de `dark`-class op `<html>`.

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

Installeer daarna het volledige design system (thema + componenten) in één keer:

```bash
npx shadcn@latest init https://steyndewitte.github.io/DesignDocument/r/pastel-style.json
```

### Alleen het thema (bestaand shadcn-project)

```bash
npx shadcn@latest add https://steyndewitte.github.io/DesignDocument/r/pastel-theme.json
```

### Extra componenten toevoegen

Alle officiële shadcn-componenten nemen automatisch het pastel-thema over, omdat het thema alleen standaard-tokens gebruikt:

```bash
npx shadcn@latest add accordion avatar calendar
```

## Dark mode in je app

Zet de class `dark` op het `<html>`-element om het donkere thema te activeren. Zie [`src/components/theme-toggle.tsx`](src/components/theme-toggle.tsx) voor een kant-en-klare toggle die de voorkeur in `localStorage` bewaart.

## Dit repo ontwikkelen

```bash
npm install
npm run dev              # demopagina op http://localhost:5173/DesignDocument/
npm run registry:build   # genereert public/r/*.json uit registry.json
npm run build            # registry + demo-site naar dist/
```

### Kleuren aanpassen

De themakleuren staan op **twee plekken** en moeten in sync blijven:

1. `src/index.css` — gebruikt door de demopagina
2. `registry.json` — gebruikt door consumers via de registry

### Deploy

Bij elke push naar `main` bouwt GitHub Actions de demo-site en de registry en deployt beide naar GitHub Pages (zie `.github/workflows/deploy.yml`).

Eenmalige setup: GitHub repo → **Settings → Pages → Source: GitHub Actions**.
