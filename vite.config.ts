import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      // Use process.cwd() so Vite resolves the source folder from the current working directory
      // instead of using __dirname which can include characters (like '#') that break module resolution.
      "@": path.resolve(process.cwd(), "src"),
    },
  },
}));
