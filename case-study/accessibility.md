# Accessibility audit from source

This is a source inspection, not a VoiceOver, TalkBack, keyboard or contrast test.

## Evidence of support

- Radix-based dialogs, menus, switches, labels and other primitives provide common accessibility behavior when correctly composed.
- Buttons and form labels are used throughout login, settings and reader controls.
- Focused reader search, chat input and modal controls have test IDs; test IDs are not accessibility labels.
- Some meaningful image controls contain alt text; decorative icons are often paired with visible text.
- Focus-visible styling is explicitly defined on Sea Scroll's `.btn-upgrade` (`outline: 3px solid rgba(107, 78, 10, 0.6); outline-offset: 3px`) and via Tailwind/Radix ring utilities on standard controls.
- Keyboard: Enter sends chat; Shift+Enter makes a new line. Browser input controls remain keyboard-operable where native HTML/Radix behavior is preserved.
- Amharic copy is available in important study and account flows.

## Gaps or unverified areas

- No complete VoiceOver/TalkBack labels, reading order or focus-order audit is documented. Icon-only buttons and dynamic stream announcements need device testing.
- No code-level reduced-motion preference handling was found despite multiple animations.
- Dynamic Type/text scaling behavior is not measured; custom pixel sizes and fixed heights may constrain scaling.
- No contrast ratios, minimum hit-target measurements or zoom/reflow test were run.
- Global CSS suppresses text selection on interactive elements and hides scrollbars. The impact should be checked with assistive tech and magnification.
- Custom WebView tab bar does not prove native platform accessibility conventions.
- Search results, chat stream updates, toasts and offline status may require live-region verification.
- There is no evidence of a full web keyboard audit or guaranteed focus return for every custom overlay.

## By platform

- **Web desktop:** standard browser keyboard/focus is available; custom flow and responsive zoom are unverified.
- **Web mobile:** screen-reader and software-keyboard layouts are unverified.
- **Android:** TalkBack, font scaling and native plugin announcements are unverified.
- **iOS:** VoiceOver, Dynamic Type, safe-area zoom and native sheet behavior are unverified.
