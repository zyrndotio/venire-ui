# Venire package implementation plan

Venire is a publish-ready multi-era retro UI package built with Bun and TypeScript. It ships a React component entrypoint and a framework-agnostic CSS entrypoint from the same source tree.

The package uses `data-retro-theme` on the document root. The supported values are `80s`, `90s`, `web1`, and `web2`; the default is `90s`. Tokens are isolated in `src/styles/tokens.css`, visual effects are in `src/styles/effects.css`, component styles are in `src/styles/components.css`, and `src/styles/index.css` combines them for the `venire/css` export.

The React API is exported from `src/index.ts`. `VenireProvider` owns the current era and global sound setting. `useVenireTheme` exposes theme changes and synthesized sound playback. `RetroWindow` uses Pointer Events for dragging and supports minimize/close controls. `RetroButton` and `RetroInput` provide era-matched interaction sounds. `RetroTicker` replaces legacy marquee behavior with a pausable CSS animation. `RetroBadge` covers counter, construction, and live states.

The zero-dependency sound engine uses `AudioContext` oscillators and gain envelopes. It selects square, triangle, sawtooth, or sine waveforms by era and keeps audio optional through the provider.

The package build is split into three Bun/TypeScript stages. Bun bundles `src/index.ts` to `dist/index.js`, Bun bundles `src/styles/index.css` to `dist/styles/index.css`, and `tsc --emitDeclarationOnly` writes declarations under `dist`. React is externalized from the JavaScript bundle and declared as a peer dependency for React 18 and React 19.

The local playground uses the same exported source API. It demonstrates live theme switching, sound toggling, draggable windows, minimize/close behavior, retro inputs and buttons, a ticker, and retro badges. The README documents both CSS-only and React installation paths.
