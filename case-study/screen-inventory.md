# Screen inventory

“Web” means desktop and mobile browser; the responsive differences are in `responsive-web.md`. Android and iOS render the same React screen inside Capacitor unless noted.

| Screen / route | Purpose and entry | Main actions | Exit / platform |
|---|---|---|---|
| Sea Scroll landing `/` | Product entry; direct URL or app launch | Start reading, start studying, sign in, navigate landing sections, open app listing | Links into Study/Bible/login; all four |
| Study/chat `/pastor-chat` | Ask Pastor Brett; route from landing or Study tab | Choose tradition, choose quick prompt, send, create/restore/delete chat | Bible mode, login, profile, all four |
| Bible reader `/pastor-chat?tab=bible` | Read and study chapter | Pick translation/book/chapter; search; select verses; compare, note, copy, insight | Other tabs; all four |
| Notes `/notes` | Browse personal reflections | Search/filter/sort, view/edit/delete, create general note | Bible/Study or tabs; signed-in only; all four |
| Profile `/profile` | Manage account, billing and usage | Sign out, manage/restore billing, tradition, notifications (native), delete account | Sign-in or other tabs; all four |
| Login `/login` | Sign up/sign in | Google, Apple, email/password, reset password | Requested redirect; all four |
| Native auth callback | Complete sign-in return to app | Exchange one-time auth code | Study/account; native handoff route |
| Prayer timer `/prayer-timer` | Timed prayer with optional music | Select 5/10/30 min, start/stop, choose track, mute, open prayer requests | Prayer tab, study; all four |
| Prayer requests `/prayer-requests` | Submit or view prayer requests | Submit with optional identity/anonymous choice; view own requests | Prayer timer/other route; all four |
| Checkout success/cancel | Report return from web billing | Continue after checkout or return from canceled checkout | Profile/Study; web billing |
| Privacy, terms, support, delete-account | Legal/help/account support | Read content, navigate to account deletion/support actions | Profile or link; all four routes |
| Ethiopian Bible admin, generic admin, ambassador, email preview | Operational/ownership unclear | Omitted pending review | Not counted as customer-facing Sea Scroll screen |

**Screen-inventory limit:** This is a route-level inventory plus major in-screen reader/chat states, not a count of every dialog or transient animation. The signed-in state and native build were not exercised.
