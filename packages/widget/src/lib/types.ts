export interface CrowCloneConfig {
  el: string | HTMLElement;
  projectId: string;
  token?: string;
  apiUrl?: string;
  greeting?: string;
  placeholder?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: number;
  isStreaming?: boolean;
}
