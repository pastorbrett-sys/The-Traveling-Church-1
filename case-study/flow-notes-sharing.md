# Core flow: save, manage, copy and share

## Save a selected verse as a note

1. In Bible mode, select a verse or range.
2. Choose the note action in the verse action bar.
3. Enter a reflection, optionally choose tags (Faith, Hope, Gratitude, Prayer, Question).
4. Save. The authenticated API stores verse reference/text, note content, tags and book/chapter/verse.
5. Success toast confirms save; milestone toast appears at selected note counts and can link to Notes.

## Manage notes

- Notes screen loads the account's notes, then supports local text filtering, book/tag filters and newest/oldest/book-order sorting.
- Open a note to view; edit content/tags; delete requires a confirmation dialog.
- General notes can be created without a verse reference.
- Guest access redirects to Bible mode; notes are account-gated.

## Copy/share

- Select verse(s) → copy action writes quoted verse/reference/translation to clipboard.
- A share affordance is present in the reader. Platform-specific share-sheet result/fallback is not verified in this source review.
- Native apps use Capacitor integrations where wired; web uses browser capabilities where available.

## Platform differences

The notes page and note data model are shared. Web uses browser controls; Android/iOS add native tabs, safe areas and haptics. No per-platform note format difference was found.
