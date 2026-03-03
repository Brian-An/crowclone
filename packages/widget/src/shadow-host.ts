import { createRoot, type Root } from "react-dom/client";
import { createElement } from "react";
import { ChatWidget } from "./components/ChatWidget";
import type { CrowCloneConfig } from "./lib/types";

declare global {
  interface Window {
    __CROW_CLONE_CSS__?: string;
  }
}

export function mountWidget(config: CrowCloneConfig): { unmount: () => void } {
  const hostEl =
    typeof config.el === "string"
      ? document.querySelector(config.el)
      : config.el;

  if (!hostEl) {
    throw new Error(`CrowClone: element "${config.el}" not found`);
  }

  if (hostEl.shadowRoot) {
    throw new Error("CrowClone: Shadow DOM already attached to this element");
  }

  const shadowRoot = hostEl.attachShadow({ mode: "open" });

  // Inject CSS (stored by vite-plugin-css-injected-by-js at bundle load time)
  if (window.__CROW_CLONE_CSS__) {
    const styleEl = document.createElement("style");
    styleEl.textContent = window.__CROW_CLONE_CSS__;
    shadowRoot.appendChild(styleEl);
  }

  const mountPoint = document.createElement("div");
  mountPoint.id = "crow-clone-root";
  shadowRoot.appendChild(mountPoint);

  const root: Root = createRoot(mountPoint);
  root.render(createElement(ChatWidget, { config }));

  return {
    unmount: () => {
      root.unmount();
      shadowRoot.innerHTML = "";
    },
  };
}
