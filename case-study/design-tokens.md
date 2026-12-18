# Design tokens

Values below are extracted from CSS variables and repeated component styles. Some controls use literal values outside the global theme.

## Global theme (light — from `client/src/index.css`)

| Token | CSS Variable | Value |
|---|---|---|
| Background | `--background` | `hsl(30, 20%, 97%)` |
| Foreground | `--foreground` | `hsl(20, 10%, 25%)` |
| Card / Popover | `--card`, `--popover` | `hsl(0, 0%, 100%)` |
| Card / Popover foreground | `--card-foreground`, `--popover-foreground` | `hsl(20, 10%, 25%)` |
| Primary | `--primary` | `hsl(25, 35%, 45%)` |
| Primary foreground | `--primary-foreground` | `hsl(30, 20%, 97%)` |
| Secondary | `--secondary` | `hsl(35, 65%, 55%)` |
| Secondary foreground | `--secondary-foreground` | `hsl(20, 10%, 25%)` |
| Accent | `--accent` | `hsl(15, 45%, 60%)` |
| Accent foreground | `--accent-foreground` | `hsl(30, 20%, 97%)` |
| Muted | `--muted` | `hsl(30, 15%, 90%)` |
| Muted foreground | `--muted-foreground` | `hsl(20, 10%, 40%)` |
| Border / Input | `--border`, `--input` | `hsl(30, 20%, 88%)` |
| Focus ring | `--ring` | `hsl(25, 35%, 45%)` |
| Destructive | `--destructive` | `hsl(355.93deg 48.36% 47.84%)` |
| Destructive foreground | `--destructive-foreground` | `hsl(0, 0%, 100%)` |
| Radius | `--radius` | `0.75rem` |
| Sans | `--font-sans` | `'Poppins', system-ui, -apple-system, sans-serif` |
| Heading | `--font-heading` | `'Playfair Display', Georgia, serif` |
| Serif fallback | `--font-serif` | `Georgia, serif` |
| Mono | `--font-mono` | `Menlo, monospace` |
| Hero title scale | `.hero-title` | `2.8125rem` (45px) base, `3.75rem` (60px) at `>=768px`, `4.6875rem` (75px) at `>=1024px` |

## Safe-area and native layout CSS variables

| CSS Variable | Value |
|---|---|
| `--safe-area-top` / `--safe-area-bottom` / `--safe-area-left` / `--safe-area-right` | `env(safe-area-inset-*, 0px)` |
| `--android-status-bar-height` | `44px` (default fallback; may be overridden by safe-area plugin) |
| `--tab-bar-height` | `64px` |
| `--bottom-nav-offset` | `calc(var(--tab-bar-height) + var(--safe-area-bottom))` |

## Repeated product accents and layout

- Gold/ochre accents appear as `#c08e00`, `#d79942`, `#b8860b` and splash-screen `#B78D00`; these are not consolidated into a single global token.
- Native tab bar is black with a gold active state and white/gray inactive state.
- Common content widths include 4xl reader/chat region and 2xl profile region.
- General radius variants derive from the 0.75rem base; rounded-full is used on selected marketing/action buttons.
- Safe areas: CSS `env(safe-area-inset-*)`; native bottom tab height is 64 px, plus safe-area bottom inset. Android status bar default is 44 px and may be replaced by plugin height.
- Shadows use Tailwind/Radix utilities and component-specific styles; there is no unified shadow token table.

## Platform differences

- Web base is light; CSS comments state dark mode was removed.
- Native tab chrome and some native screens use black/dark backgrounds while core surfaces remain light.
- Tailwind breakpoints use defaults (`sm`, `md`, `lg`, etc.); key landing hero type steps at 768 px and 1024 px.
- Spacing is predominantly Tailwind scale plus screen-specific inline values; no independent platform spacing scale found.
