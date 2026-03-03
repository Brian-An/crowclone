import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import cssInjectedByJsPlugin from "vite-plugin-css-injected-by-js";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    cssInjectedByJsPlugin({
      injectCodeFunction: function (cssCode: string) {
        (window as any).__CROW_CLONE_CSS__ =
          ((window as any).__CROW_CLONE_CSS__ || "") + cssCode;
      },
    }),
  ],
  build: {
    lib: {
      entry: "src/index.ts",
      name: "CrowClone",
      formats: ["iife"],
      fileName: () => "crow-clone-widget.js",
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
    cssCodeSplit: false,
    minify: "esbuild",
  },
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
});
