#!/usr/bin/env node
import { copyFileSync, existsSync } from "node:fs";

const shell = "dist/client/_shell.html";
const index = "dist/client/index.html";
const dest = "dist/client/404.html";
const src = existsSync(shell) ? shell : index;
if (!existsSync(src)) {
  console.error("[pages-fallback] missing SPA HTML at", src);
  process.exit(1);
}
copyFileSync(src, dest);
console.log("[pages-fallback] wrote", dest, "from", src);
