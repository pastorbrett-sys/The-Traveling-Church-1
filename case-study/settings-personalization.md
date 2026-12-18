# Settings and personalization

| Setting/action | What it changes | Web desktop | Web mobile | Android | iOS |
|---|---|---:|---:|---:|---:|
| Bible translation | Text source and Amharic language behavior | Yes | Yes | Yes | Yes |
| AI tradition/persona | Tradition context and “Pastor”/“Father” title in assistant prompt | Yes | Yes | Yes | Yes |
| Name/photo/email | Profile display from account data; no profile editor evidenced in reviewed screen | Read/display | Read/display | Read/display | Read/display |
| Notification permission | OS authorization for push | No UI | No UI | OS permission | OS permission |
| Verse notification preferences | Toggle active notification types | Hidden | Hidden | Yes | Yes |
| Subscription | View Pro state; web billing portal or native store settings/restore | Stripe | Stripe | RevenueCat/store | RevenueCat/store |
| AI usage | View counts/remaining limits and upgrade | Yes | Yes | Yes | Yes |
| Sign out | End current account session | Yes | Yes | Yes | Yes |
| Delete account | Permanently remove account/data after confirmation | Yes | Yes | Yes | Yes |
| Reader choice / selected chapter | Current reader screen state | Current device/session | Current device/session | Current device/session | Current device/session |

Translation is stored in local storage, not a dedicated server profile preference. Tradition is cached locally and synchronized to a user profile when authenticated. The repository has no theme selector; CSS describes light web surfaces, with a dark native tab bar.
