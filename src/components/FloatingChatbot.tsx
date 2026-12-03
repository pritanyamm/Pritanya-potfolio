/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { MessageSquare, X } from "lucide-react";
import { Chatbot } from "./Chatbot";

export function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
        className="fixed bottom-6 right-6 z-40 w-13 h-13 rounded-full bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18] flex items-center justify-center shadow-xl hover:scale-105 transition cursor-pointer border border-[#198754]/30"
      >
        {isOpen ? <X className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
      </button>

      {isOpen && (
        <div className="fixed bottom-22 right-6 z-40 w-80 sm:w-96 h-[420px] shadow-2xl rounded-2xl overflow-hidden border border-[var(--border)]">
          <Chatbot />
        </div>
      )}
    </>
  );
}
