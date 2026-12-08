# Kestrel UI — Delivery Outcomes

## Foundation and repository

- [ ] Create a new public GitHub repository named `kestrel-ui` with description `A sharp, tactile, dark-first React + TypeScript + Tailwind v4 component kit built for developer tooling and expressive interfaces.` and topics `react`, `typescript`, `tailwindcss`, `ui-components`, `design-system`, `component-library`, and `vite`.
- [ ] Include a clean README explaining the design philosophy, Bun quick start, and component overview.
- [ ] Use Vite + React 19 + TypeScript in strict mode.
- [ ] Use Tailwind CSS v4 through `@tailwindcss/vite`, CSS custom properties in `src/styles/tokens.css`, `clsx`, `tailwind-merge`, `class-variance-authority`, and `lucide-react`.
- [ ] Configure oxlint with `--react-plugin --jsx-a11y-plugin` rather than ESLint.
- [ ] Prefer CSS transitions and keyframes over heavy JavaScript animation libraries.

## Theme, accessibility, and interaction contracts

- [ ] Implement a dual-theme token system with `data-theme="dark"` as default and `data-theme="paper"` as light mode.
- [ ] Implement compact and comfortable density modes.
- [ ] Implement reduced-motion support for both `prefers-reduced-motion` and a manual toggle.
- [ ] Use the exact dark and paper surfaces/borders/text tokens plus emerald, amber, crimson, and cyan signal tokens from the approved Notion spec.
- [ ] Ensure every interactive action has explicit tactile feedback, focus ring, commit/loading state, success/error confirmation, and ARIA live-region announcements where stateful.
- [ ] Make every interactive widget keyboard-operable, including Arrow keys, Home/End, Escape, and Enter where applicable.
- [ ] Support default, loading, empty, and error states out of the box for stateful components.

## Components

- [ ] Implement `src/lib/cn.ts` as the class-merging utility.
- [ ] Implement `src/styles/tokens.css` and `src/index.css` for the full theme, density, and motion system.
- [ ] Implement CopyableCode with syntax styling, line numbers, keyboard-reachable copy button, visual check confirmation, and screen-reader `aria-live` status.
- [ ] Implement SplitPane with keyboard-resizable ArrowLeft/ArrowRight and Home/End controls that stack on mobile.
- [ ] Implement ThemeWorkbench for live Dark/Paper, Compact/Comfortable, and Motion on/off switching.
- [ ] Implement TelemetryCard with metric value, delta badge, status signal dot, and lightweight SVG sparkline.
- [ ] Implement StatusRail with real-time event/build log feed, severity filtering, pause/resume stream toggle, and timestamp metadata.
- [ ] Implement CommandPalette with accessible Cmd/Ctrl+K opening, keyboard arrow navigation, fuzzy filtering, and async action states.

## Showcase and validation

- [ ] Build the showcase documentation app using Kestrel UI's own SplitPane and ThemeWorkbench components.
- [ ] Include sidebar navigation for all six components.
- [ ] Include an interactive live preview stage for each component.
- [ ] Include prop/state toggles for loading, error, and empty edge cases.
- [ ] Include a CopyableCode tab showing the exact usage snippet for each component.
- [ ] Verify `bun run build` and `bun run lint` pass with zero errors.
- [ ] Serve and verify `public/manus-routes.json` with the `/` route.
- [ ] Push the complete project to the new public GitHub repository and save the delivered version as the managed checkpoint.
