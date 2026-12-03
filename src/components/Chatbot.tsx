/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Send, Mic, User, Bot, CornerDownLeft } from "lucide-react";
import { Message } from "../types";
import { PROFILE } from "../data";

export function Chatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! Ask me about Pritanya M M's featured projects (ChurnRadar, NoPerchXR, Smart Eat AI), skills, experience at Arhitha Agrobot, or academic background.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleVoiceInput = () => {
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: unknown; webkitSpeechRecognition?: unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: unknown }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "assistant",
          content:
            "Voice input is not supported in this browser. You can type your question below.",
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
      setInput(transcript);
    };
    recognition.onerror = () => setIsListening(false);

    if (isListening) {
      recognition.stop();
    } else {
      recognition.start();
    }
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || input).trim();
    if (!query || isTyping) return;

    if (!textToSend) {
      setInput("");
    }

    const newUserMsg: Message = {
      id: Math.random().toString(),
      role: "user",
      content: query,
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, newUserMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to reach the portfolio assistant.");
      }

      const replyText =
        data.choices?.[0]?.message?.content ||
        `You can explore Pritanya's work above or email ${PROFILE.email}.`;

      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "assistant",
          content: replyText,
        },
      ]);
    } catch (err: unknown) {
      const errMsg =
        err instanceof Error
          ? err.message
          : `Unable to respond right now. Please reach out via ${PROFILE.email}.`;
      setMessages((prev) => [
        ...prev,
        {
          id: Math.random().toString(),
          role: "assistant",
          content: errMsg,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const PRESETS = [
    "Tell me about Pritanya",
    "Explain ChurnRadar",
    "What is NoPerchXR?",
    "Summarize her experience",
  ];

  return (
    <div className="flex flex-col h-full bg-[var(--bg-inner)] rounded-2xl border border-[var(--border)] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] bg-[var(--bg-subtle)]/70">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#123D2A] text-[#A3D977] dark:bg-[#A3D977]/15 dark:text-[#A3D977]">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-semibold text-xs tracking-tight text-[var(--text)]">
              Portfolio Assistant
            </h4>
            <span className="text-[11px] text-[var(--text-muted)] block">
              Ask about projects &amp; background
            </span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 min-h-[180px]">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex gap-2.5 max-w-[88%] ${
              m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
            }`}
          >
            <div
              className={`flex items-center justify-center w-7 h-7 rounded-full shrink-0 ${
                m.role === "user"
                  ? "bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18]"
                  : "bg-[#198754]/12 text-[#198754] dark:text-[#A3D977]"
              }`}
            >
              {m.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>
            <div
              className={`px-3 py-2.5 rounded-2xl text-xs leading-relaxed ${
                m.role === "user"
                  ? "bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18] rounded-tr-none"
                  : "bg-[var(--bg-subtle)] text-[var(--text)] rounded-tl-none border border-[var(--border)]"
              }`}
            >
              {m.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-2.5 max-w-[85%] mr-auto">
            <div className="flex items-center justify-center w-7 h-7 rounded-full bg-[#198754]/12 text-[#198754] dark:text-[#A3D977]">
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
      {messages.length === 1 && (
        <div className="px-4 pb-3 flex flex-wrap gap-1.5">
          {PRESETS.map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => handleSendMessage(preset)}
              className="text-[11px] px-2.5 py-1.5 rounded-lg border border-[var(--border)] hover:border-[#198754] hover:bg-[#198754]/8 text-[var(--text-muted)] hover:text-[var(--text)] transition cursor-pointer text-left"
            >
              {preset}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="p-3 border-t border-[var(--border)] bg-[var(--bg-subtle)]/40">
        <div className="relative flex items-center bg-[var(--bg-inner)] rounded-xl border border-[var(--border)] focus-within:border-[#198754] transition">
          <input
            type="text"
            className="flex-1 bg-transparent px-3.5 py-2.5 text-xs text-[var(--text)] placeholder-[var(--text-muted)] focus:outline-none pr-16"
            placeholder="Ask about Pritanya..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          />
          <div className="absolute right-2 flex items-center gap-1">
            <button
              onClick={handleVoiceInput}
              aria-label="Use Microphone"
              type="button"
              className={`p-1.5 rounded-lg cursor-pointer transition ${
                isListening
                  ? "text-rose-500 bg-rose-500/10"
                  : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
              }`}
            >
              <Mic className="w-4 h-4" />
            </button>
            <button
              onClick={() => handleSendMessage()}
              aria-label="Send query"
              type="button"
              className="p-1.5 rounded-lg bg-[#123D2A] text-white hover:bg-[#198754] dark:bg-[#A3D977] dark:text-[#101F18] cursor-pointer transition"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <div className="mt-1.5 text-[10px] text-[var(--text-muted)] text-center flex items-center justify-center gap-1">
          <span>Press Enter to send</span>
          <CornerDownLeft className="w-2.5 h-2.5" />
        </div>
      </div>
    </div>
  );
}
