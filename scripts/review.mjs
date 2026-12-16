// Loopback-only fixture for checking pre-rendered pages at multiple widths.
// The deployed application never serves the review UI or axe.
import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { request } from "node:http";

createServer((req, res) => {
  if (req.url === "/review") {
    res.setHeader("Content-Type", "text/html");
    res.end(readFileSync(new URL("./review.html", import.meta.url)));
    return;
  }
  if (req.url === "/axe.js") {
    res.setHeader("Content-Type", "application/javascript");
    res.end(readFileSync("node_modules/axe-core/axe.min.js"));
    return;
  }
  if (!req.url?.startsWith("/") || req.url.startsWith("//")) {
    res.writeHead(400);
    res.end();
    return;
  }
  const proxy = request(
    {
      hostname: "127.0.0.1",
      port: 4231,
      path: req.url,
      method: "GET",
      headers: { accept: req.headers.accept || "*/*" },
    },
    (response) => {
      const headers = { ...response.headers };
      headers["content-security-policy"] = "frame-ancestors 'self'";
      res.writeHead(response.statusCode, headers);
      response.pipe(res);
    },
  );
  proxy.on("error", () => {
    res.writeHead(502);
    res.end("Start production server on port 4231");
  });
  proxy.end();
}).listen(Number(process.env.REVIEW_PORT || 4232), "127.0.0.1");
