import { useMemo, useState } from "react";
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Search,
  Sparkles,
  X,
} from "lucide-react";

type BibleBook = { name: string; chapters: number };

const oldTestament: BibleBook[] = [
  { name: "Genesis", chapters: 50 }, { name: "Exodus", chapters: 40 }, { name: "Leviticus", chapters: 27 },
  { name: "Numbers", chapters: 36 }, { name: "Deuteronomy", chapters: 34 }, { name: "Joshua", chapters: 24 },
  { name: "Judges", chapters: 21 }, { name: "Ruth", chapters: 4 }, { name: "1 Samuel", chapters: 31 },
  { name: "2 Samuel", chapters: 24 }, { name: "1 Kings", chapters: 22 }, { name: "2 Kings", chapters: 25 },
  { name: "1 Chronicles", chapters: 29 }, { name: "2 Chronicles", chapters: 36 }, { name: "Ezra", chapters: 10 },
  { name: "Nehemiah", chapters: 13 }, { name: "Esther", chapters: 10 }, { name: "Job", chapters: 42 },
  { name: "Psalms", chapters: 150 }, { name: "Proverbs", chapters: 31 }, { name: "Ecclesiastes", chapters: 12 },
  { name: "Song of Solomon", chapters: 8 }, { name: "Isaiah", chapters: 66 }, { name: "Jeremiah", chapters: 52 },
  { name: "Lamentations", chapters: 5 }, { name: "Ezekiel", chapters: 48 }, { name: "Daniel", chapters: 12 },
  { name: "Hosea", chapters: 14 }, { name: "Joel", chapters: 3 }, { name: "Amos", chapters: 9 },
  { name: "Obadiah", chapters: 1 }, { name: "Jonah", chapters: 4 }, { name: "Micah", chapters: 7 },
  { name: "Nahum", chapters: 3 }, { name: "Habakkuk", chapters: 3 }, { name: "Zephaniah", chapters: 3 },
  { name: "Haggai", chapters: 2 }, { name: "Zechariah", chapters: 14 }, { name: "Malachi", chapters: 4 },
];

const newTestament: BibleBook[] = [
  { name: "Matthew", chapters: 28 }, { name: "Mark", chapters: 16 }, { name: "Luke", chapters: 24 },
  { name: "John", chapters: 21 }, { name: "Acts", chapters: 28 }, { name: "Romans", chapters: 16 },
  { name: "1 Corinthians", chapters: 16 }, { name: "2 Corinthians", chapters: 13 }, { name: "Galatians", chapters: 6 },
  { name: "Ephesians", chapters: 6 }, { name: "Philippians", chapters: 4 }, { name: "Colossians", chapters: 4 },
  { name: "1 Thessalonians", chapters: 5 }, { name: "2 Thessalonians", chapters: 3 }, { name: "1 Timothy", chapters: 6 },
  { name: "2 Timothy", chapters: 4 }, { name: "Titus", chapters: 3 }, { name: "Philemon", chapters: 1 },
  { name: "Hebrews", chapters: 13 }, { name: "James", chapters: 5 }, { name: "1 Peter", chapters: 5 },
  { name: "2 Peter", chapters: 3 }, { name: "1 John", chapters: 5 }, { name: "2 John", chapters: 1 },
  { name: "3 John", chapters: 1 }, { name: "Jude", chapters: 1 }, { name: "Revelation", chapters: 22 },
];

const bookmarkedBooks = new Set(["Psalms", "John", "Philippians"]);

