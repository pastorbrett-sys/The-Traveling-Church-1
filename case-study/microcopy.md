# Microcopy inventory

The following are visible Sea Scroll strings evidenced in the reviewed screen source. Common labels can be localized to English or Amharic. The source map below points to each complete dictionary and inline string set so wording can be verified against the app.

| Screen | English copy / label examples | Amharic / other copy |
|---|---|---|
| Landing | “Start Studying”, “Start Reading”, “Sign In”, “Features”, “About”, “Community”, “Contact” | Main landing content uses translation keys |
| Chat welcome | “Hey I'm Pastor Brett your AI Pastor. How can I help you?”, “Ask Pastor Brett anything...”, “What do you need right now?”, “Study a specific passage”, “I'm confused about a verse”, “I'm struggling with something”, “Something else” | Localized welcome, labels, quick starts; title may render “Father Brett” for that persona |
| Chat states | “Sign in Required”, “Message Limit Reached”, “Upgrade to Pro”, “messages remaining today”, “Your daily limit resets at midnight UTC.”, “I apologize, but I couldn't generate a response. Please try again.” | Amharic-specific prompts and error/limit labels |
| Bible/search | Search placeholder, translation/book/chapter controls, “Search failed”, “Please try again”, “Note saved”, “Your reflection has been saved”, “Unable to get synopsis” | Reader and labels use English/Amharic translations |
| Notes | “My Notes”, “No notes yet”, “Capture your thoughts, reflections, and insights. Your saved notes will appear here.”, “Take a Note”, “Search notes...”, “Filters”, “Sort”, “Edit Note”, “Delete Note”, “Are you sure you want to delete this note? This action cannot be undone.” | Separate Amharic object includes corresponding core labels |
| Notes tags | “Faith”, “Hope”, “Gratitude”, “Prayer”, “Question” | Localized tag labels |
| Profile | “My Profile”, “Subscription”, “Restore Purchases”, “Usage This Period”, “Delete Account”, “This action cannot be undone. This will permanently delete your account and all associated data.” | Profile includes Amharic strings |
| Notifications | “Notifications”, “Manage your notification preferences”, “Verse of the Week”, “Receive an inspiring Bible verse every Tuesday morning”, “Enable Push Notifications” | Preference type names can come from server data |
| Offline | “You're offline. Some features may be unavailable.” | No alternate translation was observed in this banner |
| Prayer timer | “Start”, “Stop”, duration labels, “Select a track”, “Tap to pick music” | Prayer timer uses localization keys and translated track names |
| Login | “Sign In”, “Create Account”, “Password must be at least 6 characters.”, verification and reset success/failure text, provider/network errors | Shared translation catalog provides some login copy; several provider messages are inline English |

## Platform differences

The same React copy is used across web, Android and iOS, except for context such as native tab labels, system-auth/permission dialogs and store billing text. OS-owned text is not controlled by the app.

## Inventory boundary

The exact shared English and Amharic values are maintained in the files below; this Markdown inventory does not duplicate every translation value. This avoids creating a second copy that could drift from the app. Church-owned and uncertain-route copy is intentionally excluded.

| Sea Scroll screen/area | Full copy source | Platform coverage |
|---|---|---|
| Landing page | `shared/translations/en.json` and `shared/translations/am.json`, `landing` group; `client/src/pages/vagabond-bible.tsx` for inline controls | Web desktop/mobile; reused in Android/iOS WebView where that route is used |
| Login and registration | Same translation JSON files, `login` group; `client/src/pages/login.tsx` for validation, verification, reset and provider errors | Web desktop/mobile, Android, iOS |
| Bible reader, search, notes, insight and synopsis surfaces | `client/src/components/bible-reader.tsx`, `uiText.en` and `uiText.am`; inline error/toast text in the same component | All four |
| Pastor Brett chat | `client/src/pages/pastor-chat.tsx`, `chatUiText.en` and `chatUiText.am`; the SSE error-state copy is inline in the page | All four |
| Notes list/editor | `client/src/pages/notes.tsx`, `notesUiText.en` and `notesUiText.am` | All four |
| Profile, subscription and notifications | `client/src/pages/profile.tsx`, `profileUiText.en` and `profileUiText.am`; notification labels are passed to `client/src/components/notification-settings.tsx` | All four for profile/subscription; native-only notification controls |
| Upgrade and purchase states | `client/src/components/upgrade-dialog.tsx`, `uiText.en` and `uiText.am`; platform wording is composed from native/web suffixes | All four; payment disclosure differs by platform |
| Onboarding hints | Both shared translation JSON files, `onboarding` group | All four |
| Prayer timer and its local completion notification | Both shared translation JSON files, `prayer_timer` group; timer-specific inline labels in `client/src/pages/prayer-timer.tsx` | All four; OS notification wording is native |
| Prayer requests | Both shared translation JSON files, `prayer_requests` group; state labels in `client/src/pages/prayer-requests.tsx` | All four |
| Verse share sheet | Both shared translation JSON files, `verse_share` group; platform share UI is supplied by the operating system where invoked | All four |
| Global offline state | `client/src/components/offline-banner.tsx` | All four runtimes |

The product uses the same React strings on desktop web, mobile web, Android and iOS unless a row calls out an OS-owned sheet, permission, store or native notification. App Store/Play Store listing text, system-owned consent dialogs and third-party provider error copy are not in this repository. Ambassador/admin copy and ambiguous cross-product routes are excluded as required by scope.
