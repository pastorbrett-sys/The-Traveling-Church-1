import { useMemo, useState } from "react";
import { Bookmark, ChevronDown, Search, X } from "lucide-react";

type Testament = "Old" | "New";
type Book = { name: string; chapters: number; testament: Testament };

const books: Book[] = [
  { name: "Genesis", chapters: 50, testament: "Old" },
  { name: "Exodus", chapters: 40, testament: "Old" },
  { name: "Leviticus", chapters: 27, testament: "Old" },
  { name: "Numbers", chapters: 36, testament: "Old" },
  { name: "Deuteronomy", chapters: 34, testament: "Old" },
  { name: "Joshua", chapters: 24, testament: "Old" },
  { name: "Judges", chapters: 21, testament: "Old" },
  { name: "Ruth", chapters: 4, testament: "Old" },
  { name: "1 Samuel", chapters: 31, testament: "Old" },
  { name: "2 Samuel", chapters: 24, testament: "Old" },
  { name: "1 Kings", chapters: 22, testament: "Old" },
  { name: "2 Kings", chapters: 25, testament: "Old" },
  { name: "1 Chronicles", chapters: 29, testament: "Old" },
  { name: "2 Chronicles", chapters: 36, testament: "Old" },
  { name: "Ezra", chapters: 10, testament: "Old" },
  { name: "Nehemiah", chapters: 13, testament: "Old" },
  { name: "Esther", chapters: 10, testament: "Old" },
  { name: "Job", chapters: 42, testament: "Old" },
  { name: "Psalms", chapters: 150, testament: "Old" },
  { name: "Proverbs", chapters: 31, testament: "Old" },
  { name: "Ecclesiastes", chapters: 12, testament: "Old" },
  { name: "Song of Solomon", chapters: 8, testament: "Old" },
  { name: "Isaiah", chapters: 66, testament: "Old" },
  { name: "Jeremiah", chapters: 52, testament: "Old" },
  { name: "Lamentations", chapters: 5, testament: "Old" },
  { name: "Ezekiel", chapters: 48, testament: "Old" },
  { name: "Daniel", chapters: 12, testament: "Old" },
  { name: "Hosea", chapters: 14, testament: "Old" },
  { name: "Joel", chapters: 3, testament: "Old" },
  { name: "Amos", chapters: 9, testament: "Old" },
  { name: "Obadiah", chapters: 1, testament: "Old" },
  { name: "Jonah", chapters: 4, testament: "Old" },
  { name: "Micah", chapters: 7, testament: "Old" },
  { name: "Nahum", chapters: 3, testament: "Old" },
  { name: "Habakkuk", chapters: 3, testament: "Old" },
  { name: "Zephaniah", chapters: 3, testament: "Old" },
  { name: "Haggai", chapters: 2, testament: "Old" },
  { name: "Zechariah", chapters: 14, testament: "Old" },
  { name: "Malachi", chapters: 4, testament: "Old" },
  { name: "Matthew", chapters: 28, testament: "New" },
  { name: "Mark", chapters: 16, testament: "New" },
  { name: "Luke", chapters: 24, testament: "New" },
  { name: "John", chapters: 21, testament: "New" },
  { name: "Acts", chapters: 28, testament: "New" },
  { name: "Romans", chapters: 16, testament: "New" },
  { name: "1 Corinthians", chapters: 16, testament: "New" },
  { name: "2 Corinthians", chapters: 13, testament: "New" },
  { name: "Galatians", chapters: 6, testament: "New" },
  { name: "Ephesians", chapters: 6, testament: "New" },
  { name: "Philippians", chapters: 4, testament: "New" },
  { name: "Colossians", chapters: 4, testament: "New" },
  { name: "1 Thessalonians", chapters: 5, testament: "New" },
  { name: "2 Thessalonians", chapters: 3, testament: "New" },
  { name: "1 Timothy", chapters: 6, testament: "New" },
  { name: "2 Timothy", chapters: 4, testament: "New" },
  { name: "Titus", chapters: 3, testament: "New" },
  { name: "Philemon", chapters: 1, testament: "New" },
  { name: "Hebrews", chapters: 13, testament: "New" },
  { name: "James", chapters: 5, testament: "New" },
  { name: "1 Peter", chapters: 5, testament: "New" },
  { name: "2 Peter", chapters: 3, testament: "New" },
  { name: "1 John", chapters: 5, testament: "New" },
  { name: "2 John", chapters: 1, testament: "New" },
  { name: "3 John", chapters: 1, testament: "New" },
  { name: "Jude", chapters: 1, testament: "New" },
  { name: "Revelation", chapters: 22, testament: "New" },
];

