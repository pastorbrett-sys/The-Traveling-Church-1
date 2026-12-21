import { question } from "./fixtures";
import type { Scene } from "./scenes";

// All positions are measured inside the same phone viewport as the controls.
export function play(scene: Scene, signal: AbortSignal) {
  const hand = document.getElementById("touch")!;
  const started = performance.now();
  const find = (id: string) => {
    const el = document.querySelector<HTMLElement>(`[data-testid="${id}"]`);
    if (!el) throw Error(`Missing ${scene} target: ${id}`);
    return el;
  };
  function wait(ms: number) {
    return new Promise<void>((resolve) => setTimeout(resolve, ms)).then(() =>
      signal.throwIfAborted()
    );
  }
  const at = (ms: number) =>
    wait(Math.max(0, started + ms - performance.now()));
  function move(x: number, y: number) {
    hand.style.transform = `translate3d(${x}px,${y}px,0)`;
  }
  async function tap(el: HTMLElement, action = () => el.click()) {
    const rect =
      el.getClientRects()[Math.floor(el.getClientRects().length / 2)] ||
      el.getBoundingClientRect();
    move(rect.left + rect.width / 2, rect.top + rect.height / 2);
    hand.className = "over";
    await wait(425);
    hand.className = "over down";
    await wait(110);
    action();
    await wait(145);
    hand.className = "";
  }
  async function type(id: string, text: string) {
    const input = find(id) as HTMLInputElement | HTMLTextAreaElement;
    const prototype =
      input instanceof HTMLInputElement
        ? HTMLInputElement.prototype
        : HTMLTextAreaElement.prototype;
    const setter = Object.getOwnPropertyDescriptor(prototype, "value")!.set!;
    for (let i = 1; i <= text.length; i++) {
      setter.call(input, text.slice(0, i));
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.scrollLeft = input.scrollWidth;
      await wait(46);
    }
    input.blur();
  }
  async function drag(view: HTMLElement, distance: number) {
    const box = view.getBoundingClientRect();
    const x = box.left + box.width * 0.69,
      y = box.bottom - 101;
    const delta = Math.min(
      distance,
      view.scrollHeight - view.clientHeight - view.scrollTop
    );
    move(x, y);
    hand.className = "over";
    await wait(400);
    hand.className = "over down dragging";
    const start = performance.now(),
      top = view.scrollTop;
    await new Promise<void>((resolve) => {
      function tick(now: number) {
        if (signal.aborted) return resolve();
        const fraction = Math.min(1, Math.max(0, (now - start) / 990));
        const progress = (1 - Math.cos(Math.PI * fraction)) / 2;
        move(x - 12 * progress, y - delta * progress);
        view.scrollTop = top + delta * progress;
        if (fraction < 1) requestAnimationFrame(tick);
        else resolve();
      }
      requestAnimationFrame(tick);
    });
    signal.throwIfAborted();
    hand.className = "";
  }
  async function run() {
    await at(550);
    switch (scene) {
      case "chat":
        await tap(find("draft"), () => find("draft").focus());
        await type("draft", "How can I pray before bed?");
        await at(2850);
        await tap(find("send"));
        break;
      case "insight":
        await tap(find("verse-2"));
        await at(2050);
        await tap(find("button-get-insight"));
        break;
      case "search":
        await tap(
          find("input-bible-search").parentElement!.parentElement!
            .previousElementSibling as HTMLElement
        );
        await type("input-bible-search", question);
        await at(5960);
        await drag(
          document.querySelector<HTMLElement>(
            "[data-radix-scroll-area-viewport]"
          )!,
          210
        );
        break;
      case "prayer":
        await tap(find("button-duration-10"));
        // Choosing a duration already starts the timer. Pause, then resume.
        await at(4150);
        await tap(find("button-start-stop"));
        await at(6020);
        await tap(find("button-start-stop"));
        break;
      case "share": {
        await tap(find("verse-2"));
        await at(1680);
        await tap(find("button-share-verse"));
        await at(3000);
        const grid = find("bg-sunset-ocean").parentElement!.parentElement!;
        await drag(grid, 225);
        await at(5100);
        await tap(find("bg-golden-sunset"));
        await at(7550);
        await tap(find("button-share-image"), () =>
          document.body.classList.add("preview-share")
        );
        break;
      }
    }
    document.body.dataset.played = scene;
  }
  run().catch((error) => {
    if (!signal.aborted) {
      console.error(error);
      document.body.dataset.error = error.message;
    }
  });
}
