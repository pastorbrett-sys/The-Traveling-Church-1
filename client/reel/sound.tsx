import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { PRAYER_TRACKS } from "@/contexts/prayer-tracks";

// The reel keeps the app's timer mounted across tabs, so no global prayer
// session or account write is needed. Use the same media file as PrayerAudioProvider.
const tracks = PRAYER_TRACKS.map((track) => track.replace(/\.mp3$/, ""));
const noop = () => {};
const player = createContext<ReturnType<typeof usePlayback> | null>(null);
let audio: HTMLAudioElement | undefined;
function usePlayback() {
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState("");
  useEffect(() => {
    const sound = (audio ??= new Audio());
    // The track really plays, but the recording never emits sound.
    sound.defaultMuted = true;
    sound.muted = true;
    const onPlay = () => {
      if (!document.body.hasAttribute("data-track-playing")) {
        document.body.dataset.trackPlaying = "true";
        if (parent !== window)
          parent.postMessage({ type: "reel:music" }, location.origin);
      }
      setPlaying(true);
      setError("");
    };
    const onPause = () => {
      delete document.body.dataset.trackPlaying;
      setPlaying(false);
    };
    sound.addEventListener("playing", onPlay);
    sound.addEventListener("pause", onPause);
    sound.loop = true;
    return () => {
      sound.removeEventListener("playing", onPlay);
      sound.removeEventListener("pause", onPause);
      delete document.body.dataset.trackPlaying;
      sound.pause();
      sound.currentTime = 0;
    };
  }, []);
  function resume() {
    if (!audio?.src) return;
    audio.play().catch((e) => {
      if (e.name !== "AbortError")
        setError(
          e.name === "NotAllowedError"
            ? "Tap to start muted playback"
            : "Retry audio"
        );
    });
  }
  function selectTrack(name: string) {
    if (!audio || !PRAYER_TRACKS.includes(name)) return;
    const url = `https://pub-9a4a185151ef43a7a34948cd665a8e5c.r2.dev/${encodeURIComponent(
      name
    )}`;
    if (audio.src !== url) audio.src = url;
    setSelected(name.replace(/\.mp3$/, ""));
    resume();
  }
  return {
    error,
    isPlaying: playing,
    currentTrack: selected,
    tracks,
    isLoading: false,
    pause: () => audio?.pause(),
    startWithTimer: resume,
    resumeWithTimer: resume,
    selectTrack,
    startGlobalTimer: noop,
    pauseGlobalTimer: noop,
    resumeGlobalTimer: noop,
    stopGlobalTimer: noop,
  };
}
export function usePrayerAudioContext() {
  return useContext(player)!;
}
export function ReelSound({ children }: { children: ReactNode }) {
  const state = usePlayback();
  return (
    <player.Provider value={state}>
      {children}
      {state.error && (
        <button
          className="enable-sound"
          data-action="sound"
          onClick={state.resumeWithTimer}
        >
          {state.error}
        </button>
      )}
    </player.Provider>
  );
}
