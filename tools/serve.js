import { createServer } from "node:http";
import { readFile, readdir } from "node:fs/promises";

const files = new Map([["/index.html", "text/html"]]);
for (const file of await readdir(new URL("../src/", import.meta.url))) {
  if (/^[\w-]+\.(js|css)$/.test(file)) {
    files.set(
      "/src/" + file,
      file.endsWith(".js") ? "text/javascript" : "text/css",
    );
  }
}
const port = Number(process.env.PORT || 5173);
createServer(async (req, res) => {
  const path = req.url.split("?")[0] || "/";
  const file = path === "/" ? "/index.html" : path;
  if (!files.has(file)) return res.writeHead(404).end();
  try {
    const content = await readFile(new URL(".." + file, import.meta.url));
    res
      .writeHead(200, {
        "Content-Type": files.get(file) + "; charset=utf-8",
        "Cache-Control": "no-store",
      })
      .end(content);
  } catch {
    res.writeHead(500).end("Unable to read application file");
  }
}).listen(port, "0.0.0.0", () =>
  console.log("Woodworks Studio listening on port " + port),
);
