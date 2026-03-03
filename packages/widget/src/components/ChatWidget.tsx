import { useState } from "react";
import { useChat } from "../hooks/useChat";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";
import type { CrowCloneConfig } from "../lib/types";

function ChatIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

export function ChatWidget({ config }: { config: CrowCloneConfig }) {
  const [isOpen, setIsOpen] = useState(false);
  const { messages, isStreaming, sendMessage, stopStreaming } = useChat(config);

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end gap-3 font-sans">
      {/* Chat panel */}
      {isOpen && (
        <div className="w-[380px] h-[520px] flex flex-col bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden animate-[slideUp_0.2s_ease-out]">
          {/* Header */}
          <div className="px-4 py-3 bg-black text-white font-semibold text-sm shrink-0 flex items-center justify-between">
            <span>Assistant</span>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-full hover:bg-white/20 transition-colors"
            >
              <CloseIcon />
            </button>
          </div>
          <MessageList messages={messages} />
          <ChatInput
            onSend={sendMessage}
            isStreaming={isStreaming}
            onStop={stopStreaming}
            placeholder={config.placeholder || "Type a message..."}
          />
        </div>
      )}

      {/* Floating circle button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="w-14 h-14 rounded-full bg-black text-white shadow-lg hover:bg-gray-800 transition-all duration-200 flex items-center justify-center hover:scale-105 active:scale-95"
      >
        {isOpen ? <CloseIcon /> : <ChatIcon />}
      </button>
    </div>
  );
}
