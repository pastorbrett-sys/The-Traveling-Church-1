import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { Copy, Download, Mail, MessageCircle } from "lucide-react";
import BibleReader from "@/components/bible-reader.tsx?reel";
import PrayerTimer from "@/pages/prayer-timer.tsx?reel";
import { NativeTabBar } from "@/components/native-tab-bar.tsx?reel";
import logo from "@assets/sea-scroll-logo-black.svg";
import { Chat } from "./Chat";
import { client } from "./fixtures";
import { duration, initial, scenes, type Scene } from "./scenes";
import { play } from "./choreography";
import "@/index.css";
import "./stage.css";

const destinations = [
  [MessageCircle, "Messages"],
  [Mail, "Mail"],
  [Copy, "Copy"],
  [Download, "Save"],
] as const;
function Screen({ scene }: { scene: Scene }) {
  const prayer = scene === "prayer";
  document.body.dataset.tab = scene === "chat" ? "chat" : "bible";
  document.body.dataset.demoPath = prayer ? "/prayer-timer" : "/pastor-chat";
  useEffect(() => {
    const controller = new AbortController();
    document.body.classList.remove("preview-share");
    delete document.body.dataset.played;
    play(scene, controller.signal);
    return () => controller.abort();
  }, [scene]);
  return (
    <>
      {prayer ? (
        <PrayerTimer />
      ) : (
        <div className="app-frame">
          <header>
            <img src={logo} alt="Sea Scroll" />
          </header>
          <main>
            {scene === "chat" ? (
              <Chat />
            ) : (
              <BibleReader
                translation="KJV"
                onTranslationChange={() => {}}
                initialBookId={scene === "search" ? undefined : 19}
                initialChapter={23}
              />
            )}
          </main>
        </div>
      )}
      <NativeTabBar />
      {scene === "share" && (
        <div className="share-destinations">
          <strong>Share Psalm 23:2</strong>
          <div>
            {destinations.map(([Icon, label]) => (
              <span key={label}>
                <Icon />
                {label}
              </span>
            ))}
          </div>
        </div>
      )}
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
        ? setInterval(() => start(initial), duration)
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
      <Screen scene={scenes[clip.index].id} key={clip.take} />
    </QueryClientProvider>
  );
}
// Only scripted actions may invoke the embedded controls, never a real share or navigation.
document.addEventListener(
  "click",
  (event) => {
    if (event.isTrusted) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  },
  true
);
createRoot(document.getElementById("root")!).render(<Stage />);
