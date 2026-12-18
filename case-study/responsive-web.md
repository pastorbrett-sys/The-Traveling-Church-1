# Responsive behavior on web

Sea Scroll's desktop web and mobile web experiences are served from a single React 18 + Vite + Tailwind CSS bundle (`client/src/App.tsx`). There is no separate mobile subdomain, no alternate mobile route table, and no tablet-only sidebar navigation.

## Breakpoint system

Sea Scroll uses Tailwind CSS's default mobile-first breakpoints plus explicit media queries in `client/src/index.css` and a JS breakpoint hook in `client/src/hooks/use-mobile.tsx`:

| Token / source | Width threshold | Role in Sea Scroll |
|---|---:|---|
| Base (mobile-first) | `< 640px` | Single-column layouts, stacked form controls, full-width primary CTAs, compact reader/chat padding |
| `sm:` | `>= 640px` | Horizontal button groups, wider modal/dialog padding, inline filter bars |
| `md:` / `MOBILE_BREAKPOINT` (`use-mobile.tsx`) | `>= 768px` | Switches from mobile hamburger menu to desktop top navigation; `.hero-title` jumps from `2.8125rem` (45px) to `3.75rem` (60px); multi-column landing feature grids |
| `lg:` | `>= 1024px` | `.hero-title` jumps to `4.6875rem` (75px); full multi-column desktop marketing layout and wider section padding |
| `xl:` / `2xl:` | `>= 1280px` / `>= 1536px` | Outer page gutters widen while core study surfaces stay capped by centered `max-w-*` containers |

## Screen-by-screen responsive shifts

| Screen / component | Mobile web (`< 768px`) | Tablet (`768px – 1023px`) | Desktop (`>= 1024px`) |
|---|---|---|---|
| **Landing (`VagabondBible` + `Navigation`)** | Top nav collapses to hamburger button with `.menu-icon-enter` / `.menu-icon-exit` (250 ms rotate/scale). Hero title `45px`. Hero CTAs stack or stretch full width. Feature cards stack in 1 column. | Desktop nav links visible (`Features`, `About`, `Community`, `Contact`, `Login`). Hero title `60px`. Feature cards expand to multi-column grid. | Hero title `75px`. Full desktop spacing, hover states on cards/buttons (`.btn-upgrade:hover` lifts `-2px` and scales `1.02`). |
| **Study / Chat (`PastorChat`)** | Full-bleed viewport (`100dvh`), sticky composer above mobile keyboard, Chat/Bible top mode switch. Tradition bubbles wrap naturally. | Centered container (`max-w-4xl`) with balanced horizontal margins. | Centered `max-w-4xl` reading/chat column; desktop keyboard shortcuts (`Enter` to send, `Shift+Enter` for newline). |
| **Bible Reader (`BibleReader`)** | Compact toolbar for translation, book, chapter, and search. Verse action bar docks cleanly for thumb reach. After Smart Search selection, code forces a scroll reset to counter iOS Safari visual-viewport jump. | Centered `max-w-4xl` scripture column; compare-translations and insight overlays have wider horizontal room. | Centered `max-w-4xl` scripture column with hover highlights on verses and book/chapter controls. |
| **Notes (`Notes`)** | Search input, book filter, tag filter, and sort controls stack vertically in a column. | Filter controls lay out horizontally in flexible rows; note cards sit in a centered container. | Multi-column or spacious centered list with desktop hover actions (`Edit`, `Delete`). |
| **Profile (`Profile`)** | Single-column stack of Account, Tradition (`TraditionSettings`), Subscription, Usage This Period, and Delete Account cards. | Centered `max-w-2xl` card stack. | Centered `max-w-2xl` card stack. (`NotificationSettings` is hidden on all web widths because push is native-only.) |
| **Prayer Timer & Requests (`PrayerTimer`, `PrayerRequests`)** | Full-height dark viewport (`h-screen` / `100dvh`), thumb-friendly 5/10/30 min controls and bottom track selector overlay. | Same centered layout with extra dark margin around the timer and form. | Same centered layout; audio playback persists across routes via `PrayerAudioProvider`. |
| **Login (`Login`)** | Full-width centered card with stacked Google, Apple, and email/password controls. | Centered card (`max-w-md` style container). | Centered card with desktop hover states. |

## Global mobile/viewport CSS behaviors (`client/src/index.css`)

- `html, body` enforce `overflow-x: hidden`, `min-height: 100dvh`, `-webkit-overflow-scrolling: touch`, and `-webkit-tap-highlight-color: transparent`.
- Scrollbars are globally hidden (`scrollbar-width: none`, `::-webkit-scrollbar { display: none }`) on both desktop and mobile browsers.
- Interactive elements (`button`, `a`, `[role="button"]`, `nav`, `header`, `footer`) disable text selection (`user-select: none`), while reading elements (`p`, `span`, `h1–h6`, `li`, `blockquote`, `input`, `textarea`) explicitly re-enable `user-select: text !important`.

## Android and iOS relationship

Android and iOS render the **mobile web (`< 768px`)** layout inside Capacitor WebView (`com.vagabondbible.app`), with native-only additions: `NativeTabBar` (64 px + `env(safe-area-inset-bottom)`), Android status-bar top offset (`--android-status-bar-height: 44px` default, overridden by `@capacitor-community/safe-area`), and black document background (`#000000`) to prevent light overscroll flashes behind the tab bar. Tablet-specific native layouts (iPad split view / Android landscape rail) are **(not built)**.
