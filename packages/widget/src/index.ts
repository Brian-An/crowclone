import "./styles.css";
import { mountWidget } from "./shadow-host";
import type { CrowCloneConfig } from "./lib/types";

const CrowClone = {
  init(config: CrowCloneConfig) {
    if (!config.el) throw new Error("CrowClone: el is required");
    if (!config.projectId) throw new Error("CrowClone: projectId is required");
    return mountWidget(config);
  },
};

if (typeof window !== "undefined") {
  (window as any).CrowClone = CrowClone;
}

export default CrowClone;
