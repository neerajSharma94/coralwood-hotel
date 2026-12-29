/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Served from https://<user>.github.io/coralwood-hotel/ in production.
// `vite preview` uses the same base so it behaves exactly like the deployed site.
export default defineConfig(({ command, isPreview }) => ({
    base: command === "build" || isPreview ? "/coralwood-hotel/" : "/",
    plugins: [react()],
    test: {
        globals: true,
        environment: "jsdom",
        setupFiles: ["./src/test/setup.ts"],
        css: true,
    },
}));
