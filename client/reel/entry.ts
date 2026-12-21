import type { Plugin } from "vite";
import { readFile } from "node:fs/promises";
import path from "node:path";

// Only modules explicitly imported with ?reel get the scripted dependencies.
// Normal app imports and the app's router never load the demo.
export function reelEntry(): Plugin {
  const overrides = new Set([
    "@/components/navigation",
    "@/lib/native-spacing",
    "@/hooks/use-auth",
    "@/lib/queryClient",
    "@/lib/smart-search",
    "@/components/onboarding",
    "@/contexts/platform-context",
    "@/contexts/use-prayer-audio",
    "@/components/login-sheet",
    "@/components/upgrade-dialog",
    "@capacitor/haptics",
    "@/lib/active-tab-store",
  ]);
  return {
    name: "sea-scroll-reel",
    enforce: "pre",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!/^\/reel\/(index\.html)?$/.test(req.url?.split("?")[0] ?? ""))
          return next();
        try {
          const source = await readFile(
            path.join(server.config.root, "reel/index.html"),
            "utf8"
          );
          const html = await server.transformIndexHtml(
            "/reel/index.html",
            source
          );
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(html);
        } catch (error) {
          next(error);
        }
      });
    },
    transform(source, id) {
      if (!id.endsWith(".tsx?reel")) return;
      // Expose the real private welcome component without loading the account page.
      if (id.endsWith("/pastor-chat.tsx?reel")) {
        const end = source.indexOf("WelcomeMessage.displayName");
        if (end < 0) throw Error("Pastor Chat welcome component moved");
        source = source.slice(0, end) + "export {WelcomeMessage};";
      }
      if (id.endsWith("/floating-prayer-button.tsx?reel")) {
        source = source.replace(
          /\(e.target as HTMLElement\)\.(set|release)PointerCapture\(e.pointerId\);/g,
          ""
        );
      }
      // Only change the isolated recording copies of these screens.
      if (id.endsWith("/prayer-timer.tsx?reel")) {
        // Wait for the recorded Start tap rather than auto-starting on mount.
        source = source.replace(
          /\/\/ No active global timer, start fresh intro animation\s*startIntroAnimation\(\);/,
          ""
        );
      }
      const code = source.replace(/from "([^"]+)"/g, (statement, name) =>
        overrides.has(name) ? 'from "/reel/fixtures.ts"' : statement
      );
      // Shadow persistent preferences inside the demo, not in the user's app.
      return (
        `import { preferences as localStorage } from "/reel/fixtures.ts";\n` +
        code.replace(
          "window.location.pathname",
          "document.body.dataset.demoPath"
        )
      );
    },
  };
}
