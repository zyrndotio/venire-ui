# Venire

Venire is a retro UI package for React and framework-agnostic CSS. It covers four visual eras: 1980s CRT terminals, 1990s Windows 95/98 desktops, early Web 1.0 pages, and mid-2000s glossy Web 2.0 interfaces.

The package has no image or audio asset dependencies. Retro sound effects are synthesized with the browser Web Audio API, and the CSS themes are controlled by one `data-retro-theme` attribute.

## Install

```bash
bun add venire
# or
npm install venire
```

## CSS-only usage

Import the standalone stylesheet from any framework or HTML app:

```ts
import 'venire/css'
```

Set the theme on the document root. The default is `90s`.

```html
<html data-retro-theme="web2">
  <body>...</body>
</html>
```

Available themes are `80s`, `90s`, `web1`, and `web2`.

The CSS package includes the shared tokens and components for windows, buttons, inputs, tickers, badges, CRT scanlines, terminal flicker, Web 1.0 blinking badges, Windows bevels, and glossy highlights.

## React usage

```tsx
import 'venire/css'
import {
  RetroBadge,
  RetroButton,
  RetroInput,
  RetroWindow,
  VenireProvider,
} from 'venire'

export function Demo() {
  return (
    <VenireProvider defaultTheme="90s">
      <RetroWindow title="VENIRE.EXE">
        <RetroInput label="Operator name" placeholder="Type something retro…" />
        <RetroButton tone="primary">Commit signal</RetroButton>
        <RetroBadge variant="counter" value="008042" />
      </RetroWindow>
    </VenireProvider>
  )
}
```

`VenireProvider` exposes `useVenireTheme()` with `theme`, `setTheme`, `soundEnabled`, `toggleSound`, and `playSound`. The provider updates `document.documentElement.dataset.retroTheme` and keeps sound effects off or on globally.

```tsx
const { theme, setTheme, soundEnabled, toggleSound } = useVenireTheme()

setTheme('80s')
toggleSound()
```

`RetroWindow` supports pointer-based dragging, minimize and close controls. `RetroButton` and `RetroInput` trigger short era-matched synthesized sounds. `RetroTicker` replaces an old HTML marquee with a CSS animation that pauses on hover. `RetroBadge` provides counter, construction, and live variants.

## Playground and build

Run the local four-era playground with Bun:

```bash
bun install
bun run dev
```

Build the package outputs and type declarations:

```bash
bun run build
```

The hybrid package output is:

- `venire` → `dist/index.js` and `dist/index.d.ts`
- `venire/css` → `dist/styles/index.css`

The build uses Bun for ESM JavaScript and CSS bundling. TypeScript emits declaration files with `tsc --emitDeclarationOnly`. React stays external and is declared as a peer dependency for React 18 or React 19.
