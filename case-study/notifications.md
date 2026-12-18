# Notifications and reminders

## Native push flow (Android and iOS)

1. Push setup runs only on native platforms and after a user ID becomes available.
2. App checks permission and requests it when status is `prompt`.
3. If granted, it registers with the OS, receives a device token, and sends token/platform/timezone/UTC offset to the shared notification API.
4. Server stores or updates the token and ensures default preferences exist.
5. Profile shows notification settings only on native; user can toggle active types.
6. Tapping a verse push can open the Bible to the passage, optionally select/highlight it. Announcement links open in a browser.

## Types and schedule evidence

- Schema supports active notification types, per-user preferences, send day/hour, priority and logs.
- UI includes a “Verse of the Week” preference. Server code also handles verse-of-day, verse-of-week and announcement payloads.
- Code has timezone-aware scheduling fields; exact active schedule configuration is database/admin state and was not queried.
- Notification text can be translated by a Gemini Flash helper; fallback is original text.

## Browser/email

- No web-push permission/token flow or browser notification preferences were found.
- Email reminders are not documented here because the repository combines product surfaces and their Sea Scroll ownership was not established.

## Permission denied / recovery

- If denied, setup stops; profile shows an enable-notifications control which can request again. OS settings may be required after permanent denial.
- Registration errors are logged and do not stop the main app from rendering.
- Native notification badges/delivered notifications are cleared on tap, launch and resume where plugin support exists.
