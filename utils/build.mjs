// Builds the popup and the extension scripts into build/ with Vite.
// `--watch` keeps rebuilding while you edit.
import { copyFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { build } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));
const path = (file) => fileURLToPath(new URL(`../${file}`, import.meta.url));
const watch = process.argv.includes("--watch") ? {} : null;

// content scripts and the service worker can't use imports, so each one is
// bundled on its own into a single file
const scripts = {
  "background.js": "src/background/background.js",
  "content_script.js": "src/content-scripts/main.js",
  "inject/inject_script.js": "src/content-scripts/inject/main.js",
  "inject/bridge.js": "src/content-scripts/inject/bridge.js",
};

await build({
  root,
  configFile: false,
  base: "./",
  plugins: [react()],
  build: { outDir: "build", emptyOutDir: !watch, watch },
});

for (const [fileName, entry] of Object.entries(scripts)) {
  await build({
    root,
    configFile: false,
    publicDir: false,
    build: {
      outDir: "build",
      emptyOutDir: false,
      watch,
      lib: {
        entry: path(entry),
        formats: ["iife"],
        name: "tubefixer",
        fileName: () => fileName,
      },
    },
  });
}

// ytZara is a ready-made script that defines a global, so it is copied as is
await mkdir(path("build/inject/lib"), { recursive: true });
await copyFile(
  path("src/content-scripts/inject/lib/ytZara.js"),
  path("build/inject/lib/ytZara.js")
);
await copyFile(
  path("extension/manifest-chrome.json"),
  path("build/manifest.json")
);
