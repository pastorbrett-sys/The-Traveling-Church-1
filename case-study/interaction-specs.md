# Interaction specifications

## Reader and chat

- Reader search waits 500 ms after at least two characters before requesting results.
- A deep-linked verse scrolls into view, applies a short burst animation, then remains highlighted; an action menu can open automatically.
- Reader selection supports a single verse and multiple verse ranges; selected translation comparison fetches data after the compare panel is shown.
- Chat Enter sends; Shift+Enter inserts a line break. Assistant text streams into the latest message and the chat scrolls to the bottom as it grows.
- Native tab taps animate icon scale/bounce for 300 ms and attempt light haptics.

## Prayer timer

- Timer intro lasts roughly one second; progress/countdown updates use `requestAnimationFrame`.
- Phrase changes every six seconds with a one-second fade.
- Duration options are 5, 10 and 30 minutes.
- Sound-track selector opens/closes as an overlay. Music controls live in an app-level context.

## Motion and animation tokens (from `client/src/index.css` and `capacitor.config.ts`)

| Element / class | Keyframe / mechanism | Duration | Easing / timing |
|---|---|---|---|
| Deep-linked verse highlight (`.verse-burst-highlight`) | `verseBounce` (scale 1 → 1.08 → 0.96 → 1.04 → 0.98 → 1, settles to `rgba(192,142,0,0.15)`) | `600 ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| Onboarding tooltip enter (`.animate-tooltip-enter`) | `tooltipEnter` (vertical drop + spring settle) | `500 ms` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |
| Onboarding tooltip exit (`.animate-tooltip-exit`) | `tooltipExit` (scale 0.9 + 4px drop) | `150 ms` | `ease-in` |
| Onboarding tooltip idle (`.animate-tooltip-float`) | `tooltipFloat` (-3px bob) | `2500 ms` | `ease-in-out`, infinite |
| Upgrade CTA gradient (`.btn-upgrade`) | `goldenPulse` (animated gold gradient) + hover scale `1.02` / active `0.98` | `6000 ms` gradient, `200 ms` transform | `ease-in-out` infinite / `ease` |
| Mobile menu icon (`.menu-icon-enter` / `.menu-icon-exit`) | `menuIconSpinIn` / `menuIconSpinOut` (±90° rotate + scale) | `250 ms` | `ease-out` |
| General fade transitions (`.animate-fade-in`, `.animate-fade-up`, `.animate-fade-in-up`) | `fadeIn` / `fadeUp` / `fadeInUp` | `300 ms` / `800 ms` / `200 ms` | `ease-out` |
| Native tab bar icon tap | Scale/bounce + light haptics | `300 ms` | CSS/React state |
| Book header image reveal (`BookHeaderImage`) | Framer Motion opacity 0→1, `y: 8→0` | `400 ms` | `easeOut` |
| Native splash screen (`capacitor.config.ts`) | `SplashScreen` plugin (`#B78D00`) | `2000 ms` show, `300 ms` fade-out | Auto-hide |

## Browser/native differences

- Desktop hover states exist on buttons/cards; touch uses active-state styling and no hover is required.
- Native UI accounts for status-bar and bottom safe areas; tab bar has a 64 px content height plus safe-area inset.
- Native share/haptic/auth/push integrations depend on OS plugin availability.
- Reduced-motion preference handling is not evident. No microphone/camera gesture or permission action was found.
