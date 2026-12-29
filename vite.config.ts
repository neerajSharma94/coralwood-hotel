/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Production is served from https://<user>.github.io/coralwood-hotel/. Hosts that serve from
// the domain root (e.g. Netlify) set BASE_PATH=/. `vite preview` uses the same base as the build.
const PRODUCTION_BASE = process.env.BASE_PATH ?? "/coralwood-hotel/";

export default defineConfig(({ command, isPreview }) => ({
    base: command === "build" || isPreview ? PRODUCTION_BASE : "/",
    plugins: [react()],
    test: {
        globals: true,
        environment: "jsdom",
        setupFiles: ["./src/test/setup.ts"],
        css: true,
    },
}));
