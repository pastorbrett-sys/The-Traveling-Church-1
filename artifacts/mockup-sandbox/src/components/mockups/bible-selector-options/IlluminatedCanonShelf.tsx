import { useMemo, useState } from "react";
import {
  Bookmark,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Search,
  X,
} from "lucide-react";

type BibleBook = { name: string; chapters: number };
type Section = { title: string; books: BibleBook[] };

const oldTestament: Section[] = [
  {
    title: "The Law",
    books: [
      { name: "Genesis", chapters: 50 },
      { name: "Exodus", chapters: 40 },
      { name: "Leviticus", chapters: 27 },
      { name: "Numbers", chapters: 36 },
      { name: "Deuteronomy", chapters: 34 },
    ],
  },
  {
    title: "History",
    books: [
      { name: "Joshua", chapters: 24 },
      { name: "Judges", chapters: 21 },
      { name: "Ruth", chapters: 4 },
      { name: "1 Samuel", chapters: 31 },
      { name: "2 Samuel", chapters: 24 },
      { name: "1 Kings", chapters: 22 },
      { name: "2 Kings", chapters: 25 },
      { name: "1 Chronicles", chapters: 29 },
      { name: "2 Chronicles", chapters: 36 },
      { name: "Ezra", chapters: 10 },
      { name: "Nehemiah", chapters: 13 },
      { name: "Esther", chapters: 10 },
    ],
  },
  {
    title: "Poetry & Wisdom",
    books: [
      { name: "Job", chapters: 42 },
      { name: "Psalms", chapters: 150 },
      { name: "Proverbs", chapters: 31 },
      { name: "Ecclesiastes", chapters: 12 },
      { name: "Song of Solomon", chapters: 8 },
    ],
  },
  {
    title: "Prophets",
    books: [
      { name: "Isaiah", chapters: 66 },
      { name: "Jeremiah", chapters: 52 },
      { name: "Lamentations", chapters: 5 },
      { name: "Ezekiel", chapters: 48 },
      { name: "Daniel", chapters: 12 },
      { name: "Hosea", chapters: 14 },
      { name: "Joel", chapters: 3 },
      { name: "Amos", chapters: 9 },
      { name: "Obadiah", chapters: 1 },
      { name: "Jonah", chapters: 4 },
      { name: "Micah", chapters: 7 },
      { name: "Nahum", chapters: 3 },
      { name: "Habakkuk", chapters: 3 },
      { name: "Zephaniah", chapters: 3 },
      { name: "Haggai", chapters: 2 },
      { name: "Zechariah", chapters: 14 },
      { name: "Malachi", chapters: 4 },
    ],
  },
];

const newTestament: Section[] = [
  {
    title: "The Gospels",
    books: [
      { name: "Matthew", chapters: 28 },
      { name: "Mark", chapters: 16 },
      { name: "Luke", chapters: 24 },
      { name: "John", chapters: 21 },
    ],
  },
  {
    title: "History",
    books: [{ name: "Acts", chapters: 28 }],
  },
  {
    title: "Letters",
    books: [
      { name: "Romans", chapters: 16 },
      { name: "1 Corinthians", chapters: 16 },
      { name: "2 Corinthians", chapters: 13 },
      { name: "Galatians", chapters: 6 },
      { name: "Ephesians", chapters: 6 },
      { name: "Philippians", chapters: 4 },
      { name: "Colossians", chapters: 4 },
      { name: "1 Thessalonians", chapters: 5 },
      { name: "2 Thessalonians", chapters: 3 },
      { name: "1 Timothy", chapters: 6 },
      { name: "2 Timothy", chapters: 4 },
      { name: "Titus", chapters: 3 },
      { name: "Philemon", chapters: 1 },
      { name: "Hebrews", chapters: 13 },
      { name: "James", chapters: 5 },
      { name: "1 Peter", chapters: 5 },
      { name: "2 Peter", chapters: 3 },
      { name: "1 John", chapters: 5 },
      { name: "2 John", chapters: 1 },
      { name: "3 John", chapters: 1 },
      { name: "Jude", chapters: 1 },
    ],
  },
  {
    title: "Prophecy",
    books: [{ name: "Revelation", chapters: 22 }],
  },
];

