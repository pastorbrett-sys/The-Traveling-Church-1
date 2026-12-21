import { useEffect, useRef, useState } from "react";
import { MoreVertical } from "lucide-react";
import {
  SacredAssistantMessage,
  SacredChatComposer,
  SacredThinkingBubble,
  SacredUserMessage,
} from "@/components/sacred-chat-ui";
import portrait from "@assets/Pastor_Brett_Chat_Icon_1767476985840.png";

const response =
  "Try praying with the rhythm of your breath. As you breathe in, say “The Lord is my shepherd.” As you breathe out, say “I shall not want.”\n\nThere’s no need to hurry. Let those words from Psalm 23 be your whole prayer tonight.";
export function Chat() {
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState("");
  const [reply, setReply] = useState("");
  const feed = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!sent) return;
    const words = response.split(" ");
    let count = 0;
    let interval: number;
    const start = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setReply(words.slice(0, ++count).join(" "));
        if (count === words.length) clearInterval(interval);
      }, 76);
    }, 620);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [sent]);
  useEffect(() => {
    const el = feed.current!;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [sent, reply]);
  return (
    <div className="chat-demo">
      <div ref={feed} className="conversation">
        <div className="pastor">
          <img src={portrait} alt="" />
          Pastor John
        </div>
        <SacredUserMessage>My mind keeps racing at bedtime.</SacredUserMessage>
        <SacredAssistantMessage>
          <p>It’s hard to rest when the day keeps playing over in your head.</p>
          <p>
            One image I come back to is the shepherd leading his sheep beside
            still waters in Psalm 23. Would you like to try a short prayer
            together?
          </p>
        </SacredAssistantMessage>
        {sent && (
          <>
            <SacredUserMessage>{sent}</SacredUserMessage>
            {reply ? (
              <SacredAssistantMessage showDivider={false}>
                <p style={{ whiteSpace: "pre-line" }}>{reply}</p>
              </SacredAssistantMessage>
            ) : (
              <SacredThinkingBubble />
            )}
          </>
        )}
      </div>
      <div className="demo-input">
        <SacredChatComposer
          value={draft}
          onChange={setDraft}
          inputTestId="draft"
          sendTestId="send"
          onSend={() => {
            setSent(draft);
            setDraft("");
          }}
          placeholder="Ask Pastor John anything..."
          trailingSlot={<MoreVertical size={20} color="#897c67" />}
        />
      </div>
    </div>
  );
}
