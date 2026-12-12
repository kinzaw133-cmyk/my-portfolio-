"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Message = {
  role: "user" | "assistant";
  content: string;
};

type SpeechRecognitionInstance = {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
};

type SpeechRecognitionEventLike = {
  results: {
    length: number;
    [index: number]: {
      isFinal: boolean;
      0: { transcript: string };
    };
  };
};

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

const QUICK_PROMPTS = [
  "Mindora AI project",
  "Voice AI projects",
  "Skills & tech stack",
  "Education & certificates",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Kinza's AI Voice & Chat Assistant. Type or tap the microphone to ask about her projects, skills, or certificates.",
    },
  ]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [voiceLang, setVoiceLang] = useState<"en-US" | "ur-PK">("en-US");
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState<number | null>(null);
  const [voiceNotice, setVoiceNotice] = useState<string>("");

  const endRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, busy, open]);

  // Cleanup voice recognition & speech synthesis on unmount
  useEffect(() => {
    return () => {
      recognitionRef.current?.abort();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  function stopSpeaking() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setSpeakingIndex(null);
  }

  function speakText(text: string, index?: number) {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setVoiceNotice("Speech playback is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voiceLang;
    utterance.rate = 1.02;
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith(voiceLang.slice(0, 2).toLowerCase())) ||
      voices.find((v) => v.lang.toLowerCase().startsWith("en"));
    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      setSpeakingIndex(typeof index === "number" ? index : null);
    };
    utterance.onend = () => {
      setIsSpeaking(false);
      setSpeakingIndex(null);
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      setSpeakingIndex(null);
    };

    window.speechSynthesis.speak(utterance);
  }

  async function sendMessage(overrideText?: string, forceVoiceReply = false) {
    const text = (overrideText ?? input).trim();
    if (!text || busy) return;

    setVoiceNotice("");
    stopSpeaking();

    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    const replyIndex = nextMessages.length;
    setMessages(nextMessages);
    if (!overrideText) setInput("");
    else setInput("");
    setBusy(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-10) }),
      });
      const data = await res.json();
      const reply =
        data.reply || data.error || "Sorry, something went wrong. Please try again.";
      setMessages([...nextMessages, { role: "assistant", content: reply }]);

      if (autoSpeak || forceVoiceReply) {
        speakText(reply, replyIndex);
      }
    } catch {
      setMessages([
        ...nextMessages,
        { role: "assistant", content: "Network error. Please try again." },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function toggleVoiceListening() {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    if (typeof window === "undefined") return;

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const Recognition = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!Recognition) {
      setVoiceNotice(
        "Voice recognition requires Chrome, Edge, or Safari. You can still type below or play audio replies."
      );
      return;
    }

    stopSpeaking();
    setVoiceNotice("");

    try {
      const rec = new Recognition();
      rec.lang = voiceLang;
      rec.interimResults = true;
      rec.maxAlternatives = 1;
      rec.continuous = false;

      let latestTranscript = "";

      rec.onresult = (event) => {
        let combined = "";
        let isFinal = false;
        for (let i = 0; i < event.results.length; i++) {
          combined += event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            isFinal = true;
          }
        }
        latestTranscript = combined.trim();
        setInput(latestTranscript);

        if (isFinal && latestTranscript) {
          setIsListening(false);
          rec.stop();
          void sendMessage(latestTranscript, true);
        }
      };

      rec.onerror = (ev) => {
        setIsListening(false);
        if (ev.error === "not-allowed" || ev.error === "service-not-allowed") {
          setVoiceNotice("Microphone permission was denied. Allow mic access to use voice chat.");
        } else if (ev.error === "no-speech") {
          setVoiceNotice("No speech detected. Tap the microphone and speak clearly.");
        } else if (ev.error !== "aborted") {
          setVoiceNotice("Voice recognition stopped. You can try again or type your message.");
        }
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
      rec.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
      setVoiceNotice("Could not start microphone input on this device.");
    }
  }

  return (
    <>
      {/* Floating AI Voice & Chat Trigger */}
      {!open && (
        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={() => setOpen(true)}
          aria-label="Open AI Voice and Chat Assistant"
          className="fixed bottom-6 right-6 z-[1040] flex items-center gap-2.5 rounded-full border border-white/20 px-4 py-3 text-sm font-medium text-white shadow-xl backdrop-blur-md transition-transform duration-300 hover:-translate-y-1"
          style={{
            background: "linear-gradient(135deg, #850dd5 0%, #415de6 65%, #e64157 100%)",
          }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-white" />
          </span>
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 2a3 3 0 00-3 3v7a3 3 0 006 0V5a3 3 0 00-3-3z" />
            <path d="M19 10v2a7 7 0 01-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="22" />
          </svg>
          <span>AI Voice Chat</span>
        </motion.button>
      )}

      {/* Glassmorphic Chat & Voice Panel */}
      <AnimatePresence>
        {open && (
          <motion.section
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Kinza AI Voice Chat"
            className="fixed bottom-6 right-6 z-[1050] flex w-[calc(100vw-2rem)] max-w-[410px] flex-col overflow-hidden rounded-2xl border border-[var(--card-border)] shadow-2xl"
            style={{
              backgroundColor: "var(--modal-bg)",
              color: "var(--text-color)",
            }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between border-b border-white/15 px-4 py-3 text-white"
              style={{
                background: "linear-gradient(135deg, #850dd5 0%, #415de6 100%)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 2a3 3 0 00-3 3v7a3 3 0 006 0V5a3 3 0 00-3-3z" />
                    <path d="M19 10v2a7 7 0 01-14 0v-2" />
                    <line x1="12" y1="19" x2="12" y2="22" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold leading-tight">
                    Kinza AI Assistant
                  </h3>
                  <p className="text-[11px] text-white/80">
                    {isListening
                      ? "Listening to your voice..."
                      : isSpeaking
                      ? "Speaking response..."
                      : "Chat & Voice AI Integration"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                {/* Language Switch (English / Urdu) */}
                <button
                  type="button"
                  onClick={() =>
                    setVoiceLang((prev) => (prev === "en-US" ? "ur-PK" : "en-US"))
                  }
                  title="Toggle voice recognition language (English / Urdu)"
                  className="rounded-md border border-white/25 bg-white/10 px-2 py-1 text-[11px] font-semibold hover:bg-white/20"
                >
                  {voiceLang === "en-US" ? "EN" : "UR"}
                </button>

                {/* Auto-Speak Toggle */}
                <button
                  type="button"
                  onClick={() => {
                    if (autoSpeak) stopSpeaking();
                    setAutoSpeak((v) => !v);
                  }}
                  title={
                    autoSpeak ? "Voice replies on (click to mute)" : "Voice replies muted"
                  }
                  aria-label="Toggle automatic voice replies"
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-white/25 bg-white/10 hover:bg-white/20"
                >
                  {autoSpeak ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07l1.41 1.41a7 7 0 000-9.9l-1.41 1.42z" />
                    </svg>
                  ) : (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <line x1="23" y1="9" x2="17" y2="15" />
                      <line x1="17" y1="9" x2="23" y2="15" />
                    </svg>
                  )}
                </button>

                {/* Close Panel */}
                <button
                  type="button"
                  onClick={() => {
                    recognitionRef.current?.abort();
                    setIsListening(false);
                    stopSpeaking();
                    setOpen(false);
                  }}
                  aria-label="Close AI assistant"
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-white/25 bg-white/10 text-base leading-none hover:bg-white/20"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Active Voice Status Bar */}
            {(isListening || isSpeaking) && (
              <div className="flex items-center justify-between border-b border-[var(--card-border)] bg-[#850dd5]/15 px-4 py-2 text-xs">
                <div className="flex items-center gap-2 font-medium text-[#c471ed]">
                  <span className="flex items-end gap-0.5 h-3.5">
                    <span className="w-1 animate-pulse rounded-full bg-[#e64157] h-2" />
                    <span className="w-1 animate-pulse rounded-full bg-[#850dd5] h-3.5" />
                    <span className="w-1 animate-pulse rounded-full bg-[#12c2e9] h-2.5" />
                  </span>
                  <span>
                    {isListening
                      ? `Listening (${voiceLang === "en-US" ? "English" : "Urdu"})...`
                      : "Speaking reply aloud..."}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (isListening) {
                      recognitionRef.current?.stop();
                      setIsListening(false);
                    }
                    stopSpeaking();
                  }}
                  className="rounded px-2 py-0.5 text-[11px] font-semibold text-[#e64157] hover:bg-white/10"
                >
                  Stop
                </button>
              </div>
            )}

            {/* Quick Prompt Chips */}
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-1.5 border-b border-[var(--card-border)] px-3.5 py-2.5">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt, false)}
                    className="rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] px-2.5 py-1 text-[11.5px] text-[var(--muted-text)] transition-colors hover:border-[#850dd5] hover:text-[var(--text-color)]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            {/* Messages Thread */}
            <div
              className="h-72 overflow-y-auto p-4 space-y-3 text-[13.5px]"
              aria-live="polite"
            >
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "text-white"
                        : "border border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--text-color)]"
                    }`}
                    style={
                      m.role === "user"
                        ? {
                            background:
                              "linear-gradient(135deg, #850dd5 0%, #415de6 100%)",
                          }
                        : undefined
                    }
                  >
                    {m.content}
                  </div>

                  {m.role === "assistant" && (
                    <button
                      type="button"
                      onClick={() =>
                        isSpeaking && speakingIndex === idx
                          ? stopSpeaking()
                          : speakText(m.content, idx)
                      }
                      className="mt-1 inline-flex items-center gap-1 px-1 text-[11px] text-[var(--muted-text)] transition-colors hover:text-[#c471ed]"
                    >
                      {isSpeaking && speakingIndex === idx ? "Stop audio ■" : "Listen 🔊"}
                    </button>
                  )}
                </div>
              ))}

              {busy && (
                <div className="flex items-center gap-2 text-xs text-[var(--muted-text)]">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-[#850dd5]" />
                  Thinking...
                </div>
              )}
              <div ref={endRef} />
            </div>

            {voiceNotice && (
              <div className="border-t border-[var(--card-border)] bg-rose-500/10 px-4 py-1.5 text-[11.5px] text-rose-400">
                {voiceNotice}
              </div>
            )}

            {/* Input + Microphone + Send Bar */}
            <div className="flex items-center gap-2 border-t border-[var(--card-border)] p-3">
              <button
                type="button"
                onClick={toggleVoiceListening}
                title={isListening ? "Stop listening" : "Speak using microphone"}
                aria-label={isListening ? "Stop voice input" : "Start voice input"}
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all ${
                  isListening
                    ? "animate-pulse border-[#e64157] bg-[#e64157] text-white shadow-lg shadow-rose-500/30"
                    : "border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--text-color)] hover:border-[#850dd5] hover:text-[#c471ed]"
                }`}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2a3 3 0 00-3 3v7a3 3 0 006 0V5a3 3 0 00-3-3z" />
                  <path d="M19 10v2a7 7 0 01-14 0v-2" />
                  <line x1="12" y1="19" x2="12" y2="22" />
                </svg>
              </button>

              <input
                id="chat-input"
                name="chatMessage"
                type="text"
                aria-label="Message"
                value={input}
                maxLength={500}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && void sendMessage()}
                placeholder={
                  isListening ? "Listening..." : "Ask or tap mic to speak..."
                }
                className="min-w-0 flex-1 rounded-xl border border-[var(--input-border)] bg-transparent px-3 py-2 text-[13.5px] text-[var(--text-color)] outline-none placeholder:text-[var(--muted-text)] focus:border-[#850dd5]"
              />

              <button
                type="button"
                onClick={() => void sendMessage()}
                disabled={busy || !input.trim()}
                aria-label="Send message"
                className="flex h-10 shrink-0 items-center justify-center rounded-xl bg-[#850dd5] px-4 text-[13px] font-medium text-white transition hover:bg-[#9b28eb] disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