const ink = "#302d26";
const gold = "#a77f37";
const parchment = "#f5f0e5";
const hairline = "#dfd7c6";

export function IlluminatedCanonShelf() {
  const [testament, setTestament] = useState<"Old" | "New">("Old");
  const [version, setVersion] = useState<"KJV" | "WEB" | "ETH">("KJV");
  const [versionOpen, setVersionOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [bookmarksOpen, setBookmarksOpen] = useState(false);
  const [selected, setSelected] = useState<{ name: string; chapters: number } | null>(null);
  const [chapter, setChapter] = useState<number | null>(null);

  const sections = testament === "Old" ? oldTestament : newTestament;
  const filteredSections = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return sections;
    return sections
      .map((section) => ({
        ...section,
        books: section.books.filter((book) => book.name.toLowerCase().includes(normalized)),
      }))
      .filter((section) => section.books.length);
  }, [query, sections]);

  return (
    <main
      style={{
        minHeight: "100dvh",
        background: `radial-gradient(ellipse at 50% -10%, #fffdf7 0%, ${parchment} 55%, #eee6d6 100%)`,
        color: ink,
        fontFamily: '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif',
      }}
    >
      <div style={{ maxWidth: 520, minHeight: "100dvh", margin: "0 auto", display: "flex", flexDirection: "column" }}>
        <header style={{ padding: "13px 19px 10px", borderBottom: `1px solid ${hairline}`, background: "rgba(250,247,239,.78)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div
              style={{
                display: "inline-flex",
                padding: 3,
                background: "#eee8db",
                borderRadius: 999,
                fontFamily: "system-ui, sans-serif",
                fontSize: 12,
                fontWeight: 650,
                letterSpacing: ".01em",
              }}
              aria-label="Sea Scroll section"
            >
              <button type="button" style={{ border: 0, background: "transparent", color: "#716c60", borderRadius: 999, padding: "7px 14px", font: "inherit" }}>Chat</button>
              <button type="button" style={{ border: 0, background: "#faf7ef", color: ink, borderRadius: 999, padding: "7px 14px", font: "inherit", boxShadow: "0 1px 3px rgba(53,43,25,.12)" }}>Bible</button>
            </div>
            <div style={{ position: "relative" }}>
              <button
                type="button"
                onClick={() => setVersionOpen((open) => !open)}
                aria-expanded={versionOpen}
                style={{ display: "flex", alignItems: "center", gap: 7, border: `1px solid ${hairline}`, background: "#fbf8f0", borderRadius: 999, padding: "8px 11px", color: ink, font: "600 12px system-ui, sans-serif" }}
              >
                {version} <ChevronDown size={13} strokeWidth={1.8} />
              </button>
              {versionOpen && (
                <div style={{ position: "absolute", zIndex: 5, right: 0, top: 39, width: 132, padding: 5, border: `1px solid ${hairline}`, borderRadius: 12, background: "#fffdf8", boxShadow: "0 10px 25px rgba(51,40,21,.13)" }}>
                  {(["KJV", "WEB", "ETH"] as const).map((option) => (
                    <button
                      type="button"
                      key={option}
                      onClick={() => { setVersion(option); setVersionOpen(false); }}
                      style={{ width: "100%", display: "flex", justifyContent: "space-between", border: 0, background: version === option ? "#f5f0e5" : "transparent", borderRadius: 8, padding: "9px 10px", color: ink, font: "12px system-ui, sans-serif", textAlign: "left" }}
                    >
                      {option}<span style={{ color: gold }}>{version === option ? <Check size={14} /> : null}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 14 }}>
            <label style={{ position: "relative", display: "flex", alignItems: "center", flex: 1 }}>
              <Search size={17} color={gold} style={{ position: "absolute", left: 13, pointerEvents: "none" }} />
              <input
                value={query}
                onChange={(event) => { setQuery(event.target.value); setBookmarksOpen(false); }}
                placeholder="Search a book or ask a question"
                aria-label="Smart Search"
                style={{ width: "100%", height: 43, boxSizing: "border-box", padding: "0 34px 0 39px", border: `1px solid #cfc3a8`, borderRadius: 11, outline: "none", background: "rgba(255,253,248,.8)", color: ink, font: "13px system-ui, sans-serif", boxShadow: "inset 0 1px 2px rgba(67,48,16,.04)" }}
              />
              {query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")} style={{ position: "absolute", right: 11, display: "grid", placeItems: "center", border: 0, background: "transparent", color: "#817866" }}><X size={15} /></button>}
            </label>
            <button
              type="button"
              aria-label="Bookmarks"
              aria-pressed={bookmarksOpen}
              onClick={() => { setBookmarksOpen((open) => !open); setQuery(""); }}
              style={{ flex: "0 0 43px", width: 43, height: 43, display: "grid", placeItems: "center", border: `1px solid ${bookmarksOpen ? gold : hairline}`, borderRadius: 11, background: bookmarksOpen ? "#f2ead7" : "#fbf8f0", color: bookmarksOpen ? gold : ink }}
            >
              <Bookmark size={18} strokeWidth={1.7} />
            </button>
          </div>
        </header>

        <div style={{ padding: "15px 19px 0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
            <div>
              <div style={{ color: "#817762", font: "600 9px system-ui, sans-serif", letterSpacing: ".2em", textTransform: "uppercase" }}>The Holy Scriptures</div>
              <h1 style={{ margin: "3px 0 0", fontSize: 25, lineHeight: 1.08, fontWeight: 500, letterSpacing: "-.035em" }}>Choose a book</h1>
            </div>
            <div style={{ display: "flex", padding: 3, border: `1px solid ${hairline}`, borderRadius: 999, background: "rgba(250,247,239,.85)" }}>
              {(["Old", "New"] as const).map((value) => (
                <button
                  type="button"
                  key={value}
                  aria-pressed={testament === value}
                  onClick={() => { setTestament(value); setSelected(null); setChapter(null); }}
                  style={{ minWidth: 54, padding: "7px 11px", border: 0, borderRadius: 999, background: testament === value ? "#6f5a32" : "transparent", color: testament === value ? "#fffaf0" : "#716b5e", font: "600 11px system-ui, sans-serif", transition: "transform .16s ease, opacity .16s ease" }}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#827965", font: "11px system-ui, sans-serif" }}>
            <span style={{ width: 18, height: 1, background: gold }} />
            {testament === "Old" ? "39 books · before the Gospels" : "27 books · the new covenant"}
          </div>
        </div>

        <section style={{ flex: 1, overflowY: "auto", padding: "10px 19px 36px", scrollbarWidth: "thin", scrollbarColor: "#c7b994 transparent" }}>
          {bookmarksOpen ? (
            <div style={{ marginTop: 22, padding: "23px 20px", textAlign: "center", border: `1px dashed #cfc3a8`, borderRadius: 14, background: "rgba(255,253,248,.48)" }}>
              <Bookmark size={21} color={gold} strokeWidth={1.5} style={{ margin: "0 auto 9px" }} />
              <div style={{ fontSize: 17 }}>Your bookmarks</div>
              <p style={{ margin: "6px 0 0", color: "#827965", font: "12px/1.55 system-ui, sans-serif" }}>Saved passages will be gathered here.</p>
            </div>
          ) : (
            <>
              {query.trim() && (
                <div style={{ margin: "7px 0 17px", padding: "13px 14px 12px", border: "1px solid #d7c79f", borderRadius: 12, background: "linear-gradient(125deg, #fbf6e9, #f5eedc)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7, color: gold, font: "700 9px system-ui, sans-serif", letterSpacing: ".14em", textTransform: "uppercase" }}>
                    <BookOpen size={13} /> Smart Search
                  </div>
                  <div style={{ marginTop: 6, fontSize: 17 }}>Philippians 4:6–7</div>
                  <p style={{ margin: "3px 0 8px", color: "#746c5c", font: "11px/1.45 system-ui, sans-serif" }}>A passage for bringing every concern to God in prayer.</p>
                  <button type="button" style={{ padding: 0, border: 0, background: "transparent", color: "#735a2c", font: "600 11px system-ui, sans-serif", textDecoration: "underline", textUnderlineOffset: 3 }}>Ask Pastor John <ChevronRight size={12} style={{ verticalAlign: "middle" }} /></button>
                </div>
              )}
              {filteredSections.length === 0 ? (
                <div style={{ padding: "20px 4px", color: "#827965", font: "13px system-ui, sans-serif" }}>No book matches “{query}”. Try a different title.</div>
              ) : filteredSections.map((section) => (
                <section key={section.title} style={{ marginTop: 15 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 8 }}>
                    <span style={{ color: gold, fontSize: 11 }}>✦</span>
                    <h2 style={{ margin: 0, color: "#8a6c31", font: "600 10px system-ui, sans-serif", letterSpacing: ".16em", textTransform: "uppercase" }}>{section.title}</h2>
                    <span style={{ flex: 1, height: 1, background: "linear-gradient(90deg, #d7c79f, transparent)" }} />
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 7 }}>
                    {section.books.map((book) => {
                      const isSelected = selected?.name === book.name;
                      return (
                        <button
                          type="button"
                          key={book.name}
                          onClick={() => { setSelected(book); setChapter(null); }}
                          aria-pressed={isSelected}
                          style={{ position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 43, padding: "8px 10px 8px 12px", border: `1px solid ${isSelected ? "#b99b5e" : "#e3dccd"}`, borderRadius: 8, background: isSelected ? "#f1e8d5" : "rgba(255,253,248,.64)", color: ink, textAlign: "left", boxShadow: isSelected ? "0 2px 8px rgba(92,69,28,.08)" : "0 1px 2px rgba(70,54,23,.025)", transition: "transform .16s ease, opacity .16s ease" }}
                        >
                          <span style={{ position: "absolute", left: 0, top: 7, bottom: 7, width: isSelected ? 3 : 0, borderRadius: "0 3px 3px 0", background: gold, transition: "transform .16s ease, opacity .16s ease" }} />
                          <span style={{ paddingLeft: isSelected ? 4 : 0, fontSize: 14, lineHeight: 1.1, letterSpacing: "-.02em" }}>{book.name}</span>
                          <span style={{ marginLeft: 5, color: "#8c826f", font: "10px system-ui, sans-serif", whiteSpace: "nowrap" }}>{book.chapters} ch.</span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </>
          )}
        </section>

        {selected && !bookmarksOpen && !query.trim() && (
          <aside style={{ padding: "11px 19px max(13px, env(safe-area-inset-bottom))", borderTop: `1px solid ${hairline}`, background: "rgba(250,247,239,.96)", boxShadow: "0 -5px 18px rgba(69,53,23,.045)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
              <span style={{ fontSize: 17 }}>{selected.name}</span>
              <span style={{ color: "#827965", font: "10px system-ui, sans-serif" }}>{chapter ? `Chapter ${chapter}` : `${selected.chapters} chapters`}</span>
            </div>
            <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 1 }}>
              {Array.from({ length: selected.chapters }, (_, index) => index + 1).map((number) => (
                <button type="button" key={number} onClick={() => setChapter(number)} aria-pressed={chapter === number} style={{ flex: "0 0 34px", height: 32, border: `1px solid ${chapter === number ? "#6f5a32" : hairline}`, borderRadius: 7, background: chapter === number ? "#6f5a32" : "#fbf8f0", color: chapter === number ? "#fffaf0" : "#635d51", font: "11px system-ui, sans-serif" }}>{number}</button>
              ))}
            </div>
          </aside>
        )}
      </div>
    </main>
  );
}
