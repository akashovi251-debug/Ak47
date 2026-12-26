const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const indexPath = path.join(__dirname, "index.html");
const port = Number(process.env.PORT) || 3000;

const server = http.createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end("Method Not Allowed");
    return;
  }

  if (new URL(request.url, "http://localhost").pathname !== "/") {
    response.writeHead(404);
    response.end("Not Found");
    return;
  }

  const headers = { "Content-Type": "text/html; charset=utf-8" };
  if (request.method === "HEAD") {
    response.writeHead(200, headers);
    response.end();
    return;
  }

  fs.createReadStream(indexPath)
    .on("error", (error) => {
      console.error("Could not read index.html:", error);
      if (!response.headersSent) {
        response.writeHead(500);
      }
      response.end("Internal Server Error");
    })
    .on("open", () => {
      response.writeHead(200, headers);
    })
    .pipe(response);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Server listening on port ${port}`);
});