export function QuickIndexSelector() {
  const [testament, setTestament] = useState<"Old Testament" | "New Testament">("New Testament");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState<string | null>("John");
  const [version, setVersion] = useState<"KJV" | "WEB" | "ETH">("KJV");
  const [versionOpen, setVersionOpen] = useState(false);
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [selected, setSelected] = useState<{ book: string; chapter: number } | null>(null);
  const [activeTab, setActiveTab] = useState<"Bible" | "Chat">("Bible");
  const [showSmartSearch, setShowSmartSearch] = useState(false);

  const books = testament === "Old Testament" ? oldTestament : newTestament;
  const filteredBooks = useMemo(() => books.filter((book) => {
    const matches = book.name.toLowerCase().includes(query.trim().toLowerCase());
    return matches && (!bookmarksOnly || bookmarkedBooks.has(book.name));
  }), [books, query, bookmarksOnly]);
  const hasAiQuery = query.trim().length > 2 && !filteredBooks.length;

  return (
    <main className="relative mx-auto flex h-[100dvh] min-h-[650px] w-full max-w-[430px] flex-col overflow-hidden bg-[#f5f0e5] text-[#302d26] [font-family:Georgia,'Times_New_Roman',serif]">
      <header className="z-20 shrink-0 border-b border-[#dfd7c6] bg-[#faf7ef]/95 px-5 pt-[max(12px,env(safe-area-inset-top))] backdrop-blur-sm">
        <div className="flex h-10 items-center justify-between">
          <div className="flex items-center gap-1 rounded-full border border-[#e4ddcf] bg-[#f4efe4] p-1 text-[12px] [font-family:ui-sans-serif,system-ui,sans-serif]">
            {(["Chat", "Bible"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-3.5 py-1.5 transition-colors ${activeTab === tab ? "bg-[#302d26] text-[#faf7ef]" : "text-[#716b5f] hover:text-[#302d26]"}`}
                aria-pressed={activeTab === tab}
              >
                {tab}
              </button>
            ))}
          </div>
          <div className="relative">
            <button
              onClick={() => setVersionOpen((open) => !open)}
              className="flex items-center gap-2 rounded-full border border-[#d9cfbb] bg-[#faf7ef] px-3 py-2 text-[11px] font-semibold tracking-[0.12em] text-[#64583f] [font-family:ui-sans-serif,system-ui,sans-serif]"
              aria-label={`Bible version ${version}; choose version`}
              aria-expanded={versionOpen}
            >
              {version}<ChevronDown size={13} strokeWidth={1.7} />
            </button>
            {versionOpen && (
              <div className="absolute right-0 top-11 z-40 w-28 overflow-hidden rounded-xl border border-[#dfd7c6] bg-[#faf7ef] p-1 shadow-[0_8px_24px_rgba(48,45,38,.12)]">
                {(["KJV", "WEB", "ETH"] as const).map((item) => (
                  <button key={item} onClick={() => { setVersion(item); setVersionOpen(false); }} className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs hover:bg-[#f1eadb]">
                    <span>{item}</span>{version === item && <Check size={13} className="text-[#a77f37]" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="pb-4 pt-3">
          <div className="flex gap-2">
            <label className="flex h-12 min-w-0 flex-1 items-center gap-2.5 rounded-xl border border-[#dfd7c6] bg-[#fffdf8] px-3.5 shadow-[0_2px_8px_rgba(75,62,35,.035)] focus-within:border-[#b99b60]">
              <Search size={17} className="shrink-0 text-[#8f8061]" strokeWidth={1.7} />
              <input
                value={query}
                onChange={(event) => { setQuery(event.target.value); setShowSmartSearch(true); }}
                placeholder="Find a book or ask a question"
                className="w-full bg-transparent text-[13px] text-[#302d26] outline-none placeholder:text-[#9b9589] [font-family:ui-sans-serif,system-ui,sans-serif]"
                aria-label="Search Bible books or ask a question"
              />
              {query && <button onClick={() => { setQuery(""); setShowSmartSearch(false); }} aria-label="Clear search"><X size={15} className="text-[#928a7c]" /></button>}
            </label>
            <button
              onClick={() => setBookmarksOnly((value) => !value)}
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors ${bookmarksOnly ? "border-[#a77f37] bg-[#eee4cf] text-[#8c6727]" : "border-[#dfd7c6] bg-[#faf7ef] text-[#716b5f] hover:bg-[#f0eadd]"}`}
              aria-label={bookmarksOnly ? "Show all books" : "Show bookmarked books"}
              aria-pressed={bookmarksOnly}
            >
              <Bookmark size={18} strokeWidth={1.6} fill={bookmarksOnly ? "currentColor" : "none"} />
            </button>
          </div>
          {showSmartSearch && query.trim().length > 0 && (
            <div className="mt-2 overflow-hidden rounded-xl border border-[#e1d7c3] bg-[#fffdf8] shadow-[0_7px_18px_rgba(48,45,38,.06)]">
              {hasAiQuery ? (
                <div className="p-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[.15em] text-[#9a7433] [font-family:ui-sans-serif,system-ui,sans-serif]"><Sparkles size={12} /> Smart Search</div>
                  <button onClick={() => { setSelected({ book: "Philippians", chapter: 4 }); setQuery(""); setShowSmartSearch(false); }} className="mt-2 block w-full rounded-lg bg-[#f5f0e5] p-2.5 text-left hover:bg-[#efe7d7]">
                    <span className="block text-[13px]">Philippians 4:6–7</span>
                    <span className="mt-0.5 block text-[11px] text-[#847b6b] [font-family:ui-sans-serif,system-ui,sans-serif]">A passage on worry, prayer, and peace</span>
                  </button>
                  <button onClick={() => { setQuery(""); setShowSmartSearch(false); }} className="mt-1.5 flex w-full items-center justify-between px-1 py-1 text-left text-[12px] text-[#6c604a]">
                    <span>Ask Pastor John</span><ChevronRight size={14} />
                  </button>
                </div>
              ) : (
                <div className="px-3 py-2 text-[11px] text-[#898173] [font-family:ui-sans-serif,system-ui,sans-serif]">
                  {filteredBooks.length ? `${filteredBooks.length} ${filteredBooks.length === 1 ? "book" : "books"} match` : "No books match this search"}
                  <button onClick={() => setShowSmartSearch(false)} className="float-right font-medium text-[#8e6c32]">Done</button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      <div className="sticky top-0 z-10 shrink-0 border-b border-[#dfd7c6] bg-[#f5f0e5] px-5 py-3">
        <div className="flex items-center justify-between">
          <div className="flex rounded-full border border-[#ded5c4] bg-[#eee8dc] p-1 [font-family:ui-sans-serif,system-ui,sans-serif]">
            {(["Old Testament", "New Testament"] as const).map((name) => (
              <button key={name} onClick={() => { setTestament(name); setExpanded(null); setSelected(null); setBookmarksOnly(false); }}
                className={`rounded-full px-3.5 py-2 text-[11px] transition-colors ${testament === name ? "bg-[#faf7ef] text-[#302d26] shadow-[0_1px_3px_rgba(48,45,38,.11)]" : "text-[#817969]"}`}
                aria-pressed={testament === name}>{name === "Old Testament" ? "Old" : "New"} Testament</button>
            ))}
          </div>
          <span className="pr-0.5 text-[10px] tracking-[.12em] text-[#948a77] [font-family:ui-sans-serif,system-ui,sans-serif]">{testament === "Old Testament" ? "39" : "27"} BOOKS</span>
        </div>
      </div>

      <section className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-24">
        <div className="flex items-end justify-between pb-2 pt-4">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[.2em] text-[#9a7433] [font-family:ui-sans-serif,system-ui,sans-serif]">{testament}</p>
            <h1 className="mt-1 text-[23px] leading-none tracking-[-.025em] text-[#302d26]">Choose a book</h1>
          </div>
          <span className="pb-0.5 text-[10px] text-[#938b7d] [font-family:ui-sans-serif,system-ui,sans-serif]">Tap to open chapters</span>
        </div>
        {selected && (
          <div className="mb-2 flex items-center justify-between rounded-lg border border-[#d8c79f] bg-[#f0e7d4] px-3 py-2 text-[12px]">
            <span><span className="text-[#8d6a30]">Selected</span><span className="mx-2 text-[#b0a58f]">/</span>{selected.book} {selected.chapter}</span>
            <button onClick={() => setSelected(null)} className="text-[#786e5d]" aria-label="Clear selected passage"><X size={14} /></button>
          </div>
        )}
        {filteredBooks.length > 0 ? (
          <div className="divide-y divide-[#dfd7c6]">
            {filteredBooks.map((book) => {
              const isExpanded = expanded === book.name;
              return (
                <div key={book.name}>
                  <button
                    onClick={() => { setExpanded(isExpanded ? null : book.name); setSelected(null); }}
                    className={`flex min-h-[51px] w-full items-center justify-between text-left transition-colors ${isExpanded ? "text-[#8f6b2e]" : "text-[#302d26]"}`}
                    aria-expanded={isExpanded}
                  >
                    <span className="flex items-center gap-2.5 text-[17px] tracking-[-.015em]">
                      {book.name}
                      {bookmarkedBooks.has(book.name) && <Bookmark size={11} className="text-[#b18b4b]" strokeWidth={1.5} />}
                    </span>
                    <span className="flex items-center gap-2.5 [font-family:ui-sans-serif,system-ui,sans-serif]">
                      <span className="text-[10px] tracking-[.04em] text-[#928a7c]">{book.chapters} ch.</span>
                      <ChevronRight size={15} className={`text-[#a59a86] transition-transform duration-200 ${isExpanded ? "rotate-90 text-[#a77f37]" : ""}`} strokeWidth={1.5} />
                    </span>
                  </button>
                  {isExpanded && (
                    <div className="border-t border-[#e8dfcf] pb-3 pt-3">
                      <div className="mb-2.5 flex items-center justify-between">
                        <span className="text-[9px] font-semibold uppercase tracking-[.17em] text-[#a0875a] [font-family:ui-sans-serif,system-ui,sans-serif]">Chapter</span>
                        <span className="text-[10px] text-[#9b9283] [font-family:ui-sans-serif,system-ui,sans-serif]">Select a number</span>
                      </div>
                      <div className="grid grid-cols-7 gap-1.5">
                        {Array.from({ length: book.chapters }, (_, index) => index + 1).map((chapter) => {
                          const isSelected = selected?.book === book.name && selected.chapter === chapter;
                          return <button key={chapter} onClick={() => setSelected({ book: book.name, chapter })}
                            className={`aspect-square rounded-lg border text-[12px] transition-colors [font-family:ui-sans-serif,system-ui,sans-serif] ${isSelected ? "border-[#a77f37] bg-[#a77f37] text-[#fffaf0]" : "border-[#e5ddce] bg-[#faf7ef] text-[#625c50] hover:border-[#b89a60] hover:bg-[#eee7d9]"}`}
                            aria-label={`${book.name} chapter ${chapter}`} aria-pressed={isSelected}>{chapter}</button>;
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 rounded-xl border border-dashed border-[#d8cfbd] px-5 py-7 text-center">
            <BookOpen size={19} className="mx-auto text-[#a77f37]" strokeWidth={1.4} />
            <p className="mt-2 text-[15px]">No books found</p>
            <p className="mt-1 text-[11px] text-[#8b8375] [font-family:ui-sans-serif,system-ui,sans-serif]">Try another title or clear your bookmarks.</p>
            <button onClick={() => { setQuery(""); setBookmarksOnly(false); }} className="mt-3 text-[11px] font-semibold text-[#8d6a30] [font-family:ui-sans-serif,system-ui,sans-serif]">Show all books</button>
          </div>
        )}
        <div className="mt-5 flex items-center justify-center gap-2 pb-4 text-[9px] uppercase tracking-[.16em] text-[#aaa08e] [font-family:ui-sans-serif,system-ui,sans-serif]">
          <span className="h-px w-7 bg-[#dfd7c6]" /> {testament === "Old Testament" ? "The law · history · poetry · prophets" : "The gospels · letters · revelation"} <span className="h-px w-7 bg-[#dfd7c6]" />
        </div>
      </section>
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-[#f5f0e5] to-transparent" />
      {activeTab === "Chat" && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#302d26]/20 p-7 backdrop-blur-[2px]">
          <div className="w-full rounded-2xl border border-[#dfd7c6] bg-[#faf7ef] p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <p className="text-[18px]">Study with Sea Scroll</p>
              <button onClick={() => setActiveTab("Bible")} aria-label="Close chat preview"><X size={17} className="text-[#817969]" /></button>
            </div>
            <p className="mt-2 text-[12px] leading-5 text-[#7d7568] [font-family:ui-sans-serif,system-ui,sans-serif]">Your Bible stays close. Switch back to continue browsing books and chapters.</p>
            <button onClick={() => setActiveTab("Bible")} className="mt-4 rounded-lg bg-[#302d26] px-4 py-2 text-[12px] text-[#faf7ef] [font-family:ui-sans-serif,system-ui,sans-serif]">Return to Bible</button>
          </div>
        </div>
      )}
    </main>
  );
}
