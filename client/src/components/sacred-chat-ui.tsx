import { forwardRef, type ReactNode, type KeyboardEvent } from "react";
import { ArrowUp } from "lucide-react";
import pastorAvatarIcon from "@assets/Pastor_Brett_Chat_Icon_1767476985840.png";

export function SacredUserMessage({
  children,
  testId,
}: {
  children: ReactNode;
  testId?: string;
}) {
  return (
    <div className="flex justify-end">
      <div
        className="max-w-[85%] px-4 py-3 border border-[#d9cfbb] bg-[#faf7ef]/55 text-[#4a4439] font-serif text-[14.5px] leading-[1.6] rounded-[18px] rounded-br-[4px] selectable-text"
        data-testid={testId}
      >
        {children}
      </div>
    </div>
  );
}

export function SacredAssistantMessage({
  children,
  showDivider = true,
  accentBorder = false,
  testId,
}: {
  children: ReactNode;
  showDivider?: boolean;
  accentBorder?: boolean;
  testId?: string;
}) {
  return (
    <div className="flex justify-start">
      <div
        className={`w-full font-serif text-[15px] leading-[1.78] text-[#48443b] selectable-text ${
          accentBorder ? "border-l-2 border-[#b7924c]/70 pl-3.5" : ""
        } ${showDivider ? "pb-5 border-b border-[#bcae93]/40" : "pb-2"}`}
        data-testid={testId}
      >
        <div className="prose prose-sm max-w-none font-serif text-[15px] leading-[1.78] text-[#48443b] prose-p:my-2.5 prose-p:first:mt-0 prose-p:last:mb-0 prose-p:first:text-[#342f26] prose-headings:font-serif prose-headings:text-[#342f26] prose-headings:my-2.5 prose-ul:my-2 prose-li:my-1 [&_strong]:font-serif [&_strong]:font-semibold [&_strong]:text-[#302d26]">
          {children}
        </div>
      </div>
    </div>
  );
}

export function SacredThinkingBubble({
  label = "Pausing to reflect…",
}: {
  label?: string;
}) {
  return (
    <div className="flex items-center gap-3 py-1" role="status" aria-live="polite">
      <div className="relative w-9 h-9 flex-shrink-0">
        <span className="sacred-avatar-halo sacred-halo-one" />
        <span className="sacred-avatar-halo sacred-halo-two" />
        <img
          src={pastorAvatarIcon}
          alt=""
          className="relative z-10 w-9 h-9 rounded-full object-cover border border-[#cdb67e]"
        />
      </div>
      <div className="inline-flex items-center gap-3 min-h-[46px] px-4 py-2.5 border border-[#bea97c]/55 rounded-[19px] rounded-bl-[5px] bg-[#fffdf7]/65 text-[#877a62] text-xs font-sans shadow-[0_5px_20px_rgba(109,88,50,0.04)]">
        <span className="whitespace-nowrap tracking-[0.01em]">{label}</span>
        <span className="sacred-wave" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </span>
      </div>
    </div>
  );
}

interface SacredChatComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  placeholder: string;
  disabled?: boolean;
  sendDisabled?: boolean;
  inputTestId?: string;
  sendTestId?: string;
  trailingSlot?: ReactNode;
  footerNote?: string;
}

export const SacredChatComposer = forwardRef<HTMLTextAreaElement, SacredChatComposerProps>(
  (
    {
      value,
      onChange,
      onSend,
      placeholder,
      disabled = false,
      sendDisabled,
      inputTestId,
      sendTestId,
      trailingSlot,
      footerNote,
    },
    ref
  ) => {
    const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (!isSendDisabled) {
          onSend();
        }
      }
    };

    const isSendDisabled = sendDisabled ?? (!value.trim() || disabled);

    return (
      <div className="w-full">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-end gap-2 pl-4 pr-1.5 py-1.5 min-h-[50px] border border-[#d7cdb9] focus-within:border-[#b89b60] rounded-[26px] bg-[#fcf9f2]/90 shadow-[0_5px_20px_rgba(83,66,35,0.045)] transition-colors">
            <textarea
              ref={ref}
              rows={1}
              value={value}
              onChange={(e) => {
                onChange(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
              }}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              disabled={disabled}
              data-testid={inputTestId}
              className="flex-1 min-w-0 bg-transparent border-0 outline-none resize-none py-2 text-[14px] leading-[1.4] text-[#39352d] placeholder:text-[#a49a87] max-h-[120px] font-sans"
            />
            <button
              type="button"
              onClick={onSend}
              disabled={isSendDisabled}
              aria-label="Send message"
              data-testid={sendTestId}
              className="w-[38px] h-[38px] flex-shrink-0 rounded-full flex items-center justify-center bg-[#9e7c3e] hover:bg-[#80632f] disabled:bg-[#d4c8ad] text-[#fffaf0] transition-all duration-200 hover:-translate-y-[1px] disabled:translate-y-0 disabled:cursor-default"
            >
              <ArrowUp className="w-[18px] h-[18px]" />
            </button>
          </div>
          {trailingSlot}
        </div>
        {footerNote && (
          <p className="text-center pt-2 text-[10px] text-[#a49a88] tracking-[0.04em] font-sans">
            {footerNote}
          </p>
        )}
      </div>
    );
  }
);
SacredChatComposer.displayName = "SacredChatComposer";
