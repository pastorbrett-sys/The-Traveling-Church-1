import answers from "./answers.json";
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
  async function waitFor(id: string) {
    for (let i = 0; i < 80; i++) {
      const el = document.querySelector<HTMLElement>(`[data-testid="${id}"]`);
      if (el) return el;
      await wait(50);
    }
    return find(id);
  }
  async function selectVerse(id: string) {
    const verse = find(id);
    verse.scrollIntoView({ block: "center", behavior: "smooth" });
    await wait(570);
    await tap(verse);
  }
  async function moveTimer() {
    const button = find("floating-prayer-button");
    const rect = button.getBoundingClientRect();
    let x = rect.left + 28,
      y = rect.top + 28;
    // Synthetic pointers are dispatched directly to the same target, so they
    // don't need (and browsers do not grant them) hardware pointer capture.
    const pointer = (type: string) =>
      button.dispatchEvent(
        new PointerEvent(type, {
          clientX: x,
          clientY: y,
          pointerId: 1,
          pointerType: "touch",
          bubbles: true,
        })
      );
    move(x, y);
    hand.className = "over";
    await wait(440);
    hand.className = "over down dragging";
    pointer("pointerdown");
    await wait(90);
    const fromX = x,
      fromY = y,
      start = performance.now();
    while (true) {
      await new Promise(requestAnimationFrame);
      signal.throwIfAborted();
      const fraction = Math.min(1, (performance.now() - start) / 1120);
      const eased = (1 - Math.cos(Math.PI * fraction)) / 2;
      x = fromX + (109 - fromX) * eased;
      y = fromY + (206 - fromY) * eased;
      move(x, y);
      pointer("pointermove");
      if (fraction === 1) break;
    }
    await wait(40);
    pointer("pointerup");
    hand.className = "";
    await wait(1150);
    const corner = button.getBoundingClientRect();
    x = corner.left + 28;
    y = corner.top + 28;
    await tap(button, () => {
      pointer("pointerdown");
      button.click();
    });
  }
  async function run() {
    await at(450);
    switch (scene) {
      case "chat":
        await tap(find("quick-select-0"));
        await at(3000);
        await tap(find("draft"), () => find("draft").focus());
        await type("draft", answers.answer.prompt);
        await tap(find("send"));
        break;
      case "insight":
        await selectVerse("verse-6");
        await at(2100);
        await tap(find("button-get-insight"));
        await at(7600);
        await tap(find("input-insight-followup"), () =>
          find("input-insight-followup").focus()
        );
        await type("input-insight-followup", answers.follow.prompt);
        await tap(find("button-send-insight"));
        break;
      case "search":
        await tap(
          find("input-bible-search").parentElement!.parentElement!
            .previousElementSibling as HTMLElement
        );
        await type("input-bible-search", question);
        find("input-bible-search").dispatchEvent(
          new KeyboardEvent("keydown", { key: "Enter", bubbles: true })
        );
        await at(5680);
        await drag(
          document.querySelector<HTMLElement>(
            "[data-radix-scroll-area-viewport]"
          )!,
          220
        );
        break;
      case "prayer": {
        await tap(find("button-duration-10"));
        // The app starts immediately when a duration is selected. Pause to pick music.
        await tap(find("button-start-stop"));
        await tap(find("container-now-playing"));
        await wait(230);
        await tap(find("track-breath-like-quiet-water"));
        // Wait for the actual media playing event, not a simulated audio state.

        while (!document.body.hasAttribute("data-audible")) await wait(80);

        await wait(980);
        await tap(find("button-start-stop"));
        await wait(960);
        await tap(find("tab-bible"));
        await waitFor("floating-prayer-button");
        await wait(720);
        await tap(find("tab-chat"));
        await wait(740);
        await tap(find("tab-notes"));
        await wait(800);
        await moveTimer();
        break;
      }
      case "share": {
        await selectVerse("verse-4");
        await at(1950);
        await tap(find("button-share-verse"));
        await wait(280);
        for (const id of ["sunset-ocean", "mountain-mist", "dark-forest"]) {
          await tap(find("bg-" + id));
          await waitFor("button-share-image");
          await wait(990);
          if (id !== "dark-forest") await tap(find("button-change-background"));
        }
        await tap(find("button-share-image"), () =>
          window.dispatchEvent(new Event("reel:share"))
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
