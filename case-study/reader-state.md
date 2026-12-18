# Bible reader state

```mermaid
stateDiagram-v2
  [*] --> LoadingLibrary
  LoadingLibrary --> BookPicker: books loaded
  LoadingLibrary --> Error: books request fails
  BookPicker --> LoadingChapter: select book and chapter
  LoadingChapter --> Reading: chapter loaded
  LoadingChapter --> Error: chapter request fails
  Error --> LoadingLibrary: retry / change selection
  Reading --> Searching: open search
  Searching --> Reading: close or clear
  Searching --> LoadingChapter: choose verse or book result
  Reading --> VerseSelected: tap or select verses
  VerseSelected --> Reading: dismiss selection
  VerseSelected --> Comparing: compare translations
  Comparing --> VerseSelected: close comparison
  VerseSelected --> NoteEditor: save note
  NoteEditor --> VerseSelected: cancel
  NoteEditor --> Reading: note saved
  VerseSelected --> Insight: request insight
  Insight --> Reading: close insight
  Searching --> Discussion: choose question result
  Discussion --> Searching: close discussion
```

Plain English: the reader first loads its library, then loads a chapter. Search and verse selection open temporary states; comparison, notes and AI insight/discussion branch off the selected passage and return to reading when closed or saved. The code has error states but no offline chapter state.
