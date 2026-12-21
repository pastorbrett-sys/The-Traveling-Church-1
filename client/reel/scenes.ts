export const scenes = [
  { id: "chat", title: "Pastor Chat" },
  { id: "insight", title: "Verse Insight" },
  { id: "search", title: "Smart Search" },
  { id: "prayer", title: "Prayer Timer" },
  { id: "share", title: "Verse Sharing" },
] as const;
export type Scene = (typeof scenes)[number]["id"];
export const duration = (index: number) =>
  [14900, 15900, 10900, 17100, 14100][index];
export const params = new URLSearchParams(location.search);
export const initial = Math.max(
  0,
  scenes.findIndex(
    (s) => s.id === (params.get("screen") ?? params.get("scene"))
  )
);
