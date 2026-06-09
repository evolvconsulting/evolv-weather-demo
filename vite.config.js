import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `base` MUST match the GitHub Pages subpath for this repo so that built asset
// URLs resolve correctly when served from https://<user>.github.io/evolv-weather-demo/.
// If you fork/rename the repo, change this to match the new repo name.
export default defineConfig({
  base: "/evolv-weather-demo/",
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.js",
    include: ["src/**/*.test.{js,jsx}"],
  },
});
