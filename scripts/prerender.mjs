import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const templatePath = resolve(rootDir, "dist/index.html");
const serverEntryPath = resolve(rootDir, "dist-ssr/entry-server.js");
const rootPlaceholder = '<div id="root"></div>';

const template = readFileSync(templatePath, "utf8");
if (!template.includes(rootPlaceholder)) {
  throw new Error("Prerender expected an empty #root in dist/index.html");
}

const { render } = await import(pathToFileURL(serverEntryPath).href);
const appHtml = render();

if (!appHtml.includes("Потолки и свет") || !appHtml.includes("<h1")) {
  throw new Error("Prerendered HTML is missing the homepage heading");
}

const html = template.replace(
  rootPlaceholder,
  `<div id="root">${appHtml}</div>`,
);

writeFileSync(templatePath, html);
console.log("Prerendered homepage into dist/index.html");
