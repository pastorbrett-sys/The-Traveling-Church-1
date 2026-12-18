# Reusable component inventory

This inventory covers the named components imported by Sea Scroll routes and global app shell, plus the page-local interaction components. Church-specific sections and pages are intentionally excluded. Generic Shadcn/Radix primitives are grouped by the component types used in these screens.

| Component/family | Role and variants/states | Platforms |
|---|---|---|
| Component | Role and variants/states | Platforms |
|---|---|---|
| `DynamicHead` | Route-sensitive document/head metadata | All four |
| `Navigation` | Brand header, auth actions, mobile/collapsed navigation | All four |
| `NativeTabBar` / `NativeTabBarSpacer` | Five tabs; active, inactive and tapped states; guest login sheet; safe-area spacer | Android/iOS only |
| `FloatingPrayerButton` | Persistent entry point to prayer timer; position preference | All four, with native layout |
| `OfflineBanner` | Visible when runtime reports offline | All four runtimes |
| `PlatformToggle` | Native simulation/debug control; not a core customer task | Browser development surface; exact production visibility is unverified |
| `AnimatedPastorPriest` | Landing hero title/persona animation | All four |
| `BibleReader` | Translation, book, chapter, search, verse content and action surfaces | All four |
| `OnboardingProvider`, `OnboardingTooltip`, `useOnboardingState` | Tooltip state for translation, verse selection and action bar | All four |
| Verse action bar | Selected verse/range; note, insight, compare, copy and share actions | All four; haptics on native |
| Book picker / search result cards | Browse books and render typed AI results | All four |
| Insight / discussion overlays | Streamed answer, follow-up input, close state | All four |
| `VerseShareSheet` | Select background/image and share verse | All four; native share support depends on plugin |
| Note composer/editor | Verse-bound or general note, tag choices, loading, save/cancel | All four |
| `WelcomeMessage` (local to chat page) | Greeting, tradition choices, custom tradition input and quick starts | All four |
| Chat message list (local to chat page) | User/assistant messages, Markdown, verse links, streaming placeholder/error | All four |
| `LoginSheet` | Login prompt opened from gated navigation/action | All four as a shared React overlay |
| Login form | Sign-in/sign-up tabs, provider states, email verification, reset and errors | All four |
| `UpgradeDialog` | Feature-specific usage cap and upgrade action | All four |
| `NotificationSettings` | Permission prompt, loading, notification toggles and empty state | Android/iOS only |
| `TraditionSettings` | Current tradition, preset/custom selection, classification, local/server save | All four |
| Profile cards and deletion confirmation | Identity, subscription, usage, restore/manage, destructive confirmation | All four |
| Prayer timer and local `SoundWaveIcon` | Duration, intro/countdown, playing state, track selector | All four |
| Prayer request form | Personal/anonymous submission, input/confirmation states | All four |
| `PrayerAudioProvider` | App-level audio/timer context that survives route navigation | All four; device audio behavior differs |
| Toast/alert/dialog primitives | Success/error notices and destructive confirmation | All four |
| Shared UI primitives | `Button`, `Card`, `Input`, `Textarea`, `Label`, `Badge`, `Dialog`, `AlertDialog`, `Select`, `DropdownMenu`, `Switch`, `Tabs`, `Toast`, `Tooltip`, `ScrollArea`, `Separator`, `Skeleton`, `Progress`, `RadioGroup`, `Checkbox`, `Sheet` and related Radix wrappers | Shared React UI |

The components above represent the Sea Scroll-facing code path. Internal component composition can change, and this is not an audit of every unused generic UI wrapper in the repository.
