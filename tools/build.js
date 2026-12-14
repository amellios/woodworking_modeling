import { readFile, mkdir, writeFile } from "node:fs/promises";

const read = (file) => readFile(new URL("../" + file, import.meta.url), "utf8");
let page = await read("index.html");
// Follow the development page's dependencies in document order.
const assets =
  /<link rel="stylesheet" href="(src\/[\w-]+\.css)" \/>|<script src="(src\/[\w-]+\.js)"><\/script>/g;
for (const [tag, css, js] of page.matchAll(assets)) {
  const content = await read(css || js);
  const element = css ? "style" : "script";
  page = page.replace(tag, () => `<${element}>${content}</${element}>`);
}
if (page.includes('src="src/') || page.includes('href="src/')) {
  throw new Error("Unbundled dependency in standalone page.");
}
await mkdir("dist", { recursive: true });
await writeFile("dist/Woodworks-Studio.html", page);
