// Reúne o build em um HTML para publicar em /docs e abrir localmente.
import { readFile, writeFile } from "node:fs/promises";
const output = new URL("../frontend-dist/", import.meta.url);
let html = await readFile(new URL("index.html", output), "utf8");
const entry = html.match(/<script\b[^>]*src="([^"]+)"[^>]*><\/script>/);
const style = html.match(/<link\b[^>]*rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/);
if (!entry || !style) throw new Error("Não foi possível identificar os arquivos do build.");
const js = await readFile(new URL(entry[1], output), "utf8");
const css = await readFile(new URL(style[1], output), "utf8");
const icon = await readFile(new URL("favicon.svg", output));
html = html.replace(entry[0], () => '<script type="module">' + js.replace(/<\/script/gi, "<\\/script") + "</script>")
  .replace(style[0], () => "<style>" + css + "</style>")
  .replace(/href="(?:\.\/|\/)favicon\.svg"/, () => 'href="data:image/svg+xml;base64,' + icon.toString("base64") + '"');
await writeFile(new URL("../docs/index.html", import.meta.url), html);
