"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { isRestrictedBlogPath } from "@/lib/restrictedBlogSlugs";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp?: Date;
}

interface BtnRect {
  top: number;
  left: number;
  width: number;
  height: number;
  bottom: number;
  centerX: number;
}

const PANEL_W = 370;
const PANEL_H = 520;
// Brand: evergreen-700 (purple) + brass-500 (copper) - see DESIGN.md
const EVERGREEN      = "var(--color-brass-500)";
const EVERGREEN_DARK = "var(--color-brass-600)";
const EVERGREEN_LIGHT = "var(--color-evergreen-100)";
const USER_BG  = EVERGREEN;
const AI_BG    = "#E8DDD0";

function clamp(v: number, lo: number, hi: number) {
  return Math.min(Math.max(v, lo), hi);
}

function DateSeparator({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 py-1">
      <div className="h-px flex-1 bg-gray-200" />
      <span className="text-[11px] font-medium tracking-wide text-gray-400">{label}</span>
      <div className="h-px flex-1 bg-gray-200" />
    </div>
  );
}

export function AIChatWidget() {
  const pathname = usePathname();
  const [open, setOpen]                   = useState(false);
  const [isMobile, setIsMobile]           = useState(false);
  const [btnRect, setBtnRect]             = useState<BtnRect | null>(null);
  const [contentVisible, setContentVisible] = useState(false);

  if (pathname?.startsWith("/dashboard") || isRestrictedBlogPath(pathname)) {
    return null;
  }
  const [messages, setMessages]           = useState<Message[]>([
    {
      role: "assistant",
      content: "Hi - I'm the Growthora assistant. Ask me about funding routes, registrations, or which schemes your business qualifies for.",
    },
  ]);
  const [input, setInput]   = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef  = useRef<HTMLDivElement>(null);
  const inputRef   = useRef<HTMLInputElement>(null);
  const openRef    = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    setIsMobile(mq.matches);
    const h = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  const syncBtnAttr = (isOpen: boolean) => {
    document.getElementById("live-ai-chat-btn")?.setAttribute("data-chat-open", String(isOpen));
  };

  const handleToggle = useCallback((e: Event) => {
    const detail = (e as CustomEvent).detail as { rect?: DOMRect } | undefined;
    const next = !openRef.current;
    openRef.current = next;
    if (next && detail?.rect) {
      const r = detail.rect;
      setBtnRect({ top: r.top, left: r.left, width: r.width, height: r.height, bottom: r.bottom, centerX: r.left + r.width / 2 });
      setContentVisible(false);
    }
    syncBtnAttr(next);
    setOpen(next);
  }, []);

  useEffect(() => {
    window.addEventListener("toggleGrowthoraChat", handleToggle);
    return () => window.removeEventListener("toggleGrowthoraChat", handleToggle);
  }, [handleToggle]);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => {
        setContentVisible(true);
        setTimeout(() => {
          bottomRef.current?.scrollIntoView({ behavior: "smooth" });
          inputRef.current?.focus();
        }, 60);
      }, 180);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (isMobile && open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobile, open]);

  const close = useCallback(() => {
    openRef.current = false;
    syncBtnAttr(false);
    setContentVisible(false);
    setTimeout(() => setOpen(false), 20);
  }, []);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;
    const userMsg: Message = { role: "user", content: text, timestamp: new Date() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updated }),
      });
      if (!res.ok || !res.body) throw new Error("Bad response");
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      setLoading(false);
      setMessages((prev) => [...prev, { role: "assistant", content: "", timestamp: undefined }]);
      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          setMessages((prev) => {
            const next = [...prev];
            next[next.length - 1] = { ...next[next.length - 1], timestamp: new Date() };
            return next;
          });
          break;
        }
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;
          const trimmed = line.slice(6).trim();
          if (!trimmed || trimmed === "[DONE]") continue;
          try {
            const { token } = JSON.parse(trimmed);
            if (token) {
              setMessages((prev) => {
                const next = [...prev];
                next[next.length - 1] = { role: "assistant", content: next[next.length - 1].content + token };
                return next;
              });
            }
          } catch { /* skip */ }
        }
      }
    } catch {
      setLoading(false);
      setMessages((prev) => {
        const next = [...prev];
        next[next.length - 1] = { role: "assistant", content: "Network error. Please try again." };
        return next;
      });
    }
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  }

  // ── Geometry ─────────────────────────────────────────────────────────────────
  const vw       = typeof window !== "undefined" ? window.innerWidth : 1440;
  const NAV_H = 88;
  const panelLeft = btnRect ? clamp(btnRect.centerX - PANEL_W / 2, 8, vw - PANEL_W - 8) : vw - PANEL_W - 16;
  const panelTop  = btnRect ? Math.max(btnRect.bottom + 12, NAV_H + 8) : NAV_H + 8;
  const caretX    = btnRect ? clamp(btnRect.centerX - panelLeft, 20, PANEL_W - 20) : PANEL_W / 2;

  const SPRING = { type: "spring" as const, stiffness: 380, damping: 34, mass: 0.8 };

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <>
      {/* Mobile backdrop */}
      <AnimatePresence>
        {open && isMobile && (
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            className="fixed inset-0 z-[259] bg-black/50 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="chat"
            initial={isMobile ? { y: "100%", opacity: 0 } : { scale: 0.06, opacity: 0 }}
            animate={isMobile ? { y: 0, opacity: 1 }    : { scale: 1,    opacity: 1 }}
            exit   ={isMobile ? { y: "100%", opacity: 0 } : { scale: 0.06, opacity: 0 }}
            transition={isMobile
              ? { duration: 0.32, ease: [0.32, 0.72, 0, 1] }
              : { ...SPRING, opacity: { duration: 0.12 } }
            }
            style={isMobile ? {
              position: "fixed",
              bottom: 0, left: 0, right: 0,
              height: "calc(100dvh - 80px)",
              zIndex: 260,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            } : {
              position: "fixed",
              top: panelTop,
              left: panelLeft,
              width: PANEL_W,
              height: PANEL_H,
              zIndex: 260,
              overflow: "hidden",
              borderRadius: 18,
              transformOrigin: `${caretX}px top`,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Desktop caret */}
            {!isMobile && (
              <motion.div
                animate={{ opacity: contentVisible ? 1 : 0 }}
                transition={{ duration: 0.15 }}
                style={{
                  position: "absolute",
                  top: -9, left: caretX,
                  transform: "translateX(-50%)",
                  width: 0, height: 0,
                  borderLeft: "9px solid transparent",
                  borderRight: "9px solid transparent",
                  borderBottom: "9px solid white",
                  filter: "drop-shadow(0 -2px 3px rgba(0,0,0,0.08))",
                  zIndex: 1,
                }}
              />
            )}

            {/* Card - fills the fixed-size motion.div */}
            <div
              className="flex h-full flex-col overflow-hidden"
              style={{
                background: "#F1E9DF",
                borderRadius: isMobile ? "20px 20px 0 0" : 18,
                boxShadow: "0 20px 60px rgba(0,0,0,0.16), 0 0 0 1px rgba(0,0,0,0.06)",
              }}
            >
              {/* ── Header ── */}
              <div
                className="flex shrink-0 items-center gap-3 px-4 py-3"
                style={{ borderBottom: "1px solid #D8CFC4" }}
              >
                <div className="relative">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold text-white"
                    style={{ background: EVERGREEN }}
                  >G</div>
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-500" />
                </div>

                <motion.div
                  className="flex-1 min-w-0"
                  animate={{ opacity: contentVisible ? 1 : 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <p className="text-sm font-semibold leading-tight text-gray-900">Growthora AI</p>
                  <p className="text-xs text-gray-400">Business Growth Assistant · Online</p>
                </motion.div>

                <motion.button
                  onClick={close}
                  className="rounded-lg p-1.5 text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
                  aria-label="Close chat"
                  animate={{ opacity: contentVisible ? 1 : 0, scale: contentVisible ? 1 : 0.6 }}
                  transition={{ duration: 0.12 }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>

              {/* ── Messages - flex-1 + overflow-y-auto = scrollable, never grows ── */}
              <motion.div
                className="flex-1 overflow-y-auto px-4 py-4"
                style={{ background: "#F1E9DF", minHeight: 0 }}
                animate={{ opacity: contentVisible ? 1 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex flex-col gap-2.5">
                  {messages.map((msg, i) => {
                    const isUser  = msg.role === "user";
                    const isLast  = i === messages.length - 1;
                    const showDate = isLast && messages.length > 1;
                    return (
                      <div key={i} className="flex flex-col gap-0">
                        <div className={`flex items-end gap-2 ${isUser ? "justify-end" : "justify-start"}`}>
                          {!isUser && (
                            <div
                              className="mb-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                              style={{ background: EVERGREEN }}
                            >G</div>
                          )}
                          <div
                            className={`max-w-[78%] px-3.5 py-2.5 text-sm leading-relaxed ${
                              isUser
                                ? "rounded-2xl rounded-br-sm text-white"
                                : "rounded-2xl rounded-bl-sm"
                            }`}
                            style={{ background: isUser ? USER_BG : AI_BG, color: isUser ? "#fff" : "var(--color-ink)" }}
                          >
                            {msg.content}
                          </div>
                        </div>
                        {msg.timestamp && (
                          <div className={`text-[10px] text-gray-400 mt-0.5 ${isUser ? "text-right pr-1" : "text-left pl-8"}`}>
                            {msg.timestamp.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true })}
                          </div>
                        )}
                        {showDate && (
                          <div className="mt-3">
                            <DateSeparator label={new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short" }).toUpperCase()} />
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {loading && (
                    <div className="flex items-end gap-2">
                      <div
                        className="mb-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                        style={{ background: EVERGREEN }}
                      >G</div>
                      <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm px-3.5 py-3" style={{ background: AI_BG }}>
                        {[0, 150, 300].map((d) => (
                          <span key={d} className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-pulse" style={{ animationDelay: `${d}ms` }} />
                        ))}
                      </div>
                    </div>
                  )}
                  <div ref={bottomRef} />
                </div>
              </motion.div>

              {/* ── Input - shrink-0 so it never scrolls away ── */}
              <motion.div
                className="shrink-0 bg-[#F1E9DF] px-4 pt-3"
                style={{ borderTop: "1px solid #dad6da", paddingBottom: isMobile ? "max(16px, env(safe-area-inset-bottom))" : "16px" }}
                animate={{ opacity: contentVisible ? 1 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center gap-3">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKey}
                    placeholder="Enter Message"
                    disabled={loading}
                    /* text-base (16px) on mobile stops iOS Safari from auto-zooming the page on focus; lg:text-sm keeps desktop compact */
                    className="flex-1 bg-transparent text-base text-gray-700 placeholder-gray-400 disabled:opacity-50 lg:text-sm"
                    style={{ outline: "none", boxShadow: "none", border: "none", WebkitAppearance: "none" }}
                  />
                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || loading}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white transition-all disabled:opacity-30 hover:scale-105 active:scale-95"
                    style={{ background: EVERGREEN }}
                    aria-label="Send"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                    </svg>
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile floating trigger */}
      <button
        id="live-ai-chat-mobile-btn"
        onClick={(e) => {
          const rect = (e.currentTarget as HTMLButtonElement).getBoundingClientRect();
          window.dispatchEvent(new CustomEvent("toggleGrowthoraChat", { detail: { rect } }));
        }}
        className="fixed z-[255] flex h-9 items-center gap-2 rounded-full border border-brass-500/40 bg-brass-500 px-4 text-[0.8125rem] font-semibold text-evergreen-900 shadow-lg transition-all duration-200 hover:bg-brass-400 hover:border-brass-400 active:scale-[0.97] lg:hidden"
        style={{ bottom: 16, right: 16 }}
        aria-label={open ? "Close AI chat" : "Open AI chat"}
      >
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-400" />
        </span>
        Ask Growthora
      </button>
    </>
  );
}
