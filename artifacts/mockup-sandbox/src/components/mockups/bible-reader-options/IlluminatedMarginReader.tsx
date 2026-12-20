import { useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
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

export function IlluminatedMarginReader() {
  const [selected, setSelected] = useState<number[]>([1, 2, 3]);
  const [chapter, setChapter] = useState(1);
  const [translation, setTranslation] = useState<"KJV" | "WEB">("KJV");
  const [synopsisOpen, setSynopsisOpen] = useState(false);
  const [message, setMessage] = useState("");

  const reference = useMemo(() => {
    if (!selected.length) return "";
    const sorted = [...selected].sort((a, b) => a - b);
    const ranges: string[] = [];
    let start = sorted[0];
    let end = sorted[0];
    for (const n of sorted.slice(1)) {
      if (n === end + 1) end = n;
      else {
        ranges.push(start === end ? `${start}` : `${start}–${end}`);
        start = end = n;
      }
    }
    ranges.push(start === end ? `${start}` : `${start}–${end}`);
    return `John ${chapter}:${ranges.join(", ")}`;
  }, [selected, chapter]);

  function toggleVerse(n: number) {
    setSelected((current) =>
      current.includes(n) ? current.filter((v) => v !== n) : [...current, n].sort((a, b) => a - b),
    );
    setMessage("");
  }

  function runAction(label: string) {
    setMessage(
      label === "Copy"
        ? `Copied ${reference}`
        : label === "Share"
          ? `Ready to share ${reference}`
          : `${label} opened for ${reference}`,
    );
    window.setTimeout(() => setMessage(""), 2200);
  }

  return (
    <main
      className="relative mx-auto flex h-[100dvh] min-h-[700px] w-full max-w-[430px] flex-col overflow-hidden"
      style={{
        color: "#30291f",
        background: "#f3eee3",
        fontFamily: "Georgia, 'Times New Roman', serif",
      }}
    >
      <header className="z-10 flex h-[52px] shrink-0 items-center justify-between border-b px-[17px]" style={{ borderColor: "#e5ddce", background: "#f8f4eb" }}>
        <div className="flex items-center gap-2.5">
          <div className="grid h-8 w-8 place-items-center rounded-full" style={{ background: "#4c5949", color: "#f7f0df" }}>
            <BookOpen size={16} strokeWidth={1.7} />
          </div>
          <span className="text-[17px] font-semibold tracking-[-0.045em]" style={{ color: "#36392f" }}>Sea Scroll</span>
        </div>
        <div className="flex items-center rounded-full p-[3px]" style={{ background: "#eae4d8" }}>
          <button className="rounded-full px-3 py-[5px] text-[11px] font-medium" style={{ color: "#777164" }} onClick={() => setMessage("Chat view selected")}>Chat</button>
          <button className="rounded-full px-3 py-[5px] text-[11px] font-semibold shadow-sm" style={{ background: "#fbf8f1", color: "#4e5948" }} onClick={() => setMessage("")}>Bible</button>
        </div>
      </header>

      <nav className="flex h-[46px] shrink-0 items-center justify-between border-b px-3 text-[12px]" style={{ background: "#f1ecdf", borderColor: "#e3dbc9", color: "#4a463d" }}>
        <button className="flex items-center gap-1 rounded-md px-1 py-2 font-medium" onClick={() => setMessage("Book list opened")} aria-label="Back to books">
          <ArrowLeft size={14} /><span>John</span>
        </button>
        <div className="flex items-center gap-1">
          <button className="grid h-8 w-7 place-items-center rounded-md hover:bg-[#e6dfd0]" aria-label="Previous chapter" onClick={() => setChapter((c) => Math.max(1, c - 1))}><ChevronLeft size={17} /></button>
          <button className="flex h-8 min-w-[75px] items-center justify-center gap-1 rounded-md border px-2 font-semibold" style={{ borderColor: "#d8cfbd", background: "#faf7f0" }} onClick={() => setChapter((c) => c === 21 ? 1 : c + 1)}>
            {chapter}<span className="text-[9px]">⌄</span>
          </button>
          <button className="grid h-8 w-7 place-items-center rounded-md hover:bg-[#e6dfd0]" aria-label="Next chapter" onClick={() => setChapter((c) => c === 21 ? 1 : c + 1)}><ChevronRight size={17} /></button>
        </div>
        <button className="rounded-full border px-3 py-[5px] text-[11px] font-semibold tracking-wide" style={{ borderColor: "#d8cfbd", color: "#6d5935", background: "#faf7f0" }} onClick={() => setTranslation((t) => t === "KJV" ? "WEB" : "KJV")}>{translation}</button>
      </nav>

      <section className="shrink-0 px-4 pt-3">
        <div className="relative h-[102px] overflow-hidden rounded-[4px] border" style={{ borderColor: "#cbbb9d", background: "#d9ccb0", boxShadow: "0 2px 8px #51452d12" }}>
          <img src="/__mockup/images/john-book-header.png" alt="Antique illustration for the Gospel of John" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(35,35,28,.69), rgba(35,35,28,.18) 72%, rgba(35,35,28,.04))" }} />
          <div className="absolute inset-y-0 left-0 flex flex-col justify-center pl-4 text-[#fff8e9]">
            <span className="text-[9px] font-semibold uppercase tracking-[.23em] text-[#ead7aa]">The Gospel according to</span>
            <h1 className="mt-1 text-[25px] leading-none tracking-[-.04em]">John {chapter}</h1>
            <span className="mt-1.5 text-[10px] tracking-[.12em] text-[#f0e6d1]">{translation} · NEW TESTAMENT</span>
          </div>
          <div className="absolute bottom-2 right-2">
            <button className="flex items-center gap-1.5 rounded-full border border-[#e7d9b9]/60 bg-[#f8f1e3]/95 px-2.5 py-1.5 text-[10px] font-semibold text-[#554a35] shadow-sm" onClick={() => setSynopsisOpen(true)}>
              <Sparkles size={12} /> Book synopsis
            </button>
          </div>
        </div>
      </section>

      <section className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-4">
        <div className="mb-3 flex items-center gap-2">
          <span className="h-px flex-1" style={{ background: "#d7c9ad" }} />
          <h2 className="text-[10px] font-bold tracking-[.18em]" style={{ color: "#8b6e3e" }}>THE WORD BECAME FLESH</h2>
          <span className="h-px flex-1" style={{ background: "#d7c9ad" }} />
        </div>
        <div className="mb-3 flex items-center gap-1.5 pl-[48px] text-[9px] font-semibold uppercase tracking-[.16em]" style={{ color: "#a09279" }}>
          <span>Chapter {chapter}</span><span className="h-[2px] w-[2px] rounded-full bg-[#bda879]" /><span>{translation}</span>
        </div>
        <div className="relative">
          {verses.map((verse, index) => {
            const number = index + 1;
            const active = selected.includes(number);
            return (
              <button
                key={number}
                onClick={() => toggleVerse(number)}
                aria-pressed={active}
                className="group relative grid w-full grid-cols-[35px_1fr] gap-3 rounded-[2px] py-[7px] pl-0 pr-2 text-left transition-colors duration-150"
                style={{ background: active ? "#e9dfc8" : "transparent" }}
              >
                {active && <span className="absolute bottom-[4px] left-0 top-[4px] w-[3px] rounded-r-full" style={{ background: "#a17c3e" }} />}
                <span className="relative flex justify-end pr-2 pt-[2px] text-[11px] font-semibold tabular-nums" style={{ color: active ? "#8a6933" : "#a2947c" }}>
                  {number}
                  {number === 1 && <span className="absolute -right-[7px] top-[1px] h-[1px] w-[7px]" style={{ background: "#c4b392" }} />}
                </span>
                <span className="text-[15px] leading-[1.52] tracking-[-.012em]" style={{ color: active ? "#332c20" : "#494236" }}>
                  {number === 1 ? <><span className="float-left mr-[5px] mt-[-2px] text-[34px] leading-[.92] font-semibold" style={{ color: "#946f37" }}>I</span>{verse.slice(1)}</> : verse}
                </span>
              </button>
            );
          })}
          <div className="mt-4 flex items-center gap-2 pl-[48px]">
            <span className="h-px w-7" style={{ background: "#c9b895" }} />
            <span className="text-[9px] italic tracking-wide" style={{ color: "#95866d" }}>Grace upon grace</span>
          </div>
        </div>
      </section>

      <div className="pointer-events-none absolute bottom-[122px] left-0 right-0 z-20 flex justify-center px-5">
        {message && <div className="pointer-events-auto rounded-full px-4 py-2 text-[11px] font-medium text-[#f8f2e6] shadow-lg" style={{ background: "#454b3d" }}>{message}</div>}
      </div>

      <footer className="z-10 shrink-0 border-t px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-2.5" style={{ borderColor: "#e0d8c9", background: "#fbf9f4", boxShadow: "0 -5px 18px #443a2412" }}>
        <div className="mb-2 flex h-[24px] items-center justify-between">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-4 w-[2px] rounded-full" style={{ background: "#a17c3e" }} />
            <span className="truncate text-[12px] font-semibold tracking-[-.01em]" style={{ color: "#4f493c" }}>{reference || "Select a passage"}</span>
            {selected.length > 0 && <span className="rounded-full px-1.5 py-[2px] text-[9px] font-semibold" style={{ color: "#82663a", background: "#efe7d6" }}>{selected.length}</span>}
          </div>
          <button aria-label="Clear selected verses" onClick={() => { setSelected([]); setMessage(""); }} className="grid h-7 w-7 shrink-0 place-items-center rounded-full hover:bg-[#eee8dc]" style={{ color: "#827966" }}><X size={15} /></button>
        </div>
        <div className="grid grid-cols-5 gap-1">
          {actions.map(({ label, Icon }) => (
            <button key={label} disabled={!selected.length} onClick={() => runAction(label)} className="flex h-[52px] flex-col items-center justify-center gap-1 rounded-md text-[10px] font-medium transition-colors disabled:opacity-35" style={{ color: "#625a4a" }}>
              <Icon size={17} strokeWidth={1.7} style={{ color: label === "Insight" ? "#98753e" : "#6c685c" }} />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </footer>

      {synopsisOpen && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-[#29271f]/35 px-6" onClick={() => setSynopsisOpen(false)}>
          <div role="dialog" aria-modal="true" aria-label="Book synopsis" className="w-full rounded-[5px] border p-5 shadow-2xl" style={{ borderColor: "#d2c19e", background: "#faf6ec" }} onClick={(event) => event.stopPropagation()}>
            <div className="mb-3 flex items-start justify-between">
              <div><span className="text-[9px] font-bold uppercase tracking-[.2em]" style={{ color: "#94713d" }}>A brief introduction</span><h3 className="mt-1 text-[22px] leading-tight">The Gospel of John</h3></div>
              <button className="grid h-8 w-8 place-items-center rounded-full hover:bg-[#eee7d9]" onClick={() => setSynopsisOpen(false)} aria-label="Close synopsis"><X size={17} /></button>
            </div>
            <p className="text-[14px] leading-[1.65]" style={{ color: "#615a4d" }}>John writes that we may believe Jesus is the Christ, the Son of God, and find life in his name. This Gospel moves through signs, conversations, and the final hours of Jesus with a singular focus on the Word made flesh.</p>
            <div className="mt-4 flex items-center gap-2 border-t pt-3 text-[10px] font-semibold uppercase tracking-[.12em]" style={{ borderColor: "#e3d9c7", color: "#927444" }}><Sparkles size={13} /> Study the book's context</div>
          </div>
        </div>
      )}
    </main>
  );
}
