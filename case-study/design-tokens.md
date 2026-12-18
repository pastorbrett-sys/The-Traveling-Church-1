# Design tokens

Values below are extracted from CSS variables and repeated component styles. Some controls use literal values outside the global theme.

## Global theme (light)

| Token | Value |
|---|---|
| Background | `hsl(30, 20%, 97%)` |
| Foreground | `hsl(20, 10%, 25%)` |
| Card | `hsl(0, 0%, 100%)` |
| Primary | `hsl(25, 35%, 45%)` |
| Secondary | `hsl(35, 65%, 55%)` |
| Accent | `hsl(15, 45%, 60%)` |
| Muted | `hsl(30, 15%, 90%)` |
| Border/input | `hsl(30, 20%, 88%)` |
| Destructive | `hsl(355.93deg 48.36% 47.84%)` |
| Radius | `0.75rem` |
| Sans | Poppins, system sans-serif |
| Heading | Playfair Display, Georgia |
| Serif fallback | Georgia |
| Mono | Menlo |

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
