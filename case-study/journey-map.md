# Journey map: read, reflect and return

| Stage | User action | Product support in code | Likely friction from implementation |
|---|---|---|---|
| Arrive | Open website or app | Sea Scroll landing; “Start Reading” and “Start Studying” entry points | Web root depends on host routing; app-store onboarding is not in repository |
| Choose mode | Select Bible or Study | Web Chat/Bible switch; native five-item tab bar | Chat and Bible share route, which may make deep links/query state important |
| Find passage | Choose translation/book/chapter or search | Translation list, book picker, chapter controls, Smart Search | Smart Search requires sign-in and has a separate click-through credit; AI preview not verified |
| Read | Scroll and select verse | Verse controls, chapter nav, selection and comparison | No offline text cache; selection behavior and tap targets not device-tested |
| Understand | Ask Pastor Brett or request insight | Streaming chat, tradition-aware persona, selected verse prompt | AI can generate claims without retrieval verification; response latency and safety outcomes unmeasured |
| Keep reflection | Save/edit note | Account-scoped notes, tags, filters, milestones | Login gate; notes depend on API; cross-device behavior not tested live |
| Return | Reopen account, notification or app tab | Conversation restore, profile, native verse push deep link | Translation choice remains device-local; reading position continuity unclear |

This is an evidence-based hypothesis, not a user-research finding. No user interviews, analytics results or task tests were conducted.
