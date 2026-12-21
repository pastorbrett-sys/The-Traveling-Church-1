import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { Router, useLocation } from "wouter";
import { memoryLocation } from "wouter/memory-location";
import Notes from "@/pages/notes.tsx?reel";
import { FloatingPrayerButton } from "@/components/floating-prayer-button.tsx?reel";
import { ReelSound } from "./sound";
import { Share } from "./Share";
import BibleReader from "@/components/bible-reader.tsx?reel";
import PrayerTimer from "@/pages/prayer-timer.tsx?reel";
import { NativeTabBar } from "@/components/native-tab-bar.tsx?reel";
import logo from "@assets/sea-scroll-logo-black.svg";
import type { VerseRef } from "@/lib/verse-linker";
import { Chat } from "./Chat";
import { client } from "./fixtures";
import { duration, initial, scenes, type Scene } from "./scenes";
import { play } from "./choreography";
import "@/index.css";
import "./stage.css";

function Screen({ scene }: { scene: Scene }) {
  const [routing] = useState(() =>
    memoryLocation({
      path:
        scene === "prayer"
          ? "/prayer-timer"
          : `/pastor-chat?tab=${scene === "chat" ? "chat" : "bible"}`,
    })
  );
  return (
    <Router hook={routing.hook}>
      <Content scene={scene} />
    </Router>
  );
}
function Content({ scene }: { scene: Scene }) {
  const [path, navigate] = useLocation();
  const [citation, setCitation] = useState<VerseRef>();
  const prayer = scene === "prayer";
  const timer = path === "/prayer-timer";
  const notes = path === "/notes";
  const chat = path.endsWith("tab=chat");
  document.body.dataset.tab = chat ? "chat" : "bible";
  document.body.dataset.demoPath = path.split("?")[0];
  useEffect(() => {
    const controller = new AbortController();
    delete document.body.dataset.error;
    delete document.body.dataset.played;
    play(scene, controller.signal);
    return () => controller.abort();
  }, [scene]);
  return (
    <>
      {prayer && (
        <div hidden={!timer}>
          <PrayerTimer />
        </div>
      )}
      {!timer && (
        <div className="app-frame" key={path}>
          <header>
            <img src={logo} alt="Sea Scroll" />
          </header>
          <main>
            {notes ? (
              <Notes />
            ) : chat ? (
              <Chat
                onVerse={(ref) => {
                  setCitation(ref);
                  navigate("/pastor-chat?tab=bible");
                }}
              />
            ) : (
              <BibleReader
                translation="KJV"
                onTranslationChange={() => {}}
                initialBookName={citation?.bookName}
                initialVerse={citation?.verse}
                triggerHighlight={!!citation}
                initialBookId={
                  scene === "insight" ? 50 : scene === "share" ? 46 : undefined
                }
                initialChapter={
                  scene === "insight"
                    ? 4
                    : scene === "share"
                    ? 13
                    : citation?.chapter
                }
              />
            )}
          </main>
        </div>
      )}
      <NativeTabBar key={"nav-" + path} />
      {prayer && <FloatingPrayerButton />}
      {scene === "share" && <Share />}
      <div id="touch" aria-hidden="true">
        <span />
        <svg viewBox="0 0 48 56" width="43" height="50">
          <path
            d="M12 32V6a4 4 0 0 1 8 0v15-5a4 4 0 0 1 8 0v6-3a4 4 0 0 1 8 0v5-2a4 4 0 0 1 8 0v12c0 6-4 10-5 16H16c-1-4-4-8-8-12l-6-8c-3-5 2-8 6-4Z"
            fill="white"
            stroke="#4a3923"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </>
  );
}
function Stage() {
  const [clip, setClip] = useState({ index: initial, take: 0 });
  useEffect(() => {
    const start = (index: number) =>
      setClip((old) => ({ index, take: old.take + 1 }));
    const receive = (e: MessageEvent) => {
      if (
        e.origin === location.origin &&
        e.source === parent &&
        e.data?.type === "reel:show" &&
        Number.isInteger(e.data.index) &&
        scenes[e.data.index]
      )
        start(e.data.index);
    };
    window.addEventListener("message", receive);
    const timer =
      window === parent
        ? setInterval(() => start(initial), duration(initial))
        : undefined;
    return () => {
      window.removeEventListener("message", receive);
      clearInterval(timer);
    };
  }, []);
  useEffect(() => {
    if (parent !== window)
      parent.postMessage(
        { type: "reel:ready", index: clip.index },
        location.origin
      );
  }, [clip]);
  return (
    <QueryClientProvider client={client}>
      {scenes[clip.index].id === "prayer" ? (
        <ReelSound key={clip.take}>
          <Screen scene="prayer" />
        </ReelSound>
      ) : (
        <Screen scene={scenes[clip.index].id} key={clip.take} />
      )}
    </QueryClientProvider>
  );
}
// Only scripted actions may invoke the embedded controls, never a real share or navigation.
document.addEventListener(
  "click",
  (event) => {
    if (
      event.isTrusted &&
      !(event.target as Element).closest("[data-action]")
    ) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);
createRoot(document.getElementById("root")!).render(<Stage />);
