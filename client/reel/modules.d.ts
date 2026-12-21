// The Vite reel entry only replaces dependencies; component APIs stay intact.
declare module "@/components/bible-reader.tsx?reel" {
  export { default } from "@/components/bible-reader";
}
declare module "@/components/native-tab-bar.tsx?reel" {
  export { NativeTabBar } from "@/components/native-tab-bar";
}
declare module "@/pages/prayer-timer.tsx?reel" {
  export { default } from "@/pages/prayer-timer";
}
declare module "@/pages/pastor-chat.tsx?reel" {
  export const WelcomeMessage: import("react").ComponentType<{
    translation: string;
    onQuickSelect: (value: string) => void;
    showQuickSelects: boolean;
    tradition: { personaTitle: "Pastor" };
  }>;
}
declare module "@/pages/notes.tsx?reel" {
  export { default } from "@/pages/notes";
}
declare module "@/components/floating-prayer-button.tsx?reel" {
  export { FloatingPrayerButton } from "@/components/floating-prayer-button";
}
