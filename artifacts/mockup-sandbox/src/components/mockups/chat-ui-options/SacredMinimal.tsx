import { useState } from "react";
import { ArrowUp, BookOpen, Cross, MoreHorizontal } from "lucide-react";

type VerseKey = "philippians" | "matthew";

const verseText: Record<VerseKey, { reference: string; text: string }> = {
  philippians: {
    reference: "Philippians 4:6–7",
    text: "Do not be anxious about anything, but in everything, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God… will guard your hearts and your minds in Christ Jesus.",
  },
  matthew: {
    reference: "Matthew 6:34",
    text: "Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.",
  },
};

export function SacredMinimal() {
  const [activeTab, setActiveTab] = useState<"chat" | "bible">("chat");
  const [activeVerse, setActiveVerse] = useState<VerseKey | null>(null);
  const [showReply, setShowReply] = useState(false);
  const [draft, setDraft] = useState("");
  const [sentMessages, setSentMessages] = useState<string[]>([]);
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

  const sendMessage = (message = draft) => {
    const trimmed = message.trim();
    if (!trimmed) return;
    setSentMessages((current) => [...current, trimmed]);
    setDraft("");
    setSelectedPrompt(null);
  };

  return (
    <main className="sacred-shell">
      <style>{`
        .sacred-shell {
          --parchment: #f5f0e5;
          --surface: #faf7ef;
          --ink: #302d26;
          --muted: #8c8474;
          --line: #dfd7c6;
          --gold: #a77f37;
          --gold-light: #d9c08c;
          width: 100%;
          height: 100dvh;
          min-height: 620px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          color: var(--ink);
          background:
            radial-gradient(ellipse at 50% -14%, rgba(255,255,255,.78), transparent 46%),
            var(--parchment);
          font-family: Georgia, "Times New Roman", serif;
          letter-spacing: .005em;
        }
        .sacred-shell * { box-sizing: border-box; }
        .sacred-topbar {
          position: relative;
          z-index: 2;
          flex: 0 0 auto;
          padding: 20px 20px 12px;
          background: rgba(245,240,229,.9);
          border-bottom: 1px solid rgba(183,166,132,.25);
          backdrop-filter: blur(14px);
        }
        .sacred-brandline { display:flex; align-items:center; justify-content:space-between; }
        .sacred-brand { display:flex; align-items:center; gap:10px; }
        .sacred-mark {
          width:29px; height:29px; display:grid; place-items:center;
          border:1px solid rgba(167,127,55,.45); border-radius:50%;
          color:var(--gold); background:rgba(255,255,255,.27);
        }
        .sacred-wordmark { font-size:17px; letter-spacing:.055em; font-weight:600; }
        .sacred-wordmark span { color:var(--gold); }
        .sacred-menu {
          appearance:none; border:0; background:transparent; color:#8b826f;
          width:34px; height:34px; border-radius:50%; display:grid; place-items:center;
        }
        .sacred-persona {
          display:flex; align-items:center; gap:10px; margin-top:16px;
        }
        .sacred-avatar-wrap { width:39px; height:39px; position:relative; flex:none; }
        .sacred-avatar {
          width:39px; height:39px; border-radius:50%; object-fit:cover;
          border:1px solid rgba(167,127,55,.42); position:relative; z-index:1;
        }
        .sacred-avatar-halo {
          position:absolute; inset:-5px; border:1px solid rgba(167,127,55,.36);
          border-radius:50%; opacity:0; transform:scale(.88);
        }
        .sacred-avatar-halo.halo-one { animation: sacredHalo 3.5s ease-out infinite; }
        .sacred-avatar-halo.halo-two { animation: sacredHalo 3.5s 1.2s ease-out infinite; }
        @keyframes sacredHalo {
          0% { opacity:.5; transform:scale(.83); }
          85%,100% { opacity:0; transform:scale(1.55); }
        }
        .sacred-person-name { font-size:14px; font-weight:600; line-height:1.2; }
        .sacred-person-caption {
          color:var(--muted); font-family: ui-sans-serif, system-ui, sans-serif;
          font-size:10px; letter-spacing:.12em; text-transform:uppercase; margin-top:4px;
        }
        .sacred-tabs {
          position:absolute; right:20px; bottom:15px; padding:3px; border-radius:30px;
          display:flex; gap:2px; background:rgba(223,215,198,.45);
          font-family:ui-sans-serif,system-ui,sans-serif;
        }
        .sacred-tabs button {
          border:0; border-radius:24px; padding:7px 12px; color:#8f8778;
          background:transparent; font-size:11px; letter-spacing:.02em;
        }
        .sacred-tabs button.selected { background:#f8f4eb; color:#554a35; box-shadow:0 1px 3px rgba(66,52,29,.08); }
        .sacred-thread {
          flex:1 1 auto; overflow-y:auto; overscroll-behavior:contain;
          padding:22px 20px 19px; scrollbar-width:none;
        }
        .sacred-thread::-webkit-scrollbar { display:none; }
        .sacred-date {
          display:flex; align-items:center; gap:10px; justify-content:center;
          margin:0 0 25px; color:#a09785; font:10px ui-sans-serif,system-ui,sans-serif;
          letter-spacing:.16em; text-transform:uppercase;
        }
        .sacred-date:before,.sacred-date:after { content:""; height:1px; width:26px; background:#ded5c2; }
        .sacred-user-row { display:flex; justify-content:flex-end; margin:0 0 24px; }
        .sacred-user {
          max-width:88%; padding:12px 15px 13px; border:1px solid #d9cfbb;
          border-radius:18px 18px 4px 18px; background:rgba(250,247,239,.32);
          color:#514b3f; font-size:14px; line-height:1.55;
        }
        .sacred-answer { padding:0 0 19px; border-bottom:1px solid rgba(188,174,147,.46); }
        .sacred-answer p { margin:0 0 13px; font-size:14px; line-height:1.78; color:#48443b; }
        .sacred-answer p:last-child { margin-bottom:0; }
        .sacred-answer .opening { font-size:15px; color:#342f26; }
        .sacred-verse-link {
          border:0; padding:0; background:transparent; color:#98702d; cursor:pointer;
          font:inherit; border-bottom:1px solid rgba(167,127,55,.55);
          transition:color .2s ease,border-color .2s ease;
        }
        .sacred-verse-link:hover,.sacred-verse-link:focus-visible { color:#73521f; border-color:#73521f; outline:none; }
        .sacred-verse-preview {
          margin:12px 0 0; padding:12px 13px 11px;
          border-left:2px solid #b7924c; background:rgba(232,220,192,.36);
          animation: sacredArrive .35s ease both;
        }
        .sacred-verse-preview b {
          display:block; color:#87652e; font:10px ui-sans-serif,system-ui,sans-serif;
          letter-spacing:.11em; text-transform:uppercase; margin-bottom:5px;
        }
        .sacred-verse-preview span { display:block; color:#5b5448; font-size:12px; line-height:1.6; }
        .sacred-afterword { padding-top:11px; display:flex; align-items:center; gap:8px; color:#a39780; font:10px ui-sans-serif,system-ui,sans-serif; letter-spacing:.05em; }
        .sacred-afterword i { display:block; width:3px; height:3px; border-radius:50%; background:#bd9a5b; }
        .sacred-second { margin-top:23px; }
        .sacred-thinking-wrap {
          display:flex; align-items:flex-start; gap:12px; margin:3px 0 0 2px;
          animation:sacredArrive .45s ease both;
        }
        .sacred-thinking-avatar { width:35px; height:35px; flex:none; position:relative; margin-top:2px; }
        .sacred-thinking-avatar img { width:35px;height:35px;object-fit:cover;border-radius:50%;border:1px solid #cdb67e;position:relative;z-index:1; }
        .sacred-thinking-avatar .sacred-avatar-halo { inset:-7px; border-color:rgba(167,127,55,.5); }
        .sacred-thought {
          flex:1; min-height:52px; display:flex; align-items:center; gap:12px;
          padding:10px 14px; border:1px solid rgba(190,169,124,.52);
          border-radius:19px 19px 19px 5px;
          background:rgba(255,253,247,.48); color:#877a62;
          font-family:ui-sans-serif,system-ui,sans-serif; font-size:12px;
          box-shadow:0 5px 20px rgba(109,88,50,.035);
        }
        .sacred-thought-label { white-space:nowrap; }
        .sacred-wave { display:flex; align-items:center; gap:3px; height:17px; }
        .sacred-wave span { width:2px; height:5px; border-radius:4px; background:#b99757; animation:sacredWave 1.1s ease-in-out infinite; }
        .sacred-wave span:nth-child(2) { animation-delay:.12s; }
        .sacred-wave span:nth-child(3) { animation-delay:.24s; }
        .sacred-wave span:nth-child(4) { animation-delay:.36s; }
        .sacred-wave span:nth-child(5) { animation-delay:.48s; }
        @keyframes sacredWave { 0%,100% { transform:scaleY(.6); opacity:.45; } 50% { transform:scaleY(1.9); opacity:1; } }
        .sacred-reveal {
          flex:none; border:0; background:transparent; color:#98702d; padding:5px 0 5px 5px;
          font:10px ui-sans-serif,system-ui,sans-serif; cursor:pointer; white-space:nowrap;
        }
        .sacred-reveal:hover { color:#654a20; }
        .sacred-reply {
          margin:9px 0 0 47px; color:#514c41; font-size:13px; line-height:1.72;
          animation:sacredArrive .42s ease both;
        }
        @keyframes sacredArrive { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
        .sacred-reply em { color:#82642f; font-style:normal; }
        .sacred-followups { padding:17px 0 2px; display:flex; flex-wrap:wrap; gap:7px; }
        .sacred-followups button {
          border:1px solid rgba(192,174,136,.65); border-radius:20px; padding:8px 11px;
          background:rgba(250,247,239,.3); color:#746b5b; cursor:pointer;
          font:10px ui-sans-serif,system-ui,sans-serif; transition:background .2s ease,border-color .2s ease;
        }
        .sacred-followups button:hover,.sacred-followups button.chosen { background:rgba(229,216,187,.42); border-color:#b89b60; color:#5b4d30; }
        .sacred-extra { margin-top:18px; display:flex; flex-direction:column; gap:12px; }
        .sacred-extra .sacred-user { font-size:13px; }
        .sacred-footer {
          flex:none; padding:10px 17px max(16px, env(safe-area-inset-bottom));
          background:linear-gradient(180deg,rgba(245,240,229,.68),#f5f0e5 34%);
        }
        .sacred-composer {
          display:flex; align-items:center; gap:9px; padding:6px 7px 6px 15px;
          min-height:52px; border:1px solid #d7cdb9; border-radius:26px;
          background:rgba(252,249,242,.84); box-shadow:0 5px 20px rgba(83,66,35,.04);
        }
        .sacred-composer input {
          flex:1; min-width:0; border:0; outline:none; background:transparent;
          color:#39352d; font:13px ui-sans-serif,system-ui,sans-serif;
        }
        .sacred-composer input::placeholder { color:#a49a87; opacity:1; }
        .sacred-send {
          width:37px;height:37px;flex:none;display:grid;place-items:center;
          border:0;border-radius:50%;background:#9e7c3e;color:#fffaf0;cursor:pointer;
          transition:transform .2s ease,background .2s ease;
        }
        .sacred-send:hover { background:#80632f; transform:translateY(-1px); }
        .sacred-send:disabled { background:#d4c8ad; cursor:default; transform:none; }
        .sacred-footer-note { text-align:center; padding-top:9px; color:#a49a88; font:9px ui-sans-serif,system-ui,sans-serif; letter-spacing:.04em; }
        .sacred-bible-empty { height:100%; display:grid; place-items:center; text-align:center; }
        .sacred-bible-empty div { max-width:250px; }
        .sacred-bible-empty svg { color:#ad8c4b; margin:0 auto 14px; }
        .sacred-bible-empty h2 { font-size:20px; font-weight:500; margin:0 0 8px; }
        .sacred-bible-empty p { color:#897f6d; font:12px/1.7 ui-sans-serif,system-ui,sans-serif; margin:0; }
        @media (max-width:420px) {
          .sacred-topbar { padding-left:17px; padding-right:17px; }
          .sacred-thread { padding-left:17px; padding-right:17px; }
          .sacred-tabs { right:17px; }
          .sacred-answer p { font-size:13.5px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .sacred-shell *, .sacred-shell *::before, .sacred-shell *::after {
            animation-duration:.01ms !important; animation-iteration-count:1 !important; transition-duration:.01ms !important;
          }
        }
      `}</style>

      <header className="sacred-topbar">
        <div className="sacred-brandline">
          <div className="sacred-brand">
            <div className="sacred-mark"><Cross size={15} strokeWidth={1.35} /></div>
            <div className="sacred-wordmark">Sea <span>Scroll</span></div>
          </div>
          <button className="sacred-menu" aria-label="More options"><MoreHorizontal size={20} /></button>
        </div>
        <div className="sacred-persona">
          <div className="sacred-avatar-wrap">
            <span className={`sacred-avatar-halo halo-one ${!showReply ? "halo-one" : ""}`} />
            <img className="sacred-avatar" src="/__mockup/images/pastor-john-avatar.png" alt="Pastor John" />
          </div>
          <div>
            <div className="sacred-person-name">Pastor John</div>
            <div className="sacred-person-caption">A quiet place to ask</div>
          </div>
        </div>
        <nav className="sacred-tabs" aria-label="Choose a view">
          <button className={activeTab === "chat" ? "selected" : ""} onClick={() => setActiveTab("chat")}>Chat</button>
          <button className={activeTab === "bible" ? "selected" : ""} onClick={() => setActiveTab("bible")}>Bible</button>
        </nav>
      </header>

      {activeTab === "chat" ? (
        <>
          <section className="sacred-thread" aria-label="Conversation">
            <div className="sacred-date">Today · 8:42 pm</div>
            <div className="sacred-user-row">
              <div className="sacred-user">I've been feeling really anxious about my future lately. What does the Bible actually say about peace?</div>
            </div>
            <article className="sacred-answer">
              <p className="opening">I’m sorry the future feels so heavy right now. You don’t have to pretend the worry isn’t there to come to God with it.</p>
              <p>Paul writes, <button className="sacred-verse-link" onClick={() => setActiveVerse(activeVerse === "philippians" ? null : "philippians")}>Philippians 4:6–7</button>, inviting us to bring our honest requests to God. The promise isn’t that every uncertainty disappears; it’s that God’s peace can stand guard over your heart in the middle of it.</p>
              <p>And Jesus gently brings us back to today in <button className="sacred-verse-link" onClick={() => setActiveVerse(activeVerse === "matthew" ? null : "matthew")}>Matthew 6:34</button>. You only need grace for this day—not the strength to live tomorrow before it arrives.</p>
              {activeVerse && (
                <div className="sacred-verse-preview" role="status">
                  <b>{verseText[activeVerse].reference}</b>
                  <span>“{verseText[activeVerse].text}”</span>
                </div>
              )}
              <div className="sacred-afterword"><i /> Take a breath. You are not carrying this alone.</div>
            </article>

            <div className="sacred-second">
              <div className="sacred-user-row">
                <div className="sacred-user">How do I practice that when my mind won't stop racing at night?</div>
              </div>
              <div className="sacred-thinking-wrap">
                <div className="sacred-thinking-avatar">
                  <span className="sacred-avatar-halo halo-one" />
                  <span className="sacred-avatar-halo halo-two" />
                  <img src="/__mockup/images/pastor-john-avatar.png" alt="" />
                </div>
                {!showReply ? (
                  <div className="sacred-thought">
                    <span className="sacred-thought-label">Pausing to reflect…</span>
                    <span className="sacred-wave" aria-label="Thinking"><span /><span /><span /><span /><span /></span>
                    <button className="sacred-reveal" onClick={() => setShowReply(true)}>Reveal reply</button>
                  </div>
                ) : (
                  <div className="sacred-thought">
                    <span className="sacred-thought-label">A thought to carry with you</span>
                    <button className="sacred-reveal" onClick={() => setShowReply(false)}>Replay thinking</button>
                  </div>
                )}
              </div>
              {showReply && (
                <div className="sacred-reply">
                  Start small, and let the night be a place to release rather than solve. Name one worry in a sentence, then offer it to God with a simple prayer: “Hold what I cannot hold tonight.” You might also read one line of a Psalm slowly, letting it be enough. <em>Rest is not a failure of faith.</em>
                </div>
              )}
              {sentMessages.length === 0 && (
                <div className="sacred-followups" aria-label="Suggested questions">
                  {["A short prayer for tonight", "What does Psalm 4 say?", "Help me slow my thoughts"].map((prompt) => (
                    <button
                      key={prompt}
                      className={selectedPrompt === prompt ? "chosen" : ""}
                      onClick={() => { setSelectedPrompt(prompt); setDraft(prompt); }}
                    >{prompt}</button>
                  ))}
                </div>
              )}
            </div>
            {sentMessages.length > 0 && (
              <div className="sacred-extra">
                {sentMessages.map((message, index) => <div className="sacred-user-row" key={`${message}-${index}`}><div className="sacred-user">{message}</div></div>)}
              </div>
            )}
          </section>
          <footer className="sacred-footer">
            <form className="sacred-composer" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}>
              <input
                aria-label="Ask Pastor John"
                value={draft}
                onChange={(event) => { setDraft(event.target.value); setSelectedPrompt(null); }}
                placeholder="Ask Pastor John anything..."
              />
              <button className="sacred-send" type="submit" aria-label="Send message" disabled={!draft.trim()}><ArrowUp size={18} /></button>
            </form>
            <div className="sacred-footer-note">A thoughtful companion for faith and Scripture</div>
          </footer>
        </>
      ) : (
        <section className="sacred-thread">
          <div className="sacred-bible-empty">
            <div>
              <BookOpen size={25} strokeWidth={1.2} />
              <h2>Scripture, close at hand.</h2>
              <p>Open a passage from your conversation, or ask Pastor John to explore a verse with you.</p>
              <button className="sacred-verse-link" style={{ marginTop: 15 }} onClick={() => { setActiveTab("chat"); setActiveVerse("philippians"); }}>Return to Philippians 4</button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
