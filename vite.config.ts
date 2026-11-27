import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  // Only the web app is an entry point. The ios/ and android/ folders hold
  // copies of the built site that Capacitor syncs; scanning or watching them
  // breaks dependency pre-bundling and causes reload loops.
  optimizeDeps: {
    entries: ["index.html"],
  },
  server: {
    watch: {
      ignored: ["**/ios/**", "**/android/**", "**/dist/**"],
    },
  },
})
