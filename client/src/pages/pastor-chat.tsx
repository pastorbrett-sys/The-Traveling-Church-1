import { useState, useRef, useEffect, useCallback, useMemo, forwardRef } from "react";
import { Capacitor } from "@capacitor/core";
import { Keyboard } from "@capacitor/keyboard";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Send, MessageCircle, Lock, LogIn, MoreVertical, RefreshCw, Book, Loader2, BookOpenText, HelpCircle, Heart, Sparkles } from "lucide-react";
import { Link, useSearch, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { UpgradeDialog } from "@/components/upgrade-dialog";
import { LoginSheet } from "@/components/login-sheet";
import {
  SacredUserMessage,
  SacredAssistantMessage,
  SacredThinkingBubble,
  SacredChatComposer,
} from "@/components/sacred-chat-ui";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { apiRequest, apiFetch, getApiUrl } from "@/lib/queryClient";
import { renderTextWithVerseLinks, type VerseRef } from "@/lib/verse-linker";
import { setGlobalActiveTab, getGlobalActiveTab, subscribeToActiveTab } from "@/lib/active-tab-store";
import { useAuth } from "@/hooks/use-auth";
import Navigation from "@/components/navigation";
import BibleReader, { type BibleReaderHandle } from "@/components/bible-reader";
import pastorBrettIcon from "@assets/Pastor_Brett_Chat_Icon_1767476985840.png";
import vagabondLogo from "@assets/sea-scroll-logo-black.svg";
import { usePlatform } from "@/contexts/platform-context";
import { useRevenueCat } from "@/contexts/revenuecat-context";
import { getBottomNavOffset, getBottomInset } from "@/lib/native-spacing";
import { getDefaultBibleTranslation } from "@/lib/i18n";

// Check if translation is Amharic-based
function isAmharicTranslation(translation: string): boolean {
  return translation === "ETH" || translation === "AMPROT";
}

// Tradition selection — persona mapping and localStorage helpers
import { type TraditionProfile, type TraditionCategory, type PersonaTitle, PRESET_TRADITIONS } from "@shared/traditions";
const TRADITION_KEY = "userTradition";

function getStoredTradition(): TraditionProfile | null {
  try {
    const v = localStorage.getItem(TRADITION_KEY);
    if (!v) return null;
    // Back-compat: old format was a bare string like "catholic"
    if (v === "protestant" || v === "catholic" || v === "orthodox" || v === "other") {
      const preset = v === "other" ? PRESET_TRADITIONS.not_sure : PRESET_TRADITIONS[v as keyof typeof PRESET_TRADITIONS];
      return preset ?? null;
    }
    const parsed = JSON.parse(v);
    if (parsed && typeof parsed.tradition === "string" && parsed.traditionCategory && parsed.personaTitle) {
      return parsed as TraditionProfile;
    }
  } catch {}
  return null;
}

function setStoredTradition(p: TraditionProfile): void {
  try { localStorage.setItem(TRADITION_KEY, JSON.stringify(p)); } catch {}
}

function getPersonaTitle(profile: TraditionProfile | null, translation: string): string {
  const isAmharic = isAmharicTranslation(translation);
  if (profile?.personaTitle === "Father") return isAmharic ? "አባ ጆን" : "Father John";
  return isAmharic ? "ፓስተር ጆን" : "Pastor John";
}

// Localized UI text for Pastor Chat
const chatUiText = {
  en: {
    welcomeMessage: "Hey I'm Pastor John your AI Pastor. How can I help you?",
    welcomeMessageFather: "Hey, I'm Father John, your AI companion for faith and Scripture. How can I help you?",
    traditionPrompt: "Hey there! I'm John, your AI companion for faith and Scripture. To tailor how I address you, which tradition do you call home?",
    traditionProtestant: "Protestant",
    traditionCatholic: "Catholic",
    traditionOrthodox: "Orthodox",
    traditionOther: "Other",
    traditionNotSure: "I'm not sure",
    traditionOtherPlaceholder: "Type your tradition (e.g. Anglican, Coptic, Reformed Baptist)…",
    traditionOtherSubmit: "Continue",
    traditionClassifying: "Got it, setting that up…",
    pastorBrett: "Pastor John",
    askAnything: "Ask Pastor John anything...",
    send: "Send",
    chatTab: "Chat",
    bibleTab: "Bible",
    startNewChat: "Start new chat",
    signInRequired: "Sign in Required",
    signInToChat: "Sign in to chat with Pastor John",
    signIn: "Sign In",
    messageLimitReached: "Message Limit Reached",
    messageLimitDesc: "You've reached your daily message limit.",
    upgrade: "Upgrade to Pro",
    upgradeToPremium: "Upgrade to Premium",
    messagesRemaining: "messages remaining today",
    unlimited: "Unlimited",
    buyCredits: "Buy Credits",
    dailyResetMessage: "Your daily limit resets at midnight UTC.",
    monthlyResetMessage: "Your limit resets next month.",
    creditsAvailable: "Or buy credits to continue now",
    consultingBigGuy: "Pausing to reflect…",
    bibleVersion: "Bible Version",
    quickGreeting: "What do you need right now?",
    quickStudy: "Study a specific passage",
    quickConfused: "I'm confused about a verse",
    quickStruggling: "I'm struggling with something",
    quickAnything: "Something else",
  },
  am: {
    welcomeMessage: "ሰላም! እኔ ፓስተር ጆን ነኝ፣ የእርስዎ AI ፓስተር። እንዴት ልረዳዎት?",
    welcomeMessageFather: "ሰላም! እኔ አባ ጆን ነኝ፣ የእምነት እና የቅዱሳት መጻሕፍት AI አጋርዎ። እንዴት ልረዳዎት?",
    traditionPrompt: "ሰላም! እኔ ጆን ነኝ፣ የእምነትና የቅዱሳት መጻሕፍት AI አጋርዎ። እንዴት እንደምጠራዎት ለማወቅ፣ የትኛውን ወግ ይከተላሉ?",
    traditionProtestant: "ፕሮቴስታንት",
    traditionCatholic: "ካቶሊክ",
    traditionOrthodox: "ኦርቶዶክስ",
    traditionOther: "ሌላ",
    traditionNotSure: "እርግጠኛ አይደለሁም",
    traditionOtherPlaceholder: "የራስዎን ወግ ይጻፉ (ለምሳሌ አንግሊካን፣ ኮፕቲክ)…",
    traditionOtherSubmit: "ቀጥል",
    traditionClassifying: "በማዘጋጀት ላይ…",
    pastorBrett: "ፓስተር ጆን",
    askAnything: "ፓስተር ጆንን ማንኛውንም ነገር ይጠይቁ...",
    send: "ላክ",
    chatTab: "ውይይት",
    bibleTab: "መጽሐፍ ቅዱስ",
    startNewChat: "አዲስ ውይይት ጀምር",
    signInRequired: "መግባት ያስፈልጋል",
    signInToChat: "ከፓስተር ጆን ጋር ለመወያየት ይግቡ",
    signIn: "ግባ",
    messageLimitReached: "የመልዕክት ገደብ ደርሷል",
    messageLimitDesc: "የዕለት የመልዕክት ገደብዎን ደርሰዋል።",
    upgrade: "ወደ ፕሮ አሻሽል",
    upgradeToPremium: "ወደ ፕሪሚየም አሻሽል",
    messagesRemaining: "መልዕክቶች ዛሬ ቀርተዋል",
    buyCredits: "ክሬዲት ግዛ",
    dailyResetMessage: "የዕለት ገደብዎ በሌሊት 12 ሰዓት UTC ይታደሳል።",
    monthlyResetMessage: "ገደብዎ በቀጣይ ወር ይታደሳል።",
    creditsAvailable: "ወይም አሁን ለመቀጠል ክሬዲት ይግዙ",
    unlimited: "ያልተገደበ",
    consultingBigGuy: "በማሰላሰል ላይ…",
    bibleVersion: "የመጽሐፍ ቅዱስ ትርጉም",
    quickGreeting: "አሁን ምን ያስፈልግዎታል?",
    quickStudy: "የተወሰነ ክፍል አጥና",
    quickConfused: "ስለ አንድ ጥቅስ ግራ ተጋብቻለሁ",
    quickStruggling: "በአንድ ነገር እየታገልኩ ነው",
    quickAnything: "ሌላ ነገር",
  }
};

function getChatLocalizedText(translation: string) {
  return isAmharicTranslation(translation) ? chatUiText.am : chatUiText.en;
}

type TraditionChoice = "protestant" | "catholic" | "orthodox" | "other" | "not_sure";

interface WelcomeMessageProps {
  translation: string;
  onQuickSelect?: (message: string) => void;
  showQuickSelects?: boolean;
  tradition: TraditionProfile | null;
  onTraditionChoice: (choice: TraditionChoice) => void;
  onTraditionOtherSubmit: (text: string) => void;
  otherMode: boolean;
  isClassifying: boolean;
}

const quickSelectIcons = [BookOpenText, HelpCircle, Heart, Sparkles];

const WelcomeMessage = forwardRef<HTMLDivElement, WelcomeMessageProps>(({ translation, onQuickSelect, showQuickSelects = true, tradition, onTraditionChoice, onTraditionOtherSubmit, otherMode, isClassifying }, ref) => {
  const t = getChatLocalizedText(translation);
  const [otherText, setOtherText] = useState("");
  const quickOptions = [
    { label: t.quickStruggling, icon: quickSelectIcons[2] },
    { label: t.quickStudy, icon: quickSelectIcons[0] },
    { label: t.quickConfused, icon: quickSelectIcons[1] },
    { label: t.quickAnything, icon: quickSelectIcons[3] },
  ];

  const traditionOptions: { value: TraditionChoice; label: string }[] = [
    { value: "protestant", label: t.traditionProtestant },
    { value: "catholic", label: t.traditionCatholic },
    { value: "orthodox", label: t.traditionOrthodox },
    { value: "other", label: t.traditionOther },
    { value: "not_sure", label: t.traditionNotSure },
  ];

  const personaName = getPersonaTitle(tradition, translation);
  const isFather = tradition?.personaTitle === "Father";
  const welcomeText = tradition === null
    ? (isClassifying ? t.traditionClassifying : t.traditionPrompt)
    : (isFather ? t.welcomeMessageFather : t.welcomeMessage);

  return (
    <div ref={ref} className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="flex items-start gap-3.5 pb-4 border-b border-[#bcae93]/40"
        data-testid="message-welcome"
      >
        <img
          src={pastorBrettIcon}
          alt={personaName}
          className="w-11 h-11 rounded-full object-cover flex-shrink-0 border border-[#a77f37]/45 mt-0.5"
        />
        <p className="font-serif text-[15px] leading-[1.72] text-[#342f26]" data-testid="text-welcome-message">
          {welcomeText}
        </p>
      </motion.div>

      {tradition === null && !otherMode && !isClassifying && (
        <div className="flex flex-wrap gap-2 justify-start pt-1" data-testid="tradition-picker">
          {traditionOptions.map((opt, i) => (
            <motion.button
              key={opt.value}
              initial={{ opacity: 0, scale: 0.92, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.3,
                delay: 0.25 + i * 0.08,
                ease: [0.34, 1.56, 0.64, 1],
              }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onTraditionChoice(opt.value)}
              className="inline-flex items-center gap-2 border border-[#c0ae88]/70 bg-[#faf7ef]/45 text-[#665c4b] rounded-full px-4 py-2 text-xs font-sans font-medium hover:bg-[#e5d8bb]/45 hover:border-[#b89b60] hover:text-[#4c3f26] transition-colors"
              data-testid={`tradition-${opt.value}`}
            >
              {opt.label}
            </motion.button>
          ))}
        </div>
      )}

      {tradition === null && otherMode && !isClassifying && (
        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          onSubmit={(e) => {
            e.preventDefault();
            const trimmed = otherText.trim();
            if (trimmed.length > 0) onTraditionOtherSubmit(trimmed);
          }}
          className="flex gap-2 max-w-md pt-1"
          data-testid="tradition-other-form"
        >
          <input
            type="text"
            value={otherText}
            onChange={(e) => setOtherText(e.target.value)}
            placeholder={t.traditionOtherPlaceholder}
            maxLength={120}
            autoFocus
            className="flex-1 rounded-full border border-[#d7cdb9] bg-[#fcf9f2]/90 px-4 py-2.5 text-sm text-[#39352d] placeholder:text-[#a49a87] focus:outline-none focus:border-[#b89b60]"
            data-testid="input-tradition-other"
          />
          <Button
            type="submit"
            disabled={otherText.trim().length === 0}
            className="rounded-full bg-[#9e7c3e] hover:bg-[#80632f] text-[#fffaf0]"
            data-testid="button-tradition-other-submit"
          >
            {t.traditionOtherSubmit}
          </Button>
        </motion.form>
      )}

      {tradition !== null && showQuickSelects && (
        <>
          <div className="flex flex-wrap gap-2 justify-start pt-1">
            {quickOptions.map((opt, i) => {
              const Icon = opt.icon;
              return (
                <motion.button
                  key={opt.label}
                  initial={{ opacity: 0, scale: 0.92, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.3,
                    delay: 0.35 + i * 0.08,
                    ease: [0.34, 1.56, 0.64, 1],
                  }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onQuickSelect?.(opt.label)}
                  className="inline-flex items-center gap-2 border border-[#c0ae88]/70 bg-[#faf7ef]/45 text-[#665c4b] rounded-full px-3.5 py-2 text-xs font-sans font-medium hover:bg-[#e5d8bb]/45 hover:border-[#b89b60] hover:text-[#4c3f26] transition-colors"
                  data-testid={`quick-select-${i}`}
                >
                  <Icon className="w-3.5 h-3.5 flex-shrink-0 text-[#98702d]" />
                  {opt.label}
                </motion.button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
});
WelcomeMessage.displayName = "WelcomeMessage";

const GUEST_FREE_MESSAGES = 2;
const GUEST_MSG_COUNT_KEY = "vagabondGuestMsgCount";

if (import.meta.env.DEV) {
  try { localStorage.removeItem(GUEST_MSG_COUNT_KEY); } catch {}
}

function getGuestMessageCount(): number {
  try {
    return parseInt(localStorage.getItem(GUEST_MSG_COUNT_KEY) || "0", 10);
  } catch { return 0; }
}

function incrementGuestMessageCount(): number {
  const count = getGuestMessageCount() + 1;
  try { localStorage.setItem(GUEST_MSG_COUNT_KEY, String(count)); } catch {}
  return count;
}

const FREE_MESSAGE_LIMIT = 10;

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

interface SessionStats {
  messageCount: number;
  isPro: boolean;
  limit: number;
  pricingTier?: 'premium' | 'emerging';
  resetType?: 'daily' | 'monthly';
}

interface SubscriptionStatus {
  subscription: any;
  isProUser: boolean;
  stripeCustomerId: string | null;
}

interface Translation {
  short_name: string;
  full_name: string;
  display_name?: string;
}

// Preload Pastor Brett avatar immediately so it's cached before WelcomeMessage renders
const preloadedPastorImage = new Image();
preloadedPastorImage.src = pastorBrettIcon;

function processChildren(children: any, onVerseClick: (ref: VerseRef) => void): any {
  if (typeof children === "string") {
    return renderTextWithVerseLinks(children, onVerseClick);
  }
  if (Array.isArray(children)) {
    return children.map((child, i) => {
      if (typeof child === "string") {
        const parts = renderTextWithVerseLinks(child, onVerseClick);
        return parts.length === 1 && typeof parts[0] === "string" ? child : <span key={i}>{parts}</span>;
      }
      return child;
    });
  }
  return children;
}

export default function PastorChat() {
  const { isNative } = usePlatform();
  const { isProUser: revenueCatIsPro, isInitialized: revenueCatInitialized } = useRevenueCat();
  const searchString = useSearch();
  const urlParams = new URLSearchParams(searchString);
  const tabParam = urlParams.get("tab");
  const seedQuestion = urlParams.get("seedQuestion");
  const seedAnswer = urlParams.get("seedAnswer");
  const seedFollowUp = urlParams.get("seedFollowUp");
  const upgradeParam = urlParams.get("upgrade");
  
  // Deep link params for push notification navigation to specific verse
  const bookParam = urlParams.get("book");
  const bookNameParam = urlParams.get("bookName"); // Book name for reliable lookup
  const chapterParam = urlParams.get("chapter");
  const verseParam = urlParams.get("verse");
  const highlightParam = urlParams.get("highlight");
  const showActionMenuParam = urlParams.get("showActionMenu");
  
  const initialBookId = bookParam ? parseInt(bookParam, 10) : undefined;
  const initialBookName = bookNameParam || undefined;
  const initialChapter = chapterParam ? parseInt(chapterParam, 10) : undefined;
  const initialVerse = verseParam ? parseInt(verseParam, 10) : undefined;
  const triggerHighlight = highlightParam === "true";
  const showActionMenu = showActionMenuParam === "true";
  
  // Debug logging for deep link params
  if (bookParam || bookNameParam || showActionMenuParam) {
    console.log('[PastorChat] Deep link params:', { 
      bookParam, bookNameParam, chapterParam, verseParam, highlightParam, showActionMenuParam,
      parsed: { initialBookId, initialBookName, initialChapter, initialVerse, triggerHighlight, showActionMenu }
    });
  }
  
  const [activeTab, setActiveTab] = useState<"chat" | "bible">(tabParam === "bible" ? "bible" : "chat");
  const iosChat = activeTab === "chat" && Capacitor.getPlatform() === "ios";
  const bibleReaderRef = useRef<BibleReaderHandle>(null);
  const [, setLocation] = useLocation();

  const handleVerseClick = useCallback((ref: VerseRef) => {
    setActiveTab("bible");
    setGlobalActiveTab("bible");
    setTimeout(() => {
      bibleReaderRef.current?.navigateToVerse(ref.bookName, ref.chapter, ref.verse);
    }, 100);
  }, []);

  const markdownComponents = useMemo(() => ({
    p: ({ children, ...props }: any) => {
      return <p {...props}>{processChildren(children, handleVerseClick)}</p>;
    },
    li: ({ children, ...props }: any) => {
      return <li {...props}>{processChildren(children, handleVerseClick)}</li>;
    },
    strong: ({ children, ...props }: any) => {
      return <strong {...props}>{processChildren(children, handleVerseClick)}</strong>;
    },
    em: ({ children, ...props }: any) => {
      return <em {...props}>{processChildren(children, handleVerseClick)}</em>;
    },
  }), [handleVerseClick]);

  // Sync activeTab with URL param changes (for native tab bar navigation)
  useEffect(() => {
    const newTab = tabParam === "bible" ? "bible" : "chat";
    if (newTab !== activeTab) {
      setActiveTab(newTab);
    }
  }, [tabParam]);

  // Listen for global tab changes (e.g. native tab bar clicks when URL doesn't change)
  useEffect(() => {
    return subscribeToActiveTab(() => {
      const globalTab = getGlobalActiveTab();
      if (globalTab === "chat" || globalTab === "bible") {
        setActiveTab(globalTab as "chat" | "bible");
      }
    });
  }, []);

  // Keep global active tab store in sync for the native tab bar
  useEffect(() => {
    setGlobalActiveTab(activeTab);
  }, [activeTab]);
  
  const [bibleTranslation, setBibleTranslation] = useState(() => {
    // Load from localStorage or use locale-aware default (ETHE for Amharic, KJV otherwise)
    return localStorage.getItem("bibleTranslation") || getDefaultBibleTranslation();
  });
  
  // Persist translation choice to localStorage and notify other components
  useEffect(() => {
    localStorage.setItem("bibleTranslation", bibleTranslation);
    // Dispatch custom event for same-tab listeners (like native tab bar)
    window.dispatchEvent(new CustomEvent("translationChanged", { detail: bibleTranslation }));
  }, [bibleTranslation]);
  
  // Listen for storage changes (when user switches translation in another tab/page)
  useEffect(() => {
    const handleStorageChange = () => {
      const newTranslation = localStorage.getItem("bibleTranslation") || getDefaultBibleTranslation();
      if (newTranslation !== bibleTranslation) {
        setBibleTranslation(newTranslation);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("focus", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("focus", handleStorageChange);
    };
  }, [bibleTranslation]);
  
  // Get localized text based on translation
  const t = getChatLocalizedText(bibleTranslation);
  
  const [currentConversationId, setCurrentConversationId] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [showPaywall, setShowPaywall] = useState(false);
  const [showLoginPrompt, setShowLoginPrompt] = useState(false);
  const [footerHeight, setFooterHeight] = useState(180);
  const [isNewChatMode, setIsNewChatMode] = useState(() => {
    // Check if user previously cleared their chat
    return localStorage.getItem("bibleBuddyChatCleared") === "true";
  });
  const [isSeeding, setIsSeeding] = useState(false);
  const [hasSeeded, setHasSeeded] = useState(false);
  const [animateFromIndex, setAnimateFromIndex] = useState<number>(Infinity);
  const [showQuickSelects, setShowQuickSelects] = useState(true);
  const [tradition, setTradition] = useState<TraditionProfile | null>(() => getStoredTradition());
  const [traditionOtherMode, setTraditionOtherMode] = useState(false);
  const [traditionClassifying, setTraditionClassifying] = useState(false);

  const persistTradition = useCallback((profile: TraditionProfile) => {
    setStoredTradition(profile);
    setTradition(profile);
    apiFetch("/api/user/tradition", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    }).catch((err) => {
      console.warn("[Tradition] Failed to sync to server:", err);
    });
  }, []);

  const handleTraditionChoice = useCallback((choice: TraditionChoice) => {
    if (choice === "other") {
      setTraditionOtherMode(true);
      return;
    }
    const preset = choice === "not_sure"
      ? PRESET_TRADITIONS.not_sure
      : PRESET_TRADITIONS[choice];
    persistTradition(preset);
  }, [persistTradition]);

  const handleTraditionOtherSubmit = useCallback(async (text: string) => {
    setTraditionClassifying(true);
    try {
      const res = await apiFetch("/api/user/tradition/classify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.profile?.tradition) {
          persistTradition(data.profile);
          setTraditionOtherMode(false);
          return;
        }
      }
      // Fallback: store as "other" with raw text
      persistTradition({ tradition: text.slice(0, 80), traditionCategory: "other", personaTitle: "Pastor" });
      setTraditionOtherMode(false);
    } catch {
      persistTradition({ tradition: text.slice(0, 80), traditionCategory: "other", personaTitle: "Pastor" });
      setTraditionOtherMode(false);
    } finally {
      setTraditionClassifying(false);
    }
  }, [persistTradition]);
  
  // Track the seed params to detect when they change (for same-page navigation)
  const [lastSeedParams, setLastSeedParams] = useState<string | null>(null);
  
  // Watch for URL param changes and switch to chat tab when seed params are present
  useEffect(() => {
    const currentSeedKey = seedQuestion && seedAnswer ? `${seedQuestion}|${seedAnswer}` : null;
    
    if (currentSeedKey && currentSeedKey !== lastSeedParams) {
      // New seed params detected - switch to chat tab and reset seeding state
      setActiveTab("chat");
      setHasSeeded(false);
      setLastSeedParams(currentSeedKey);
    }
  }, [seedQuestion, seedAnswer, lastSeedParams]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const queryClient = useQueryClient();
  const { user, isLoading: isAuthLoading, isAuthenticated } = useAuth();

  // Sync tradition with server when authenticated:
  //   - If server has a value and local doesn't, adopt the server value (cross-device)
  //   - If local has a value and server doesn't, push local to server (first-time auth)
  useEffect(() => {
    if (!isAuthenticated) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await apiFetch("/api/user/tradition");
        if (!res.ok) return;
        const data: { tradition: TraditionProfile | null } = await res.json();
        if (cancelled) return;
        const local = getStoredTradition();
        const serverProfile = data.tradition;
        const sameAsLocal = serverProfile && local
          && serverProfile.tradition === local.tradition
          && serverProfile.traditionCategory === local.traditionCategory
          && serverProfile.personaTitle === local.personaTitle;
        if (serverProfile && !sameAsLocal) {
          setStoredTradition(serverProfile);
          setTradition(serverProfile);
        } else if (!serverProfile && local) {
          apiFetch("/api/user/tradition", {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(local),
          }).catch(() => {});
        }
      } catch {
        // Non-fatal; tradition stays as localStorage value
      }
    })();
    return () => { cancelled = true; };
  }, [isAuthenticated]);

  // Handle upgrade param to show paywall modal
  useEffect(() => {
    if (upgradeParam === "true" && !isAuthLoading) {
      if (isAuthenticated) {
        setShowPaywall(true);
      } else {
        setShowLoginPrompt(true);
      }
    }
  }, [upgradeParam, isAuthenticated, isAuthLoading]);


  // Fetch session stats from server (only for authenticated users)
  const { data: sessionStats, refetch: refetchSessionStats } = useQuery<SessionStats>({
    queryKey: ["/api/chat/session-stats"],
    enabled: isAuthenticated,
    refetchOnWindowFocus: false,
  });

  // Fetch subscription status for authenticated users
  const { data: subscriptionStatus, refetch: refetchSubscription } = useQuery<SubscriptionStatus>({
    queryKey: ["/api/stripe/my-subscription"],
    enabled: isAuthenticated,
    retry: false,
  });

  // Fetch all conversations to restore the most recent one
  const { data: conversations } = useQuery<Array<{ id: number; title: string; createdAt: string }>>({
    queryKey: ["/api/conversations"],
    enabled: isAuthenticated,
    refetchOnWindowFocus: false,
  });

  // Fetch Bible translations for the selector
  const { data: bibleTranslations } = useQuery<Translation[]>({
    queryKey: ["/api/bible/translations"],
  });

  // Load the most recent conversation's messages on mount (but not if user started a new chat or we have seed params)
  useEffect(() => {
    if (!isAuthenticated) return; // Skip if not logged in
    if (seedQuestion && seedAnswer) return; // Skip restoration if we're seeding
    if (conversations && conversations.length > 0 && !currentConversationId && !isNewChatMode) {
      const mostRecent = conversations[0]; // Already sorted by createdAt desc
      setCurrentConversationId(mostRecent.id);
      
      // Fetch messages for this conversation
      apiFetch(`/api/conversations/${mostRecent.id}`)
        .then(res => res.json())
        .then(data => {
          if (data.messages && data.messages.length > 0) {
            const restoredMessages: ChatMessage[] = data.messages.map((m: any) => ({
              role: m.role as "user" | "assistant",
              content: m.content,
            }));
            setMessages(restoredMessages);
            // Don't animate restored messages
            setAnimateFromIndex(restoredMessages.length);
          }
        })
        .catch(err => console.error("Failed to restore conversation:", err));
    }
  }, [conversations, currentConversationId, isNewChatMode, seedQuestion, seedAnswer]);

  // Handle seeding conversation from Smart Search "Continue discussion"
  useEffect(() => {
    if (!isAuthenticated) return; // Skip if not logged in
    if (!seedQuestion || !seedAnswer || hasSeeded || isSeeding) return;
    
    const seedConversation = async () => {
      setIsSeeding(true);
      try {
        // Create a new conversation
        const res = await apiRequest("POST", "/api/conversations", { title: seedQuestion.slice(0, 50) });
        const newConv = await res.json();
        const convId = newConv.id;
        setCurrentConversationId(convId);
        
        // Set initial messages locally (include followUp if provided)
        const initialMessages: ChatMessage[] = [
          { role: "user", content: seedQuestion },
          { role: "assistant", content: seedAnswer },
        ];
        if (seedFollowUp) {
          initialMessages.push({ role: "assistant", content: seedFollowUp });
          // Only animate the last message (the follow-up)
          setAnimateFromIndex(2);
        } else {
          // No follow-up yet, don't animate any seeded messages
          setAnimateFromIndex(2);
        }
        setMessages(initialMessages);
        
        // Save the seeded messages to the server
        await apiRequest("POST", `/api/conversations/${convId}/seed`, {
          question: seedQuestion,
          answer: seedAnswer,
          followUp: seedFollowUp || undefined,
        });
        
        // Only generate a follow-up if one wasn't provided
        if (!seedFollowUp) {
          setIsStreaming(true);
          const followUpRes = await apiFetch(`/api/conversations/${convId}/follow-up`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question: seedQuestion, answer: seedAnswer }),
          });
          
          if (followUpRes.ok && followUpRes.body) {
            const reader = followUpRes.body.getReader();
            const decoder = new TextDecoder();
            let followUpContent = "";
            
            // Add empty assistant message for the follow-up
            setMessages(prev => [...prev, { role: "assistant", content: "" }]);
            
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;
              
              const chunk = decoder.decode(value);
              const lines = chunk.split("\n");
              
              for (const line of lines) {
                if (line.startsWith("data: ")) {
                  try {
                    const data = JSON.parse(line.slice(6));
                    if (data.content) {
                      followUpContent += data.content;
                      setMessages(prev => {
                        const newMessages = [...prev];
                        newMessages[newMessages.length - 1] = {
                          role: "assistant",
                          content: followUpContent,
                        };
                        return newMessages;
                      });
                    }
                  } catch (e) {
                    if (e instanceof SyntaxError) continue;
                  }
                }
              }
            }
          }
        }
        
        queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
        localStorage.removeItem("bibleBuddyChatCleared"); // Clear the "chat cleared" flag
        setHasSeeded(true);
      } catch (error) {
        console.error("Failed to seed conversation:", error);
      } finally {
        setIsSeeding(false);
        setIsStreaming(false);
      }
    };
    
    seedConversation();
  }, [seedQuestion, seedAnswer, hasSeeded, isSeeding, queryClient]);

  // Determine if user is pro - check server-side (session stats, Stripe), and RevenueCat (native only)
  const serverIsPro = sessionStats?.isPro || subscriptionStatus?.isProUser || false;
  const isPro = isNative && revenueCatInitialized ? (revenueCatIsPro || serverIsPro) : serverIsPro;
  const messageCount = sessionStats?.messageCount ?? 0;
  const messageLimit = sessionStats?.limit ?? FREE_MESSAGE_LIMIT;
  const isLimitReached = messageCount >= messageLimit;
  const resetType = sessionStats?.resetType ?? (isPro ? 'daily' : 'monthly');

  const systemPrompt: ChatMessage = {
    role: "assistant",
    content: "Hey there! I'm Pastor John, your AI Bible Buddy. Ask me anything about faith, scripture, or life!"
  };

  // Capacitor resizes the iOS WebView. Keep its outer scroll offset at zero
  // so focusing the composer can't pan the fixed header under the status bar.
  useEffect(() => {
    if (!iosChat) return;
    const reportError = (error: unknown) => console.error("iOS chat keyboard:", error);
    void Keyboard.setAccessoryBarVisible({ isVisible: false }).catch(reportError);
    void Keyboard.setScroll({ isDisabled: true }).catch(reportError);

    const list = scrollContainerRef.current;
    const observer = new ResizeObserver(() => {
      if (list && document.activeElement === inputRef.current) {
        list.scrollTop = list.scrollHeight;
      }
    });
    if (list) observer.observe(list);
    return () => {
      observer.disconnect();
      void Keyboard.setScroll({ isDisabled: false }).catch(reportError);
    };
  }, [iosChat]);

  // iOS chat uses an in-flow composer, so only the other layouts need this offset.
  useEffect(() => {
    if (iosChat || activeTab !== "chat" || !footerRef.current) return;
    
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setFooterHeight(entry.contentRect.height + 32); // Add extra padding
      }
    });
    
    observer.observe(footerRef.current);
    // Initial measurement
    setFooterHeight(footerRef.current.offsetHeight + 32);
    
    return () => observer.disconnect();
  }, [activeTab, iosChat]);

  // Coalesce streamed chunks into one scroll per frame. Never scroll the
  // Bible view for a chat response that's still streaming in the background.
  const pendingScroll = useRef<number | null>(null);
  useEffect(() => {
    if (activeTab === "bible" && scrollContainerRef.current) scrollContainerRef.current.scrollTop = 0;
    return () => {
      if (pendingScroll.current !== null) cancelAnimationFrame(pendingScroll.current);
      pendingScroll.current = null;
    };
  }, [activeTab]);

  useEffect(() => {
    if (activeTab !== "chat" || pendingScroll.current !== null) return;
    pendingScroll.current = requestAnimationFrame(() => {
      pendingScroll.current = null;
      const list = scrollContainerRef.current;
      if (list) list.scrollTop = list.scrollHeight;
    });
  }, [activeTab, messages]);

  useEffect(() => {
    document.title = "AI Bible Buddy | The Traveling Church";
  }, []);

  const sendMessageWithText = async (overrideText?: string) => {
    const messageText = overrideText || input.trim();
    if (!messageText || isStreaming) return;

    setShowQuickSelects(false);

    if (!isAuthenticated) {
      const guestCount = getGuestMessageCount();
      if (guestCount >= GUEST_FREE_MESSAGES) {
        setShowLoginPrompt(true);
        return;
      }
      incrementGuestMessageCount();
    }

    if (isAuthenticated && isLimitReached) {
      setShowPaywall(true);
      return;
    }

    let convId = currentConversationId;
    if (isAuthenticated && !convId) {
      const res = await apiRequest("POST", "/api/conversations", { title: messageText.slice(0, 50) });
      const newConv = await res.json();
      convId = newConv.id;
      setCurrentConversationId(convId);
      setIsNewChatMode(false);
      localStorage.removeItem("bibleBuddyChatCleared");
      queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
    }

    const userMessage: ChatMessage = { role: "user", content: messageText };
    const savedInput = messageText;
    setMessages((prev) => [...prev, userMessage]);
    if (!overrideText) setInput("");
    setIsStreaming(true);

    const endpoint = isAuthenticated && convId
      ? `/api/conversations/${convId}/messages`
      : `/api/chat/guest`;

    try {
      const response = await apiFetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: savedInput, translation: bibleTranslation, traditionProfile: tradition }),
      });

      if (response.status === 402 || response.status === 429) {
        const errorData = await response.json();
        if (errorData.code === "LIMIT_REACHED") {
          setShowPaywall(true);
          setMessages((prev) => prev.slice(0, -1));
          return;
        }
      }

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      if (isAuthenticated) refetchSessionStats();

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error("No response stream available");
      }

      const decoder = new TextDecoder();
      let assistantContent = "";

      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.error) {
                throw new Error(data.error);
              }
              if (data.content) {
                assistantContent += data.content;
                setMessages((prev) => {
                  const newMessages = [...prev];
                  newMessages[newMessages.length - 1] = {
                    role: "assistant",
                    content: assistantContent,
                  };
                  return newMessages;
                });
              }
            } catch (e) {
              if (e instanceof SyntaxError) continue;
              throw e;
            }
          }
        }
      }

      if (!assistantContent) {
        setMessages((prev) => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = {
            role: "assistant",
            content: "I apologize, but I couldn't generate a response. Please try again.",
          };
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((prev) => {
        if (prev.length > 0 && prev[prev.length - 1].role === "assistant" && prev[prev.length - 1].content === "") {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = {
            role: "assistant",
            content: "I apologize, but I encountered an error. Please try again.",
          };
          return newMessages;
        }
        return [
          ...prev,
          { role: "assistant", content: "I apologize, but I encountered an error. Please try again." },
        ];
      });
    } finally {
      setIsStreaming(false);
      queryClient.invalidateQueries({ queryKey: ["/api/conversations", convId] });
      // Force refresh session stats to update message count in UI
      queryClient.invalidateQueries({ queryKey: ["/api/chat/session-stats"] });
      // Refocus input so user can keep typing
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const sendMessage = () => sendMessageWithText();

  const handleQuickSelect = (label: string) => {
    setInput("");
    const t = getChatLocalizedText(bibleTranslation);
    if (label === t.quickAnything) {
      setShowQuickSelects(false);
      const isAmharic = bibleTranslation !== "KJV" && bibleTranslation !== "ESV" && bibleTranslation !== "NIV" && bibleTranslation !== "NLT" && bibleTranslation !== "NASB" && bibleTranslation !== "ASV" && bibleTranslation !== "WEB";
      const cannedResponse = isAmharic ? "ዛሬ እንዴት ልረዳዎት?" : "How can I support you today?";
      setMessages(prev => [
        ...prev,
        { role: "user", content: label },
        { role: "assistant", content: cannedResponse },
      ]);
      return;
    }
    sendMessageWithText(label);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const startNewChat = async () => {
    if (currentConversationId && isAuthenticated) {
      try {
        await apiRequest("DELETE", `/api/conversations/${currentConversationId}`);
        queryClient.invalidateQueries({ queryKey: ["/api/conversations"] });
      } catch (error) {
        console.error("Failed to delete conversation:", error);
      }
    }
    localStorage.setItem("bibleBuddyChatCleared", "true");
    setIsNewChatMode(true);
    setCurrentConversationId(null);
    setMessages([]);
    setShowQuickSelects(true);
  };

  const displayMessages = messages.length > 0 ? messages : [systemPrompt];

  return (
    <div 
      className="bg-background text-foreground antialiased flex flex-col overflow-hidden"
      style={iosChat
        ? { position: "fixed", inset: 0, overscrollBehavior: "none" }
        : { height: "100vh", overscrollBehavior: "none" }}
    >
      <Navigation 
        customLogo={vagabondLogo} 
        showAuth={true} 
        hideNavLinks={true}
        rightContent={isNative && activeTab === "bible" ? (
          <Select value={bibleTranslation} onValueChange={setBibleTranslation}>
            <SelectTrigger className="w-20" data-testid="select-bible-translation-nav">
              <SelectValue placeholder={bibleTranslation} />
            </SelectTrigger>
            <SelectContent>
              {bibleTranslations?.map((t) => (
                <SelectItem key={t.short_name} value={t.short_name}>
                  {t.display_name || t.short_name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        ) : undefined}
      />

      {/* Tab Toggle - only shown in web mode (native uses bottom tab bar) */}
      {!isNative && (
        <div className="flex-shrink-0 bg-background w-full max-w-3xl mx-auto px-4 pt-5 pb-4 sm:pb-1 relative z-0">
          <div className="flex items-center justify-between">
            <div className="inline-flex p-1 rounded-lg bg-muted">
              <button
                onClick={() => setActiveTab("chat")}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === "chat"
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-testid="tab-chat"
              >
                {activeTab === "chat" && (
                  <motion.div
                    layoutId="tabHighlight"
                    className="absolute inset-0 bg-background rounded-md shadow-sm"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  {t.chatTab}
                </span>
              </button>
              <button
                onClick={() => setActiveTab("bible")}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === "bible"
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-testid="tab-bible"
              >
                {activeTab === "bible" && (
                  <motion.div
                    layoutId="tabHighlight"
                    className="absolute inset-0 bg-background rounded-md shadow-sm"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  <Book className="w-4 h-4" />
                  {t.bibleTab}
                </span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              {activeTab === "bible" && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground hidden sm:inline">{t.bibleVersion}</span>
                  <Select value={bibleTranslation} onValueChange={setBibleTranslation}>
                    <SelectTrigger className="w-20" data-testid="select-bible-translation">
                      <SelectValue placeholder={bibleTranslation} />
                    </SelectTrigger>
                    <SelectContent>
                      {bibleTranslations?.map((t) => (
                        <SelectItem key={t.short_name} value={t.short_name}>
                          {t.display_name || t.short_name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Scrollable content area */}
      <div ref={scrollContainerRef} className="flex-1 min-h-0 overflow-y-auto bg-background" style={{ overscrollBehavior: "none" }}>
        {/* On mobile web, 12px of the original content padding now stays with the toggle. */}
        <div 
          className={`w-full max-w-3xl mx-auto px-4 min-h-full ${isNative ? "pt-6" : "pt-[5px] sm:pt-[17px]"} ${activeTab === "bible" ? "" : "hidden"}`}
          style={{ 
            paddingBottom: isNative ? `calc(${getBottomNavOffset()} + 16px)` : undefined
          }}
        >
          <BibleReader 
            ref={bibleReaderRef}
            translation={bibleTranslation} 
            onTranslationChange={setBibleTranslation}
            initialBookId={initialBookId}
            initialBookName={initialBookName}
            initialChapter={initialChapter}
            initialVerse={initialVerse}
            triggerHighlight={triggerHighlight}
            showActionMenuOnDeepLink={showActionMenu}
          />
        </div>

        <div className={activeTab === "chat" ? "" : "hidden"}>
          <div className="w-full max-w-3xl mx-auto px-4" style={{ paddingBottom: iosChat ? "8px" : isNative ? `calc(${footerHeight + 64}px + env(safe-area-inset-bottom, 0px))` : `${footerHeight}px` }}>
            {/* Messages area */}
            <div ref={scrollAreaRef} className={`space-y-6 ${isNative ? 'pt-6' : 'pt-1 sm:pt-4'}`}>
            <AnimatePresence mode="popLayout">
              {displayMessages.map((message, index) => {
                const isWelcomeMessage = index === 0 && messages.length === 0 && message.role === "assistant";
                
                if (isWelcomeMessage) {
                  return <WelcomeMessage key="welcome-message" translation={bibleTranslation} onQuickSelect={handleQuickSelect} showQuickSelects={showQuickSelects} tradition={tradition} onTraditionChoice={handleTraditionChoice} onTraditionOtherSubmit={handleTraditionOtherSubmit} otherMode={traditionOtherMode} isClassifying={traditionClassifying} />;
                }
                
                const shouldAnimate = index >= animateFromIndex;
                // Leave the thinking indicator in place until real text arrives.
                if (isStreaming && message.role === "assistant" && !message.content) return null;
                return (
                  <motion.div
                    key={`${message.role}-${index}`}
                    initial={shouldAnimate ? { opacity: 0, y: 12 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={shouldAnimate ? { duration: 0.3, ease: "easeOut" } : { duration: 0 }}
                  >
                    {message.role === "user" ? (
                      <SacredUserMessage testId={`message-${message.role}-${index}`}>
                        <p className="whitespace-pre-wrap">{message.content}</p>
                      </SacredUserMessage>
                    ) : (
                      <SacredAssistantMessage
                        testId={`message-${message.role}-${index}`}
                        showDivider={index < displayMessages.length - 1 || !isStreaming}
                      >
                        <ReactMarkdown components={markdownComponents}>{message.content}</ReactMarkdown>
                      </SacredAssistantMessage>
                    )}
                  </motion.div>
                );
              })}
              {isStreaming && (messages.length === 0 || messages[messages.length - 1]?.role === "user" || messages[messages.length - 1]?.content === "") && (
                <motion.div
                  key="typing-indicator"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <SacredThinkingBubble label={t.consultingBigGuy} />
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>
        </div>
        </div>
      </div>

      {/* On iOS the composer reserves its own space above the native tabs. */}
      {activeTab === "chat" && (
      <div 
        ref={footerRef}
        className={`${iosChat ? "relative shrink-0" : "fixed left-0 right-0"} px-4 pt-3 bg-white shadow-[0_-4px_16px_rgba(48,45,38,0.06)]`}
        style={{ 
          ...(iosChat ? { marginBottom: getBottomNavOffset() } : { bottom: isNative ? getBottomNavOffset() : "0" }),
          paddingBottom: isNative ? "12px" : `calc(${getBottomInset()} + 14px)` 
        }}
      >
        <div className="w-full max-w-3xl mx-auto">
          {isLimitReached ? (
            <div className="text-center py-2">
              <div className="flex items-center justify-center gap-2 text-muted-foreground mb-3">
                <Lock className="w-5 h-5" />
                <span>{t.messageLimitReached}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-3" data-testid="text-daily-reset-message">
                {resetType === 'daily' ? t.dailyResetMessage : t.monthlyResetMessage}
              </p>
              {isPro ? (
                <div className="flex flex-col gap-2 items-center">
                  <p className="text-xs text-muted-foreground">{t.creditsAvailable}</p>
                  <Button size="sm" variant="outline" className="border-[#d79942] text-[#d79942]" data-testid="button-buy-credits" onClick={() => setShowPaywall(true)}>
                    {t.buyCredits}
                  </Button>
                  {sessionStats?.pricingTier === 'emerging' && (
                    <Button size="sm" variant="ghost" className="text-xs text-muted-foreground" data-testid="button-upgrade-to-premium" onClick={() => setShowPaywall(true)}>
                      {t.upgradeToPremium}
                    </Button>
                  )}
                </div>
              ) : (
                <Button onClick={() => setShowPaywall(true)} className="btn-upgrade" data-testid="button-upgrade">
                  {t.upgrade}
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-2">
              {messageLimit > 0 && messageCount >= Math.floor(messageLimit * 0.8) && !isLimitReached && (
                <div className={`text-xs text-center py-1 px-2 rounded-full ${
                  messageCount >= Math.floor(messageLimit * 0.9)
                    ? 'text-red-600 bg-red-500/10'
                    : 'text-[#87652e] bg-[#b8860b]/10'
                }`} data-testid="text-usage-warning">
                  {messageCount >= Math.floor(messageLimit * 0.9)
                    ? (resetType === 'daily' ? t.dailyResetMessage : t.monthlyResetMessage)
                    : `${messageLimit - messageCount} ${t.messagesRemaining}`
                  }
                </div>
              )}
              <SacredChatComposer
                ref={inputRef}
                value={input}
                onChange={setInput}
                onSend={sendMessage}
                placeholder={t.askAnything}
                disabled={isStreaming}
                inputTestId="input-message"
                sendTestId="button-send"
                trailingSlot={
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        className="w-10 h-10 flex items-center justify-center rounded-full text-[#8c8474] hover:text-[#4a4439] hover:bg-[#e5d8bb]/35 transition-colors flex-shrink-0"
                        data-testid="button-chat-menu-footer"
                        aria-label="Chat options"
                      >
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40 z-[200]">
                      <DropdownMenuItem
                        onClick={startNewChat}
                        data-testid="menu-clear-chat"
                      >
                        <RefreshCw className="w-4 h-4 mr-2" />
                        {t.startNewChat}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                }
              />
            </div>
          )}
        </div>
      </div>
      )}

      <UpgradeDialog open={showPaywall} onClose={() => setShowPaywall(false)} feature="chat_message" translation={bibleTranslation} />

      {/* Login Sheet */}
      <LoginSheet
        isOpen={showLoginPrompt}
        onClose={() => setShowLoginPrompt(false)}
        redirectUrl="/pastor-chat?tab=chat"
        isAmharic={isAmharicTranslation(bibleTranslation)}
      />
    </div>
  );
}
