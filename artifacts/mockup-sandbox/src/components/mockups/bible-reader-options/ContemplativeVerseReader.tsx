import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Copy,
  Share2,
  Sparkles,
  StickyNote,
  X,
} from "lucide-react";

const verses = [
  "In the beginning was the Word, and the Word was with God, and the Word was God.",
  "The same was in the beginning with God.",
  "All things were made by him; and without him was not any thing made that was made.",
  "In him was life; and the life was the light of men.",
  "And the light shineth in darkness; and the darkness comprehended it not.",
  "There was a man sent from God, whose name was John.",
  "The same came for a witness, to bear witness of the Light, that all men through him might believe.",
  "He was not that Light, but was sent to bear witness of that Light.",
  "That was the true Light, which lighteth every man that cometh into the world.",
  "He was in the world, and the world was made by him, and the world knew him not.",
  "He came unto his own, and his own received him not.",
  "But as many as received him, to them gave he power to become the sons of God, even to them that believe on his name:",
  "Which were born, not of blood, nor of the will of the flesh, nor of the will of man, but of God.",
  "And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.",
];

const actions = [
  { label: "Insight", Icon: Sparkles },
  { label: "Compare", Icon: Columns2 },
  { label: "Note", Icon: StickyNote },
  { label: "Copy", Icon: Copy },
  { label: "Share", Icon: Share2 },
];

