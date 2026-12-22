#!/usr/bin/env node
// CI guard: fails if the configured site host (or the .env.example placeholder)
// appears literally anywhere in src/. The domain must only come from env.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const needles = ["YOUR_EXISTING_" + "DOMAIN"];
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
if (siteUrl) {
  try {
    const host = new URL(siteUrl).host;
    if (host && !host.startsWith("localhost")) needles.push(host);
  } catch {
    // ignore invalid URL here; env validation reports it
  }
}

const offenders = [];
function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path);
    else {
      const text = readFileSync(path, "utf8");
      for (const needle of needles) if (text.includes(needle)) offenders.push(`${path}: ${needle}`);
    }
  }
}
walk("src");

if (offenders.length) {
  console.error("Hardcoded domain found (use NEXT_PUBLIC_SITE_URL via src/lib/urls.ts):");
  for (const o of offenders) console.error("  " + o);
  process.exit(1);
}
console.log("No hardcoded site domain in src/.");
