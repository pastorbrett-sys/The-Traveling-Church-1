export const scenes = [
  { id: "chat", title: "Pastor Chat" },
  { id: "insight", title: "Verse Insight" },
  { id: "search", title: "Smart Search" },
  { id: "prayer", title: "Prayer Timer" },
  { id: "share", title: "Verse Sharing" },
] as const;
export type Scene = (typeof scenes)[number]["id"];
export const duration = (index: number) =>
  [11400, 15700, 10000, 16500, 12700][index];
export const params = new URLSearchParams(location.search);
export const initial = Math.max(
  0,
  scenes.findIndex(
    (s) => s.id === (params.get("screen") ?? params.get("scene"))
  )
);
