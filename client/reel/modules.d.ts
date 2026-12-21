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
