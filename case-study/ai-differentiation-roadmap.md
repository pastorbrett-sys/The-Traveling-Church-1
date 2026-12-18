# What is distinct in the current approach

These are implementation differences, not marketing claims:

- One Bible-study interface combines a reader, typed Smart Search suggestions, streamed pastoral-style chat, verse insight, notes and a prayer timer.
- The assistant can adapt its title and theological emphasis using a user-selected tradition profile.
- Translation choice affects AI model routing and language instructions; Ethiopian/Amharic Bible content is supported through local content files.
- Native apps share the web study UI but add tabs, haptics, push reminders and RevenueCat billing.
- Verse push can deep-link back into a selected Bible passage.

## Not implemented / not evidenced

- Retrieval-augmented generation, embeddings, verified scripture citations, a licensed commentary corpus, translation-level quote checking, custom fine-tuning, crisis triage, AI quality evaluation and cross-device reader-position sync are not built in the reviewed paths.
- There is no documented product roadmap or future AI work in the Git history reviewed here. Any ideas beyond the implemented behavior are deliberately not presented as planned work.
- Generic image-generation integration code is present in the repository's shared integration layer, but no Sea Scroll screen or flow invoking it was established. It is excluded from the Sea Scroll feature model pending Brett's review.
