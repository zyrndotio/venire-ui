# Kestrel UI

A sharp, tactile, dark-first React + TypeScript + Tailwind v4 component kit built for developer tooling and expressive interfaces.

Kestrel UI treats interface state like an instrument reading: every action should leave a visible receipt. The system pairs dark obsidian and warm archival-paper surfaces with crisp structural borders, hard-offset tactile shadows, monospace telemetry, and restrained emerald, amber, crimson, and cyan signals. The implementation is CSS-first and keyboard-first so it stays responsive on low-power hardware and reliable under pressure.

## Quick start

```bash
bun install
bun run dev
```

Then open the local preview at `http://localhost:3000`.

Useful scripts:

```bash
bun run build
bun run lint
```

Oxlint's React plugin is enabled by default in the pinned CLI, and the JSX accessibility plugin is enabled explicitly by the lint script.

## Component overview

- **CopyableCode** — line-numbered syntax surface with keyboard-reachable copy, visual confirmation, and `aria-live` status.
- **SplitPane** — ArrowLeft/ArrowRight/Home/End resizable workbench that stacks on mobile.
- **ThemeWorkbench** — live Dark/Paper, Compact/Comfortable, and motion controls.
- **TelemetryCard** — dense metric, semantic delta badge, signal dot, and lightweight SVG sparkline.
- **StatusRail** — severity-filtered event/build feed with timestamps and pause/resume control.
- **CommandPalette** — accessible Cmd/Ctrl+K command deck with fuzzy filtering, keyboard navigation, and async receipts.

## Design system

Inter is the primary UI sans. JetBrains Mono is used for code, timestamps, keyboard shortcuts, telemetry deltas, and uppercase micro-labels. Space Grotesk adds sharp technical display hierarchy where needed.

Dark mode is the default with `data-theme="dark"`; `data-theme="paper"` provides the warm archival alternative. Density is controlled by `data-density="compact"` or `data-density="comfortable"`. Reduced motion respects both `prefers-reduced-motion: reduce` and the manual `data-motion="reduced"` override.

The project is intentionally frontend-only: there is no server or database dependency in the foundation build.
