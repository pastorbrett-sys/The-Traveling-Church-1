// CapacitorHttp wraps POST fetch in a native promise that resolves only after
// the complete body arrives. Use the WebView's original fetch for SSE only.
export function fetchChatStream(url: string, options: RequestInit): Promise<Response> {
  const webView = window as Window & { CapacitorWebFetch?: typeof fetch };
  const streamFetch = webView.CapacitorWebFetch ?? window.fetch;
  return streamFetch.call(window, url, options);
}

type ChatEvent = { conversationId?: number; content?: string; done?: boolean; error?: string };

// Chat sends one JSON data line per event. A network read may end mid-line
// or mid-character, especially for Amharic.
export async function* readChatEvents<T extends { error?: string } = ChatEvent>(response: Response): AsyncGenerator<T> {
  const reader = response.body?.getReader();
  if (!reader) throw new Error("No response stream available");
  const decoder = new TextDecoder();
  let pending = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      pending += decoder.decode(value, { stream: !done });
      const lines = pending.split("\n");
      pending = done ? "" : lines.pop() ?? "";
      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (!data || data === "[DONE]") continue;
        const event: T = JSON.parse(data);
        if (event.error) throw new Error(event.error);
        yield event;
      }
      if (done) return;
    }
  } finally {
    reader.releaseLock();
  }
}
