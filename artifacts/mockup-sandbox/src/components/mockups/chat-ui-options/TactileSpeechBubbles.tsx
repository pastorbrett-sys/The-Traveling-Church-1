import { useState } from "react";
import { ArrowUp, BookOpen, ChevronDown, Feather, Plus, Volume2 } from "lucide-react";

const paper = "#f2eadb";
const ink = "#302d27";
const gold = "#a77b2e";

export function TactileSpeechBubbles() {
  const [showBible, setShowBible] = useState(false);
  const [thinking, setThinking] = useState(true);
  const [selectedVerse, setSelectedVerse] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [extraMessages, setExtraMessages] = useState<string[]>([]);

  const sendMessage = (message = draft) => {
    const trimmed = message.trim();
    if (!trimmed) return;
    setExtraMessages((previous) => [...previous, trimmed]);
    setDraft("");
  };

  return (
    <main
      className="mx-auto flex h-[100dvh] min-h-[680px] w-full max-w-[430px] flex-col overflow-hidden text-[#302d27]"
      style={{
        background: `radial-gradient(ellipse at 12% 26%, rgba(255,255,255,.55), transparent 43%), ${paper}`,
        fontFamily: '"DM Sans", ui-sans-serif, system-ui, sans-serif',
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Newsreader:opsz,wght@6..72,500;6..72,600&display=swap');
        @keyframes thought-breathe { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-3px) scale(1.012); } }
        @keyframes dot-rise { 0%,100% { transform: translateY(0); opacity: .48; } 50% { transform: translateY(-5px); opacity: .95; } }
        @keyframes arrive { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .thought-cloud { animation: thought-breathe 3.4s ease-in-out infinite; }
        .thought-dot { animation: dot-rise 1.7s ease-in-out infinite; }
        .thought-dot:nth-child(2) { animation-delay: .22s; }
        .thought-dot:nth-child(3) { animation-delay: .44s; }
        .message-arrive { animation: arrive .38s ease-out both; }
        .scroll-thread { scrollbar-width: none; }
        .scroll-thread::-webkit-scrollbar { display: none; }
      `}</style>

      <header className="z-10 shrink-0 border-b border-[#8d7652]/15 bg-[#f4ecdd]/90 px-4 pb-3 pt-[max(14px,env(safe-area-inset-top))] backdrop-blur">
        <div className="flex h-10 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-[11px] bg-[#353b31] text-[#e9d4a4] shadow-[inset_0_1px_1px_rgba(255,255,255,.18)]">
              <Feather size={16} strokeWidth={1.7} />
            </div>
            <span className="font-['Newsreader',serif] text-[21px] font-semibold tracking-[-.045em]">Sea Scroll</span>
          </div>
          <button aria-label="Conversation options" className="grid h-9 w-9 place-items-center rounded-full text-[#766d5c] transition hover:bg-[#e8dfcf]">
            <ChevronDown size={18} />
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <div className="inline-flex rounded-full border border-[#8d7652]/15 bg-[#e9e0d1] p-1 text-[12px] font-semibold">
            <button onClick={() => setShowBible(false)} className={`rounded-full px-4 py-1.5 transition ${!showBible ? "bg-[#fffaf0] text-[#39362f] shadow-sm" : "text-[#827967]"}`}>Chat</button>
            <button onClick={() => setShowBible(true)} className={`rounded-full px-4 py-1.5 transition ${showBible ? "bg-[#fffaf0] text-[#39362f] shadow-sm" : "text-[#827967]"}`}>Bible</button>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#77846b]" />
            <span className="text-[11px] font-medium tracking-wide text-[#77705f]">PASTOR JOHN · HERE WITH YOU</span>
          </div>
        </div>
      </header>

      <section className="scroll-thread flex-1 overflow-y-auto px-4 pb-4 pt-5">
        <div className="mb-5 text-center text-[10px] font-semibold uppercase tracking-[.19em] text-[#958a76]">Today · a quiet moment</div>

        <div className="message-arrive mb-5 flex justify-end">
          <div className="max-w-[87%] rounded-[22px_22px_7px_22px] border border-[#9c7029]/20 bg-[#d9bd81] px-4 py-3.5 text-[14px] leading-[1.62] text-[#302a20] shadow-[0_5px_12px_rgba(95,70,29,.10),inset_0_1px_0_rgba(255,255,255,.38)]">
            I've been feeling really anxious about my future lately. What does the Bible actually say about peace?
          </div>
        </div>

        <div className="message-arrive mb-6 flex items-end gap-2.5" style={{ animationDelay: ".12s" }}>
          <img src="/__mockup/images/pastor-john-avatar.png" alt="Pastor John" className="mb-1 h-9 w-9 shrink-0 rounded-full border-2 border-[#f8f1e4] object-cover shadow-[0_2px_6px_rgba(65,53,35,.2)]" />
          <div className="relative max-w-[88%] rounded-[20px_20px_20px_7px] border border-[#fffdf7] bg-[#fffaf1] px-4 pb-3.5 pt-4 shadow-[0_7px_16px_rgba(80,64,39,.09),inset_0_1px_0_rgba(255,255,255,.95)]">
            <span className="absolute -bottom-[1px] -left-[6px] h-3 w-3 rotate-[-20deg] rounded-[2px_0_10px_0] border-b border-l border-[#fffdf7] bg-[#fffaf1]" />
            <p className="mb-2 font-['Newsreader',serif] text-[17px] leading-[1.55] text-[#39362f]">
              I’m glad you brought this here. Scripture doesn’t ask you to pretend the future feels certain. It invites you to meet today with God, one day at a time.
            </p>
            <p className="text-[13px] leading-[1.65] text-[#655e51]">
              Paul writes that when we bring our worries to God, a peace beyond our understanding will guard our hearts. Jesus offers the same gentle anchor: you don’t have to carry tomorrow before it arrives.
            </p>
            <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[#8d7652]/10 pt-3">
              {["Philippians 4:6–7", "Matthew 6:34"].map((verse) => (
                <button key={verse} onClick={() => setSelectedVerse(selectedVerse === verse ? null : verse)} className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-[.02em] transition ${selectedVerse === verse ? "border-[#a77b2e]/60 bg-[#eee0c1] text-[#79551e]" : "border-[#a77b2e]/25 bg-[#f8f0df] text-[#98702e] hover:bg-[#efe3ca]"}`}>
                  <BookOpen size={10} className="mr-1 inline-block" />{verse}
                </button>
              ))}
            </div>
            {selectedVerse && <div className="mt-2.5 rounded-xl border border-[#b18a48]/20 bg-[#f5eddb] px-3 py-2 text-[11px] leading-relaxed text-[#655a46] message-arrive">“{selectedVerse === "Matthew 6:34" ? "Do not worry about tomorrow, for tomorrow will worry about itself." : "The peace of God, which transcends all understanding, will guard your hearts and your minds."}” <span className="font-semibold text-[#9a742e]">— {selectedVerse}</span></div>}
            <div className="mt-3 flex items-center justify-between text-[#a19887]">
              <span className="text-[10px]">A thought to sit with</span>
              <button aria-label="Listen to response" className="rounded-full p-1 transition hover:bg-[#eee5d5]"><Volume2 size={14} /></button>
            </div>
          </div>
        </div>

        <div className="message-arrive mb-5 flex justify-end" style={{ animationDelay: ".2s" }}>
          <div className="max-w-[87%] rounded-[22px_22px_7px_22px] border border-[#9c7029]/20 bg-[#d9bd81] px-4 py-3.5 text-[14px] leading-[1.62] text-[#302a20] shadow-[0_5px_12px_rgba(95,70,29,.10),inset_0_1px_0_rgba(255,255,255,.38)]">
            How do I practice that when my mind won't stop racing at night?
          </div>
        </div>

        <div className="mb-1 flex items-end gap-2.5">
          <img src="/__mockup/images/pastor-john-avatar.png" alt="Pastor John" className="mb-1 h-9 w-9 shrink-0 rounded-full border-2 border-[#f8f1e4] object-cover shadow-[0_2px_6px_rgba(65,53,35,.2)]" />
          {thinking ? (
            <div className="flex min-w-0 flex-col items-start">
              <div className="mb-1.5 ml-3 flex items-end gap-1.5" aria-hidden="true">
                <span className="thought-dot h-2 w-2 rounded-full bg-[#d3b979]" />
                <span className="thought-dot h-3 w-3 rounded-full bg-[#d3b979]" />
                <span className="thought-dot h-2 w-2 rounded-full bg-[#d3b979]" />
              </div>
              <div className="thought-cloud relative rounded-[46%_54%_48%_52%/48%_43%_57%_52%] border border-[#b79457]/25 bg-[radial-gradient(ellipse_at_38%_22%,#fffdf6_0%,#f7efdf_58%,#eee3cd_100%)] px-5 py-4 shadow-[0_8px_20px_rgba(100,77,39,.11),inset_0_2px_2px_rgba(255,255,255,.9)]">
                <span className="absolute -bottom-2 left-5 h-4 w-4 rounded-full border border-[#b79457]/20 bg-[#f1e7d3] shadow-sm" />
                <span className="absolute -bottom-5 left-2 h-2.5 w-2.5 rounded-full border border-[#b79457]/20 bg-[#f1e7d3]" />
                <div className="relative z-[1]">
                  <div className="mb-1 flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-[.15em] text-[#9c7a40]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#b99455]" /> A moment of reflection
                  </div>
                  <p className="font-['Newsreader',serif] text-[16px] leading-snug text-[#514635]">Reflecting on peace &amp; Scripture…</p>
                  <p className="mt-1 text-[10px] text-[#8b806d]">Finding words for the long, quiet hours</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="message-arrive relative max-w-[88%] rounded-[20px_20px_20px_7px] border border-[#fffdf7] bg-[#fffaf1] px-4 py-4 shadow-[0_7px_16px_rgba(80,64,39,.09),inset_0_1px_0_rgba(255,255,255,.95)]">
              <span className="absolute -bottom-[1px] -left-[6px] h-3 w-3 rotate-[-20deg] rounded-[2px_0_10px_0] border-b border-l border-[#fffdf7] bg-[#fffaf1]" />
              <p className="font-['Newsreader',serif] text-[16px] leading-[1.55] text-[#39362f]">When your thoughts race, begin smaller than solving them. Let your body settle into the present: breathe slowly, and name what is true right now.</p>
              <p className="mt-2 text-[13px] leading-relaxed text-[#655e51]">You might whisper, “God, I am here, and you are here.” Then borrow the words of Psalm 4:8: “In peace I will lie down and sleep, for you alone, Lord, make me dwell in safety.” You don’t have to make the anxiety disappear to be held through it.</p>
              <div className="mt-3 border-t border-[#8d7652]/10 pt-3"><button onClick={() => setSelectedVerse(selectedVerse === "Psalm 4:8" ? null : "Psalm 4:8")} className="rounded-full border border-[#a77b2e]/25 bg-[#f8f0df] px-2.5 py-1 text-[10px] font-semibold text-[#98702e]"><BookOpen size={10} className="mr-1 inline-block" />Psalm 4:8</button></div>
              {selectedVerse === "Psalm 4:8" && <p className="mt-2 rounded-xl bg-[#f5eddb] p-2 text-[11px] text-[#655a46]">“In peace I will lie down and sleep, for you alone, Lord, make me dwell in safety.” <span className="font-semibold">— Psalm 4:8</span></p>}
            </div>
          )}
        </div>

        <div className="ml-[46px] mt-3 flex items-center gap-2">
          <button onClick={() => setThinking(!thinking)} className="rounded-full border border-[#a77b2e]/30 bg-[#f7efdf] px-3 py-1.5 text-[10px] font-semibold text-[#86652d] shadow-[0_2px_5px_rgba(87,65,31,.05)] transition hover:bg-[#eee2cb]">
            {thinking ? "Reveal reply" : "Replay thinking"}
          </button>
          <span className="text-[10px] text-[#968b78]">{thinking ? "Pastor John is composing" : "A quiet practice for tonight"}</span>
        </div>

        {extraMessages.map((message, index) => <div key={`${index}-${message}`} className="message-arrive mb-3 mt-5 flex justify-end"><div className="max-w-[87%] rounded-[22px_22px_7px_22px] bg-[#d9bd81] px-4 py-3 text-[14px] leading-relaxed text-[#302a20] shadow-[0_5px_12px_rgba(95,70,29,.10)]">{message}</div></div>)}

        <div className="mt-6">
          <div className="mb-2.5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.15em] text-[#94866d]"><span className="h-px flex-1 bg-[#aa9878]/25" />Stay with this<span className="h-px flex-1 bg-[#aa9878]/25" /></div>
          <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none]">
            {["A short prayer for tonight", "What is biblical peace?", "Help me slow down"].map((prompt) => <button key={prompt} onClick={() => sendMessage(prompt)} className="shrink-0 rounded-full border border-[#a88b55]/25 bg-[#f8f1e5] px-3 py-2 text-[11px] font-medium text-[#716246] shadow-[0_2px_5px_rgba(87,65,31,.04)] transition hover:border-[#a88b55]/55 hover:bg-[#efe4d1]">{prompt}</button>)}
          </div>
        </div>
      </section>

      <footer className="shrink-0 border-t border-[#8d7652]/15 bg-[#f4ecdd]/95 px-4 pb-[max(13px,env(safe-area-inset-bottom))] pt-3 backdrop-blur">
        <form onSubmit={(event) => { event.preventDefault(); sendMessage(); }} className="flex items-center gap-2 rounded-[19px] border border-[#9a835d]/25 bg-[#fffaf1] p-1.5 pl-3 shadow-[0_4px_12px_rgba(77,61,36,.08),inset_0_1px_1px_rgba(255,255,255,.9)]">
          <button type="button" aria-label="Add attachment" className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#8f8065] transition hover:bg-[#eee5d5]"><Plus size={17} /></button>
          <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask Pastor John anything..." className="min-w-0 flex-1 bg-transparent py-2 text-[13px] text-[#39362f] outline-none placeholder:text-[#a09787]" />
          <button type="submit" aria-label="Send message" className="grid h-9 w-9 shrink-0 place-items-center rounded-[13px] bg-[#353b31] text-[#f4e9d0] shadow-[0_2px_5px_rgba(44,48,39,.2)] transition hover:bg-[#495140] active:scale-95"><ArrowUp size={17} strokeWidth={2.2} /></button>
        </form>
        <div className="mt-2 text-center text-[9px] tracking-wide text-[#a09683]">A companion for reflection, not a substitute for your pastor</div>
      </footer>
    </main>
  );
}
