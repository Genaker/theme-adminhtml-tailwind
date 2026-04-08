#!/usr/bin/env node
/**
 * Merge Magento/backend admin static into Genaker/tailwind (child theme).
 * Use when `setup:static-content:deploy` was not run or only wrote partial files
 * (e.g. requirejs-config only) — fixes 404/HTML MIME errors for require.min.js, styles.css, etc.
 *
 * Usage (from theme dir): node scripts/sync-admin-pub-static.cjs
 * Or: npm run sync:pub
 */
"use strict";

const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

const themeRoot = path.resolve(__dirname, "..");
const magentoRoot = path.resolve(themeRoot, "..", "..");

const backendUs = path.join(magentoRoot, "pub/static/adminhtml/Magento/backend/en_US");
const childUs = path.join(magentoRoot, "pub/static/adminhtml/Genaker/tailwind/en_US");
const tailwindSrc = path.join(themeRoot, "web/css/tailwind.css");
const tailwindDest = path.join(childUs, "css/tailwind.css");

if (!fs.existsSync(backendUs)) {
  console.error("[sync-admin-pub-static] missing:", backendUs);
  process.exit(1);
}

fs.mkdirSync(childUs, { recursive: true });
execSync(`cp -a "${backendUs}/." "${childUs}/"`, { stdio: "inherit" });

if (!fs.existsSync(tailwindSrc)) {
  console.warn("[sync-admin-pub-static] skip tailwind.css (run npm run build:tailwind first):", tailwindSrc);
} else {
  fs.mkdirSync(path.dirname(tailwindDest), { recursive: true });
  fs.copyFileSync(tailwindSrc, tailwindDest);
  console.log("[sync-admin-pub-static] copied tailwind.css →", path.relative(magentoRoot, tailwindDest));
}

const req = path.join(childUs, "requirejs/require.min.js");
if (!fs.existsSync(req)) {
  console.error("[sync-admin-pub-static] still missing require.min.js — check backend deploy");
  process.exit(1);
}

console.log("[sync-admin-pub-static] OK:", path.relative(magentoRoot, childUs));
