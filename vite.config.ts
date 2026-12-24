import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig({
  /* GitHub Pages живёт в подпапке /anosim-landing/ — base задаётся
   * через env GITHUB_PAGES=true в workflow; локально остаётся '/'. */
  base: process.env.GITHUB_PAGES === 'true' ? '/anosim-landing/' : '/',
  plugins: [inspectAttr(), react()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
