import { readFileSync, writeFileSync } from "node:fs";
import { render } from "../dist-server/entry-server.js";

// Build-time pre-render: inject the server-rendered homepage into
// dist/index.html so the text is in the first HTML response.
const htmlPath = "dist/index.html";
const html = readFileSync(htmlPath, "utf8");
const appHtml = render();
if (!html.includes('<div id="root"></div>')) {
  throw new Error("prerender: <div id=\"root\"></div> not found in dist/index.html");
}
writeFileSync(
  htmlPath,
  html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)
);
console.log(`prerender: injected ${appHtml.length} chars into dist/index.html`);
