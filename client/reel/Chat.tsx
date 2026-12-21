import { useEffect, useRef, useState } from "react";
import { MoreVertical } from "lucide-react";
import ReactMarkdown from "react-markdown";
import {
  SacredAssistantMessage,
  SacredChatComposer,
  SacredThinkingBubble,
  SacredUserMessage,
} from "@/components/sacred-chat-ui";
import { WelcomeMessage } from "@/pages/pastor-chat.tsx?reel";
import answers from "./answers.json";

import { renderTextWithVerseLinks, type VerseRef } from "@/lib/verse-linker";
const conversation = [answers.starter, answers.answer];
export function Chat({ onVerse }: { onVerse: (ref: VerseRef) => void }) {
  const [draft, setDraft] = useState("");
  const [turn, setTurn] = useState(0);
  const [reply, setReply] = useState("");
  const feed = useRef<HTMLDivElement>(null);
  function send(value: string) {
    if (value !== conversation[turn]?.prompt) return;
    setTurn(turn + 1);
    setDraft("");
    setReply("");
  }
  useEffect(() => {
    if (!turn) return;
    const words = conversation[turn - 1].text.match(/\S+\s*/g)!;
    let count = 0;
    const timer = window.setInterval(() => {
      count += turn === 1 ? 2 : 3;
      setReply(words.slice(0, count).join(""));
      if (count >= words.length) clearInterval(timer);
    }, 85);
    return () => clearInterval(timer);
  }, [turn]);
  useEffect(() => {
    const el = feed.current!;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [turn, reply]);
  return (
    <div className="chat-demo">
      <div ref={feed} className="conversation">
        <WelcomeMessage
          translation="KJV"
          onQuickSelect={send}
          showQuickSelects={!turn}
          tradition={{ personaTitle: "Pastor" }}
        />
        {conversation.slice(0, turn).map(({ prompt, text }, i) => {
          const response = i === turn - 1 ? reply : text;
          return (
            <div className="exchange" key={prompt}>
              <SacredUserMessage>{prompt}</SacredUserMessage>
              {response ? (
                <SacredAssistantMessage showDivider={response === text}>
                  <ReactMarkdown
                    components={{
                      p: ({ children }) => (
                        <p>
                          {typeof children === "string"
                            ? renderTextWithVerseLinks(children, onVerse)
                            : children}
                        </p>
                      ),
                    }}
                  >
                    {response}
                  </ReactMarkdown>
                </SacredAssistantMessage>
              ) : (
                <SacredThinkingBubble />
              )}
            </div>
          );
        })}
      </div>
      <div className="demo-input">
        <SacredChatComposer
          value={draft}
          onChange={setDraft}
          inputTestId="draft"
          sendTestId="send"
          onSend={() => send(draft)}
          placeholder="Ask Pastor John anything..."
          trailingSlot={<MoreVertical size={20} color="#897c67" />}
        />
      </div>
    </div>
  );
}
