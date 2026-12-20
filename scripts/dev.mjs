// سيرفر محلي بسيط للمعاينة: npm run dev  ثم افتح http://localhost:4321
// بيبني الموقع الأول وبعدين يقدّم مجلد dist. مش محتاج أي مكتبات.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { join, extname } from "node:path";
import { execFileSync } from "node:child_process";

const dist = new URL("../dist/", import.meta.url).pathname;
const port = Number(process.env.PORT || 4321);

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".ico": "image/x-icon",
};

execFileSync("node", ["scripts/build.mjs"], { stdio: "inherit" });

createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  let path = decodeURIComponent(url.pathname);
  if (path.endsWith("/")) path += "index.html";
  if (!extname(path)) path += "/index.html";

  try {
    const body = await readFile(join(dist, path));
    res.writeHead(200, { "Content-Type": TYPES[extname(path)] || "application/octet-stream" });
    res.end(body);
  } catch {
    try {
      const body = await readFile(join(dist, "404.html"));
      res.writeHead(404, { "Content-Type": TYPES[".html"] });
      res.end(body);
    } catch {
      res.writeHead(404);
      res.end("Not found");
    }
  }
}).listen(port, () => {
  console.log(`\nالمعاينة: http://localhost:${port}\n`);
});
