import { useState, type FormEvent } from "react";
import { BookOpen, ChevronDown, CornerDownLeft, Send, Sparkles } from "lucide-react";

const firstReply = (
  <>
    <p>
      I’m sorry this has been weighing on you. Scripture doesn’t ask us to pretend the future is certain; it invites us to meet uncertainty with the presence of God, one day at a time.
    </p>
    <p>
      Paul writes from a place of real hardship: bring what troubles you to God, with honesty and gratitude. The promise isn’t that every circumstance changes at once, but that God’s peace can <em>guard your heart and mind</em> while you walk through it.
    </p>
    <button className="verse-link" data-verse="Philippians 4:6–7">Philippians 4:6–7</button>
    <div className="pullquote">
      <span className="quote-kicker">A line to carry with you</span>
      <blockquote>“Do not worry about tomorrow, for tomorrow will worry about itself.”</blockquote>
      <button className="verse-link" data-verse="Matthew 6:34">Matthew 6:34 <span aria-hidden="true">↗</span></button>
    </div>
    <p>
      That doesn’t mean your questions don’t matter. It means you don’t have to solve a whole lifetime tonight. What is one small, faithful thing you can place in God’s hands today?
    </p>
  </>
);

export function ScrollEditorial() {
  const [tab, setTab] = useState<"chat" | "bible">("chat");
  const [showReply, setShowReply] = useState(false);
  const [preview, setPreview] = useState("");
  const [draft, setDraft] = useState("");
  const [extraMessages, setExtraMessages] = useState<string[]>([]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = draft.trim();
    if (!value) return;
    setExtraMessages((messages) => [...messages, value]);
    setDraft("");
  }

  return (
    <main className="scroll-editorial">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&display=swap');
        .scroll-editorial{--paper:#f5f0e5;--paper-deep:#ebe2d0;--ink:#292b25;--muted:#777465;--gold:#a47b32;--rule:#c8a75f;position:relative;width:100%;max-width:390px;height:100dvh;min-height:620px;margin:0 auto;overflow:hidden;background:var(--paper);color:var(--ink);font-family:'DM Sans',sans-serif;display:flex;flex-direction:column;box-shadow:0 16px 50px #3026171c}
        .scroll-editorial *{box-sizing:border-box}
        .scroll-editorial:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.15;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.78' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.14'/%3E%3C/svg%3E");z-index:2}
        .se-header{height:79px;flex:none;position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;padding:13px 19px 10px;border-bottom:1px solid #d8cfbd;background:#f5f0e5ed;backdrop-filter:blur(12px)}
        .se-brand{display:flex;align-items:center;gap:9px}.se-mark{height:34px;width:34px;border:1px solid #b99a5c;border-radius:50%;display:grid;place-items:center;color:#85672f}.se-name{font-family:'Instrument Serif',serif;font-size:20px;line-height:1}.se-subtitle{font-size:9px;letter-spacing:.13em;text-transform:uppercase;color:#807a69;margin-top:4px}
        .se-tabs{display:flex;padding:3px;border:1px solid #ddd3bf;border-radius:20px;background:#eee7d8}.se-tabs button{border:0;background:transparent;padding:7px 11px;border-radius:18px;color:#746e5e;font:600 11px 'DM Sans',sans-serif;cursor:pointer}.se-tabs button.active{background:#fcfaf4;color:#53482e;box-shadow:0 1px 4px #51432b17}
        .se-thread{flex:1;overflow:auto;overscroll-behavior:contain;padding:21px 19px 24px;scrollbar-width:thin;scrollbar-color:#c9b98f transparent;position:relative;z-index:1}
        .day-mark{font-size:9px;text-transform:uppercase;letter-spacing:.18em;color:#938a75;text-align:center;margin:1px 0 20px}
        .user-note{max-width:84%;margin:0 0 22px auto;background:#eee6d5;border:1px solid #e1d5bd;border-radius:12px 3px 12px 12px;padding:12px 14px;color:#444237;font-size:13px;line-height:1.55;box-shadow:0 2px 6px #5d4d2b09}
        .note-label{font-size:9px;letter-spacing:.1em;text-transform:uppercase;color:#9b7a3d;margin-bottom:5px}
        .reply-head{display:flex;align-items:center;gap:9px;margin:0 0 13px 13px}.pastor-avatar{width:32px;height:32px;object-fit:cover;border-radius:50%;border:1px solid #c4a765;padding:2px;background:#faf7ef}.reply-by{font-family:'Instrument Serif',serif;font-size:18px}.reply-meta{font-size:9px;color:#8a8575;margin-top:2px;letter-spacing:.04em}
        .editorial{border-left:1px solid var(--rule);padding:1px 0 1px 15px;margin-left:15px;font-size:13px;line-height:1.75;color:#44443b;animation:reply-in .45s ease both}.editorial p{margin:0 0 13px}.editorial em{font-family:'Instrument Serif',serif;font-size:17px;color:#55503f}
        .verse-link{padding:0;border:0;background:none;color:#98702b;text-decoration:underline;text-decoration-color:#ceb67f;text-underline-offset:3px;font:600 12px 'DM Sans',sans-serif;cursor:pointer}.verse-link:hover{color:#74551e}
        .pullquote{margin:13px 0 15px;padding:13px 14px 12px;background:#eee7d8;border:1px solid #e0d5be;border-radius:2px 10px 10px 2px}.quote-kicker{display:block;color:#9b7a3d;text-transform:uppercase;letter-spacing:.13em;font-size:8px;margin-bottom:7px}.pullquote blockquote{font:italic 20px/1.22 'Instrument Serif',serif;color:#464333;margin:0 0 8px}
        .verse-preview{margin:12px 0 20px 15px;padding:11px 13px;border:1px solid #d9c58e;border-left:3px solid #b28a3c;background:#f8f3e7;border-radius:3px;animation:reply-in .25s ease}.preview-title{font:italic 17px 'Instrument Serif',serif;color:#6b542a}.preview-text{font:11px/1.55 'DM Sans',sans-serif;color:#66614f;margin-top:5px}
        .thinking{position:relative;overflow:hidden;border:1px solid #e0d5be;background:#eee7d8;margin:16px 0 14px 15px;padding:12px 13px;border-radius:3px 9px 9px 3px}.thinking:after{content:"";position:absolute;inset:-40% auto -40% -30%;width:30%;transform:skewX(-20deg);background:linear-gradient(90deg,transparent,#fff8e6a8,transparent);animation:shimmer 3s ease-in-out infinite}.thinking-title{display:flex;align-items:center;gap:7px;font:italic 17px 'Instrument Serif',serif;color:#665632}.thinking-title svg{color:#a47b32}.steps{display:flex;flex-wrap:wrap;gap:5px;margin-top:10px}.step{font-size:9px;color:#837b68;background:#f7f2e7;border:1px solid #e5dcc9;border-radius:12px;padding:5px 7px}.step.current{color:#785c2a;border-color:#cbb57e;background:#f8f0dd}.step-dot{display:inline-block;width:4px;height:4px;border-radius:50%;background:#ad8944;margin:0 4px 1px 0}
        .reveal-control{display:flex;justify-content:flex-end;margin:0 0 18px 15px}.reveal-control button{border:1px solid #d1c29e;background:#f7f2e7;color:#7e642f;border-radius:18px;padding:7px 11px;font:600 10px 'DM Sans',sans-serif;cursor:pointer;transition:background .2s,transform .2s}.reveal-control button:hover{background:#ebe0c7;transform:translateY(-1px)}
        .quick-prompts{display:flex;gap:7px;overflow:auto;padding:3px 0 10px;margin:6px 0 0;scrollbar-width:none}.quick-prompts::-webkit-scrollbar{display:none}.quick-prompts button{white-space:nowrap;border:1px solid #d8c9a7;border-radius:20px;background:#f8f4e9;padding:8px 11px;color:#78643c;font:500 10px 'DM Sans',sans-serif;cursor:pointer;transition:all .18s}.quick-prompts button:hover{background:#ece2cd;border-color:#bda165}
        .extra-note{max-width:84%;margin:14px 0 0 auto;background:#eee6d5;border:1px solid #e1d5bd;border-radius:12px 3px 12px 12px;padding:11px 13px;font-size:12px;line-height:1.5;animation:reply-in .25s ease}
        .se-composer{position:relative;z-index:3;flex:none;padding:10px 15px calc(13px + env(safe-area-inset-bottom));border-top:1px solid #d8cfbd;background:#f5f0e5f2;backdrop-filter:blur(12px)}.composer-box{display:flex;align-items:center;gap:9px;min-height:45px;border:1px solid #d7cdb9;border-radius:24px;background:#fbf8f0;padding:5px 6px 5px 15px;box-shadow:0 2px 8px #55462b0b}.composer-box input{min-width:0;flex:1;border:0;outline:none;background:transparent;color:#38382f;font:12px 'DM Sans',sans-serif}.composer-box input::placeholder{color:#99917f}.send-button{width:33px;height:33px;flex:none;border:0;border-radius:50%;display:grid;place-items:center;background:#8e7138;color:#fff8e9;cursor:pointer;transition:transform .2s,background .2s}.send-button:hover{transform:scale(1.05);background:#71582b}.composer-hint{font-size:8px;color:#9b9585;text-align:center;margin-top:7px;letter-spacing:.04em}
        .bible-empty{text-align:center;padding:90px 17px;color:#77705f}.bible-empty svg{color:#a07e3e;margin:auto auto 12px}.bible-empty h2{font:26px 'Instrument Serif',serif;color:#454333;margin:0 0 7px}.bible-empty p{font-size:12px;line-height:1.6;margin:0}
        @keyframes shimmer{0%,100%{left:-35%;opacity:0}25%,70%{opacity:.8}100%{left:120%}}@keyframes reply-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
        @media(max-width:420px){.scroll-editorial{max-width:none;box-shadow:none}.se-thread{padding-left:16px;padding-right:16px}}
        @media(prefers-reduced-motion:reduce){.scroll-editorial *, .scroll-editorial *:before,.scroll-editorial *:after{animation-duration:.01ms!important;transition-duration:.01ms!important}}
      `}</style>
      <header className="se-header">
        <div className="se-brand">
          <span className="se-mark"><BookOpen size={17} strokeWidth={1.5} /></span>
          <div><div className="se-name">Sea Scroll</div><div className="se-subtitle">A companion in the Word</div></div>
        </div>
        <nav className="se-tabs" aria-label="Choose a view">
          <button className={tab === "chat" ? "active" : ""} onClick={() => setTab("chat")}>Chat</button>
          <button className={tab === "bible" ? "active" : ""} onClick={() => setTab("bible")}>Bible</button>
        </nav>
      </header>

      {tab === "chat" ? (
        <section className="se-thread" aria-label="Conversation">
          <div className="day-mark">A quiet moment · Today</div>
          <div className="user-note"><div className="note-label">Your question</div>I've been feeling really anxious about my future lately. What does the Bible actually say about peace?</div>
          <div className="reply-head">
            <img className="pastor-avatar" src="/__mockup/images/pastor-john-avatar.png" alt="Pastor John" />
            <div><div className="reply-by">Pastor John</div><div className="reply-meta">A thoughtful reply · Study companion</div></div>
          </div>
          <article className="editorial" onClick={(event) => {
            const target = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-verse]");
            if (target) setPreview(target.dataset.verse ?? "");
          }}>
            {firstReply}
          </article>
          {preview && <aside className="verse-preview"><div className="preview-title">{preview}</div><div className="preview-text">{preview.startsWith("Philippians") ? "“Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God … will guard your hearts and your minds in Christ Jesus.”" : "“Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.”"} <button className="verse-link" onClick={() => setPreview("")}>Close</button></div></aside>}
          <div className="user-note" style={{ marginTop: 23 }}><div className="note-label">Your question</div>How do I practice that when my mind won't stop racing at night?</div>
          {!showReply ? (
            <>
              <div className="thinking">
                <div className="thinking-title"><Sparkles size={14} strokeWidth={1.5} /> Taking a moment with this</div>
                <div className="steps"><span className="step"><i className="step-dot" />Reading Scripture</span><span className="step current"><i className="step-dot" />Weighing context</span><span className="step"><i className="step-dot" />Writing…</span></div>
              </div>
              <div className="reveal-control"><button onClick={() => setShowReply(true)}>Reveal Pastor John’s reply <ChevronDown size={12} style={{ verticalAlign: "middle", marginLeft: 3 }} /></button></div>
            </>
          ) : (
            <div className="editorial" style={{ animation: "reply-in .38s ease both" }}>
              <p>At night, when the day grows quiet and your thoughts get loud, begin smaller than a perfect prayer. Name one thing you’re carrying. Breathe slowly, and let a short line of Scripture be enough for this moment.</p>
              <div className="pullquote"><span className="quote-kicker">A prayer for tonight</span><blockquote>“When I am afraid, I put my trust in you.”</blockquote><button className="verse-link" onClick={() => setPreview("Psalm 56:3")}>Psalm 56:3</button></div>
              <p>You might keep a small page beside your bed: what can wait until morning, and what can I entrust to God now? You don’t have to quiet every thought to be held in peace.</p>
              <div className="reveal-control" style={{ marginLeft: 0 }}><button onClick={() => setShowReply(false)}>Replay thinking <CornerDownLeft size={11} style={{ verticalAlign: "middle", marginLeft: 3 }} /></button></div>
            </div>
          )}
          {extraMessages.map((message, index) => <div className="extra-note" key={`${index}-${message}`}><div className="note-label">Your question</div>{message}</div>)}
          <div className="quick-prompts">
            {["A short prayer for tonight", "Tell me more about Philippians 4", "How can I build a quiet routine?"].map((prompt) => <button key={prompt} onClick={() => setDraft(prompt)}>{prompt}</button>)}
          </div>
        </section>
      ) : (
        <section className="se-thread" aria-label="Bible reading">
          <div className="bible-empty"><BookOpen size={22} strokeWidth={1.3} /><h2>Stay with the passage</h2><p>Your conversation references will open here as you explore Scripture with Pastor John.</p><button className="verse-link" onClick={() => setTab("chat")}>Return to your conversation</button></div>
        </section>
      )}

      <footer className="se-composer">
        <form className="composer-box" onSubmit={sendMessage}>
          <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask Pastor John anything..." aria-label="Ask Pastor John anything" />
          <button className="send-button" type="submit" aria-label="Send message"><Send size={15} /></button>
        </form>
        <div className="composer-hint">Scripture, questions, and the things on your heart</div>
      </footer>
    </main>
  );
}