export function ContemplativeVerseReader() {
  const [selected, setSelected] = useState<number[]>([1, 2, 3]);
  const [density, setDensity] = useState<"verse" | "paragraph">("verse");
  const [chapter, setChapter] = useState(1);
  const [showSynopsis, setShowSynopsis] = useState(false);
  const [notice, setNotice] = useState("");

  const reference = useMemo(() => {
    if (!selected.length) return "";
    const sorted = [...selected].sort((a, b) => a - b);
    const ranges: string[] = [];
    let start = sorted[0];
    let end = sorted[0];
    for (let i = 1; i <= sorted.length; i += 1) {
      const value = sorted[i];
      if (value === end + 1) {
        end = value;
      } else {
        ranges.push(start === end ? `${start}` : `${start}–${end}`);
        start = value;
        end = value;
      }
    }
    return `John ${chapter}:${ranges.join(", ")}`;
  }, [selected, chapter]);

  const toggleVerse = (number: number) => {
    setSelected((current) =>
      current.includes(number)
        ? current.filter((item) => item !== number)
        : [...current, number].sort((a, b) => a - b),
    );
  };

  const runAction = (label: string) => {
    setNotice(
      label === "Copy"
        ? `${reference} copied to your clipboard`
        : label === "Share"
          ? `Ready to share ${reference}`
          : `${label} is ready for ${reference}`,
    );
    window.setTimeout(() => setNotice(""), 2600);
  };

  return (
    <div className="cvr-shell">
      <style>{`
        .cvr-shell {
          --cvr-paper: #f7f3e9;
          --cvr-paper-deep: #eee6d6;
          --cvr-ink: #29291f;
          --cvr-muted: #777264;
          --cvr-gold: #a9823d;
          --cvr-gold-soft: #f2e8ce;
          position: relative; display: flex; flex-direction: column; width: 100%;
          height: 100dvh; min-height: 680px; overflow: hidden;
          color: var(--cvr-ink); background: var(--cvr-paper);
          font-family: Georgia, "Times New Roman", serif;
        }
        .cvr-shell * { box-sizing: border-box; }
        .cvr-sans { font-family: "Avenir Next", Avenir, "Segoe UI", sans-serif; }
        .cvr-nav { height: 52px; flex: 0 0 52px; display: flex; align-items: center; justify-content: space-between; padding: 0 17px; border-bottom: 1px solid #ded7c8; background: rgba(247,243,233,.96); }
        .cvr-nav-group { display:flex; align-items:center; gap:7px; }
        .cvr-control { height:34px; min-width:34px; padding:0 10px; display:inline-flex; align-items:center; justify-content:center; gap:5px; border:1px solid #ddd4c3; border-radius:999px; color:#49473d; background:#fbf8f0; font-size:12px; cursor:pointer; transition:background .18s, transform .18s; }
        .cvr-control:hover { background:#eee6d6; transform:translateY(-1px); }
        .cvr-control:active { transform:scale(.97); }
        .cvr-control.current { min-width:42px; color:#755b2d; border-color:#cdb986; background:#f4ebd7; font-weight:700; }
        .cvr-control.translation { color:#745e34; font-family:"Avenir Next",Avenir,sans-serif; font-size:11px; font-weight:700; letter-spacing:.07em; }
        .cvr-back { padding-left:8px; font-size:12px; }
        .cvr-scroll { flex:1; overflow:auto; overscroll-behavior:contain; padding-bottom:148px; scrollbar-width:thin; scrollbar-color:#d1c3a4 transparent; }
        .cvr-book-art { position:relative; height:132px; overflow:hidden; background:#d8c9a7; }
        .cvr-book-art img { width:100%; height:100%; object-fit:cover; object-position:center 43%; display:block; filter:saturate(.72) sepia(.14); }
        .cvr-book-art:after { content:""; position:absolute; inset:0; background:linear-gradient(180deg,rgba(30,29,23,.04),rgba(30,29,23,.36)); }
        .cvr-art-caption { position:absolute; z-index:1; left:22px; bottom:13px; color:#fff9eb; font-family:"Avenir Next",Avenir,sans-serif; font-size:9px; font-weight:600; letter-spacing:.19em; text-transform:uppercase; text-shadow:0 1px 9px #302719; }
        .cvr-title-row { padding:20px 22px 15px; display:flex; align-items:flex-start; justify-content:space-between; gap:12px; }
        .cvr-kicker { margin:0 0 5px; color:#897a5d; font-family:"Avenir Next",Avenir,sans-serif; font-size:9px; font-weight:700; letter-spacing:.2em; text-transform:uppercase; }
        .cvr-title { margin:0; font-size:31px; line-height:1; letter-spacing:-.045em; font-weight:400; }
        .cvr-title small { color:#9b8d72; font-size:17px; letter-spacing:0; }
        .cvr-synopsis { flex:0 0 auto; width:35px; height:35px; display:grid; place-items:center; border:1px solid #ded2b8; border-radius:50%; color:#99763b; background:#faf6ec; cursor:pointer; }
        .cvr-synopsis:hover { background:#f0e7d3; }
        .cvr-title-meta { margin-top:8px; color:#817b6f; font-family:"Avenir Next",Avenir,sans-serif; font-size:10px; letter-spacing:.04em; }
        .cvr-section-head { margin:0 22px; padding:13px 0 10px; display:flex; justify-content:space-between; align-items:center; border-top:1px solid #ded7c8; }
        .cvr-section-head h2 { margin:0; color:#75694f; font-family:"Avenir Next",Avenir,sans-serif; font-size:9px; letter-spacing:.18em; font-weight:700; }
        .cvr-density { display:flex; padding:2px; border:1px solid #e0d8c9; border-radius:999px; background:#f1ede3; }
        .cvr-density button { border:0; border-radius:999px; padding:5px 9px; color:#8b8578; background:transparent; font-family:"Avenir Next",Avenir,sans-serif; font-size:9px; cursor:pointer; }
        .cvr-density button.active { color:#5c4928; background:#fffaf0; box-shadow:0 1px 3px #4a3a2012; }
        .cvr-verses { padding:0 15px 16px; }
        .cvr-verse { position:relative; width:100%; display:flex; align-items:flex-start; gap:12px; padding:14px 12px 14px 10px; border:1px solid transparent; border-bottom-color:#e3dccf; border-radius:9px; color:var(--cvr-ink); background:transparent; text-align:left; cursor:pointer; transition:background .2s, border-color .2s, transform .2s; }
        .cvr-verse + .cvr-verse { margin-top:2px; }
        .cvr-verse:hover { background:#f2eddf; }
        .cvr-verse.selected { z-index:1; border-color:#c3a260; background:#f4ecd9; box-shadow:inset 3px 0 #ad8846; }
        .cvr-number { width:19px; flex:0 0 19px; padding-top:3px; color:#a18d68; font-family:"Avenir Next",Avenir,sans-serif; font-size:10px; font-weight:700; text-align:center; }
        .cvr-verse.selected .cvr-number { color:#84662f; }
        .cvr-verse-text { font-size:17px; line-height:1.58; letter-spacing:.003em; }
        .cvr-paragraph { padding:8px 10px 15px; font-size:18px; line-height:1.9; }
        .cvr-inline-verse { padding:2px 1px; border-radius:4px; color:inherit; background:transparent; font:inherit; text-align:left; cursor:pointer; }
        .cvr-inline-verse.selected { color:#634c20; background:#ecdfc0; box-shadow:0 0 0 3px #ecdfc0; }
        .cvr-inline-number { position:relative; top:-.45em; margin-right:4px; color:#a18d68; font-family:"Avenir Next",Avenir,sans-serif; font-size:9px; font-weight:700; }
        .cvr-action-dock { position:absolute; z-index:3; inset:auto 0 0; padding:11px 16px calc(11px + env(safe-area-inset-bottom)); border-top:1px solid #dfd4bf; background:rgba(249,246,238,.97); box-shadow:0 -8px 24px #4b3c1b0d; backdrop-filter:blur(12px); }
        .cvr-selection-line { display:flex; align-items:center; justify-content:space-between; min-height:24px; margin-bottom:8px; color:#71664f; font-family:"Avenir Next",Avenir,sans-serif; font-size:10px; letter-spacing:.04em; }
        .cvr-selection-line strong { color:#4e4129; font-weight:700; }
        .cvr-clear { width:26px; height:26px; display:grid; place-items:center; border:0; border-radius:50%; color:#746c5d; background:transparent; cursor:pointer; }
        .cvr-clear:hover { background:#eee6d6; }
        .cvr-actions { display:grid; grid-template-columns:repeat(5,1fr); gap:7px; }
        .cvr-action { min-width:0; height:54px; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:5px; border:1px solid #e4dccb; border-radius:10px; color:#675633; background:#fbf8f0; font-family:"Avenir Next",Avenir,sans-serif; font-size:9px; font-weight:600; cursor:pointer; transition:background .18s, transform .18s; }
        .cvr-action:hover { transform:translateY(-2px); background:#f2ead8; }
        .cvr-action svg { color:#9b783e; }
        .cvr-dock-hint { margin:8px 0 0; color:#9a9385; font-family:"Avenir Next",Avenir,sans-serif; font-size:9px; text-align:center; letter-spacing:.02em; }
        .cvr-empty { display:grid; place-items:center; min-height:70px; color:#9a907c; font-size:13px; font-style:italic; }
        .cvr-notice { position:absolute; z-index:6; left:50%; bottom:147px; max-width:calc(100% - 32px); transform:translateX(-50%); padding:10px 15px; border:1px solid #d6c49d; border-radius:999px; color:#f8f2e4; background:#4e493a; box-shadow:0 4px 16px #3025152a; font-family:"Avenir Next",Avenir,sans-serif; font-size:11px; white-space:nowrap; animation:cvr-in .2s ease-out; }
        .cvr-modal-backdrop { position:absolute; z-index:5; inset:0; display:grid; place-items:center; padding:22px; background:#29271f66; }
        .cvr-modal { width:min(100%,340px); padding:24px; border:1px solid #d6c69f; border-radius:14px; background:#faf6ed; box-shadow:0 18px 55px #28211330; }
        .cvr-modal h3 { margin:0 0 10px; font-size:22px; font-weight:400; }
        .cvr-modal p { margin:0; color:#625d50; font-size:15px; line-height:1.7; }
        .cvr-modal-close { margin-top:18px; padding:9px 15px; border:1px solid #cfbd94; border-radius:999px; color:#634e27; background:#f2e8d2; font-family:"Avenir Next",Avenir,sans-serif; font-size:11px; cursor:pointer; }
        @keyframes cvr-in { from { opacity:0; transform:translate(-50%,6px); } to { opacity:1; transform:translate(-50%,0); } }
        @media (min-width:600px) {
          .cvr-shell { max-width:500px; margin:0 auto; border-inline:1px solid #e2d9c9; }
          .cvr-book-art { height:155px; }
          .cvr-verse-text { font-size:18px; }
        }
        @media (max-height:740px) { .cvr-book-art { height:105px; } .cvr-title-row { padding-top:14px; padding-bottom:11px; } .cvr-verse { padding-top:11px; padding-bottom:11px; } }
      `}</style>

      <nav className="cvr-nav cvr-sans" aria-label="Chapter navigation">
        <div className="cvr-nav-group">
          <button className="cvr-control cvr-back" aria-label="Back to books" onClick={() => setNotice("Book list")}>
            <ArrowLeft size={13} /> John
          </button>
        </div>
        <div className="cvr-nav-group">
          <button className="cvr-control" aria-label="Previous chapter" onClick={() => setChapter((value) => Math.max(1, value - 1))}>
            <ChevronLeft size={15} />
          </button>
          <button className="cvr-control current" aria-label="Select chapter" onClick={() => setNotice("John chapters")}>{chapter}</button>
          <button className="cvr-control" aria-label="Next chapter" onClick={() => setChapter((value) => Math.min(21, value + 1))}>
            <ChevronRight size={15} />
          </button>
        </div>
        <button className="cvr-control translation" onClick={() => setNotice("Translation: KJV")}>KJV</button>
      </nav>

      <main className="cvr-scroll">
        <div className="cvr-book-art">
          <img src="/__mockup/images/john-book-header.png" alt="An illustrated book of John chapter header" />
          <span className="cvr-art-caption">The Gospel according to John</span>
        </div>
        <header className="cvr-title-row">
          <div>
            <p className="cvr-kicker">A quiet place in the Word</p>
            <h1 className="cvr-title">John <small>{chapter}</small></h1>
            <div className="cvr-title-meta cvr-sans">KING JAMES VERSION · CHAPTER {chapter}</div>
          </div>
          <button className="cvr-synopsis" aria-label="Open book synopsis" onClick={() => setShowSynopsis(true)}>
            <Sparkles size={16} />
          </button>
        </header>

        <section aria-label="The Word became flesh">
          <div className="cvr-section-head">
            <h2>THE WORD BECAME FLESH</h2>
            <div className="cvr-density cvr-sans" aria-label="Reading density">
              <button className={density === "verse" ? "active" : ""} onClick={() => setDensity("verse")}>Verse</button>
              <button className={density === "paragraph" ? "active" : ""} onClick={() => setDensity("paragraph")}>Paragraph</button>
            </div>
          </div>
          <div className="cvr-verses">
            {density === "verse" ? (
              verses.map((text, index) => {
                const number = index + 1;
                const isSelected = selected.includes(number);
                return (
                  <button
                    key={number}
                    className={`cvr-verse ${isSelected ? "selected" : ""}`}
                    aria-pressed={isSelected}
                    onClick={() => toggleVerse(number)}
                  >
                    <span className="cvr-number">{number}</span>
                    <span className="cvr-verse-text">{text}</span>
                  </button>
                );
              })
            ) : (
              <div className="cvr-paragraph">
                {verses.map((text, index) => {
                  const number = index + 1;
                  const isSelected = selected.includes(number);
                  return (
                    <button
                      key={number}
                      className={`cvr-inline-verse ${isSelected ? "selected" : ""}`}
                      aria-pressed={isSelected}
                      onClick={() => toggleVerse(number)}
                    >
                      <span className="cvr-inline-number">{number}</span>{text}{" "}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <aside className="cvr-action-dock" aria-label="Selected verse actions">
        <div className="cvr-selection-line">
          {selected.length ? (
            <span><strong>{reference}</strong> <span>· {selected.length} {selected.length === 1 ? "verse" : "verses"}</span></span>
          ) : <span>Select a verse to begin a study</span>}
          {selected.length > 0 && (
            <button className="cvr-clear" aria-label="Clear selected verses" onClick={() => setSelected([])}><X size={15} /></button>
          )}
        </div>
        <div className="cvr-actions">
          {actions.map(({ label, Icon }) => (
            <button key={label} className="cvr-action" aria-label={`${label} selected verses`} onClick={() => runAction(label)}>
              <Icon size={16} strokeWidth={1.8} />
              <span>{label}</span>
            </button>
          ))}
        </div>
        <p className="cvr-dock-hint">Tap a verse to add or remove it from your study</p>
      </aside>

      {notice && <div className="cvr-notice" role="status">{notice}</div>}
      {showSynopsis && (
        <div className="cvr-modal-backdrop" onClick={() => setShowSynopsis(false)}>
          <section className="cvr-modal" role="dialog" aria-modal="true" aria-labelledby="cvr-synopsis-title" onClick={(event) => event.stopPropagation()}>
            <p className="cvr-kicker">BOOK SYNOPSIS</p>
            <h3 id="cvr-synopsis-title">The Word among us</h3>
            <p>John opens with the eternal Word, the source of life and light. In this chapter, the promise takes on flesh and makes its home among us—full of grace and truth.</p>
            <button className="cvr-modal-close" onClick={() => setShowSynopsis(false)}>Return to reading</button>
          </section>
        </div>
      )}
    </div>
  );
}
