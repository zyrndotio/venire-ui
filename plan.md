# Kestrel UI — Implementation Plan

## Product scope

Kestrel UI is a fast, dark-first, retro-futurist React + TypeScript + Tailwind CSS v4 component kit and interactive showcase site for developer tooling and expressive interfaces. The first delivery is a static frontend with no server or database requirements.

The implementation will use Vite, React 19, TypeScript in strict mode, Tailwind CSS v4 through `@tailwindcss/vite`, CSS custom properties for the complete theme system, `clsx`, `tailwind-merge`, `class-variance-authority`, `lucide-react`, and oxlint with React and JSX-a11y plugins. CSS transitions and keyframes are preferred over JavaScript animation libraries.

## Design system

### Design movement

Retro-futurist instrumentation fused with archival editorial clarity: Teenage Engineering and Braun hardware discipline, Linear/Raycast density, and Vercel Geist monochrome precision.

### Core principles

- Every interaction is explicitly acknowledged: idle, hover, pressed, pending/committing, then success or error.
- Surfaces and borders create a tactile instrument panel rather than decorative cards.
- Keyboard access, readable semantics, and reduced motion are first-class component behavior.
- Signal colors communicate state and telemetry only; they do not become decoration.

### Color philosophy

Dark mode is the default: near-black obsidian surfaces make structural borders and signal colors legible while preserving a low-glare developer-tooling atmosphere. Paper mode is a warm archival alternative that retains the same hierarchy and semantics instead of becoming a separate visual language. Emerald, amber, crimson, and cyan are restrained state signals for success, warnings, failures, and live focus/stream activity.

The exact tokens come from the Notion source of truth:

- Dark: canvas `#09090b`, surface 1 `#111114`, surface 2 `#18181c`, subtle border `#27272a`, strong border `#3f3f46`, primary `#fafafa`, secondary `#a1a1aa`, muted `#71717a`.
- Paper: canvas `#f6f5f0`, surface 1 `#ffffff`, surface 2 `#efeee8`, subtle border `#dcdad1`, strong border `#a8a59b`, primary `#18181b`, secondary `#52525b`, muted `#71717a`.
- Signals: ok `#10b981`, warn `#f59e0b`, error `#ef4444`, info `#06b6d4`.

### Layout paradigm

The showcase is an instrument workbench: a persistent left navigation rail, a split preview/documentation surface, and a compact utility strip. Content is organized into nested panels and horizontal rules rather than centered marketing grids. On narrow screens, the workbench stacks into a single readable column and the rail becomes a compact navigation control.

### Signature elements

- Hard-offset 1px–2px press shifts with crisp structural borders.
- Monospace micro-labels, timestamps, keyboard shortcuts, and telemetry deltas.
- Lightweight status signals: dots, rails, sparkline traces, and commit indicators.

### Interaction and animation

Interactive controls use CSS-first transitions and keyframes. Pressed states shift by 1px–2px, focus uses the cyan signal ring, pending states show a compact committing indicator, and success/error are visible and announced through an ARIA live region. `prefers-reduced-motion: reduce` disables nonessential movement; `data-motion="reduced"` provides the manual override from ThemeWorkbench.

### Typography system

Use Inter as the primary UI sans with a robust local fallback stack; use JetBrains Mono for metadata, code, timestamps, deltas, shortcuts, and uppercase micro-labels. Headings may use Space Grotesk as the editorial/display accent where it improves hierarchy. Metadata labels use approximately 11px and `letter-spacing: 0.08em`.

### Brand essence and voice

Kestrel UI is a tactile instrument kit for developers who want expressive interfaces without runtime bloat. Personality: precise, tactile, alert.

Headlines and microcopy should be short, technical, and confident. Example lines: “Ship the signal, not the noise.” and “Every state gets a receipt.”

### Wordmark and signature color

The wordmark is a compact `KESTREL / UI` lockup with a small signal mark that evokes a calibration notch, rendered as a CSS/SVG mark rather than plain body text. Cyan `#06b6d4` is the ownable Kestrel signal color and is reserved for active focus, live stream, and calibration accents.

## Architecture and project structure

```text
kestrelui/
├── public/
│   └── manus-routes.json
├── src/
│   ├── components/
│   │   ├── docs/
│   │   │   ├── ShowcaseApp.tsx
│   │   │   ├── ComponentSidebar.tsx
│   │   │   ├── PreviewStage.tsx
│   │   │   ├── PropsPanel.tsx
│   │   │   └── UsagePanel.tsx
│   │   └── ui/
│   │       ├── copyable-code/
│   │       ├── split-pane/
│   │       ├── theme-workbench/
│   │       ├── telemetry-card/
│   │       ├── status-rail/
│   │       └── command-palette/
│   ├── lib/
│   │   └── cn.ts
│   ├── styles/
│   │   └── tokens.css
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── app.config.ts
├── package.json
├── tsconfig.json
├── vite.config.ts
├── oxlint.json
├── plan.md
└── TODO.md
```

`tokens.css` owns theme, density, motion, type, border, shadow, and signal variables. `index.css` owns Tailwind v4 entry wiring, base element treatment, focus/selection rules, and utility composition. Each UI component is independently typed and keeps state ownership local unless the showcase needs to control a state for demonstration.

The six components expose complete default/loading/empty/error-capable behavior where relevant:

- `CopyableCode`: syntax-highlighted code surface with line numbers, keyboard-reachable copy action, visual confirmation, and `aria-live` status.
- `SplitPane`: keyboard-resizable ArrowLeft/ArrowRight/Home/End divider that stacks on mobile.
- `ThemeWorkbench`: live dark/paper, compact/comfortable, and motion/reduced-motion controls.
- `TelemetryCard`: dense metric, delta badge, status dot, and lightweight inline SVG sparkline.
- `StatusRail`: severity filters, event/build feed, timestamp metadata, and pause/resume stream action.
- `CommandPalette`: accessible Cmd/Ctrl+K modal deck with fuzzy filtering, arrow navigation, Escape close, and async action feedback.

The showcase itself uses SplitPane and ThemeWorkbench, includes navigation for all six components, interactive edge-case controls, and a CopyableCode usage tab for every component.

## Build and delivery workflow

1. Create the strict Vite/React/TypeScript project files and install the pinned runtime/dev dependencies with Bun.
2. Configure Tailwind v4, oxlint, the route manifest, and the managed runtime command on port 3000.
3. Implement tokens and primitives first, then the six components, then the documentation showcase.
4. Enable host TypeScript diagnostics before the first application-code batch and resolve actionable diagnostics after each major batch.
5. Verify `bun run build` and `bun run lint` with zero errors, plus HTTP checks for the preview and `/manus-routes.json`.
6. Create the requested public GitHub repository `kestrel-ui`, add the requested description/topics, push `main`, and save the delivered project as the managed checkpoint.
