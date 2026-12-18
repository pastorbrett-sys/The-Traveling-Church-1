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

## Browser/native differences

- Desktop hover states exist on buttons/cards; touch uses active-state styling and no hover is required.
- Native UI accounts for status-bar and bottom safe areas; tab bar has a 64 px content height plus safe-area inset.
- Native share/haptic/auth/push integrations depend on OS plugin availability.
- Reduced-motion preference handling is not evident. No microphone/camera gesture or permission action was found.
