/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { Chatbot } from "./Chatbot";

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
        aria-expanded={isOpen}
        className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-13 h-13 rounded-full bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18] flex items-center justify-center shadow-xl hover:scale-105 transition cursor-pointer border border-[#198754]/30"
      >
        {isOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Portfolio Assistant Chat"
          className="fixed bottom-21 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-22 z-40 w-auto sm:w-[390px] h-[min(500px,calc(100dvh-7.5rem))] shadow-2xl rounded-2xl overflow-hidden border border-[var(--border)]"
        >
          <Chatbot onClose={() => setIsOpen(false)} />
        </div>
      )}
    </>
  );
}
