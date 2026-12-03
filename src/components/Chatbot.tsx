/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Send,
  Mic,
  User,
  Bot,
  CornerDownLeft,
  RotateCcw,
  RefreshCw,
  AlertCircle,
  Loader2,
  X,
} from "lucide-react";
import { Message } from "../types";
import { PROFILE } from "../data";

const WELCOME_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hi there! I'm Pritanya M M's portfolio assistant. Ask me about her projects (NoPerchXR, ChurnRadar, Smart Eat AI), her internship on KrishiVeda at Arhitha Agrobot, skills, education, or how to get in touch.",
};

const PRESETS = [
  "Tell me about Pritanya",
  "What projects has she worked on?",
  "Tell me about her internship",
  "Is she suitable for a Data Analyst role?",
];

const REQUEST_TIMEOUT_MS = 25000;

interface ChatbotProps {
  onClose?: () => void;
}

export function Chatbot({ onClose }: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [inputHint, setInputHint] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const shouldAutoScrollRef = useRef(true);
  const forceScrollRef = useRef(false);

  const handleScroll = useCallback(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    shouldAutoScrollRef.current = distanceFromBottom < 80;
  }, []);

  useEffect(() => {
    if (forceScrollRef.current || shouldAutoScrollRef.current) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
      forceScrollRef.current = false;
    }
  }, [messages, isTyping]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`;
  }, [input]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleVoiceInput = () => {
    if (isTyping) return;
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      forceScrollRef.current = true;
      setMessages((prev) => [
        ...prev,
        {
          id: `voice-${Date.now()}`,
          role: "assistant",
          content:
            "Voice input is not supported in this browser. Please type your question below.",
        },
      ]);
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRecognition as any)();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => setIsListening(false);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      if (transcript) {
        setInput(transcript);
        setInputHint(null);
      }
    };
    recognition.onerror = () => setIsListening(false);

    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const sendConversation = async (
    query: string,
    options?: { isRetry?: boolean; errorMsgId?: string }
  ) => {
    if (isTyping) return;

    let baseHistory = messages;

    if (options?.isRetry && options.errorMsgId) {
      baseHistory = messages.filter((m) => m.id !== options.errorMsgId);
      setMessages(baseHistory);
    } else {
      const newUserMsg: Message = {
        id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        role: "user",
        content: query,
      };
      baseHistory = [...messages, newUserMsg];
      forceScrollRef.current = true;
      setMessages(baseHistory);
    }

    // Build clean API payload excluding welcome greeting and error banners
    const apiMessages = baseHistory
      .filter((m) => m.id !== "welcome" && !m.isError)
      .map((m) => ({
        role: m.role,
        content: m.content,
      }));

    if (apiMessages.length === 0) {
      apiMessages.push({ role: "user", content: query });
    }

    setIsTyping(true);
    setInputHint(null);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
        signal: controller.signal,
      });

      const contentType = res.headers.get("content-type") || "";
      let data: { error?: string; choices?: Array<{ message?: { content?: string } }> } = {};
      if (contentType.includes("application/json")) {
        data = await res.json();
      } else {
        const textBody = await res.text();
        if (!res.ok) {
          throw new Error(
            textBody.slice(0, 140) || "Unexpected server response. Please try again."
          );
        }
      }

      if (!res.ok) {
        throw new Error(data.error || "Unable to reach the portfolio assistant.");
      }

      const replyText = data.choices?.[0]?.message?.content?.trim();
      if (!replyText) {
        throw new Error("Received an empty response from the assistant. Please try again.");
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: "assistant",
          content: replyText,
        },
      ]);
    } catch (err: unknown) {
      let errMsg = `Unable to respond right now. Please try again or reach out via ${PROFILE.email}.`;
      if (err instanceof DOMException && err.name === "AbortError") {
        errMsg = "The request timed out. Please check your connection and retry.";
      } else if (err instanceof TypeError) {
        errMsg = "Network error: unable to connect to the server. Please check your connection.";
      } else if (err instanceof Error && err.message) {
        errMsg = err.message;
      }

      console.error("Chatbot request failed:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          role: "assistant",
          content: errMsg,
          isError: true,
          retryQuery: query,
        },
      ]);
    } finally {
      window.clearTimeout(timeoutId);
      abortControllerRef.current = null;
      setIsTyping(false);
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    if (isTyping) return;
    const raw = textToSend !== undefined ? textToSend : input;
    const query = raw.trim();

    if (!query) {
      setInputHint("Please enter a question before sending.");
      return;
    }

    if (textToSend === undefined) {
      setInput("");
    }
    setInputHint(null);
    await sendConversation(query);
  };

  const handleClearChat = () => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsTyping(false);
    setInput("");
    setInputHint(null);
    forceScrollRef.current = true;
    setMessages([WELCOME_MESSAGE]);
    textareaRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const showPresets = messages.length === 1 && !isTyping;

  return (
    <div className="flex flex-col h-full bg-[var(--bg-inner)] rounded-2xl border border-[var(--border)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-subtle)]/70 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#123D2A] text-[#A3D977] dark:bg-[#A3D977]/15 dark:text-[#A3D977] shrink-0">
            <Bot className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h4 className="font-display font-semibold text-xs tracking-tight text-[var(--text)] truncate">
              Portfolio Assistant
            </h4>
            <span className="text-[11px] text-[var(--text-muted)] block truncate">
              Ask about Pritanya&apos;s work &amp; skills
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleClearChat}
            title="Clear & restart chat"
            aria-label="Clear and restart chat"
            className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[#123D2A] dark:hover:text-[#A3D977] hover:bg-[var(--bg-inner)] transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              title="Close chat"
              aria-label="Close chat"
              className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-inner)] transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 min-h-[180px]"
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-2.5 max-w-[90%] ${
              m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            }`}
          >
            <div
              className={`flex items-center justify-center w-7 h-7 rounded-full shrink-0 ${
                m.isError
                  ? "bg-rose-500/15 text-rose-600 dark:text-rose-400"
                  : m.role === "user"
                  ? "bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18]"
                  : "bg-[#198754]/12 text-[#198754] dark:text-[#A3D977]"
              }`}
            >
              {m.isError ? (
                <AlertCircle className="w-3.5 h-3.5" />
              ) : m.role === "user" ? (
                <User className="w-3.5 h-3.5" />
              ) : (
                <Bot className="w-3.5 h-3.5" />
              )}
            </div>

            <div className="space-y-1.5 min-w-0">
              <div
                className={`px-3 py-2.5 rounded-2xl text-xs leading-relaxed whitespace-pre-wrap break-words ${
                  m.isError
                    ? "bg-rose-500/10 text-rose-700 dark:text-rose-300 rounded-tl-none border border-rose-500/25"
                    : m.role === "user"
                    ? "bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18] rounded-tr-none"
                    : "bg-[var(--bg-subtle)] text-[var(--text)] rounded-tl-none border border-[var(--border)]"
                }`}
              >
                {m.content}
              </div>

              {m.isError && m.retryQuery && (
                <button
                  type="button"
                  disabled={isTyping}
                  onClick={() =>
                    sendConversation(m.retryQuery!, { isRetry: true, errorMsgId: m.id })
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] hover:bg-[#123D2A] hover:text-white dark:hover:bg-[#A3D977] dark:hover:text-[#101F18] text-[11px] font-medium text-[var(--text)] border border-[var(--border)] transition cursor-pointer disabled:opacity-50"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Retry</span>
                </button>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2.5 max-w-[85%] mr-auto" aria-live="polite">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-[#198754]/12 text-[#198754] dark:text-[#A3D977] shrink-0">
              <Bot className="w-3.5 h-3.5" />
            </div>
            <div className="px-3 py-2 bg-[var(--bg-subtle)] rounded-2xl rounded-tl-none text-[var(--text)] border border-[var(--border)]">
              <div className="typing-row">
                <span className="tr-dot" />
                <span className="tr-dot" />
                <span className="tr-dot" />
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Presets */}
      {showPresets && (
        <div className="px-4 pb-3 flex flex-wrap gap-1.5 shrink-0">
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              disabled={isTyping}
              onClick={() => handleSendMessage(preset)}
              className="text-[11px] px-2.5 py-1.5 rounded-lg border border-[var(--border)] hover:border-[#198754] hover:bg-[#198754]/8 text-[var(--text-muted)] hover:text-[var(--text)] transition cursor-pointer text-left disabled:opacity-50"
            >
              {preset}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t border-[var(--border)] bg-[var(--bg-subtle)]/40 shrink-0">
        {inputHint && (
          <p className="text-[11px] text-rose-600 dark:text-rose-400 mb-1.5 px-1">
            {inputHint}
          </p>
        )}
        <div className="relative flex items-end bg-[var(--bg-inner)] rounded-xl border border-[var(--border)] focus-within:border-[#198754] transition">
          <textarea
            ref={textareaRef}
            rows={1}
            disabled={isTyping}
            className="flex-1 bg-transparent px-3.5 py-2.5 text-xs text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none pr-18 resize-none max-h-28 leading-relaxed disabled:opacity-60"
            placeholder={isTyping ? "Generating response..." : "Ask about Pritanya..."}
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              if (inputHint) setInputHint(null);
            }}
            onKeyDown={handleKeyDown}
          />
          <div className="absolute right-2 bottom-1.5 flex items-center gap-1">
            <button
              onClick={handleVoiceInput}
              disabled={isTyping}
              aria-label="Use Microphone"
              type="button"
              className={`p-1.5 rounded-lg cursor-pointer transition disabled:opacity-40 disabled:cursor-not-allowed ${
                isListening
                  ? "text-rose-500 bg-rose-500/10"
                  : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleSendMessage()}
              disabled={isTyping}
              aria-label="Send query"
              type="button"
              className="p-1.5 rounded-lg bg-[#123D2A] text-white hover:bg-[#198754] dark:bg-[#A3D977] dark:text-[#101F18] cursor-pointer transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isTyping ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Send className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
        <div className="mt-1.5 text-[10px] text-[var(--text-muted)] text-center flex items-center justify-center gap-1">
          <span>Enter to send · Shift + Enter for new line</span>
          <CornerDownLeft className="w-2.5 h-2.5" />
        </div>
      </div>
    </div>
  );
}
