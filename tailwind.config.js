/**
 * Tailwind v4 — content + phtml transforms (legacy @config).
 * DaisyUI is configured in web/tailwind/input.css (@plugin "daisyui").
 */
const fs = require("fs");
const path = require("path");
const { contentFiles } = require("./web/tailwind/sources.cjs");

const contentRootsPath = path.join(__dirname, "web", "tailwind", "_content-roots.json");
let extraFromConfig = [];
if (fs.existsSync(contentRootsPath)) {
  try {
    const parsed = JSON.parse(fs.readFileSync(contentRootsPath, "utf8"));
    extraFromConfig = Array.isArray(parsed.files) ? parsed.files : [];
  } catch (_) {
    /* ignore */
  }
}

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: {
    files: [...contentFiles, ...extraFromConfig],
    transform: {
      phtml: (src) => src.replace(/<\?php[\s\S]*?\?>/g, ""),
      scss: (src) => src,
    },
  },
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1979c3",
          hover: "#166aaf",
          dark: "#135a91",
        },
      },
    },
  },
};
