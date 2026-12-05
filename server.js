const http = require("http");
const fs = require("fs");
const path = require("path");

const port = 8081;
const dir = process.cwd();

const server = http.createServer((req, res) => {
  let filePath = path.join(dir, req.url === "/" ? "INDEX.HTML" : req.url);
  const ext = path.extname(filePath);
  const contentType = {
    ".html": "text/html",
    ".css": "text/css",
    ".js": "application/javascript",
    ".json": "application/json",
    ".png": "image/png",
    ".svg": "image/svg+xml",
  }[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end("Not found");
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
});

server.listen(port, () => {
  console.log("Server running at http://localhost:" + port);
});
