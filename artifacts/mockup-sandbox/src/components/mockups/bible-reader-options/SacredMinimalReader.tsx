import { useMemo, useState } from "react";
import {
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

const kjvVerses = [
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

const webVerses = [
  "In the beginning was the Word, and the Word was with God, and the Word was God.",
  "The same was in the beginning with God.",
  "All things were made through him. Without him, nothing was made that has been made.",
  "In him was life, and the life was the light of men.",
  "The light shines in the darkness, and the darkness hasn’t overcome it.",
  "There came a man, sent from God, whose name was John.",
  "The same came as a witness, that he might testify about the light, that all might believe through him.",
  "He was not the light, but was sent that he might testify about the light.",
  "The true light that enlightens everyone was coming into the world.",
  "He was in the world, and the world was made through him, and the world didn’t recognize him.",
  "He came to his own, and those who were his own didn’t receive him.",
  "But as many as received him, to them he gave the right to become God’s children, to those who believe in his name:",
  "who were born not of blood, nor of the will of the flesh, nor of the will of man, but of God.",
  "The Word became flesh, and lived among us. We saw his glory, such glory as of the one and only Son of the Father, full of grace and truth.",
];

const studyActions = [
  { label: "Insight", Icon: Sparkles },
  { label: "Compare", Icon: Columns2 },
  { label: "Note", Icon: StickyNote },
  { label: "Copy", Icon: Copy },
  { label: "Share", Icon: Share2 },
];

export function SacredMinimalReader() {
  const [selected, setSelected] = useState<number[]>([1]);
  const [chapter, setChapter] = useState(1);
  const [translation, setTranslation] = useState<"KJV" | "WEB">("KJV");
  const [synopsisOpen, setSynopsisOpen] = useState(false);
  const [toast, setToast] = useState("");
  const verses = translation === "KJV" ? kjvVerses : webVerses;

  const selectionReference = useMemo(() => {
    if (!selected.length) return "";
    const sorted = [...selected].sort((a, b) => a - b);
    const groups: string[] = [];
    let start = sorted[0];
    let end = sorted[0];
    for (let i = 1; i <= sorted.length; i += 1) {
      const current = sorted[i];
      if (current === end + 1) {
        end = current;
      } else {
        groups.push(start === end ? `${start}` : `${start}-${end}`);
        start = current;
        end = current;
      }
    }
    return `John ${chapter}:${groups.join(", ")}`;
  }, [chapter, selected]);

  const toggleVerse = (verse: number) => {
    setSelected((current) =>
      current.includes(verse)
        ? current.filter((item) => item !== verse)
        : [...current, verse],
    );
  };

  const notifyAction = (label: string) => {
    setToast(label === "Copy" ? "Verse copied" : `${label} opened`);
    window.setTimeout(() => setToast(""), 1800);
  };

  const changeChapter = (next: number) => {
    setChapter(Math.max(1, Math.min(21, next)));
    setSelected([1]);
  };

  return (
    <main className="relative mx-auto flex h-[100dvh] min-h-[700px] w-full max-w-[430px] flex-col overflow-hidden bg-[#fbf8f1] text-[#302d27]">
      <header className="shrink-0 border-b border-[#e9e2d4] bg-[#fbf8f1]">
        <div className="flex h-[53px] items-center justify-between px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#efe8d8] text-[#927844]">
              <BookOpen size={16} strokeWidth={1.7} />
            </div>
            <span className="font-serif text-[20px] tracking-[-0.04em] text-[#333027]">Sea Scroll</span>
          </div>
          <button
            type="button"
            aria-label="More reader options"
            className="flex h-9 w-9 items-center justify-center rounded-full text-[#817968] transition hover:bg-[#f1ecdf]"
            onClick={() => setToast("Reader options")}
          >
            <span className="text-[21px] leading-none tracking-[2px]">···</span>
          </button>
        </div>
        <div className="flex h-[42px] items-center justify-center">
          <div className="flex items-center rounded-full bg-[#f1ecdf] p-[3px]">
            <button type="button" className="rounded-full bg-[#fffdf8] px-5 py-[6px] text-[12px] font-medium text-[#413b2f] shadow-[0_1px_3px_rgba(54,44,26,.08)]">Chat</button>
            <button type="button" className="rounded-full px-5 py-[6px] text-[12px] font-medium text-[#968d7c]">Bible</button>
          </div>
        </div>
      </header>

      <nav aria-label="Chapter navigation" className="flex h-[47px] shrink-0 items-center justify-between border-b border-[#e8e1d5] px-4 text-[#716957]">
        <button type="button" onClick={() => setToast("Books")} className="min-w-[70px] text-left font-serif text-[14px] text-[#756d5d]">&lt; John</button>
        <div className="flex items-center gap-4">
          <button type="button" aria-label="Previous chapter" onClick={() => changeChapter(chapter - 1)} className="p-1 text-[#8d826e]"><ChevronLeft size={17} /></button>
          <button type="button" aria-label="Select chapter" onClick={() => changeChapter(chapter === 21 ? 1 : chapter + 1)} className="min-w-[22px] text-center font-serif text-[15px] text-[#403b31]">{chapter}</button>
          <button type="button" aria-label="Next chapter" onClick={() => changeChapter(chapter + 1)} className="p-1 text-[#8d826e]"><ChevronRight size={17} /></button>
        </div>
        <button type="button" onClick={() => setTranslation(translation === "KJV" ? "WEB" : "KJV")} className="rounded-full border border-[#e5ddcd] px-3 py-[5px] text-[10px] font-semibold tracking-[.12em] text-[#88774c]">{translation}</button>
      </nav>

      <section className="relative shrink-0 px-6 pb-[15px] pt-[16px]">
        <div className="relative mb-[13px] h-[84px] overflow-hidden rounded-[14px] bg-[#e9e3d4]">
          <img
            src="/__mockup/images/john-book-header.png"
            alt=""
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2f2b21]/45 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-4 text-[9px] font-medium uppercase tracking-[.2em] text-[#fffaf0]/85">The Gospel according to</div>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="mb-1 text-[9px] font-semibold uppercase tracking-[.19em] text-[#a28a54]">The fourth gospel</p>
            <h1 className="font-serif text-[28px] leading-none tracking-[-.04em] text-[#312d25]">John {chapter}</h1>
          </div>
          <button
            type="button"
            onClick={() => setSynopsisOpen((open) => !open)}
            aria-label="Book synopsis"
            className="mb-[1px] flex h-9 w-9 items-center justify-center rounded-full border border-[#e5ddcb] bg-[#fdfbf6] text-[#a2884d] transition hover:bg-[#f3ecd9]"
          >
            <Sparkles size={16} strokeWidth={1.65} />
          </button>
        </div>
        <div className="mt-[8px] flex items-center gap-2">
          <span className="h-px w-5 bg-[#c8b57f]" />
          <span className="text-[9px] font-medium uppercase tracking-[.17em] text-[#9a907c]">{translation} · Holy Bible</span>
        </div>
        {synopsisOpen && (
          <div className="mt-3 rounded-xl border border-[#e8dfce] bg-[#f6f0e4] px-4 py-3 font-serif text-[13px] leading-[1.55] text-[#69604f]">
            John bears witness to Jesus as the eternal Word: light entering the world, full of grace and truth.
          </div>
        )}
      </section>

      <article className="min-h-0 flex-1 overflow-y-auto px-6 pb-[142px]">
        <div className="mb-[15px] flex items-center gap-3">
          <span className="h-px flex-1 bg-[#e7dfd0]" />
          <h2 className="whitespace-nowrap text-[10px] font-semibold tracking-[.17em] text-[#8b7950]">THE WORD BECAME FLESH</h2>
          <span className="h-px flex-1 bg-[#e7dfd0]" />
        </div>
        <p className="font-serif text-[18px] leading-[1.72] tracking-[-.015em] text-[#37332b]">
          {verses.map((verse, index) => {
            const number = index + 1;
            const active = selected.includes(number);
            return (
              <span
                key={`${translation}-${number}`}
                role="button"
                tabIndex={0}
                aria-pressed={active}
                onClick={() => toggleVerse(number)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    toggleVerse(number);
                  }
                }}
                className={`cursor-pointer rounded-[3px] transition-colors duration-150 ${active ? "bg-[#eee2bd] box-decoration-clone" : "hover:bg-[#f2ead5]/70"}`}
              >
                <sup className={`mr-[3px] align-super font-sans text-[10px] font-semibold ${active ? "text-[#94743a]" : "text-[#aa9259]"}`}>{number}</sup>
                {verse}{" "}
              </span>
            );
          })}
        </p>
        <div className="mt-7 flex items-center gap-3 opacity-70">
          <span className="h-px flex-1 bg-[#e7dfd0]" />
          <span className="font-serif text-[12px] italic text-[#9b8c6a]">Selah</span>
          <span className="h-px flex-1 bg-[#e7dfd0]" />
        </div>
      </article>

      {selected.length > 0 && (
        <div className="absolute inset-x-0 bottom-0 z-10 px-3 pb-[max(12px,env(safe-area-inset-bottom))] pt-5">
          <div className="rounded-[20px] border border-[#eee9df] bg-white px-3 pb-3 pt-[11px] shadow-[0_-8px_28px_rgba(67,54,32,.10),0_4px_18px_rgba(67,54,32,.07)]">
            <div className="mb-[9px] flex items-center justify-between px-1">
              <span className="font-serif text-[12px] text-[#746b59]">{selectionReference}</span>
              <button type="button" aria-label="Clear selection" onClick={() => setSelected([])} className="flex h-6 w-6 items-center justify-center rounded-full text-[#a69c8a] hover:bg-[#f5f1e9]"><X size={15} /></button>
            </div>
            <div className="grid grid-cols-5">
              {studyActions.map(({ label, Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => notifyAction(label)}
                  className="flex flex-col items-center gap-[5px] rounded-xl py-[3px] text-[#776d5c] transition hover:bg-[#f8f5ed] active:scale-[.97]"
                >
                  <Icon size={17} strokeWidth={1.7} className={label === "Insight" ? "text-[#a2884d]" : ""} />
                  <span className="text-[9px] font-medium tracking-[.015em]">{label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      {toast && (
        <div role="status" className="absolute bottom-[115px] left-1/2 z-20 -translate-x-1/2 rounded-full bg-[#39352d] px-4 py-2 text-[11px] text-[#fffaf0] shadow-lg">
          {toast}
        </div>
      )}
    </main>
  );
}
