import { useState, useCallback, useRef } from "react";
import { streamChat } from "../lib/sse-client";
import type { ChatMessage, CrowCloneConfig } from "../lib/types";

let msgCounter = 0;
function genId() {
  return `msg_${++msgCounter}_${Date.now()}`;
}

export function useChat(config: CrowCloneConfig) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    if (config.greeting) {
      return [
        {
          id: genId(),
          role: "assistant" as const,
          content: config.greeting,
          timestamp: Date.now(),
        },
      ];
    }
    return [];
  });
  const [isStreaming, setIsStreaming] = useState(false);
  const abortRef = useRef<AbortController | null>(null);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  const sendMessage = useCallback(
    async (text: string) => {
      const userMsg: ChatMessage = {
        id: genId(),
        role: "user",
        content: text,
        timestamp: Date.now(),
      };
      const assistantMsg: ChatMessage = {
        id: genId(),
        role: "assistant",
        content: "",
        timestamp: Date.now(),
        isStreaming: true,
      };

      setMessages((prev) => [...prev, userMsg, assistantMsg]);
      setIsStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      const apiUrl = config.apiUrl || "/api";
      const history = [...messagesRef.current, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      try {
        await streamChat(
          apiUrl,
          { projectId: config.projectId, messages: history },
          config.token,
          (token) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMsg.id
                  ? { ...m, content: m.content + token }
                  : m
              )
            );
          },
          () => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMsg.id
                  ? { ...m, isStreaming: false }
                  : m
              )
            );
            setIsStreaming(false);
          },
          (err) => {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantMsg.id
                  ? { ...m, content: `Error: ${err.message}`, isStreaming: false }
                  : m
              )
            );
            setIsStreaming(false);
          },
          controller.signal
        );
      } catch {
        setIsStreaming(false);
      }
    },
    [config]
  );

  const stopStreaming = useCallback(() => {
    abortRef.current?.abort();
    setMessages((prev) =>
      prev.map((m) => (m.isStreaming ? { ...m, isStreaming: false } : m))
    );
    setIsStreaming(false);
  }, []);

  return { messages, isStreaming, sendMessage, stopStreaming };
}