const favoriteBooks = new Set(["Psalms", "John", "Romans", "Philippians"]);
const versions = ["KJV", "WEB", "ETH"];

export function SacredMinimalSelector() {
  const [version, setVersion] = useState("KJV");
  const [versionOpen, setVersionOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [testament, setTestament] = useState<"All" | Testament>("All");
  const [bookmarksOnly, setBookmarksOnly] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);
  const [chapter, setChapter] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<"Chat" | "Bible">("Bible");

  const visibleBooks = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return books.filter((book) => {
      const matchesTestament = testament === "All" || book.testament === testament;
      const matchesQuery = !normalized || book.name.toLowerCase().includes(normalized);
      const matchesBookmark = !bookmarksOnly || favoriteBooks.has(book.name);
      return matchesTestament && matchesQuery && matchesBookmark;
    });
  }, [bookmarksOnly, query, testament]);

  const showSmartResults =
    query.trim().length > 0 &&
    !visibleBooks.length &&
    /(peace|worr|anx|pray|fear|stress|comfort|hope)/i.test(query);

  const selectBook = (bookName: string) => {
    setSelected(bookName);
    setChapter(null);
  };

  return (
    <main className="sacred-selector">
      <style>{`
        .sacred-selector {
          --paper: #f5f0e5;
          --ivory: #faf7ef;
          --ink: #302d26;
          --muted: #898273;
          --gold: #a77f37;
          --line: #dfd7c6;
          min-height: 100dvh;
          height: 100dvh;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          color: var(--ink);
          background:
            radial-gradient(ellipse at 12% 0%, rgba(255,255,255,.52), transparent 38%),
            var(--paper);
          font-family: "DM Sans", "Avenir Next", sans-serif;
          -webkit-font-smoothing: antialiased;
        }
        .sacred-selector * { box-sizing: border-box; }
        .sacred-selector button, .sacred-selector input { font: inherit; }
        .sacred-topbar {
          height: 58px; flex: 0 0 58px; display: flex; align-items: center;
          justify-content: space-between; padding: 0 20px;
          border-bottom: 1px solid rgba(160,145,117,.22);
        }
        .sacred-tabs { display: flex; align-items: center; gap: 5px; padding: 3px; border-radius: 999px; background: #eee8db; }
        .sacred-tabs button {
          border: 0; border-radius: 999px; background: transparent; color: #827b6e;
          padding: 7px 13px; font-size: 12px; cursor: pointer; transition: background .18s, color .18s;
        }
        .sacred-tabs button.active { background: var(--ivory); color: var(--ink); box-shadow: 0 1px 4px rgba(67,53,29,.09); }
        .sacred-version-wrap { position: relative; }
        .sacred-version {
          border: 1px solid var(--line); background: rgba(250,247,239,.78); color: var(--ink);
          display: flex; gap: 8px; align-items: center; padding: 7px 10px 7px 12px;
          border-radius: 999px; font-size: 11px; letter-spacing: .08em; cursor: pointer;
        }
        .sacred-version-menu {
          position: absolute; z-index: 5; right: 0; top: calc(100% + 7px); padding: 5px;
          width: 90px; background: #faf7ef; border: 1px solid var(--line); border-radius: 13px;
          box-shadow: 0 12px 28px rgba(48,45,38,.12);
        }
        .sacred-version-menu button { width: 100%; text-align: left; border: 0; background: transparent; color: var(--ink); padding: 8px; border-radius: 8px; font-size: 12px; cursor: pointer; }
        .sacred-version-menu button:hover { background: #eee8db; }
        .sacred-heading { padding: 25px 20px 16px; }
        .sacred-eyebrow { margin: 0 0 5px; color: var(--gold); text-transform: uppercase; letter-spacing: .19em; font-size: 9px; font-weight: 600; }
        .sacred-heading h1 { margin: 0; font: 400 29px/1.12 Georgia, "Times New Roman", serif; letter-spacing: -.035em; }
        .sacred-heading p { margin: 7px 0 0; color: #817a6d; font-size: 12px; line-height: 1.5; }
        .sacred-tools { display: flex; gap: 9px; padding: 0 20px 15px; }
        .sacred-search {
          display: flex; align-items: center; gap: 9px; height: 43px; flex: 1;
          background: var(--ivory); border: 1px solid rgba(223,215,198,.9); border-radius: 999px;
          padding: 0 13px; box-shadow: 0 3px 12px rgba(88,70,37,.035);
        }
        .sacred-search svg { color: #8e877a; flex: 0 0 auto; }
        .sacred-search input { min-width: 0; flex: 1; border: 0; outline: 0; background: transparent; color: var(--ink); font-size: 12px; }
        .sacred-search input::placeholder { color: #a39b8d; }
        .sacred-clear { border: 0; padding: 3px; background: transparent; color: #817a6d; display: flex; cursor: pointer; }
        .sacred-bookmark {
          width: 43px; height: 43px; flex: 0 0 auto; display: grid; place-items: center;
          color: #756d5e; background: var(--ivory); border: 1px solid var(--line); border-radius: 50%; cursor: pointer;
          transition: background .18s, color .18s, border-color .18s;
        }
        .sacred-bookmark.active { color: #fffaf0; background: var(--gold); border-color: var(--gold); }
        .sacred-filter-row { padding: 0 20px 15px; display: flex; align-items: center; justify-content: space-between; }
        .sacred-filter { display: flex; align-items: center; padding: 3px; gap: 2px; background: rgba(232,225,211,.72); border-radius: 999px; }
        .sacred-filter button {
          border: 0; cursor: pointer; border-radius: 999px; background: transparent; color: #827b6e;
          padding: 6px 12px; font-size: 11px; transition: background .18s, color .18s;
        }
        .sacred-filter button.active { background: #faf7ef; color: var(--ink); box-shadow: 0 1px 3px rgba(67,53,29,.08); }
        .sacred-count { color: #989081; font-size: 10px; letter-spacing: .04em; }
        .sacred-list-scroll { overflow-y: auto; flex: 1; padding: 0 20px 28px; scrollbar-width: thin; scrollbar-color: #d7cdbb transparent; }
        .sacred-list-scroll::-webkit-scrollbar { width: 4px; }
        .sacred-list-scroll::-webkit-scrollbar-thumb { background: #d7cdbb; border-radius: 99px; }
        .sacred-section-kicker {
          display: flex; align-items: center; gap: 9px; margin: 2px 0 7px;
          color: #9a907e; text-transform: uppercase; letter-spacing: .16em; font-size: 9px; font-weight: 600;
        }
        .sacred-section-kicker::after { content: ""; flex: 1; height: 1px; background: var(--line); }
        .sacred-book-grid { display: grid; grid-template-columns: 1fr 1fr; column-gap: 19px; }
        .sacred-book-row {
          min-height: 46px; width: 100%; padding: 0 1px; display: flex; align-items: center; justify-content: space-between;
          border: 0; border-bottom: 1px solid rgba(223,215,198,.78); background: transparent; color: var(--ink);
          text-align: left; cursor: pointer; transition: color .17s, padding .17s, border-color .17s;
        }
        .sacred-book-row:hover, .sacred-book-row.selected { color: var(--gold); padding-left: 5px; border-bottom-color: #c6ad7d; }
        .sacred-book-row.selected .sacred-book-name { font-style: italic; }
        .sacred-book-name { font: 400 16px/1 Georgia, "Times New Roman", serif; letter-spacing: -.02em; }
        .sacred-chapter-count { color: #a09889; font-size: 10px; letter-spacing: .015em; white-space: nowrap; }
        .sacred-chapter-preview {
          grid-column: 1 / -1; margin: 11px 0 16px; padding: 13px 14px 14px;
          background: rgba(250,247,239,.68); border: 1px solid var(--line); border-radius: 14px;
          animation: sacred-enter .2s ease-out both;
        }
        .sacred-preview-heading { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 11px; }
        .sacred-preview-heading strong { font: 400 16px Georgia, "Times New Roman", serif; }
        .sacred-preview-heading span { color: #968d7d; font-size: 10px; }
        .sacred-chapter-list { display: flex; flex-wrap: wrap; gap: 7px; }
        .sacred-chapter-list button { width: 31px; height: 31px; border-radius: 50%; border: 1px solid #ded5c4; background: #faf7ef; color: #655e52; font-size: 11px; cursor: pointer; }
        .sacred-chapter-list button:hover, .sacred-chapter-list button.active { background: var(--gold); border-color: var(--gold); color: #fffaf0; }
        .sacred-empty { padding: 28px 8px; text-align: center; color: #817a6d; font-size: 12px; line-height: 1.6; }
        .sacred-empty strong { display: block; margin-bottom: 5px; font: 400 19px Georgia, "Times New Roman", serif; color: var(--ink); }
        .sacred-smart-results { display: grid; gap: 9px; }
        .sacred-result-card { padding: 13px 14px; border: 1px solid var(--line); border-radius: 14px; background: rgba(250,247,239,.8); text-align: left; color: var(--ink); cursor: pointer; }
        .sacred-result-card:hover { border-color: #c6ad7d; }
        .sacred-result-card span { display: block; color: var(--gold); text-transform: uppercase; letter-spacing: .13em; font-size: 8px; font-weight: 600; margin-bottom: 5px; }
        .sacred-result-card strong { display: block; font: 400 16px Georgia, "Times New Roman", serif; }
        .sacred-result-card small { display: block; margin-top: 5px; color: #817a6d; font-size: 10px; line-height: 1.45; }
        .sacred-footnote { padding: 10px 20px max(12px, env(safe-area-inset-bottom)); color: #a49b8b; text-align: center; font-size: 9px; letter-spacing: .03em; }
        @keyframes sacred-enter { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
        @media (min-width: 700px) {
          .sacred-selector { max-width: 560px; margin: 0 auto; border-left: 1px solid rgba(160,145,117,.18); border-right: 1px solid rgba(160,145,117,.18); }
          .sacred-heading { padding-top: 33px; }
          .sacred-list-scroll { padding-bottom: 40px; }
        }
        @media (max-width: 360px) {
          .sacred-topbar { padding: 0 15px; }
          .sacred-heading, .sacred-tools, .sacred-filter-row, .sacred-list-scroll { padding-left: 15px; padding-right: 15px; }
          .sacred-book-grid { column-gap: 12px; }
          .sacred-book-name { font-size: 14px; }
        }
      `}</style>

      <header className="sacred-topbar">
        <nav className="sacred-tabs" aria-label="App section">
          {(["Chat", "Bible"] as const).map((tab) => (
            <button key={tab} className={activeTab === tab ? "active" : ""} onClick={() => setActiveTab(tab)}>
              {tab}
            </button>
          ))}
        </nav>
        <div className="sacred-version-wrap">
          <button className="sacred-version" onClick={() => setVersionOpen(!versionOpen)} aria-expanded={versionOpen}>
            {version}<ChevronDown size={13} strokeWidth={1.7} />
          </button>
          {versionOpen && (
            <div className="sacred-version-menu">
              {versions.map((item) => (
                <button key={item} onClick={() => { setVersion(item); setVersionOpen(false); }}>{item}</button>
              ))}
            </div>
          )}
        </div>
      </header>

      <section className="sacred-heading">
        <p className="sacred-eyebrow">The library</p>
        <h1>Where would you like<br />to begin?</h1>
        <p>Sixty-six books. One living story.</p>
      </section>

      <div className="sacred-tools">
        <label className="sacred-search">
          <Search size={16} strokeWidth={1.7} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search books or ask a question" aria-label="Search books or ask a question" />
          {query && <button className="sacred-clear" aria-label="Clear search" onClick={() => setQuery("")}><X size={14} /></button>}
        </label>
        <button className={`sacred-bookmark ${bookmarksOnly ? "active" : ""}`} onClick={() => setBookmarksOnly(!bookmarksOnly)} aria-label={bookmarksOnly ? "Show all books" : "Show bookmarked books"} aria-pressed={bookmarksOnly}>
          <Bookmark size={17} strokeWidth={1.7} fill={bookmarksOnly ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="sacred-filter-row">
        <div className="sacred-filter" aria-label="Filter by testament">
          {(["All", "Old", "New"] as const).map((item) => (
            <button key={item} className={testament === item ? "active" : ""} onClick={() => setTestament(item)}>{item}</button>
          ))}
        </div>
        <span className="sacred-count">{visibleBooks.length} {visibleBooks.length === 1 ? "book" : "books"}</span>
      </div>

      <div className="sacred-list-scroll">
        {showSmartResults ? (
          <>
            <div className="sacred-section-kicker">Smart Search</div>
            <div className="sacred-smart-results">
              <button className="sacred-result-card" onClick={() => { setSelected("Philippians"); setChapter(4); }}>
                <span>Passage · Philippians 4:6–7</span>
                <strong>A quiet heart in anxious moments</strong>
                <small>“Be careful for nothing; but in every thing by prayer…”</small>
              </button>
              <button className="sacred-result-card" onClick={() => { setSelected("Psalms"); setChapter(23); }}>
                <span>Study guide · Ask Pastor John</span>
                <strong>What does Scripture say about worry?</strong>
                <small>A thoughtful response with passages for further reading.</small>
              </button>
            </div>
          </>
        ) : visibleBooks.length === 0 ? (
          <div className="sacred-empty">
            <strong>No books found</strong>
            Try a book name, or ask about peace, prayer, worry, or hope.
          </div>
        ) : (
          (testament === "All" ? (["Old", "New"] as const) : [testament]).map((group) => {
            const groupBooks = visibleBooks.filter((book) => book.testament === group);
            if (!groupBooks.length) return null;
            return (
              <section key={group} aria-label={`${group} Testament`}>
                <div className="sacred-section-kicker">{group} Testament</div>
                <div className="sacred-book-grid">
                  {groupBooks.map((book) => (
                    <div key={book.name} style={{ display: "contents" }}>
                      <button className={`sacred-book-row ${selected === book.name ? "selected" : ""}`} onClick={() => selectBook(book.name)} aria-expanded={selected === book.name}>
                        <span className="sacred-book-name">{book.name}</span>
                        <span className="sacred-chapter-count">{book.chapters} ch</span>
                      </button>
                      {selected === book.name && (
                        <div className="sacred-chapter-preview">
                          <div className="sacred-preview-heading">
                            <strong>{book.name}</strong>
                            <span>{chapter ? `Chapter ${chapter} selected` : `${book.chapters} chapters`}</span>
                          </div>
                          <div className="sacred-chapter-list">
                            {Array.from({ length: book.chapters }, (_, index) => index + 1).map((number) => (
                              <button key={number} className={chapter === number ? "active" : ""} onClick={() => setChapter(number)} aria-label={`Open ${book.name} chapter ${number}`}>{number}</button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>
      <footer className="sacred-footnote">{activeTab === "Bible" ? "A little time in the Word changes everything." : "Chat with Sea Scroll"}</footer>
    </main>
  );
}
