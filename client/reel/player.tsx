import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Repeat1,
  ListVideo,
  RotateCcw,
  Play,
} from "lucide-react";
import logo from "@assets/sea-scroll-logo-black.svg";
import { duration, initial, params, scenes } from "./scenes";
import "./player.css";

const clean = params.has("clean");
function Player() {
  const frame = useRef<HTMLIFrameElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(initial);
  const [take, setTake] = useState(0);
  const [single, setSingle] = useState(params.has("scene"));
  const singleRef = useRef(single);
  singleRef.current = single;
  const [fade, setFade] = useState(true);
  const timer = useRef<number>();
  const swap = useRef<number>();
  function cue(index: number) {
    clearTimeout(timer.current);
    clearTimeout(swap.current);
    setFade(true);
    swap.current = window.setTimeout(() => {
      frame.current?.contentWindow?.postMessage(
        { type: "reel:show", index },
        location.origin
      );
    }, 190);
  }
  useEffect(() => {
    const holderEl = holder.current!;
    const measure = () => {
      const scale = clean
        ? Math.min(holderEl.clientWidth / 390, holderEl.clientHeight / 844)
        : Math.min(
            holderEl.clientWidth / 410,
            holderEl.clientHeight / 864,
            1.16
          );
      holderEl.style.setProperty("--scale", String(scale));
    };
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(holderEl);
    const ready = (event: MessageEvent) => {
      if (
        event.origin !== location.origin ||
        event.source !== frame.current?.contentWindow ||
        event.data?.type !== "reel:ready"
      )
        return;
      const index = event.data.index;
      setCurrent(index);
      setTake((n) => n + 1);
      setFade(false);
      clearTimeout(timer.current);
      timer.current = window.setTimeout(
        () => cue(singleRef.current ? index : (index + 1) % scenes.length),
        duration - 190
      );
    };
    window.addEventListener("message", ready);
    frame.current!.src = `./?stage&lang=en&scene=${scenes[initial].id}`;
    return () => {
      observer.disconnect();
      window.removeEventListener("message", ready);
      clearTimeout(timer.current);
      clearTimeout(swap.current);
    };
  }, []);
  function select(index: number, loop: boolean) {
    setSingle(loop);
    history.replaceState(
      null,
      "",
      loop ? `?scene=${scenes[index].id}` : location.pathname
    );
    cue(index);
  }
  return (
    <div className={clean ? "studio clean" : "studio"}>
      {!clean && (
        <section className="playlist">
          <img className="brand" src={logo} alt="Sea Scroll" />
          <p className="eyebrow">Feature reel</p>
          <div className="chapters">
            {scenes.map((item, index) => (
              <button
                key={item.id}
                aria-current={index === current}
                onClick={() => select(index, true)}
              >
                <span className="num">0{index + 1}</span>
                <span className="name">{item.title}</span>
                {index === current && (
                  <>
                    <Play size={16} fill="currentColor" />
                    <i
                      key={take}
                      style={{ animationDuration: `${duration}ms` }}
                    />
                  </>
                )}
              </button>
            ))}
          </div>
          <div className="tools">
            <button onClick={() => select(current, !single)}>
              {single ? <ListVideo /> : <Repeat1 />}
              {single ? "Play all" : "Loop this"}
            </button>
            <button onClick={() => cue(current)}>
              <RotateCcw />
              Replay
            </button>
            <a
              href={`./?clean&scene=${scenes[current].id}`}
              target="_blank"
              rel="noopener"
            >
              Clean view
              <ArrowUpRight />
            </a>
          </div>
        </section>
      )}
      <div ref={holder} className="holder">
        <div className="phone">
          <iframe
            title={scenes[current].title}
            ref={frame}
            style={{ opacity: fade ? 0 : 1 }}
            tabIndex={-1}
          />
        </div>
      </div>
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<Player />);
