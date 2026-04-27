import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    // Silence the lovable-tagger PWA probe via proper module resolution hooks
    mode === "development" && {
      name: "suppress-pwa-probe",
      resolveId(id: string) {
        if (id === "/@vite-plugin-pwa/pwa-entry-point-loaded") {
          return id;
        }
      },
      load(id: string) {
        if (id === "/@vite-plugin-pwa/pwa-entry-point-loaded") {
          return "export default undefined;\nexport function registerDevSW() {}\n";
        }
      },
    },
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
